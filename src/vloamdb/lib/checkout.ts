/** Waffo checkout via datacenter openapi (AES-CBC, same pattern as VloamClip). */

const AES_KEY = 'DD1Eovf4QTWRWqpT0o5fQzvunrR49jvL';
const AES_IV = '6ab0233544af9e55';
const DEFAULT_API_BASE = 'https://api.vloam.com';

const EVENT_APP_NAME = 'vloamdb';
const EVENT_VERSION = 'web';
const EVENT_PLATFORM = 'web';

/**
 * Symbolic product keys under the shared Vloam merchant shop (same shop as VloamClip).
 * Datacenter maps these to Waffo PROD_ IDs and grants VloamDb entitlement on webhook.
 * Overridable via site.config.json `checkout`.
 */
export const DEFAULT_CHECKOUT_PRODUCTS = {
  en: 'vloamdb',
  zh: 'vloamdb_zh',
} as const;

/**
 * Shared merchant checkout route with VloamClip.
 * Shop credentials are the same; `product_key` selects which product is charged.
 */
const CHECKOUT_PATH = '/v1/vloamclip/checkout';

type ApiBody<T> = {
  code?: number;
  msg?: string;
  data?: T;
};

type AppEvent = 'checkout_start';
type EventMeta = Record<string, string | number | boolean>;

const NOTIFY_EVENTS = new Set<AppEvent>(['checkout_start']);

function bytesToBase64(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary);
}

function base64ToBytes(b64: string) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function importAesKey(usage: KeyUsage[]) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(AES_KEY),
    { name: 'AES-CBC' },
    false,
    usage,
  );
}

async function cbcEncrypt(plain: string) {
  const key = await importAesKey(['encrypt']);
  const iv = new TextEncoder().encode(AES_IV);
  const cipher = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv },
    key,
    new TextEncoder().encode(plain),
  );
  return bytesToBase64(new Uint8Array(cipher));
}

async function cbcDecrypt(encoded: string) {
  const key = await importAesKey(['decrypt']);
  const iv = new TextEncoder().encode(AES_IV);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv },
    key,
    base64ToBytes(encoded.trim()),
  );
  return new TextDecoder().decode(plain).trim();
}

async function parseEnvelope<T>(raw: string): Promise<ApiBody<T>> {
  try {
    return JSON.parse(await cbcDecrypt(raw)) as ApiBody<T>;
  } catch {
    return JSON.parse(raw) as ApiBody<T>;
  }
}

function apiBase(): string {
  return (import.meta.env.PUBLIC_API_BASE as string | undefined)?.replace(/\/$/, '') || DEFAULT_API_BASE;
}

function eventContent(meta?: EventMeta): string {
  if (!meta || Object.keys(meta).length === 0) return '';
  try {
    return JSON.stringify(meta);
  } catch {
    return '';
  }
}

const TRAFFIC_STORAGE_KEY = 'vloamdb_traffic';

type TrafficSource = {
  referrer: string;
  referrer_host: string;
  landing: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

function hostFromUrl(value: string): string {
  if (!value) return '';
  try {
    return new URL(value).host;
  } catch {
    return '';
  }
}

function captureTrafficSource(): TrafficSource {
  const empty: TrafficSource = {
    referrer: '',
    referrer_host: '',
    landing: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
  };
  if (typeof window === 'undefined') return empty;

  try {
    const existing = sessionStorage.getItem(TRAFFIC_STORAGE_KEY);
    if (existing) {
      const parsed = JSON.parse(existing) as Partial<TrafficSource>;
      return {
        referrer: String(parsed.referrer ?? ''),
        referrer_host: String(parsed.referrer_host ?? ''),
        landing: String(parsed.landing ?? ''),
        utm_source: String(parsed.utm_source ?? ''),
        utm_medium: String(parsed.utm_medium ?? ''),
        utm_campaign: String(parsed.utm_campaign ?? ''),
      };
    }
  } catch {
    /* ignore */
  }

  const params = new URLSearchParams(window.location.search);
  const referrer = document.referrer || '';
  const traffic: TrafficSource = {
    referrer,
    referrer_host: hostFromUrl(referrer),
    landing: `${window.location.pathname}${window.location.search}`,
    utm_source: params.get('utm_source')?.trim() || '',
    utm_medium: params.get('utm_medium')?.trim() || '',
    utm_campaign: params.get('utm_campaign')?.trim() || '',
  };

  try {
    sessionStorage.setItem(TRAFFIC_STORAGE_KEY, JSON.stringify(traffic));
  } catch {
    /* ignore */
  }
  return traffic;
}

function trafficEventMeta(): EventMeta {
  const traffic = captureTrafficSource();
  const meta: EventMeta = {};
  if (traffic.referrer) meta.referrer = traffic.referrer;
  if (traffic.referrer_host) meta.referrer_host = traffic.referrer_host;
  if (traffic.landing) meta.landing = traffic.landing;
  if (traffic.utm_source) meta.utm_source = traffic.utm_source;
  if (traffic.utm_medium) meta.utm_medium = traffic.utm_medium;
  if (traffic.utm_campaign) meta.utm_campaign = traffic.utm_campaign;
  return meta;
}

export function recordAppEvent(event: AppEvent, meta?: EventMeta): void {
  void (async () => {
    try {
      const body = await cbcEncrypt(
        JSON.stringify({
          app_name: EVENT_APP_NAME,
          version: EVENT_VERSION,
          platform: EVENT_PLATFORM,
          event,
          content: eventContent(meta),
          is_notify: NOTIFY_EVENTS.has(event),
        }),
      );
      await fetch(`${apiBase()}/v1/event/record`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        body,
        keepalive: true,
      });
    } catch {
      /* ignore */
    }
  })();
}

