import type { TrustPageContent } from '../trust-types';
import {
  EU_LOCALES,
  baseCtx,
  fill,
  UPDATED,
  type EuLocale,
} from './eu-trust-context';
import { buildPrivacyEu } from './privacy-eu';
import { buildTermsEu } from './terms-eu';

export type { EuLocale } from './eu-trust-context';

export type EuTrustPack = {
  about: TrustPageContent;
  contact: TrustPageContent;
  privacy: TrustPageContent;
  terms: TrustPageContent;
};

function buildContact(locale: EuLocale): TrustPageContent {
  const meta = CONTACT_META[locale];
  const ctx = baseCtx(locale);
  return {
    title: meta.title,
    description: fill(meta.description, ctx),
    heading: meta.heading,
    updated: UPDATED,
    sections: meta.sections.map((s) => ({
      heading: s.h,
      body: fill(s.b, ctx),
    })),
  };
}

function buildAbout(locale: EuLocale): TrustPageContent {
  const meta = ABOUT_META[locale];
  const ctx = baseCtx(locale);
  return {
    title: meta.title,
    description: fill(meta.description, ctx),
    heading: meta.heading,
    updated: UPDATED,
    sections: meta.sections.map((s) => ({
      heading: s.h,
      body: fill(s.b, ctx),
    })),
  };
}

const ABOUT_META: Record<
  EuLocale,
  {
    title: string;
    description: string;
    heading: string;
    sections: { h: string; b: string }[];
  }
