import { TRUST_OPERATOR } from '../trust-operator';

export type EuLocale = 'es' | 'fr' | 'de' | 'pt' | 'it' | 'nl' | 'pl' | 'ro';

export const EU_LOCALES: EuLocale[] = ['es', 'fr', 'de', 'pt', 'it', 'nl', 'pl', 'ro'];

export const SITE = 'https://vloam.com';
export const UPDATED = '2026-08-28';
export const PRODUCT = 'VloamClip';

export type Ctx = Record<string, string | number>;

export function fill(template: string, ctx: Ctx): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(ctx[key] ?? ''));
}

export function urls(locale: EuLocale) {
  return {
    privacyUrl: `${SITE}/${locale}/clip/privacy/`,
    pricingUrl: `${SITE}/${locale}/clip/#pricing`,
  };
}

export const LOCALE_META: Record<
  EuLocale,
  { country: string; core: string; desc: string; entity: string; contact: string }
> = {
  es: {
    country: 'República Popular China',
    desc: 'un gestor de portapapeles de escritorio para macOS y Windows',
    core: 'conservar el historial del portapapeles, favoritos y una cola de pegado en su dispositivo',
    entity: 'un particular / autónomo que opera conforme a las leyes de {{country}}.',
    contact: `- Soporte general: {{support}}, o el formulario de comentarios de este sitio
- Facturación: {{billing}}
- Reembolsos: {{refunds}}
- Legal y privacidad: {{legal}} / {{privacy}}
- Seguridad: {{security}}`,
  },
  fr: {
    country: 'République populaire de Chine',
    desc: 'un gestionnaire de presse-papiers de bureau pour macOS et Windows',
    core: 'conserver l’historique du presse-papiers, les favoris et une file de collage sur leur appareil',
    entity: 'un particulier / travailleur indépendant opérant conformément aux lois de {{country}}.',
    contact: `- Assistance générale : {{support}}, ou le formulaire de retour sur ce site
- Facturation : {{billing}}
- Remboursements : {{refunds}}
- Juridique et confidentialité : {{legal}} / {{privacy}}
- Sécurité : {{security}}`,
  },
  de: {
    country: 'Volksrepublik China',
    desc: 'ein Desktop-Zwischenablage-Manager für macOS und Windows',
    core: 'Zwischenablaufverlauf, Favoriten und eine Einfügewarteschlange auf dem Gerät zu behalten',
    entity: 'eine Einzelperson / ein Einzelunternehmer, der nach den Gesetzen von {{country}} tätig ist.',
    contact: `- Allgemeiner Support: {{support}} oder das Feedback-Formular auf dieser Website
- Abrechnung: {{billing}}
- Erstattungen: {{refunds}}
- Recht & Datenschutz: {{legal}} / {{privacy}}
- Sicherheit: {{security}}`,
  },
  pt: {
    country: 'República Popular da China',
    desc: 'um gestor de área de transferência para desktop em macOS e Windows',
    core: 'manter histórico da área de transferência, favoritos e uma fila de colagem no dispositivo',
    entity: 'um indivíduo / trabalhador independente que opera ao abrigo das leis de {{country}}.',
    contact: `- Suporte geral: {{support}}, ou o formulário de feedback deste site
- Faturação: {{billing}}
- Reembolsos: {{refunds}}
- Jurídico e privacidade: {{legal}} / {{privacy}}
- Segurança: {{security}}`,
  },
  it: {
    country: 'Repubblica Popolare Cinese',
    desc: 'un gestore degli appunti desktop per macOS e Windows',
    core: 'conservare cronologia degli appunti, preferiti e una coda di incolla sul dispositivo',
    entity: 'un individuo / libero professionista che opera secondo le leggi di {{country}}.',
    contact: `- Assistenza generale: {{support}}, o il modulo feedback su questo sito
- Fatturazione: {{billing}}
- Rimborsi: {{refunds}}
- Legale e privacy: {{legal}} / {{privacy}}
- Sicurezza: {{security}}`,
  },
  nl: {
    country: 'Volksrepubliek China',
    desc: 'een desktop klembordbeheerder voor macOS en Windows',
    core: 'klembordgeschiedenis, favorieten en een plakwachtrij op het apparaat te bewaren',
    entity: 'een natuurlijke persoon / zelfstandige die opereert onder de wetten van {{country}}.',
    contact: `- Algemene support: {{support}}, of het feedbackformulier op deze site
- Facturatie: {{billing}}
- Terugbetalingen: {{refunds}}
- Juridisch & privacy: {{legal}} / {{privacy}}
- Beveiliging: {{security}}`,
  },
  pl: {
    country: 'Chińska Republika Ludowa',
    desc: 'desktopowy menedżer schowka dla macOS i Windows',
    core: 'przechowywać historię schowka, ulubione i kolejkę wklejania na urządzeniu',
    entity: 'osoba fizyczna / jednoosobowa działalność gospodarcza działająca zgodnie z prawem {{country}}.',
    contact: `- Wsparcie ogólne: {{support}} lub formularz opinii na tej stronie
- Rozliczenia: {{billing}}
- Zwroty: {{refunds}}
- Prawne i prywatność: {{legal}} / {{privacy}}
- Bezpieczeństwo: {{security}}`,
  },
  ro: {
    country: 'Republica Populară Chineză',
    desc: 'un manager de clipboard pentru desktop pe macOS și Windows',
    core: 'păstra istoricul clipboardului, favoritele și o coadă de lipire pe dispozitiv',
    entity: 'o persoană fizică / operator independent care acționează conform legilor {{country}}.',
    contact: `- Suport general: {{support}} sau formularul de feedback de pe acest site
- Facturare: {{billing}}
- Rambursări: {{refunds}}
- Juridic și confidențialitate: {{legal}} / {{privacy}}
- Securitate: {{security}}`,
  },
};

export function baseCtx(locale: EuLocale): Ctx {
  const o = TRUST_OPERATOR;
  const { privacyUrl, pricingUrl } = urls(locale);
  const meta = LOCALE_META[locale];
  const partial: Ctx = {
    legalName: o.legalName,
    country: meta.country,
    site: SITE,
    privacyUrl,
    pricingUrl,
    product: PRODUCT,
    core: meta.core,
    desc: meta.desc,
    support: o.emails.support,
    billing: o.emails.billing,
    refunds: o.emails.refunds,
    privacy: o.emails.privacy,
    legal: o.emails.legal,
    security: o.emails.security,
    minAge: o.minAge,
    accountRetentionDays: o.accountRetentionDays,
    changeNoticeDays: o.changeNoticeDays,
    privacyChangeNoticeDays: o.privacyChangeNoticeDays,
    rightsResponseDays: o.rightsResponseDays,
    breachNoticeHours: o.breachNoticeHours,
    refundWindowDays: o.refundWindowDays,
    liabilityLookbackMonths: o.liabilityLookbackMonths,
    feedbackRetentionYears: o.feedbackRetentionYears,
    transactionRetentionYears: o.transactionRetentionYears,
    securityLogRetentionMonths: o.securityLogRetentionMonths,
    updated: UPDATED,
  };
  return {
    ...partial,
    entity: fill(meta.entity, partial),
    contact: fill(meta.contact, partial),
  };
}
