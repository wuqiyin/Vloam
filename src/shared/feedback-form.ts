/** Browser client for POST /v1/feedback/submit (AES-CBC, same as Vloam app clients). */

const AES_KEY = 'DD1Eovf4QTWRWqpT0o5fQzvunrR49jvL';
const AES_IV = '6ab0233544af9e55';
const DEFAULT_API = 'https://api.vloam.com/v1/feedback/submit';
const MAX_CONTENT = 2000;

type ApiEnvelope = {
  code?: number;
  msg?: string;
  data?: { id?: number };
};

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

function isValidContact(contact: string) {
  if (/^1[3-9]\d{9}$/.test(contact)) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
}

function mapApiError(msg: string | undefined, messages: DOMStringMap) {
  const text = typeof msg === 'string' ? msg : '';
  if (!text) return messages.errorGeneric || 'Something went wrong. Please try again.';
  if (text.includes('contact')) return messages.errorContact || text;
  if (text.includes('content')) return messages.errorContent || text;
  if (text.includes('app_name')) return messages.errorGeneric || text;
  return text;
}

async function submitFeedback(options: {
  apiUrl: string;
  appName: string;
  content: string;
  contact: string;
}) {
  const payload = JSON.stringify({
    app_name: options.appName,
    content: options.content,
    contact: options.contact,
  });
  const body = await cbcEncrypt(payload);
  const res = await fetch(options.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    body,
  });
  const raw = (await res.text()).trim();
  let envelope: ApiEnvelope;
  try {
    const decrypted = await cbcDecrypt(raw);
    envelope = JSON.parse(decrypted) as ApiEnvelope;
  } catch {
    try {
      envelope = JSON.parse(raw) as ApiEnvelope;
    } catch {
      throw new Error('bad_response');
    }
  }
  if (envelope.code !== 200) {
    const err = new Error(envelope.msg || 'request_failed');
    err.name = 'FeedbackApiError';
    throw err;
  }
  return envelope.data?.id;
}

function bindForm(root: HTMLElement) {
  if (root.dataset.bound === '1') return;
  const form = root.querySelector<HTMLFormElement>('[data-feedback-form]');
  const status = root.querySelector<HTMLElement>('[data-feedback-status]');
  const submitBtn = root.querySelector<HTMLButtonElement>('[data-feedback-submit]');
  if (!form || !status || !submitBtn) return;
  root.dataset.bound = '1';

  const appName = root.dataset.appName?.trim() || '';
  const apiUrl = root.dataset.apiUrl?.trim() || DEFAULT_API;
  const messages = root.dataset;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;
    status.classList.remove('is-error', 'is-success');

    const content = String(new FormData(form).get('content') || '').trim();
    const contact = String(new FormData(form).get('contact') || '').trim();

    if (!content || [...content].length > MAX_CONTENT) {
      status.textContent = messages.errorContent || 'Please enter feedback (max 2000 characters).';
      status.classList.add('is-error');
      status.hidden = false;
      return;
    }
    if (!isValidContact(contact)) {
      status.textContent = messages.errorContact || 'Use a phone number or email.';
      status.classList.add('is-error');
      status.hidden = false;
      return;
    }
    if (!appName) {
      status.textContent = messages.errorGeneric || 'Something went wrong. Please try again.';
      status.classList.add('is-error');
      status.hidden = false;
      return;
    }

    const idleLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = messages.sending || 'Sending…';

    try {
      await submitFeedback({ apiUrl, appName, content, contact });
      form.reset();
      status.textContent = messages.success || 'Thanks — we received your feedback.';
      status.classList.add('is-success');
      status.hidden = false;
    } catch (err) {
      const apiMsg =
        err instanceof Error && err.name === 'FeedbackApiError' ? err.message : undefined;
      status.textContent = mapApiError(apiMsg, messages);
      status.classList.add('is-error');
      status.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = idleLabel ?? messages.submit ?? 'Submit';
    }
  });
}

export function initFeedbackForms() {
  document.querySelectorAll<HTMLElement>('[data-feedback-root]').forEach(bindForm);
}

if (typeof document !== 'undefined') {
  initFeedbackForms();
  document.addEventListener('astro:page-load', initFeedbackForms);
}