export function paymentProductKeyForLocale(locale?: string): string {
  return String(locale ?? '').toLowerCase().startsWith('zh')
    ? DEFAULT_CHECKOUT_PRODUCTS.zh
    : DEFAULT_CHECKOUT_PRODUCTS.en;
}

export async function startCheckout(input: {
  successUrl: string;
  productKey: string;
}): Promise<{ checkout_url: string; checkout_id: string }> {
  const body = await cbcEncrypt(
    JSON.stringify({
      successUrl: input.successUrl,
      product_key: input.productKey,
    }),
  );
  const res = await fetch(`${apiBase()}${CHECKOUT_PATH}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    body,
  });
  const envelope = await parseEnvelope<{ checkout_url: string; checkout_id: string }>(
    (await res.text()).trim(),
  );
  if (envelope.code !== undefined && envelope.code !== 200) {
    throw new Error(envelope.msg || `API error ${envelope.code}`);
  }
  const checkoutUrl = envelope.data?.checkout_url?.trim();
  if (!checkoutUrl) throw new Error(envelope.msg || 'checkout failed');
  return { checkout_url: checkoutUrl, checkout_id: envelope.data?.checkout_id ?? '' };
}

function setCheckoutLabel(button: HTMLButtonElement, text: string) {
  const label = button.querySelector<HTMLElement>('[data-checkout-label]');
  if (label) label.textContent = text;
  else button.textContent = text;
}

function checkoutButtons() {
  return Array.from(document.querySelectorAll<HTMLButtonElement>('[data-checkout-submit]'));
}

let checkoutClickBound = false;

function onCheckoutClick(event: MouseEvent) {
  const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-checkout-submit]');
  if (!button || button.disabled) return;
  const root = document.querySelector<HTMLElement>('[data-checkout-root]');
  if (!root) return;
  event.preventDefault();

  const buttons = checkoutButtons();
  const statuses = Array.from(document.querySelectorAll<HTMLElement>('[data-checkout-status]'));
  const language = root.dataset.lang?.trim() || '';
  const productKey = root.dataset.productKey?.trim() || paymentProductKeyForLocale(language);
  const loadingLabel = root.dataset.loading || 'Opening checkout…';
  const idleLabels = new Map(
    buttons.map((item) => {
      const label = item.querySelector<HTMLElement>('[data-checkout-label]');
      return [item, label?.textContent || item.textContent || ''] as const;
    }),
  );

  for (const status of statuses) status.hidden = true;
  for (const item of buttons) {
    item.disabled = true;
    setCheckoutLabel(item, loadingLabel);
  }

  const successUrl = new URL(window.location.href);
  successUrl.hash = '';
  successUrl.searchParams.set('payment_success', 'true');

  recordAppEvent('checkout_start', {
    product_key: productKey,
    language,
    ...trafficEventMeta(),
  });

  void startCheckout({ successUrl: successUrl.toString(), productKey })
    .then(({ checkout_url }) => {
      window.location.href = checkout_url;
    })
    .catch((err: unknown) => {
      const message = err instanceof Error ? err.message : root.dataset.errorGeneric || 'Checkout failed.';
      for (const status of statuses) {
        status.hidden = false;
        status.textContent = message;
      }
      const nearby = button.closest('section')?.querySelector<HTMLElement>('[data-checkout-status]');
      nearby?.scrollIntoView({ block: 'nearest' });
      for (const item of buttons) {
        item.disabled = false;
        setCheckoutLabel(item, idleLabels.get(item) || '');
      }
    });
}

export function bindDbCheckout() {
  captureTrafficSource();
  const root = document.querySelector<HTMLElement>('[data-checkout-root]');
  if (!checkoutClickBound) {
    checkoutClickBound = true;
    document.addEventListener('click', onCheckoutClick);
  }
  if (!root || root.dataset.bound === '1') return;
  root.dataset.bound = '1';

  const success = root.querySelector<HTMLElement>('[data-checkout-success]');
  const params = new URLSearchParams(window.location.search);
  if (params.get('payment_success') === 'true') {
    if (success) success.hidden = false;
    root.scrollIntoView({ block: 'center' });
    params.delete('payment_success');
    const next = `${window.location.pathname}${params.toString() ? `?${params}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', next);
  }
}

if (typeof document !== 'undefined') {
  bindDbCheckout();
  document.addEventListener('astro:page-load', bindDbCheckout);
}