> = {
  es: {
    title: 'Acerca de VloamClip — producto, descarga y soporte',
    description:
      'Qué es {{product}}, plataformas compatibles, prueba y acceso de pago, y cómo obtener ayuda mediante el formulario del sitio.',
    heading: 'Acerca de VloamClip',
    sections: [
      {
        h: 'Producto',
        b: '{{product}} ofrece historial, favoritos y cola de pegado: copiar y pegar ligero, local y para el día a día.',
      },
      { h: 'Plataformas', b: 'Instaladores para macOS (.dmg) y Windows (.exe) enlazados desde la página de inicio.' },
      {
        h: 'Precios',
        b: 'Inicie sesión para una prueba completa de 15 días; luego un pago único de 5,99 $ para uso a largo plazo (sin suscripción con renovación automática). Pagos con tarjeta mediante Waffo Pancake; pueden aparecer otras opciones regionales. Consulte los Términos y la sección de precios.',
      },
      { h: 'Soporte', b: 'Use el formulario de la página de inicio o escriba a {{support}}.' },
    ],
  },
  fr: {
    title: 'À propos de VloamClip — produit, téléchargement, assistance',
    description:
      'Ce qu’est {{product}}, plateformes prises en charge, essai et accès payant, et comment obtenir de l’aide via le formulaire du site.',
    heading: 'À propos de VloamClip',
    sections: [
      {
        h: 'Produit',
        b: '{{product}} : historique, favoris et file de collage — copier-coller léger, local et pour le quotidien.',
      },
      { h: 'Plateformes', b: 'Installateurs macOS (.dmg) et Windows (.exe) accessibles depuis la page d’accueil.' },
      {
        h: 'Tarifs',
        b: 'Connectez-vous pour un essai complet de 15 jours, puis un déblocage unique à 5,99 $ pour un usage durable (sans abonnement à renouvellement automatique). Paiements par carte via Waffo Pancake ; d’autres options régionales peuvent apparaître. Voir les Conditions et la section tarifs.',
      },
      { h: 'Assistance', b: 'Utilisez le formulaire de la page d’accueil ou écrivez à {{support}}.' },
    ],
  },
  de: {
    title: 'Über VloamClip — Produkt, Download, Support',
    description:
      'Was {{product}} ist, unterstützte Plattformen, Test und kostenpflichtiger Zugang sowie Hilfe über das Feedback-Formular.',
    heading: 'Über VloamClip',
    sections: [
      {
        h: 'Produkt',
        b: '{{product}} bietet Verlauf, Favoriten und Einfügewarteschlange — leichtes, lokales Kopieren und Einfügen für den Alltag.',
      },
      { h: 'Plattformen', b: 'macOS (.dmg) und Windows (.exe) Installer sind von der Startseite verlinkt.' },
      {
        h: 'Preise',
        b: 'Anmelden für 15 Tage Vollversion; danach einmalig 5,99 $ für langfristige Nutzung (kein Auto-Abo). Kartenzahlung über Waffo Pancake; regionale Optionen können angezeigt werden. Siehe AGB und Preisbereich.',
      },
      { h: 'Support', b: 'Feedback-Formular auf der Startseite oder E-Mail an {{support}}.' },
    ],
  },
  pt: {
    title: 'Sobre o VloamClip — produto, transferência, suporte',
    description:
      'O que é o {{product}}, plataformas suportadas, teste e acesso pago e como obter ajuda pelo formulário do site.',
    heading: 'Sobre o VloamClip',
    sections: [
      {
        h: 'Produto',
        b: '{{product}}: histórico, favoritos e fila de colagem — copiar/colar leve, local e para o dia a dia.',
      },
      { h: 'Plataformas', b: 'Instaladores macOS (.dmg) e Windows (.exe) na página inicial.' },
      {
        h: 'Preços',
        b: 'Inicie sessão para teste completo de 15 dias; depois desbloqueio único de 5,99 $ para uso prolongado (sem subscrição automática). Cartões via Waffo Pancake; outras opções regionais podem aparecer. Ver Termos e secção de preços.',
      },
      { h: 'Suporte', b: 'Formulário na página inicial ou e-mail {{support}}.' },
    ],
  },
  it: {
    title: 'Informazioni su VloamClip — prodotto, download, supporto',
    description:
      'Cos’è {{product}}, piattaforme supportate, prova e accesso a pagamento e come ottenere aiuto tramite il modulo del sito.',
    heading: 'Informazioni su VloamClip',
    sections: [
      {
        h: 'Prodotto',
        b: '{{product}}: cronologia, preferiti e coda di incolla — copia-incolla leggero, locale e per l’uso quotidiano.',
      },
      { h: 'Piattaforme', b: 'Installer macOS (.dmg) e Windows (.exe) collegati dalla homepage.' },
      {
        h: 'Prezzi',
        b: 'Accedi per 15 giorni di prova completa; poi sblocco una tantum a 5,99 $ per uso a lungo termine (niente abbonamento con rinnovo automatico). Carte tramite Waffo Pancake; altre opzioni regionali possono comparire. Vedi Termini e sezione prezzi.',
      },
      { h: 'Supporto', b: 'Modulo in homepage o e-mail a {{support}}.' },
    ],
  },
  nl: {
    title: 'Over VloamClip — product, download, support',
    description:
      'Wat {{product}} is, ondersteunde platformen, proef en betaalde toegang, en hulp via het feedbackformulier.',
    heading: 'Over VloamClip',
    sections: [
      {
        h: 'Product',
        b: '{{product}}: geschiedenis, favorieten en plakwachtrij — lichtgewicht, lokaal kopiëren en plakken voor dagelijks werk.',
      },
      { h: 'Platformen', b: 'macOS (.dmg) en Windows (.exe) installers staan op de homepage.' },
      {
        h: 'Prijzen',
        b: 'Log in voor 15 dagen volledige proef; daarna eenmalig $ 5,99 voor langdurig gebruik (geen automatisch verlengend abonnement). Kaartbetalingen via Waffo Pancake; andere regionale opties kunnen verschijnen. Zie Voorwaarden en prijssectie.',
      },
      { h: 'Support', b: 'Feedbackformulier op de homepage of e-mail {{support}}.' },
    ],
  },
  pl: {
    title: 'O VloamClip — produkt, pobieranie, wsparcie',
    description:
      'Czym jest {{product}}, obsługiwane platformy, okres próbny i płatny dostęp oraz pomoc przez formularz na stronie.',
    heading: 'O VloamClip',
    sections: [
      {
        h: 'Produkt',
        b: '{{product}}: historia, ulubione i kolejka wklejania — lekki, lokalny schowek do codziennego kopiowania i wklejania.',
      },
      { h: 'Platformy', b: 'Instalatory macOS (.dmg) i Windows (.exe) na stronie głównej.' },
      {
        h: 'Ceny',
        b: 'Zaloguj się na 15-dniowy pełny okres próbny; potem jednorazowe odblokowanie za 5,99 $ na długoterminowe użytkowanie (bez subskrypcji z auto-odnowieniem). Karty przez Waffo Pancake; mogą pojawić się inne opcje regionalne. Zobacz Regulamin i sekcję cen.',
      },
      { h: 'Wsparcie', b: 'Formularz na stronie głównej lub e-mail {{support}}.' },
    ],
  },
  ro: {
    title: 'Despre VloamClip — produs, descărcare, suport',
    description:
      'Ce este {{product}}, platforme suportate, trial și acces plătit și cum obții ajutor prin formularul site-ului.',
    heading: 'Despre VloamClip',
    sections: [
      {
        h: 'Produs',
        b: '{{product}}: istoric, favorite și coadă de lipire — copiere/lipire ușoară, locală, pentru munca zilnică.',
      },
      { h: 'Platforme', b: 'Instalatori macOS (.dmg) și Windows (.exe) pe pagina principală.' },
      {
        h: 'Prețuri',
        b: 'Autentificare pentru trial complet 15 zile; apoi deblocare unică 5,99 $ pentru utilizare pe termen lung (fără abonament cu reînnoire automată). Plăți cu cardul prin Waffo Pancake; pot apărea opțiuni regionale. Vezi Termenii și secțiunea de prețuri.',
      },
      { h: 'Suport', b: 'Formular pe pagina principală sau e-mail {{support}}.' },
    ],
  },
};

