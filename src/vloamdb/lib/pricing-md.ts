import type { Locale } from '../i18n/config';
import { localePath } from '../i18n/ui';
import { TRUST_OPERATOR } from '../../shared/trust-operator';

/**
 * Structured pricing for AI agents (llmstxt / buyer agents).
 * Keep in sync with homepage #pricing and Terms refund window.
 */
export function renderPricingMarkdown(lang: Locale = 'en'): string {
  const home = `https://vloam.com${localePath(lang)}`;
  const pricingAnchor = `${home}#pricing`;
  const terms = lang === 'en' ? 'https://vloam.com/terms/' : `https://vloam.com/${lang}/terms/`;
  const privacy = lang === 'en' ? 'https://vloam.com/privacy/' : `https://vloam.com/${lang}/privacy/`;
  const refundDays = TRUST_OPERATOR.refundWindowDays;
  const copy = COPY[lang] ?? COPY.en;

  return `# ${copy.title}

${copy.intro}

## ${copy.trialHeading}

- ${copy.trialPrice}
- ${copy.trialLimits}
- ${copy.trialFeatures}

## ${copy.buyoutHeading}

- ${copy.buyoutPrice}
- ${copy.buyoutBilling}
- ${copy.buyoutLimits}
- ${copy.buyoutFeatures}

## ${copy.laterHeading}

- ${copy.laterPrice}
- ${copy.laterNote}

## ${copy.includesHeading}

${copy.includes.map((line) => `- ${line}`).join('\n')}

## ${copy.refundHeading}

${copy.refundBody.replace('{{days}}', String(refundDays))}

## ${copy.linksHeading}

- [${copy.linkPricing}](${pricingAnchor})
- [${copy.linkHome}](${home})
- [${copy.linkTerms}](${terms})
- [${copy.linkPrivacy}](${privacy})

${copy.updated}
`;
}

type PricingCopy = {
  title: string;
  intro: string;
  trialHeading: string;
  trialPrice: string;
  trialLimits: string;
  trialFeatures: string;
  buyoutHeading: string;
  buyoutPrice: string;
  buyoutBilling: string;
  buyoutLimits: string;
  buyoutFeatures: string;
  laterHeading: string;
  laterPrice: string;
  laterNote: string;
  includesHeading: string;
  includes: string[];
  refundHeading: string;
  refundBody: string;
  linksHeading: string;
  linkPricing: string;
  linkHome: string;
  linkTerms: string;
  linkPrivacy: string;
  updated: string;
};

