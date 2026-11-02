import type { ContentPageData } from '../../../shared/content/types';

const PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

const PEER_LABELS: Record<(typeof PEER_SLUGS)[number], string> = {
  paste: 'Paste-alternatief',
  ditto: 'Ditto-alternatief',
  'system-clipboard': 'vs systeemklembord',
  clipclip: 'ClipClip-alternatief',
  copyq: 'CopyQ-alternatief',
};

function peerLinks(exclude: string) {
  return PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/nl/alternatives/${slug}/`,
    label: PEER_LABELS[slug],
  }));
}

function featureRelated(items: Array<{ slug: string; label: string }>) {
  return items.map((item) => ({
    href: `/nl/features/${item.slug}/`,
    label: item.label,
  }));
}

const F = {
  queue: { slug: 'paste-queue', label: 'Plakwachtrij' },
  history: { slug: 'clipboard-history', label: 'Klembordgeschiedenis' },
  favorites: { slug: 'favorites', label: 'Favorieten' },
  shortcuts: { slug: 'shortcuts', label: 'Sneltoetsen en platte tekst' },
  preview: { slug: 'content-preview', label: 'Inhoudsvoorbeeld' },
  privacy: { slug: 'privacy', label: 'Privacy en uitsluitingen' },
  tray: { slug: 'tray-and-window', label: 'Menubalk en altijd vooraan' },
} as const;

export const nlPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Plakwachtrij — veel kopiëren, op volgorde plakken | VloamClip',
    description:
      'Plakwachtrij op macOS en Windows: automatisch in wachtrij bij kopiëren, FIFO of LIFO, slepen om te sorteren, ⌘V/Ctrl+V plakt volgende, vorige plakken, auto-stop bij lege wachtrij.',
    kicker: 'PLAKWACHTRIJ',
    h1: 'Bulk kopiëren. Op volgorde plakken.',
    lead: 'Zet wachtrijmodus aan en elke kopie komt op de stapel. In de doel-app druk je steeds ⌘V / Ctrl+V. Of plak het laatste item nog eens zonder de wachtrij te wijzigen.',
    sections: [
      {
        heading: 'Gemaakt voor herhaald plakken',
        body: 'Supportantwoorden, spreadsheets en checklists volgen hetzelfde patroon. Verzamel snippets en plak ze op volgorde—zonder terug te springen naar de bron.',
        bullets: [
          'FIFO- of LIFO-plakvolgorde',
          'Kopieën gaan in de wachtrij zolang de modus aan staat',
          'Sleep om te sorteren; op prullenbak slepen om te verwijderen',
          '«Volgende»-markering plus footerhint voor ⌘V / Ctrl+V',
        ],
      },
      {
        heading: 'Plakken met respect voor het toetsenbord',
        body: 'Zolang de wachtrij items heeft, plakt de systeem-plaksneltoets de volgende. Is de wachtrij leeg, verlaat VloamClip de modus zodat je per ongeluk het laatste clip niet opnieuw plakt.',
        bullets: [
          'Opeenvolgende dubbele kopieën overslaan (optioneel)',
          'Een toast bij de cursor toont index + voorbeeld',
          'Vorige plakken (⌥⇧V / Ctrl+Shift+B) herhaalt het laatste item',
          'Toevoegen vanuit Geschiedenis via rechtsklik of →',
        ],
      },
    ],
    faq: [
      {
        q: 'Vervangt wachtrijmodus normaal plakken?',
        a: 'Alleen zolang de wachtrij aan staat en niet leeg is. Na het laatste item keert normaal plakken terug.',
      },
      {
        q: 'Kan ik hetzelfde wachtrij-item twee keer plakken?',
        a: 'Ja. Gebruik Vorige plakken om het laatste item opnieuw te plakken zonder de volgende te nemen.',
      },
    ],
    related: featureRelated([F.history, F.favorites, F.shortcuts, F.preview]),
  },

  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Doorzoekbare klembordgeschiedenis (FTS5) | VloamClip',
    description:
      'Lokale klembordgeschiedenis op macOS en Windows: full-text zoeken, klik om te kopiëren, dubbelklik om te plakken, duidelijke tijden, limieten en vloeiende lange lijsten.',
    kicker: 'GESCHIEDENIS',
    h1: 'Zoek wat je kopieerde—niet alleen het laatste item.',
    lead: 'VloamClip bewaart tekst die je op Mac of PC kopieert. Zoek, bekijk, kopieer of plak—zonder het vorige clip te verliezen bij elke nieuwe kopie.',
    sections: [
      {
        heading: 'Als «wat kopieerde ik?» dagelijks voorkomt',
        body: 'Links, tokens, SQL en klant-ID’s verdwijnen uit het systeemklembord zodra je opnieuw kopieert. Zoeken in geschiedenis haalt ze terug.',
        bullets: [
          'Full-text zoeken terwijl je typt',
          'Enkele klik kopieert; dubbelklik plakt in de voorgrond-app',
          '↑/↓ selecteren · Enter kopieert · ⌘/Ctrl+Enter plakt · Spatie voorbeeld',
          'Rechtsklik: favoriet, in wachtrij, verwijderen',
        ],
      },
      {
        heading: 'Geschiedenis die scanbaar blijft',
        body: 'Lange lijsten blijven vloeiend. Tijden vormen een eenvoudige tijdlijn—vandaag als HH:mm, eerder als MM-DD.',
        bullets: [
          'Geschiedenislimiet instelbaar (standaard 500)',
          'Optionele max. grootte per clip (standaard 4 MB)',
          'Dezelfde tekst werkt één rij bij i.p.v. eindeloze duplicaten',
          'Gevoelige clips kunnen een badge tonen',
        ],
      },
    ],
    faq: [
      {
        q: 'Wordt geschiedenis geüpload?',
        a: 'Nee. Clips blijven in een lokale database op je computer.',
      },
      {
        q: 'En enorme plaks?',
        a: 'Je kunt te grote clips overslaan. JSON-import stopt bij 20 MiB.',
      },
    ],
    related: featureRelated([F.favorites, F.queue, F.preview, F.privacy]),
  },

  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favorieten — hergebruik frequente clips | VloamClip',
    description:
      'Pin ticketantwoorden, SSH-hosts, factuurkoppen en dagelijkse snippets in Favorieten. Zelfde klik/dubbelklik-flow als geschiedenis, op macOS en Windows.',
    kicker: 'FAVORIETEN',
    h1: 'Wat je het meest plakt, op één tab.',
    lead: 'Voeg clips die je de hele dag hergebruikt toe aan Favorieten. Ze blijven staan als oude geschiedenis wordt opgeschoond.',
    sections: [
      {
        heading: 'Voor regels die je elke dag plakt',
        body: 'Supportantwoorden, hostadressen en handtekeningen horen niet in luidruchtige geschiedenis. Favorieten krijgen een eigen tab.',
        bullets: [
          'Toevoegen of verwijderen via rechtsklik in geschiedenis',
          'Zelfde klik-kopiëren / dubbelklik-plakken',
          'Overleeft normale geschiedenisopschoning (behalve alles wissen)',
          'Optioneel: naar boven bij opnieuw plakken',
        ],
      },
    ],
    faq: [
      {
        q: 'Worden favorieten naar de cloud gesynchroniseerd?',
        a: 'Nee. Ze staan in dezelfde lokale database als geschiedenis.',
      },
    ],
    related: featureRelated([F.history, F.queue, F.privacy]),
  },

  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Globale sneltoetsen en platte-tekst plakken | VloamClip',
    description:
      'Pas paneel, platte tekst, vorige plakken, wachtrij en optionele Win+V-overname aan. Standaardwaarden vermijden macOS Finder-conflict ⌘⌥V.',
    kicker: 'SNELTOETSEN',
    h1: 'Klembordacties, eerst het toetsenbord.',
    lead: 'Open het paneel, plak platte tekst of het laatste wachtrij-item opnieuw—zonder muis. Wijzig elke sneltoets in Instellingen.',
    sections: [
      {
        heading: 'Standaarden die bij echte apps passen',
        body: 'VloamClip levert sneltoetsen die veel OS-conflicten vermijden en toch bekend aanvoelen.',
        bullets: [
          'Paneel tonen / verbergen — Alt+C (of dubbel Alt / Ctrl)',
          'Plakken als platte tekst — ⌘⇧V / Ctrl+Shift+V (strip RTF)',
          'Vorige wachtrij-item — ⌥⇧V op Mac / Ctrl+Shift+B op Windows',
          'Wachtrij volgende — ⌘V / Ctrl+V met actieve wachtrij',
        ],
      },
      {
        heading: 'Windows-extra’s',
        body: 'Je kunt Win+V overnemen zodat VloamClip opent i.p.v. systeemgeschiedenis. Plak je in admin-vensters, start VloamClip met dezelfde rechten.',
        bullets: [
          'Win+V-overname standaard uit—zet aan als je wilt',
          'Tijdens opnemen pauzeren globale sneltoetsen',
          'Conflictcontrole tegen dubbel belegde toetsen',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom geen ⌘⌥V voor vorige plakken op Mac?',
        a: 'Finder gebruikt ⌘⌥V («Verplaats item hier»). VloamClip gebruikt ⌥⇧V zodat de sneltoets echt werkt.',
      },
    ],
    related: featureRelated([F.queue, F.tray, F.history]),
  },

  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Klembordvoorbeeld — hover of Spatie | VloamClip',
    description:
      'Bekijk lange clips naast het paneel met Spatie (standaard) of hoververtraging—EcoPaste-stijl, zonder eerst te plakken. macOS en Windows.',
    kicker: 'VOORBEELD',
    h1: 'Lees de volledige clip voordat je plakt.',
    lead: 'Lange JSON, e-mails en logs zijn moeilijk te beoordelen uit één regel. Houd Spatie—of zet hover aan—voor een zijvoorbeeld.',
    sections: [
      {
        heading: 'Voorbeeld zonder eerst plakken',
        body: 'Controleer of je het juiste token of alinea hebt. Klik of dubbelklik wanneer je klaar bent.',
        bullets: [
          'Spatie-voorbeeld standaard aan',
          'Optioneel hovervoorbeeld 300 / 500 / 1000 ms',
          'Scrollbaar voorbeeld naast hoofdvenster',
          'Werkt vanuit Geschiedenis, Favorieten en Wachtrij',
        ],
      },
    ],
    related: featureRelated([F.history, F.queue, F.favorites]),
  },

  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Klembordprivacy — lokaal en uitsluitingen | VloamClip',
    description:
      'Local-first klembordbeheer: sla wachtwoordmanager-geheimen over, sluit apps uit, maskeer in lijst, bewaar of wis geschiedenis, JSON import/export (max 20 MiB).',
    kicker: 'PRIVACY',
    h1: 'Je clips blijven op je machine.',
    lead: 'Geschiedenis staat in een lokale database. Inloggen controleert alleen accountontgrendeling—klembordtekst wordt niet geüpload.',
    sections: [
      {
        heading: 'Sla over wat nooit gelogd mag worden',
        body: 'Wachtwoordmanagers en geheimachtige strings kunnen gefilterd worden vóór geschiedenis.',
        bullets: [
          'Verberg klembordtypes van wachtwoordmanagers (Mac & Windows)',
          'Optionele detectie van tokens en soortgelijke geheimen',
          'Verberg gevoelige items in lijst; kopiëren/plakken gebruikt volledige tekst',
          'Sluit apps uit via Bundle ID (Mac) of pad (Windows)',
        ],
      },
      {
        heading: 'Bewaar of wis op jouw manier',
        body: 'Geschiedenis voor altijd, of auto-wis oudere niet-favorieten. Exporteer JSON voor backup; import heeft harde limiet.',
        bullets: [
          'Voor altijd, of auto-wis na 24u / 7d / 30d',
          'Optioneel: wis niet-favoriete geschiedenis bij afsluiten',
          'Exporteer alles of alleen favorieten',
          'Import max. 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'Uploadt inloggen klembordgeschiedenis?',
        a: 'Nee. Inloggen gaat alleen over account en ontgrendeling. Inhoud blijft lokaal.',
      },
    ],
    related: featureRelated([F.history, F.favorites, F.tray]),
  },

  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Menubalk-tray en altijd vooraan | VloamClip',
    description:
      'Klembordbeheer via menubalk / tray: Alt+C-paneel, vastzetten vooraan, verbergen bij blur, start bij login, tweetalige UI en platform-tray-iconen.',
    kicker: 'TRAY & VENSTER',
    h1: 'Altijd één sneltoets weg—nooit in de weg.',
    lead: 'VloamClip zit in de menubalk of systeemtray. Open voor geschiedenis of wachtrij; verberg wanneer je het niet nodig hebt.',
    sections: [
      {
        heading: 'Beschikbaar zonder Dock-rommel',
        body: 'Klik tray-icoon of druk Alt+C (aanpasbaar). Rechtsklik tray voor Instellingen of Afsluiten.',
        bullets: [
          'macOS-menubalkicoon volgt licht en donker',
          'Gekleurde tray Windows / Linux voor donkere taakbalken',
          'Start bij login',
          'Standaardpaneelgrootte instellen',
          'UI-taal: English / 中文',
        ],
      },
      {
        heading: 'Altijd vooraan bij formulieren',
        body: 'Houd het paneel bovenop en verberg het niet bij focusverlies. Geef vooraan vrij als je klaar bent. Alleen voor de huidige sessie.',
        bullets: [
          'Vooraan / loslaten vanuit het paneel',
          'Verberg bij blur wanneer niet vastgezet',
          'Inlogdialoog blijft open en verdwijnt niet met het paneel',
        ],
      },
    ],
    related: featureRelated([F.shortcuts, F.queue, F.privacy]),
  },

  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Systeemklembord-alternatief — geschiedenis en wachtrij',
    description:
      'macOS en Windows houden één clip. VloamClip voegt doorzoekbare geschiedenis, favorieten en plakwachtrij toe—local-first, 15 dagen proef en eenmalige unlock.',
    kicker: 'SYSTEEMKLEMBORD',
    h1: 'Het systeemklembord vergeet. VloamClip onthoudt.',
    lead: 'Kopieer tien items achter elkaar en plak op volgorde. Zoek wat je gisteren kopieerde. Bewaar dagelijkse snippets—alles op je machine.',
    sections: [
      {
        heading: 'Wat het OS-klembord mist',
        body: 'Eén slot, geen zoeken, geen wachtrij. Bij de volgende kopie is het vorige item weg tenzij je meteen plakt.',
        bullets: [
          'Geen geschiedenis na nieuwe kopie',
          'Geen favorieten voor standaardtekst',
          'Geen geordend plakken voor formulieren of sheets',
        ],
      },
      {
        heading: 'Wat VloamClip toevoegt',
        body: 'Een desktop klembordbeheerder die uit de weg blijft tot je het nodig hebt.',
        bullets: [
          'FTS5-zoeken over klembordgeschiedenis',
          'Favorieten gesorteerd op gebruik',
          'Plakwachtrij met FIFO/LIFO en slepen',
          'Lokale opslag—standaard niets geüpload',
        ],
      },
    ],
    switchTriggers: [
      'Je kopieert meer dan drie items voordat je één keer plakt',
      'Je verliest ID’s en links omdat het OS alleen het laatste clip houdt',
      'Support of ops heeft geordend plakken nodig, geen enkel slot',
    ],
    comparisonHeading: 'Systeemklembord vs VloamClip',
    comparison: [
      { label: 'Geschiedenis', them: 'Alleen laatste', us: 'Doorzoekbaar archief' },
      { label: 'Multi-plak', them: 'Eén voor een', us: 'Plakwachtrij' },
      { label: 'Privacy', them: 'OS-beheerd', us: 'Local-first app' },
      { label: 'Prijs', them: 'Ingebouwd', us: 'Proef + eenmalige unlock' },
    ],
    comparisonThemLabel: 'Systeemklembord',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Het OS-klembord is prima voor één kopie-plak. VloamClip is voor wie de hele dag kopieert en zoeken, wachtrij en favorieten wil.',
    faq: [
      {
        q: 'Vervangt het macOS Universal Clipboard?',
        a: 'Het vult het aan. VloamClip houdt doorzoekbare geschiedenis en wachtrij op desktop; Universal Clipboard blijft voor cross-device.',
      },
      {
        q: 'Is Windows 11-klembordgeschiedenis genoeg?',
        a: 'Win+V helpt, maar mist plakwachtrij, favorieten op frequentie en Mac-pariteit in dezelfde app.',
      },
    ],
    peerLinks: peerLinks('system-clipboard'),
    related: [
      { href: '/nl/clip/articles/clipboard-beyond-system/', label: 'Als het systeemklembord niet genoeg is' },
      { href: '/nl/clip/features/paste-queue/', label: 'Plakwachtrij' },
      { href: '/nl/clip/features/clipboard-history/', label: 'Zoeken in klembordgeschiedenis' },
      { href: '/nl/clip/features/favorites/', label: 'Favorieten' },
      { href: '/nl/clip/features/privacy/', label: 'Privacy en uitsluitingen' },
      { href: '/nl/clip/articles/clipboard-manager-mac/', label: 'Klembordbeheer op Mac kiezen' },
    ],
  },

  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Paste-alternatief — klembord Mac en Windows | VloamClip',
    description:
      'Zoek je een Paste-alternatief? VloamClip biedt doorzoekbare geschiedenis, favorieten, plakwachtrij en lokale opslag—proef en eenmalige unlock op Mac en Windows.',
    kicker: 'PASTE-ALTERNATIEF',
    h1: 'Paste-abonnement te duur? Probeer wachtrij + geschiedenis.',
    lead: 'Paste populariseerde klembordgeschiedenis op Mac. VloamClip dekt geschiedenis, favorieten en geordend plakken, met Windows-build en local-first opslag.',
    sections: [
      {
        heading: 'Wat Paste-gebruikers nog nodig hebben',
        body: 'Snippets, zoeken en snel plakken. VloamClip voegt expliciete plakwachtrij (FIFO/LIFO) en FTS5-zoeken toe op macOS en Windows.',
        bullets: [
          'Plakwachtrij voor formulieren en spreadsheets',
          'Favorieten op gebruik gesorteerd',
          'Data standaard op apparaat',
        ],
      },
      {
        heading: 'Prijsverschil',
        body: 'Paste is abonnement-first. VloamClip biedt 15 dagen volledige proef na inloggen, daarna eenmalige unlock—geen terugkerend seat-tarief.',
      },
      {
        heading: 'Windows en gemengde teams',
        body: 'Paste is Mac-centrisch. VloamClip levert dezelfde geschiedenis + wachtrij-workflow op Windows 10/11—handig als support of ops beide OS’en draait.',
      },
    ],
    switchTriggers: [
      'Paste-verlenging is moeilijk te rechtvaardigen op één dev-machine',
      'Je hebt plakwachtrij en Windows-builds nodig, niet alleen iCloud-sync',
      'Gevoelige clips moeten lokaal blijven—geen extra cloud-sync',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Platformen', them: 'Mac-first', us: 'macOS + Windows' },
      { label: 'Plakwachtrij', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + sorteren' },
      { label: 'Geschiedenis zoeken', them: 'Ja', us: 'FTS5 full-text' },
      { label: 'Prijs', them: 'Abonnement', us: 'Proef + eenmalige unlock' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste zette de categorie op Mac. VloamClip voegt wachtrij, Windows-pariteit en local-first toe—met eenmalig betalen na proef.',
    faq: [
      {
        q: 'Synchroniseert VloamClip via iCloud zoals Paste?',
        a: 'Nee—VloamClip is local-first. Gevoelige clips blijven buiten cloud-sync die je niet configureerde.',
      },
      {
        q: 'Kan ik Paste-snippets importeren?',
        a: 'Kopieer favorieten handmatig of herbouw via geschiedeniszoeken—geen vendor lock-in voor proef.',
      },
      {
        q: 'Is er een Windows-build?',
        a: 'Ja—dezelfde menubalk-workflow op Windows 10/11 met Alt+C (aanpasbaar).',
      },
    ],
    peerLinks: peerLinks('paste'),
    related: [
      { href: '/nl/clip/alternatives/system-clipboard/', label: 'vs systeemklembord' },
      { href: '/nl/clip/features/paste-queue/', label: 'Plakwachtrij' },
      { href: '/nl/clip/features/favorites/', label: 'Favorieten' },
    ],
  },

  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Ditto-alternatief — klembordbeheer Windows | VloamClip',
    description:
      'Ditto-fan op zoek naar onderhouden UI? VloamClip is native klembordbeheer voor Windows 10/11 met zoeken, wachtrij en favorieten.',
    kicker: 'DITTO-ALTERNATIEF',
    h1: 'Ditto op Windows ontgroeid?',
    lead: 'Ditto is een klassieke tray-utility. VloamClip voegt modern zoeken, favorieten, plakwachtrij en een Mac-build toe als je van machine wisselt.',
    sections: [
      {
        heading: 'Waarom teams Ditto verlaten',
        body: 'Verouderde UI, beperkt zoeken en geen Mac-tegenhanger bij gemengde OS-teams.',
        bullets: [
          'Scrolllijsten schalen niet naar honderden clips',
          'Geen slepen-wachtrij voor formulieren',
          'Gemengde Mac/Windows-teams willen één workflow',
        ],
      },
      {
        heading: 'Wat VloamClip toevoegt',
        body: 'FTS5-geschiedenis, slepen-wachtrij, favorieten op frequentie—dezelfde app op macOS en Windows.',
        bullets: [
          'Full-text zoeken over dagen geschiedenis',
          'FIFO/LIFO-wachtrij met «volgende»-markering',
          'Menubalk-app met pin en voorbeeld',
        ],
      },
    ],
    switchTriggers: [
      'Ditto-zoeken vindt gisterens ticket-ID niet snel',
      'Je plakt vijf velden op volgorde en Ditto heeft geen wachtrij',
      'Je team gebruikt ook Macs en wil hetzelfde gereedschap',
    ],
    comparisonHeading: 'Ditto vs VloamClip op Windows',
    comparison: [
      { label: 'UI-tijdperk', them: 'Klassieke tray', us: 'Moderne menubalk-app' },
      { label: 'Zoeken', them: 'Ja (ingebouwde zoek)', us: 'FTS5 full-text' },
      { label: 'Plakwachtrij', them: 'Nee', us: 'FIFO/LIFO + sorteren' },
      { label: 'Cross-platform', them: 'Alleen Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto is gratis en bekend. VloamClip wanneer zoeken, wachtrij en Mac-build belangrijker zijn dan nostalgie.',
    faq: [
      {
        q: 'Is VloamClip gratis zoals Ditto?',
        a: 'Log in voor 15 dagen volledige proef, daarna eenmalige unlock—één keer betalen i.p.v. legacy UI onderhouden.',
      },
      {
        q: 'Kan ik Ditto-sneltoetsen behouden?',
        a: 'VloamClip mapt paneel en wachtrij; je kunt Win+V-overname uitzetten indien nodig.',
      },
    ],
    peerLinks: peerLinks('ditto'),
    related: [
      { href: '/nl/clip/articles/clipboard-manager-windows/', label: 'Windows klembordgids' },
      { href: '/nl/clip/features/clipboard-history/', label: 'Geschiedenis zoeken' },
    ],
  },

  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'ClipClip-alternatief — klembordbeheer | VloamClip',
    description:
      'ClipClip-alternatief met modern zoeken, plakwachtrij en macOS + Windows builds. VloamClip voegt FTS5-geschiedenis, favorieten en local-first opslag toe.',
    kicker: 'CLIPCLIP-ALTERNATIEF',
    h1: 'ClipClip-alternatief met wachtrij en Mac-ondersteuning',
    lead: 'ClipClip is Windows klembordbeheer met mappen en snippets. Een alternatief als VloamClip voegt full-text zoeken, plakwachtrij en dezelfde app op macOS toe, voor teams die voorbij alleen mappen zijn.',
    sections: [
      {
        heading: 'ClipClip-limieten die teams raken',
        body: 'Mappen helpen tot je full-text over honderden clips of geordend plakken in CRM-velden nodig hebt.',
        bullets: [
          'Alleen Windows—geen Mac-build voor gemengde vloten',
          'Zoeken is browse-zwaar vs instant FTS',
          'Geen FIFO/LIFO-plakwachtrij voor formulieren',
        ],
      },
      {
        heading: 'Wat VloamClip toevoegt',
        body: 'Menubalk-app met tabs Geschiedenis, Favorieten en Wachtrij. FTS5-zoeken, slepen-wachtrij, lokale opslag standaard.',
      },
    ],
    switchTriggers: [
      'Je beheert ClipClip-mappen maar verliest clips overnight',
      'Support heeft plakwachtrij nodig op Windows en Mac',
      'Je wilt full-text zoeken, geen map-drill',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Platformen', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organisatie', them: 'Mappen', us: 'Zoeken + favorieten' },
      { label: 'Plakwachtrij', them: 'Beperkt', us: 'FIFO/LIFO + sorteren' },
      { label: 'Zoeken', them: 'Bladeren/filter', us: 'FTS5 full-text' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip past bij map-centrische Windows-workflows. VloamClip is het alternatief wanneer zoeken, wachtrij en Mac-pariteit tellen.',
    faq: [
      {
        q: 'Kan ik ClipClip-data importeren?',
        a: 'Herbouw favorieten via geschiedeniszoeken tijdens proef—geen lock-in export vereist.',
      },
    ],
    peerLinks: peerLinks('clipclip'),
    related: [
      { href: '/nl/clip/features/paste-queue/', label: 'Plakwachtrij' },
      { href: '/nl/clip/articles/clipboard-manager-windows/', label: 'Windows klembordgids' },
    ],
  },

  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'CopyQ-alternatief — modern klembordbeheer | VloamClip',
    description:
      'CopyQ-alternatief voor power users die doorzoekbare geschiedenis, plakwachtrij en onderhouden UI op macOS en Windows willen—niet alleen scriptbare tabs.',
    kicker: 'COPYQ-ALTERNATIEF',
    h1: 'CopyQ-alternatief wanneer scripts niet alles zijn',
    lead: 'CopyQ is scriptbaar klembordbeheer voor power users. Een alternatief als VloamClip ruilt eindeloze tabs voor FTS-zoeken, wachtrij en menubalk-UI die het hele team adopteert, niet alleen wie Lua schrijft.',
    sections: [
      {
        heading: 'CopyQ-sterktes en gaten',
        body: 'Tabs, commando’s en automatisering zijn krachtig—maar support of design onboarden op CopyQ kost moeite.',
        bullets: [
          'Steile leercurve voor niet-script gebruikers',
          'UI voelt utilitair op modern macOS/Windows',
          'Wachtrij plakken vereist custom setup',
        ],
      },
      {
        heading: 'VloamClip voor teams',
        body: 'Geschiedenis zoeken, favorieten op frequentie, plakwachtrij out of the box—local-first, proef dan eenmalige unlock.',
      },
    ],
    switchTriggers: [
      'Slechts één engineer begrijpt je CopyQ-scripts',
      'Je hebt wachtrij nodig zonder config-bestanden',
      'Mac- en Windows-gebruikers moeten één klembordtool delen',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Setup', them: 'Scriptbare tabs', us: 'Kant-en-klare wachtrij + zoeken' },
      { label: 'Leercurve', them: 'Hoog', us: 'Laag voor dagelijks plakken' },
      { label: 'Platformen', them: 'Linux + Windows + macOS', us: 'macOS + Windows native' },
      { label: 'Prijs', them: 'Gratis OSS', us: 'Proef + eenmalige unlock' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Houd CopyQ als automatisering het product is. VloamClip is het alternatief wanneer het hele team vandaag in geschiedenis moet kunnen zoeken.',
    faq: [
      {
        q: 'Ondersteunt VloamClip CopyQ-achtig scripting?',
        a: 'Nee—focus op zoeken, wachtrij en favorieten—geen custom commando-tabs.',
      },
    ],
    peerLinks: peerLinks('copyq'),
    related: [
      { href: '/nl/clip/features/clipboard-history/', label: 'Zoeken in klembordgeschiedenis' },
      { href: '/nl/clip/alternatives/ditto/', label: 'Ditto-alternatief' },
    ],
  },

  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Als het systeemklembord niet genoeg is — geschiedenis & wachtrij',
    description:
      'Mac of PC houdt alleen de laatste kopie. Leer drie gaten—doorzoekbare geschiedenis, favorieten en plakwachtrij—plus privacy en een proefplan van tien minuten.',
    kicker: 'GIDS',
    h1: 'Als het systeemklembord niet genoeg is',
    lead:
      'Je kopieert links, codes en notities de hele dag. Het systeemklembord houdt alleen het laatste item. Deze gids laat zien wat je verliest, welke drie functies helpen en wanneer klembordbeheer de moeite waard is.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip productteam',
    authorHref: '/nl/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Begin bij het probleem dat je al voelt',
        body: 'Je kopieert iets nuttigs. Dan kopieer je iets anders. Het eerste is weg. Zo werkt het ingebouwde klembord: één slot, geen zoeken, geen geordend plakken. Kost dat patroon tijd, dan heb je meer nodig dan de OS-default.',
      },
      {
        heading: 'Wat macOS en Windows al geven',
        body: 'macOS deelt clips tussen apparaten met Universal Clipboard. Op één Mac heb je nog steeds één live item. Windows 10/11 voegt Win+V-geschiedenis toe—nuttig, maar zonder sterke wachtrij en diep full-text zoeken voor zwaar dagelijks werk.',
        bullets: [
          'macOS: goed voor handoff, zwak voor lange lokale geschiedenis',
          'Windows Win+V: echte geschiedenis, beperkt zoeken en wachtrij',
          'Beide: prima voor licht gebruik, dun voor hele-dag kopiëren',
        ],
      },
      {
        heading: 'Koppel je pijn aan een van drie fixes',
        body: 'De meeste mensen die «clipboard» zoeken willen één van drie dingen. Noem de jouwe eerst. Vergelijk apps daarop, niet op een lange featurelijst.',
        bullets: [
          'Je overschrijft nuttige clips → doorzoekbare geschiedenis',
          'Je plakt vaak dezelfde tekst → favorieten of snippets',
          'Je kopieert veel, plakt dan op volgorde → plakwachtrij',
        ],
      },
      {
        heading: 'Mac-details als je op Apple Silicon werkt',
        body: 'Mac-gebruikers voelen de one-slot-limiet vaker omdat Win+V geen spiergeheugen is. Zoek een lichte menubalk-app, een Apple Silicon-build en sneltoetsen die niet botsen met je IDE of invoermethode.',
      },
      {
        heading: 'Voorbij Win+V op Windows',
        body: 'Win+V is een goed begin. Geschiedenis die moeilijk te scannen is, is reden om te wisselen. Geordend multi-plakken een andere. Werkclips die off-cloud moeten blijven een derde. Test ook admin-vensters: plakken in elevated apps vraagt vaak matching rechten.',
      },
      {
        heading: 'Behandel privacy als must-have',
        body: 'Klembordgeschiedenis kan wachtwoorden, tokens en klantdata bevatten. Houd clips standaard op apparaat. Cloud-sync alleen als je het kiest. Blokkeer wachtwoord-apps van capture.',
        bullets: [
          'Data standaard op apparaat',
          'Cloud-sync alleen indien nodig',
          'Sluit wachtwoord-apps uit van capture',
        ],
      },
      {
        heading: 'Installeer beheer alleen als de kosten duidelijk zijn',
        body: 'Het loont als je meer kopieert dan je in één stap plakt, vaak ID’s en links verliest, of Mac en Windows dezelfde gewoonte nodig hebben. Sla over als je bijna altijd direct na één kopie plakt. Kort: koop tijd terug, geen features.',
      },
      {
        heading: 'Doe tien minuten proef voordat je commit',
        body: 'Vertrouw niet alleen op een landing page. Kopieer vijf echte clips uit je werk. Zoek één woord van gisteren. Zet drie items in wachtrij en plak op volgorde. Wijzig één sneltoets. Lees privacy en uitsluitingen. Voelt een stap traag, blijf zoeken.',
        bullets: [
          'Herstel vijf recente clips',
          'Zoek één oud keyword',
          'Plak drie items uit wachtrij',
          'Wijzig één globale sneltoets',
          'Bevestig lokale opslag en uitsluitingen',
        ],
      },
      {
        heading: 'Probeer VloamClip als die drie fixes je dag matchen',
        body: 'VloamClip voegt doorzoekbare geschiedenis, favorieten en plakwachtrij toe op macOS en Windows. Data blijft standaard op apparaat. Log in voor 15 dagen volledige proef, unlock eenmalig als het past. Start met Mac- of Windows-gids voor diepere checklist.',
      },
    ],
    verdict:
      'Kortom: houd systeemklembord voor incidenteel plakken. Voeg beheer toe bij zoeken, favorieten of geordend plakken—en pas na korte proef met echte clips.',
    faq: [
      {
        q: 'Zijn «clipboard» en de Chinese typo «剪切板» hetzelfde?',
        a: 'Ja voor de meeste zoekopdrachten. Mensen bedoelen dezelfde copy-paste buffer. Gebruik de spelling van je publiek; het probleem is hetzelfde.',
      },
      {
        q: 'Is Windows-klembordgeschiedenis genoeg?',
        a: 'Genoeg voor licht herstel. Niet genoeg voor diep zoeken, plakwachtrij of dezelfde app op Mac.',
      },
      {
        q: 'Uploadt een klembordbeheerder mijn kopieën?',
        a: 'Alleen als het product standaard synct of je sync aanzet. Kies local-first apps en controleer uitsluitingen voor wachtwoordtools.',
      },
      {
        q: 'Vervangt VloamClip Universal Clipboard?',
        a: 'Nee, het vult aan. Universal Clipboard regelt overdracht tussen apparaten. VloamClip regelt doorzoekbare geschiedenis en wachtrij op desktop.',
      },
    ],
    related: [
      { href: '/nl/clip/alternatives/system-clipboard/', label: 'Systeemklembord vs beheerder' },
      { href: '/nl/clip/articles/clipboard-manager-mac/', label: 'Mac klembordgids' },
      { href: '/nl/clip/articles/clipboard-manager-windows/', label: 'Windows klembordgids' },
      { href: '/nl/clip/features/clipboard-history/', label: 'Doorzoekbare geschiedenis' },
      { href: '/nl/clip/features/paste-queue/', label: 'Plakwachtrij' },
      { href: '/nl/clip/features/privacy/', label: 'Privacy en uitsluitingen' },
    ],
  },

  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Klembordbeheer op Mac kiezen in 2026 | VloamClip',
    description:
      'Geschiedenis vs snippets vs plakwachtrij: waar op macOS op letten—privacy, Apple Silicon en toetsenbordworkflow. Met VloamClip.',
    kicker: 'GIDS',
    h1: 'Een klembordbeheerder kiezen op Mac',
    lead: 'Je hebt betrouwbaar geschiedenis zoeken, optionele wachtrij en data lokaal nodig—geen cloud-sync die je niet vroeg.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip productteam',
    authorHref: '/nl/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Bepaal wat je de hele dag kopieert',
        body: 'Tekstzware rollen willen zoeken en favorieten. Ops en support willen plakwachtrij. Developers vaak beide plus regex-vriendelijke geschiedenis.',
        bullets: [
          'Plak je dezelfde snippets? → favorieten',
          'Plak je veel items achter elkaar? → wachtrij',
          'Behandel je gevoelige strings? → alleen lokale opslag',
        ],
      },
      {
        heading: 'Mac-specifieke checks',
        body: 'Native gevoel, redelijke menubalk-footprint, Apple Silicon-build, sneltoetsen zonder IDE-conflict.',
      },
    ],
    related: [
      { href: '/nl/clip/articles/clipboard-beyond-system/', label: 'Als het systeemklembord niet genoeg is' },
      { href: '/nl/clip/alternatives/system-clipboard/', label: 'Voorbij het systeemklembord' },
      { href: '/nl/changelog/', label: 'Release notes' },
    ],
  },

  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Beste klembordbeheer voor Windows 10/11 in 2026',
    description:
      'Vergelijk Ditto, ClipClip en moderne apps. Op Windows tellen geschiedenis zoeken, plakwachtrij, privacy en toetsenbord. Met VloamClip.',
    kicker: 'WINDOWS-GIDS',
    h1: 'Klembordbeheer kiezen op Windows',
    lead: 'Je kopieert de hele dag—links, ID’s, standaardtekst. Het OS houdt één item. Je hebt zoeken, wachtrij en lokale opslag nodig.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip productteam',
    authorHref: '/nl/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Must-have functies',
        body: 'Sla speeltjes over die maar tien items bewaren. Zoek full-text zoeken, optionele wachtrij en duidelijke privacy-defaults.',
        bullets: [
          'Doorzoekbare geschiedenis (niet alleen scrolllijst)',
          'Plakwachtrij voor repetitief formulierwerk',
          'Geen gedwongen cloud-sync voor werkclips',
        ],
      },
      {
        heading: 'Evalueer met echte clips',
        body: 'Probeer een week support-macros of SQL-snippets. VloamClip draait op Windows 10/11 met 15 dagen volledige proef na inloggen.',
      },
    ],
    related: [
      { href: '/nl/clip/articles/clipboard-beyond-system/', label: 'Als het systeemklembord niet genoeg is' },
      { href: '/nl/clip/alternatives/ditto/', label: 'Ditto-alternatief' },
      { href: '/nl/clip/articles/clipboard-manager-mac/', label: 'Mac klembordgids' },
    ],
  },
};