const CONTACT_META: Record<
  EuLocale,
  {
    title: string;
    description: string;
    heading: string;
    sections: { h: string; b: string }[];
  }
> = {
  es: {
    title: 'Contacto de VloamClip — soporte, desbloqueo y comentarios',
    description:
      'Cómo contactar con {{product}}: correo de soporte, formulario web y ayuda con la prueba o el pago único en macOS y Windows.',
    heading: 'Contacto de VloamClip',
    sections: [
      {
        h: 'Correo de soporte',
        b: 'Para soporte diario, desbloqueo y facturación, escriba a {{support}}. Incluya su sistema operativo (macOS o Windows), versión de la app y pasos para reproducir el problema.',
      },
      {
        h: 'Formulario en la página de inicio',
        b: 'También puede enviar comentarios y datos de contacto desde la sección de comentarios en {{site}}.',
      },
      {
        h: 'Prueba y desbloqueo de pago',
        b: 'Inicie sesión para una prueba completa de 15 días; luego un pago único de 5,99 $ para uso a largo plazo. El correo usado en el pago es la cuenta desbloqueada.',
      },
      {
        h: 'Privacidad y términos',
        b: 'El contenido del portapapeles permanece en su dispositivo de forma predeterminada. Para solicitar la eliminación de datos de cuenta, escriba a {{support}}.',
      },
    ],
  },
  fr: {
    title: 'Contacter VloamClip — assistance, déblocage et retours',
    description:
      'Comment contacter {{product}} : e-mail d’assistance, formulaire du site et aide sur l’essai ou le déblocage unique macOS et Windows.',
    heading: 'Contacter VloamClip',
    sections: [
      {
        h: 'E-mail d’assistance',
        b: 'Pour l’assistance quotidienne, le déblocage et la facturation, écrivez à {{support}} en précisant votre système (macOS ou Windows) et la version de l’application.',
      },
      {
        h: 'Formulaire sur la page d’accueil',
        b: 'Vous pouvez aussi envoyer un message via la section retours sur {{site}}.',
      },
      {
        h: 'Essai et déblocage payant',
        b: 'Connectez-vous pour un essai complet de 15 jours, puis un paiement unique de 5,99 $ pour un usage durable. L’adresse saisie au paiement correspond au compte débloqué.',
      },
      {
        h: 'Confidentialité et conditions',
        b: 'Le contenu du presse-papiers reste sur votre appareil par défaut. Pour demander la suppression des données de compte, écrivez à {{support}}.',
      },
    ],
  },
  de: {
    title: 'VloamClip kontaktieren — Support, Freischaltung & Feedback',
    description:
      'So erreichen Sie {{product}}: Support-E-Mail, Website-Formular sowie Hilfe zu Testphase und Einmalkauf unter macOS und Windows.',
    heading: 'VloamClip kontaktieren',
    sections: [
      {
        h: 'Support-E-Mail',
        b: 'Für Fragen zu Support, Freischaltung und Abrechnung schreiben Sie an {{support}}. Geben Sie nach Möglichkeit Ihr Betriebssystem (macOS oder Windows) und die App-Version an.',
      },
      {
        h: 'Feedback-Formular auf der Startseite',
        b: 'Sie können auch über den Feedback-Bereich auf {{site}} eine Nachricht senden.',
      },
      {
        h: 'Testphase und Einmalkauf',
        b: 'Nach der Anmeldung erhalten Sie 15 Tage Vollversion; danach einmalig 5,99 $ für langfristige Nutzung. Die beim Checkout angegebene E-Mail-Adresse wird freigeschaltet.',
      },
      {
        h: 'Datenschutz und Bedingungen',
        b: 'Zwischenablage-Inhalte bleiben standardmäßig lokal auf Ihrem Gerät. Zur Löschung von Kontodaten schreiben Sie an {{support}}.',
      },
    ],
  },
  pt: {
    title: 'Contactar o VloamClip — suporte, desbloqueio e feedback',
    description:
      'Como contactar o {{product}}: e-mail de suporte, formulário do site e ajuda sobre o período de teste e desbloqueio único no macOS e Windows.',
    heading: 'Contactar o VloamClip',
    sections: [
      {
        h: 'E-mail de suporte',
        b: 'Para suporte diário, desbloqueio e faturação, envie um e-mail para {{support}} indicando o sistema operativo (macOS ou Windows) e a versão da aplicação.',
      },
      {
        h: 'Formulário na página inicial',
        b: 'Também pode enviar uma mensagem através da secção de feedback em {{site}}.',
      },
      {
        h: 'Teste e desbloqueio pago',
        b: 'Inicie sessão para 15 dias de teste completo; depois pagamento único de 5,99 $ para uso prolongado. O e-mail usado no pagamento fica desbloqueado.',
      },
      {
        h: 'Privacidade e termos',
        b: 'O conteúdo da área de transferência permanece no seu dispositivo por predefinição. Para eliminação de dados de conta, contacte {{support}}.',
      },
    ],
  },
  it: {
    title: 'Contatta VloamClip — supporto, sblocco e segnalazioni',
    description:
      'Come contattare {{product}}: e-mail di supporto, modulo sul sito e assistenza su prova gratuita e sblocco una tantum per macOS e Windows.',
    heading: 'Contatta VloamClip',
    sections: [
      {
        h: 'E-mail di supporto',
        b: 'Per supporto, sblocco e fatturazione scrivi a {{support}} indicando sistema operativo (macOS o Windows) e versione dell’app.',
      },
      {
        h: 'Modulo sulla homepage',
        b: 'Puoi anche inviare un messaggio tramite la sezione feedback su {{site}}.',
      },
      {
        h: 'Prova e sblocco a pagamento',
        b: 'Accedi per 15 giorni di prova completa; poi pagamento unico di 5,99 $ per uso a lungo termine. L’e-mail inserita al pagamento viene sbloccata.',
      },
      {
        h: 'Privacy e termini',
        b: 'Il contenuto degli appunti resta sul dispositivo per impostazione predefinita. Per richiedere la cancellazione dei dati dell’account scrivi a {{support}}.',
      },
    ],
  },
  nl: {
    title: 'Contact met VloamClip — support, ontgrendeling en feedback',
    description:
      'Zo neemt u contact op met {{product}}: support-e-mail, websiteformulier en hulp bij de proefperiode en eenmalige aankoop op macOS en Windows.',
    heading: 'Contact met VloamClip',
    sections: [
      {
        h: 'Support-e-mail',
        b: 'Voor dagelijkse support, ontgrendeling en facturatie mailt u naar {{support}} met uw besturingssysteem (macOS of Windows) en app-versie.',
      },
      {
        h: 'Feedbackformulier op de homepage',
        b: 'U kunt ook een bericht sturen via de feedbacksectie op {{site}}.',
      },
      {
        h: 'Proefperiode en eenmalige ontgrendeling',
        b: 'Log in voor 15 dagen volledige proef; daarna eenmalig $ 5,99 voor langdurig gebruik. Het e-mailadres bij het afrekenen wordt ontgrendeld.',
      },
      {
        h: 'Privacy en voorwaarden',
        b: 'Klembordinhoud blijft standaard lokaal op uw apparaat. Mail {{support}} voor verwijdering van accountgegevens.',
      },
    ],
  },
  pl: {
    title: 'Kontakt z VloamClip — wsparcie, odblokowanie i opinie',
    description:
      'Jak skontaktować się z {{product}}: e-mail wsparcia, formularz na stronie oraz pomoc dotycząca okresu próbnego i jednorazowego zakupu na macOS i Windows.',
    heading: 'Kontakt z VloamClip',
    sections: [
      {
        h: 'E-mail wsparcia',
        b: 'W sprawach wsparcia, odblokowania i płatności napisz na {{support}}, podając system (macOS lub Windows) oraz wersję aplikacji.',
      },
      {
        h: 'Formularz na stronie głównej',
        b: 'Możesz też wysłać wiadomość przez sekcję opinii na {{site}}.',
      },
      {
        h: 'Okres próbny i płatne odblokowanie',
        b: 'Zaloguj się na 15-dniowy pełny okres próbny; potem jednorazowa opłata 5,99 $ za długoterminowe użytkowanie. Adres e-mail z płatności zostaje odblokowany.',
      },
      {
        h: 'Prywatność i regulamin',
        b: 'Zawartość schowka domyślnie pozostaje na Twoim urządzeniu. Aby usunąć dane konta, napisz na {{support}}.',
      },
    ],
  },
  ro: {
    title: 'Contact VloamClip — suport, deblocare și feedback util',
    description:
      'Cum contactezi {{product}}: e-mail de suport, formularul de pe site și ajutor pentru perioada de probă și deblocarea unică pe macOS și Windows.',
    heading: 'Contact VloamClip',
    sections: [
      {
        h: 'E-mail de suport',
        b: 'Pentru suport, deblocare și facturare, scrie la {{support}} menționând sistemul de operare (macOS sau Windows) și versiunea aplicației.',
      },
      {
        h: 'Formular pe pagina principală',
        b: 'Poți trimite un mesaj și prin secțiunea de feedback de pe {{site}}.',
      },
      {
        h: 'Perioadă de probă și deblocare plătită',
        b: 'Autentifică-te pentru 15 zile de trial complet; apoi plată unică de 5,99 $ pentru utilizare pe termen lung. Adresa de e-mail de la plată este contul deblocat.',
      },
      {
        h: 'Confidențialitate și termeni',
        b: 'Conținutul clipboard-ului rămâne local pe dispozitivul tău în mod implicit. Pentru ștergerea datelor de cont, scrie la {{support}}.',
      },
    ],
  },
};

export const euTrustPages: Record<EuLocale, EuTrustPack> = Object.fromEntries(
  EU_LOCALES.map((locale) => [
    locale,
    {
      about: buildAbout(locale),
      contact: buildContact(locale),
      privacy: buildPrivacyEu(locale),
      terms: buildTermsEu(locale),
    },
  ]),
) as Record<EuLocale, EuTrustPack>;

export function hasEuTrust(locale: string, slug?: keyof EuTrustPack): boolean {
  if (!(locale in euTrustPages)) return false;
  if (!slug) return true;
  return Boolean(euTrustPages[locale as EuLocale]?.[slug]);
}