const COPY: Record<Locale, PricingCopy> = {
  en: {
    title: 'Pricing — VloamDb',
    intro:
      'VloamDb is a desktop MySQL client for macOS and Windows. Browse free without signing in; sign in to run SQL or WHERE for a 15-day trial, then an optional one-time unlock.',
    trialHeading: 'Free browse + trial',
    trialPrice: 'Browse: $0 (no sign-in) · Trial: $0 after sign-in',
    trialLimits: 'Browse: connect, open tables, view results anytime · Trial: 15 days to run SQL and WHERE filters after sign-in',
    trialFeatures: 'Trial unlocks: SQL console execute + WHERE run (browse stays free forever for everyone)',
    buyoutHeading: 'One-time unlock (current)',
    buyoutPrice: 'Price: $4.99 USD one-time',
    buyoutBilling: 'Billing: Card checkout (Waffo Pancake) or regional options when shown; unlock binds to the checkout email',
    buyoutLimits: 'Limits: Long-term use on your signed-in account — not a recurring subscription',
    buyoutFeatures: 'Features: Keep running SQL and WHERE after the trial ends',
    laterHeading: 'Later (planned)',
    laterPrice: 'Price: Subscription planned (not active yet)',
    laterNote: 'One-time unlock remains available until we switch; see the homepage Pricing section for the live path.',
    includesHeading: 'What you get',
    includes: [
      'MySQL-only desktop client for macOS (.dmg) and Windows (.exe)',
      'Double-Shift table search, starred databases, SQL console, results grid',
      'Production color tags and optional read-only mode',
      'Local-first by default — connections, SQL, and results stay on your device',
      'Sign-in only checks account and plan; it does not sync your database data',
    ],
    refundHeading: 'Refunds',
    refundBody:
      'Unused license refunds within {{days}} days are described in the Terms. Contact support via the site feedback form or the email listed on About.',
    linksHeading: 'Links',
    linkPricing: 'Pricing on the homepage',
    linkHome: 'VloamDb home',
    linkTerms: 'Terms of service',
    linkPrivacy: 'Privacy policy',
    updated: 'Last updated: 2026-10-24',
  },
  zh: {
    title: '价格 — VloamDb',
    intro:
      'VloamDb 是面向 macOS / Windows 的桌面 MySQL 客户端。开表浏览可不登录；执行 SQL 或 WHERE 时登录试用 15 天，再可选一次性解锁。',
    trialHeading: '免费浏览 + 试用',
    trialPrice: '浏览：$0（无需登录）· 试用：登录后 $0',
    trialLimits: '浏览：随时连接、开表、看结果 · 试用：登录后 15 天可执行 SQL 与 WHERE「运行」',
    trialFeatures: '试用解锁：SQL 控制台执行 + WHERE 运行（浏览对所有人始终免费）',
    buyoutHeading: '一次性解锁（当前）',
    buyoutPrice: '价格：$4.99 美元一次性',
    buyoutBilling: '支付：银行卡结账（Waffo Pancake）或页面展示的区域方式；解锁绑定结账邮箱',
    buyoutLimits: '范围：登录账号长期使用——不是自动续费订阅',
    buyoutFeatures: '功能：试用结束后继续执行 SQL 与 WHERE',
    laterHeading: '后续（计划）',
    laterPrice: '价格：计划改为订阅（尚未生效）',
    laterNote: '切换前仍可一次性解锁；以首页定价区当前说明为准。',
    includesHeading: '包含什么',
    includes: [
      '仅 MySQL 的桌面客户端：macOS (.dmg) / Windows (.exe)',
      '双击 Shift 搜表、收藏库、SQL 控制台、结果表',
      '生产库颜色标记与可选只读',
      '默认本地优先——连接、SQL 与结果留在本机',
      '登录只校验账号与权益，不同步你的数据库数据',
    ],
    refundHeading: '退款',
    refundBody: '未使用许可在 {{days}} 天内的退款规则见服务条款。可通过站点反馈表或关于页邮箱联系支持。',
    linksHeading: '链接',
    linkPricing: '首页定价',
    linkHome: 'VloamDb 首页',
    linkTerms: '服务条款',
    linkPrivacy: '隐私政策',
    updated: '最近更新：2026-10-24',
  },
  es: {
    title: 'Precios — VloamDb',
    intro:
      'VloamDb es un cliente MySQL de escritorio para macOS y Windows. Precios simples: prueba completa tras iniciar sesión y un desbloqueo opcional de pago único.',
    trialHeading: 'Prueba',
    trialPrice: 'Precio: $0',
    trialLimits: 'Duración: 15 días de acceso completo tras iniciar sesión',
    trialFeatures: 'Funciones: producto completo (conexiones, SQL, resultados, importar/exportar)',
    buyoutHeading: 'Desbloqueo único (actual)',
    buyoutPrice: 'Precio: 4,99 USD pago único',
    buyoutBilling: 'Facturación: tarjeta (Waffo Pancake) u opciones regionales; el desbloqueo se vincula al email del checkout',
    buyoutLimits: 'Límites: uso a largo plazo en tu cuenta — no es una suscripción recurrente',
    buyoutFeatures: 'Funciones: las mismas que la prueba, desbloqueadas tras el pago',
    laterHeading: 'Más adelante (previsto)',
    laterPrice: 'Precio: suscripción prevista (aún no activa)',
    laterNote: 'El desbloqueo único sigue disponible hasta el cambio; ver Precios en la portada.',
    includesHeading: 'Qué incluye',
    includes: [
      'Cliente de escritorio solo MySQL para macOS (.dmg) y Windows (.exe)',
      'Búsqueda de tablas con doble Shift, bases favoritas, consola SQL, cuadrícula',
      'Etiquetas de color en producción y modo solo lectura opcional',
      'Local por defecto: conexiones, SQL y resultados en tu dispositivo',
      'El inicio de sesión solo comprueba el desbloqueo; no sincroniza tus datos',
    ],
    refundHeading: 'Reembolsos',
    refundBody:
      'Los reembolsos de licencia no usada en {{days}} días se describen en los Términos. Contacto: formulario del sitio o email en Acerca de.',
    linksHeading: 'Enlaces',
    linkPricing: 'Precios en la portada',
    linkHome: 'Inicio VloamDb',
    linkTerms: 'Términos',
    linkPrivacy: 'Privacidad',
    updated: 'Última actualización: 2026-09-27',
  },
  fr: {
    title: 'Tarifs — VloamDb',
    intro:
      'VloamDb est un client MySQL de bureau pour macOS et Windows. Tarification simple : essai complet après connexion, puis déblocage optionnel en paiement unique.',
    trialHeading: 'Essai',
    trialPrice: 'Prix : 0 $',
    trialLimits: 'Durée : 15 jours d’accès complet après connexion',
    trialFeatures: 'Fonctionnalités : produit complet (connexions, SQL, résultats, import/export)',
    buyoutHeading: 'Déblocage unique (actuel)',
    buyoutPrice: 'Prix : 4,99 USD en une fois',
    buyoutBilling: 'Paiement : carte (Waffo Pancake) ou options régionales ; le déblocage est lié à l’e-mail du checkout',
    buyoutLimits: 'Limites : usage long terme sur votre compte — pas d’abonnement récurrent',
    buyoutFeatures: 'Fonctionnalités : identiques à l’essai, débloquées après paiement',
    laterHeading: 'Plus tard (prévu)',
    laterPrice: 'Prix : abonnement prévu (pas encore actif)',
    laterNote: 'Le déblocage unique reste disponible jusqu’au changement ; voir Tarifs sur l’accueil.',
    includesHeading: 'Ce qui est inclus',
    includes: [
      'Client bureau MySQL uniquement pour macOS (.dmg) et Windows (.exe)',
      'Recherche de tables Double-Shift, bases favorites, console SQL, grille',
      'Pastilles couleur production et lecture seule optionnelle',
      'Local par défaut : connexions, SQL et résultats sur votre appareil',
      'La connexion vérifie seulement le déblocage ; pas de sync des données',
    ],
    refundHeading: 'Remboursements',
    refundBody:
      'Les remboursements de licence non utilisée sous {{days}} jours sont décrits dans les Conditions. Contact : formulaire du site ou e-mail À propos.',
    linksHeading: 'Liens',
    linkPricing: 'Tarifs sur l’accueil',
    linkHome: 'Accueil VloamDb',
    linkTerms: 'Conditions',
    linkPrivacy: 'Confidentialité',
    updated: 'Dernière mise à jour : 2026-09-27',
  },
  de: {
    title: 'Preise — VloamDb',
    intro:
      'VloamDb ist ein Desktop-MySQL-Client für macOS und Windows. Einfache Preise: Volltest nach Anmeldung, danach optional einmaliges Freischalten.',
    trialHeading: 'Testversion',
    trialPrice: 'Preis: 0 $',
    trialLimits: 'Dauer: 15 Tage Vollzugriff nach Anmeldung',
    trialFeatures: 'Funktionen: volles Produkt (Verbindungen, SQL, Ergebnisse, Import/Export)',
    buyoutHeading: 'Einmaliges Freischalten (aktuell)',
    buyoutPrice: 'Preis: 4,99 USD einmalig',
    buyoutBilling: 'Zahlung: Karte (Waffo Pancake) oder regionale Optionen; Freischaltung an Checkout-E-Mail gebunden',
    buyoutLimits: 'Grenzen: langfristige Nutzung mit Ihrem Konto — kein Abo',
    buyoutFeatures: 'Funktionen: wie Test, nach Zahlung freigeschaltet',
    laterHeading: 'Später (geplant)',
    laterPrice: 'Preis: Abo geplant (noch nicht aktiv)',
    laterNote: 'Einmaliges Freischalten bleibt bis zum Wechsel verfügbar; siehe Preise auf der Startseite.',
    includesHeading: 'Enthalten',
    includes: [
      'MySQL-only Desktop-Client für macOS (.dmg) und Windows (.exe)',
      'Doppel-Shift-Tabellensuche, markierte DBs, SQL-Konsole, Ergebnisraster',
      'Produktions-Farbmarkierung und optionaler Nur-Lesen-Modus',
      'Standard lokal: Verbindungen, SQL und Ergebnisse auf dem Gerät',
      'Anmeldung prüft nur Freischaltung; keine Sync Ihrer DB-Daten',
    ],
    refundHeading: 'Erstattungen',
    refundBody:
      'Erstattungen ungenutzter Lizenzen innerhalb von {{days}} Tagen stehen in den Nutzungsbedingungen. Kontakt: Feedback-Formular oder E-Mail unter Über.',
    linksHeading: 'Links',
    linkPricing: 'Preise auf der Startseite',
    linkHome: 'VloamDb-Startseite',
    linkTerms: 'Nutzungsbedingungen',
    linkPrivacy: 'Datenschutz',
    updated: 'Zuletzt aktualisiert: 2026-09-27',
  },
  pt: {
    title: 'Preços — VloamDb',
    intro:
      'VloamDb é um cliente MySQL para desktop em macOS e Windows. Preços simples: teste completo após iniciar sessão e desbloqueio opcional único.',
    trialHeading: 'Teste',
    trialPrice: 'Preço: $0',
    trialLimits: 'Duração: 15 dias de acesso completo após iniciar sessão',
    trialFeatures: 'Funções: produto completo (ligações, SQL, resultados, importar/exportar)',
    buyoutHeading: 'Desbloqueio único (atual)',
    buyoutPrice: 'Preço: 4,99 USD pagamento único',
    buyoutBilling: 'Pagamento: cartão (Waffo Pancake) ou opções regionais; o desbloqueio liga-se ao email do checkout',
    buyoutLimits: 'Limites: uso a longo prazo na sua conta — não é subscrição recorrente',
    buyoutFeatures: 'Funções: iguais ao teste, desbloqueadas após pagamento',
    laterHeading: 'Mais tarde (planeado)',
    laterPrice: 'Preço: subscrição planeada (ainda não ativa)',
    laterNote: 'O desbloqueio único continua disponível até à mudança; ver Preços na página inicial.',
    includesHeading: 'O que inclui',
    includes: [
      'Cliente desktop só MySQL para macOS (.dmg) e Windows (.exe)',
      'Pesquisa de tabelas com duplo Shift, bases favoritas, consola SQL, grelha',
      'Etiquetas de cor em produção e modo só de leitura opcional',
      'Local por predefinição: ligações, SQL e resultados no dispositivo',
      'O início de sessão só verifica o desbloqueio; não sincroniza os seus dados',
    ],
    refundHeading: 'Reembolsos',
    refundBody:
      'Reembolsos de licença não usada em {{days}} dias estão nos Termos. Contacto: formulário do site ou email em Sobre.',
    linksHeading: 'Ligações',
    linkPricing: 'Preços na página inicial',
    linkHome: 'Início VloamDb',
    linkTerms: 'Termos',
    linkPrivacy: 'Privacidade',
    updated: 'Última atualização: 2026-09-27',
  },
  it: {
    title: 'Prezzi — VloamDb',
    intro:
      'VloamDb è un client MySQL desktop per macOS e Windows. Prezzi semplici: prova completa dopo l’accesso e sblocco opzionale una tantum.',
    trialHeading: 'Prova',
    trialPrice: 'Prezzo: $0',
    trialLimits: 'Durata: 15 giorni di accesso completo dopo l’accesso',
    trialFeatures: 'Funzioni: prodotto completo (connessioni, SQL, risultati, import/export)',
    buyoutHeading: 'Sblocco unico (attuale)',
    buyoutPrice: 'Prezzo: 4,99 USD una tantum',
    buyoutBilling: 'Pagamento: carta (Waffo Pancake) o opzioni regionali; lo sblocco è legato all’email del checkout',
    buyoutLimits: 'Limiti: uso a lungo termine sul tuo account — non un abbonamento ricorrente',
    buyoutFeatures: 'Funzioni: come la prova, sbloccate dopo il pagamento',
    laterHeading: 'Più avanti (previsto)',
    laterPrice: 'Prezzo: abbonamento previsto (non ancora attivo)',
    laterNote: 'Lo sblocco unico resta disponibile fino al cambio; vedi Prezzi in home.',
    includesHeading: 'Cosa include',
    includes: [
      'Client desktop solo MySQL per macOS (.dmg) e Windows (.exe)',
      'Ricerca tabelle doppio Shift, database preferiti, console SQL, griglia',
      'Etichette colore in produzione e modalità sola lettura opzionale',
      'Locale di default: connessioni, SQL e risultati sul dispositivo',
      'L’accesso verifica solo lo sblocco; non sincronizza i tuoi dati',
    ],
    refundHeading: 'Rimborsi',
    refundBody:
      'I rimborsi per licenza non usata entro {{days}} giorni sono nei Termini. Contatto: modulo del sito o email in Informazioni.',
    linksHeading: 'Link',
    linkPricing: 'Prezzi in home',
    linkHome: 'Home VloamDb',
    linkTerms: 'Termini',
    linkPrivacy: 'Privacy',
    updated: 'Ultimo aggiornamento: 2026-09-27',
  },
  nl: {
    title: 'Prijzen — VloamDb',
    intro:
      'VloamDb is een desktop MySQL-client voor macOS en Windows. Eenvoudige prijzen: volledige proef na aanmelden, daarna optioneel eenmalig ontgrendelen.',
    trialHeading: 'Proef',
    trialPrice: 'Prijs: $0',
    trialLimits: 'Duur: 15 dagen volledige toegang na aanmelden',
    trialFeatures: 'Functies: volledig product (verbindingen, SQL, resultaten, import/export)',
    buyoutHeading: 'Eenmalig ontgrendelen (huidig)',
    buyoutPrice: 'Prijs: $4,99 USD eenmalig',
    buyoutBilling: 'Betaling: kaart (Waffo Pancake) of regionale opties; unlock koppelt aan checkout-e-mail',
    buyoutLimits: 'Grenzen: langdurig gebruik op je account — geen terugkerend abonnement',
    buyoutFeatures: 'Functies: gelijk aan proef, ontgrendeld na betaling',
    laterHeading: 'Later (gepland)',
    laterPrice: 'Prijs: abonnement gepland (nog niet actief)',
    laterNote: 'Eenmalig ontgrendelen blijft beschikbaar tot de switch; zie Prijzen op de homepage.',
    includesHeading: 'Wat je krijgt',
    includes: [
      'Alleen-MySQL desktopclient voor macOS (.dmg) en Windows (.exe)',
      'Dubbel-Shift-tabelzoeken, favoriete DB’s, SQL-console, resultatenraster',
      'Productiekleurtags en optionele alleen-lezen-modus',
      'Standaard lokaal: verbindingen, SQL en resultaten op je apparaat',
      'Aanmelden controleert alleen unlock; synchroniseert je data niet',
    ],
    refundHeading: 'Terugbetalingen',
    refundBody:
      'Terugbetalingen van ongebruikte licenties binnen {{days}} dagen staan in de Voorwaarden. Contact: feedbackformulier of e-mail op Over.',
    linksHeading: 'Links',
    linkPricing: 'Prijzen op de homepage',
    linkHome: 'VloamDb-home',
    linkTerms: 'Voorwaarden',
    linkPrivacy: 'Privacy',
    updated: 'Laatst bijgewerkt: 2026-09-27',
  },
  pl: {
    title: 'Cennik — VloamDb',
    intro:
      'VloamDb to desktopowy klient MySQL na macOS i Windows. Proste ceny: pełny okres próbny po zalogowaniu, potem opcjonalne jednorazowe odblokowanie.',
    trialHeading: 'Okres próbny',
    trialPrice: 'Cena: $0',
    trialLimits: 'Czas: 15 dni pełnego dostępu po zalogowaniu',
    trialFeatures: 'Funkcje: pełny produkt (połączenia, SQL, wyniki, import/eksport)',
    buyoutHeading: 'Jednorazowe odblokowanie (obecne)',
    buyoutPrice: 'Cena: 4,99 USD jednorazowo',
    buyoutBilling: 'Płatność: karta (Waffo Pancake) lub opcje regionalne; odblokowanie wiąże się z e-mailem z checkoutu',
    buyoutLimits: 'Zakres: długoterminowe użycie na koncie — bez cyklicznej subskrypcji',
    buyoutFeatures: 'Funkcje: jak w okresie próbnym, odblokowane po płatności',
    laterHeading: 'Później (planowane)',
    laterPrice: 'Cena: planowana subskrypcja (jeszcze nieaktywna)',
    laterNote: 'Jednorazowe odblokowanie dostępne do zmiany; zobacz Cennik na stronie głównej.',
    includesHeading: 'Co dostajesz',
    includes: [
      'Klient desktopowy tylko MySQL na macOS (.dmg) i Windows (.exe)',
      'Wyszukiwanie tabel podwójnym Shift, ulubione bazy, konsola SQL, siatka',
      'Kolorowe tagi produkcji i opcjonalny tryb tylko do odczytu',
      'Domyślnie lokalnie: połączenia, SQL i wyniki na urządzeniu',
      'Logowanie sprawdza tylko odblokowanie; nie synchronizuje danych',
    ],
    refundHeading: 'Zwroty',
    refundBody:
      'Zwroty niewykorzystanej licencji w ciągu {{days}} dni opisuje Regulamin. Kontakt: formularz na stronie lub e-mail w O nas.',
    linksHeading: 'Linki',
    linkPricing: 'Cennik na stronie głównej',
    linkHome: 'Strona VloamDb',
    linkTerms: 'Regulamin',
    linkPrivacy: 'Prywatność',
    updated: 'Ostatnia aktualizacja: 2026-09-27',
  },
  ro: {
    title: 'Prețuri — VloamDb',
    intro:
      'VloamDb este un client MySQL desktop pentru macOS și Windows. Prețuri simple: probă completă după autentificare, apoi deblocare opțională unică.',
    trialHeading: 'Probă',
    trialPrice: 'Preț: $0',
    trialLimits: 'Durată: 15 zile acces complet după autentificare',
    trialFeatures: 'Funcții: produs complet (conexiuni, SQL, rezultate, import/export)',
    buyoutHeading: 'Deblocare unică (curent)',
    buyoutPrice: 'Preț: 4,99 USD o singură dată',
    buyoutBilling: 'Plată: card (Waffo Pancake) sau opțiuni regionale; deblocarea se leagă de e-mailul de checkout',
    buyoutLimits: 'Limite: utilizare pe termen lung pe cont — nu abonament recurent',
    buyoutFeatures: 'Funcții: la fel ca proba, deblocate după plată',
    laterHeading: 'Mai târziu (planificat)',
    laterPrice: 'Preț: abonament planificat (nu este activ încă)',
    laterNote: 'Deblocarea unică rămâne disponibilă până la schimbare; vezi Prețuri pe homepage.',
    includesHeading: 'Ce include',
    includes: [
      'Client desktop doar MySQL pentru macOS (.dmg) și Windows (.exe)',
      'Căutare tabele dublu Shift, baze favorite, consolă SQL, grilă',
      'Etichete de culoare în producție și mod opțional doar-citire',
      'Local implicit: conexiuni, SQL și rezultate pe dispozitiv',
      'Autentificarea verifică doar deblocarea; nu sincronizează datele',
    ],
    refundHeading: 'Rambursări',
    refundBody:
      'Rambursările pentru licență nefolosită în {{days}} zile sunt în Termeni. Contact: formularul site-ului sau e-mailul din Despre.',
    linksHeading: 'Linkuri',
    linkPricing: 'Prețuri pe homepage',
    linkHome: 'Acasă VloamDb',
    linkTerms: 'Termeni',
    linkPrivacy: 'Confidențialitate',
    updated: 'Ultima actualizare: 2026-09-27',
  },
};
