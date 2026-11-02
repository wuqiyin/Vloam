import type { ContentPageData } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function clipPeerLinks(exclude: string) {
  const labels: Record<string, string> = {
    paste: 'Alternativă Paste',
    ditto: 'Alternativă Ditto',
    'system-clipboard': 'vs clipboard sistem',
    clipclip: 'Alternativă ClipClip',
    copyq: 'Alternativă CopyQ',
  };
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/ro/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const R = {
  queue: { slug: 'paste-queue', label: 'Coadă de lipire' },
  history: { slug: 'clipboard-history', label: 'Istoric clipboard' },
  favorites: { slug: 'favorites', label: 'Favorite' },
  shortcuts: { slug: 'shortcuts', label: 'Scurtături și lipire ca text' },
  preview: { slug: 'content-preview', label: 'Previzualizare conținut' },
  privacy: { slug: 'privacy', label: 'Confidențialitate și excluderi' },
  tray: { slug: 'tray-and-window', label: 'Tray și fereastră deasupra' },
} as const;

function related(items: Array<{ slug: string; label: string }>) {
  return items.map((item) => ({
    href: `/ro/features/${item.slug}/`,
    label: item.label,
  }));
}

export const roPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Coadă de lipire — copiază multe, lipește în ordine | VloamClip',
    description:
      'Coadă pe macOS și Windows: auto-adăugare la copiere, FIFO/LIFO, reordonare, ⌘V/Ctrl+V lipește următorul, anterior din nou, ieșire când e goală.',
    kicker: 'COADĂ DE LIPIRE',
    h1: 'Copiază în bulk. Lipește în ordine.',
    lead: 'Activează modul coadă — fiecare copiere intră în stivă. În aplicația țintă, apasă ⌘V / Ctrl+V din nou și din nou. Sau lipește ultimul element încă o dată fără să schimbi coada.',
    sections: [
      {
        heading: 'Pentru lipire repetitivă',
        body: 'Răspunsuri de suport, foi de calcul și checklist-uri au același tipar. Adună fragmente, apoi lipește-le în ordine — fără salt înapoi la sursă.',
        bullets: [
          'Ordine FIFO sau LIFO',
          'Copierile intră în coadă cât modul e activ',
          'Trage pentru reordonare; plasează pe coș pentru ștergere',
          'Evidențiere „următor” + indiciu ⌘V / Ctrl+V în subsol',
        ],
      },
      {
        heading: 'Lipire care respectă tastatura',
        body: 'Cât coada are elemente, scurtătura de lipire lipește următorul. Când e goală, VloamClip iese din modul coadă — nu lipești din greșeală ultimul clip.',
        bullets: [
          'Omite duplicate consecutive (opțional)',
          'Un toast mic lângă cursor arată index + previzualizare',
          'Lipește anterior (⌥⇧V / Ctrl+Shift+B) — din nou ultimul din coadă',
          'Adaugă din Istoric: click dreapta sau →',
        ],
      },
    ],
    faq: [
      {
        q: 'Modul coadă înlocuiește lipirea normală?',
        a: 'Doar cât coada e pornită și nu e goală. După ultimul element revine lipirea normală.',
      },
      {
        q: 'Pot lipi același element de două ori?',
        a: 'Da. Folosește Lipește anterior pentru a repeta ultimul fără a lua următorul.',
      },
    ],
    related: related([R.history, R.favorites, R.shortcuts, R.preview]),
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Istoric clipboard căutabil (FTS5) | VloamClip',
    description:
      'Istoric local pe macOS și Windows: căutare full-text, click copiază, dublu-click lipește, marcaje timp, limite și liste lungi fluide.',
    kicker: 'ISTORIC',
    h1: 'Caută ce ai copiat — nu doar ultimul element.',
    lead: 'VloamClip salvează textul copiat pe Mac sau PC. Caută, previzualizează, copiază sau lipește — fără să pierzi clipul anterior la următoarea copiere.',
    sections: [
      {
        heading: 'Când întrebi „ce am copiat?”',
        body: 'Linkuri, token-uri, SQL și ID-uri clienți dispar din clipboard-ul sistem la următoarea copiere. Căutarea în istoric le readuce.',
        bullets: [
          'Căutare full-text pe măsură ce tastezi',
          'Un click copiază; dublu-click lipește în aplicația din față',
          '↑/↓ selectează · Enter copiază · ⌘/Ctrl+Enter lipește · Spațiu previzualizare',
          'Click dreapta: favorite, în coadă, șterge',
        ],
      },
      {
        heading: 'Istoric ușor de parcurs',
        body: 'Listele lungi rămân fluide. Timpul pe o axă simplă — azi ca HH:mm, mai devreme MM-DD.',
        bullets: [
          'Limită istoric (implicit 500)',
          'Dimensiune max. opțională per clip (implicit 4 MB)',
          'Același text actualizează un rând, nu duplică la infinit',
          'Clipuri asemănătoare secretelor pot avea badge sensibil',
        ],
      },
    ],
    faq: [
      {
        q: 'Istoricul se încarcă în cloud?',
        a: 'Nu. Clipurile rămân într-o bază locală pe calculatorul tău.',
      },
      {
        q: 'Ce fac cu lipiri foarte mari?',
        a: 'Poți sări clipuri prea mari. Importul JSON are limită 20 MiB.',
      },
    ],
    related: related([R.favorites, R.queue, R.preview, R.privacy]),
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favorite — clipuri folosite des | VloamClip',
    description:
      'Fixează răspunsuri ticket, host-uri SSH, titluri facturi și fragmente zilnice în Favorite. Același flux click/dublu-click ca în istoric, pe macOS și Windows.',
    kicker: 'FAVORITE',
    h1: 'Ce lipești cel mai des, într-un singur tab.',
    lead: 'Adaugă clipurile refolosite toată ziua la Favorite. Rămân când istoricul vechi e curățat.',
    sections: [
      {
        heading: 'Pentru ce lipești zilnic',
        body: 'Răspunsuri de suport, adrese de gazdă și semnături nu ar trebui să se piardă în istoric zgomotos. Favorite au tab propriu.',
        bullets: [
          'Adaugă sau elimină din meniul click dreapta din istoric',
          'Același flux: click copiază / dublu-click lipește',
          'Supraviețuiește curățării normale a istoricului (dacă nu ștergi tot)',
          'Opțional: mută clipul sus când lipești din nou',
        ],
      },
    ],
    faq: [
      {
        q: 'Favoritele se sincronizează în cloud?',
        a: 'Nu. Favoritele sunt în aceeași bază locală ca istoricul.',
      },
    ],
    related: related([R.history, R.queue, R.privacy]),
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Scurtături globale și lipire ca text | VloamClip',
    description:
      'Panou, lipire ca text simplu, lipește anterior, coadă și preluare Win+V opțională. Implicit evită conflictul ⌘⌥V din Finder pe macOS.',
    kicker: 'SCURTĂTURI',
    h1: 'Acțiuni clipboard, tastatura pe primul loc.',
    lead: 'Deschide panoul, lipește text simplu sau repetă ultimul din coadă — fără mouse. Schimbă orice scurtătură în Setări.',
    sections: [
      {
        heading: 'Implicite potrivite aplicațiilor reale',
        body: 'VloamClip vine cu scurtături care evită conflictele OS uzuale și rămân familiare.',
        bullets: [
          'Arată / ascunde panoul — Alt+C (sau dublu Alt / Ctrl)',
          'Lipește ca text — ⌘⇧V / Ctrl+Shift+V (fără rich text)',
          'Lipește anterior din coadă — ⌥⇧V pe Mac / Ctrl+Shift+B pe Windows',
          'Coadă: următor — ⌘V / Ctrl+V cât coada e activă',
        ],
      },
      {
        heading: 'Extra pe Windows',
        body: 'Poți prelua Win+V ca să deschidă VloamClip în loc de istoricul sistem. La lipire în ferestre admin, rulează VloamClip cu aceleași drepturi.',
        bullets: [
          'Preluarea Win+V e oprită implicit — pornește-o dacă vrei',
          'Recorderul oprește scurtăturile globale când setezi una nouă',
          'Verificarea conflictelor te ajută să eviți taste ocupate',
        ],
      },
    ],
    faq: [
      {
        q: 'De ce nu ⌘⌥V pentru lipește anterior pe Mac?',
        a: 'Finder folosește ⌘⌥V („Mută elementul aici”). VloamClip folosește implicit ⌥⇧V ca scurtătura să funcționeze.',
      },
    ],
    related: related([R.queue, R.tray, R.history]),
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Previzualizare clipboard — hover sau Spațiu | VloamClip',
    description:
      'Previzualizează clipuri lungi lângă panou cu Spațiu (implicit) sau întârziere hover — stil EcoPaste, fără lipire. macOS și Windows.',
    kicker: 'PREVIZUALIZARE',
    h1: 'Citește clipul întreg înainte de lipire.',
    lead: 'JSON lung, emailuri și loguri sunt greu de judecat dintr-o linie. Ține Spațiul — sau activează hover — pentru previzualizare laterală.',
    sections: [
      {
        heading: 'Previzualizare fără lipire',
        body: 'Verifică că ai tokenul sau paragraful corect. Apoi click sau dublu-click când ești gata.',
        bullets: [
          'Previzualizare Spațiu activă implicit',
          'Previzualizare hover opțională: 300 / 500 / 1000 ms',
          'Previzualizare derulabilă lângă fereastra principală',
          'Funcționează din Istoric, Favorite și Coadă',
        ],
      },
    ],
    related: related([R.history, R.queue, R.favorites]),
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Confidențialitate clipboard — local și excluderi | VloamClip',
    description:
      'Manager local: sari secrete din manageri parole, exclude aplicații, ascunde sensibile în listă, politică istoric, import/export JSON (limită 20 MiB).',
    kicker: 'CONFIDENȚIALITATE',
    h1: 'Clipurile tale rămân pe mașina ta.',
    lead: 'Istoricul e într-o bază locală. Autentificarea verifică doar deblocarea contului — textul clipboard nu se încarcă.',
    sections: [
      {
        heading: 'Sari ce nu trebuie logat',
        body: 'Managerii de parole și șiruri asemănătoare secretelor pot fi filtrate înainte de istoric.',
        bullets: [
          'Sari tipuri ascunse de clipboard din manageri parole (Mac și Windows)',
          'Detectare opțională pentru token-uri și secrete similare',
          'Ascunde sensibile în listă; copierea și lipirea folosesc textul complet',
          'Exclude aplicații după Bundle ID (Mac) sau cale (Windows)',
        ],
      },
      {
        heading: 'Păstrează sau curăță istoricul cum vrei',
        body: 'Păstrează istoricul forever sau curăță automat ce nu e favorit. Export JSON pentru backup; import cu limită fixă.',
        bullets: [
          'Forever sau auto-curățare după 24h / 7 zile / 30 zile',
          'Opțional: curăță istoricul non-favorite la ieșire',
          'Export tot istoricul sau doar favorite',
          'Import limitat la 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'Autentificarea încarcă istoricul clipboard?',
        a: 'Nu. Autentificarea e doar pentru cont și deblocare. Conținutul rămâne local.',
      },
    ],
    related: related([R.history, R.favorites, R.tray]),
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Bară meniu, tray și fereastră deasupra | VloamClip',
    description:
      'Clipboard în bara meniu / tray: panou Alt+C, pin deasupra, ascundere la blur, pornire la login, UI bilingv, iconițe platformă.',
    kicker: 'TRAY ȘI FEREASTRĂ',
    h1: 'La un scurtătură distanță — niciodată în cale.',
    lead: 'VloamClip stă în bara meniu sau system tray. Deschide când ai nevoie de istoric sau coadă; ascunde când nu.',
    sections: [
      {
        heading: 'Disponibil fără aglomerare în Dock',
        body: 'Click pe iconița tray sau apasă Alt+C (poți schimba). Click dreapta pe tray: Setări sau Ieșire.',
        bullets: [
          'Iconița barei meniu macOS urmează modul clar/întunecat',
          'Iconiță color tray Windows / Linux pentru taskbar închis',
          'Pornire la login',
          'Dimensiune implicită panou',
          'Limbă UI: English / 中文',
        ],
      },
      {
        heading: 'Deasupra când completezi formulare',
        body: 'Ține panoul deasupra și nu-l ascunde la pierderea focusului. Eliberează pin când termini. Doar pentru sesiunea curentă.',
        bullets: [
          'Pin / eliberează din panou',
          'Auto-ascundere la blur când pin e oprit',
          'Dialogul de autentificare rămâne deschis — nu dispare cu panoul',
        ],
      },
    ],
    related: related([R.shortcuts, R.queue, R.privacy]),
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternativă clipboard sistem — istoric și coadă | VloamClip',
    description:
      'macOS și Windows păstrează un singur clip. VloamClip: istoric căutabil, favorite, coadă de lipire — local, trial 15 zile după login, deblocare unică.',
    kicker: 'CLIPBOARD SISTEM',
    h1: 'Clipboard-ul sistem uită. VloamClip își amintește.',
    lead: 'Copiază zece lucruri și lipește-le în ordine. Caută ce ai copiat ieri. Păstrează fragmente zilnice — totul pe mașina ta.',
    sections: [
      {
        heading: 'Ce lipsește clipboard-ului OS',
        body: 'Un slot, fără căutare, fără coadă. La următoarea copiere, elementul anterior dispare dacă nu lipești imediat.',
        bullets: [
          'Fără istoric după copiere nouă',
          'Fără favorite pentru text boilerplate',
          'Fără lipire ordonată în formulare sau foi',
        ],
      },
      {
        heading: 'Ce adaugă VloamClip',
        body: 'Manager clipboard desktop — discret până ai nevoie.',
        bullets: [
          'Căutare FTS5 în istoricul clipboard',
          'Favorite sortate după frecvență',
          'Coadă de lipire FIFO/LIFO cu reordonare drag',
          'Stocare locală — nimic încărcat implicit',
        ],
      },
    ],
    switchTriggers: [
      'Copiezi mai mult de trei elemente înainte de o lipire',
      'Pierzi ID-uri și linkuri pentru că OS păstrează doar ultimul clip',
      'Support sau ops au nevoie de lipire ordonată, nu un slot',
    ],
    comparisonHeading: 'Clipboard sistem vs VloamClip',
    comparison: [
      { label: 'Istoric', them: 'Doar ultimul', us: 'Arhivă căutabilă' },
      { label: 'Lipiri multiple', them: 'Câte unul', us: 'Coadă de lipire' },
      { label: 'Confidențialitate', them: 'Gestionat de OS', us: 'Aplicație local-first' },
      { label: 'Preț', them: 'Integrat', us: 'Trial + deblocare unică' },
    ],
    comparisonThemLabel: 'Clipboard sistem',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Clipboard-ul OS e ok pentru o copiere-lipire. VloamClip e pentru cei care copiază toată ziua și vor căutare, coadă și favorite.',
    faq: [
      {
        q: 'Înlocuiește Universal Clipboard pe macOS?',
        a: 'Îl completează. VloamClip oferă istoric căutabil și coadă pe desktop; Universal Clipboard rămâne pentru handoff între dispozitive.',
      },
      {
        q: 'Istoricul clipboard Windows 11 înlocuiește asta?',
        a: 'Win+V ajută, dar lipsește coada, favoritele după frecvență și aceeași aplicație pe Mac.',
      },
    ],
    peerLinks: clipPeerLinks('system-clipboard'),
    related: [
      { href: '/ro/clip/articles/clipboard-beyond-system/', label: 'Când clipboard-ul sistem nu ajunge' },
      { href: '/ro/clip/features/paste-queue/', label: 'Coadă de lipire' },
      { href: '/ro/clip/features/clipboard-history/', label: 'Căutare istoric clipboard' },
      { href: '/ro/clip/features/favorites/', label: 'Favorite' },
      { href: '/ro/clip/features/privacy/', label: 'Confidențialitate și excluderi' },
      { href: '/ro/clip/articles/clipboard-manager-mac/', label: 'Alege manager clipboard pe Mac' },
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternativă Paste — clipboard Mac și Windows | VloamClip',
    description:
      'Cauți alternativă Paste? VloamClip: istoric căutabil, favorite, coadă de lipire, stocare locală — trial și deblocare unică pe Mac și Windows.',
    kicker: 'ALTERNATIVĂ PASTE',
    h1: 'Abonament Paste prea mult? Încearcă client cu coadă și istoric.',
    lead: 'Paste a popularizat istoricul clipboard pe Mac. VloamClip acoperă istoric, favorite și lipire ordonată — cu build Windows și stocare local-first.',
    sections: [
      {
        heading: 'Ce mai au nevoie utilizatorii Paste',
        body: 'Fragmente, căutare și lipire rapidă. VloamClip adaugă coadă explicită (FIFO/LIFO) și căutare FTS5 pe macOS și Windows.',
        bullets: [
          'Coadă pentru formulare și foi de calcul',
          'Favorite sortate după utilizare',
          'Date rămân pe dispozitiv implicit',
        ],
      },
      {
        heading: 'Diferența de preț',
        body: 'Paste e orientat spre abonament. VloamClip: trial complet 15 zile după login, apoi deblocare unică — fără taxă recurentă per loc.',
      },
      {
        heading: 'Windows și echipe mixte',
        body: 'Paste e centrat pe Mac. VloamClip oferă același flux istoric + coadă pe Windows 10/11 — util când suportul sau ops folosesc ambele SO.',
      },
    ],
    switchTriggers: [
      'Reînnoirea Paste e greu de justificat pe o singură mașină dev',
      'Ai nevoie de coadă de lipire și build Windows, nu doar sync iCloud',
      'Clipurile sensibile ar trebui să rămână local — nu încă o suprafață cloud',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Platforme', them: 'Mac-first', us: 'macOS + Windows' },
      { label: 'Coadă de lipire', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + reordonare' },
      { label: 'Căutare istoric', them: 'Da', us: 'FTS5 full-text' },
      { label: 'Preț', them: 'Abonament', us: 'Trial + deblocare unică' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste a definit categoria pe Mac. VloamClip adaugă coadă, paritate Windows și stocare local-first — cu plată unică după trial.',
    faq: [
      {
        q: 'VloamClip sincronizează prin iCloud ca Paste?',
        a: 'Nu — VloamClip e local-first. Clipurile sensibile rămân off sync cloud neconfigurat.',
      },
      {
        q: 'Pot importa fragmente Paste?',
        a: 'Copiază favorite manual sau reconstruiește din căutarea în istoric — trial fără export obligatoriu de la vendor.',
      },
      {
        q: 'Există build Windows?',
        a: 'Da — același workflow din bara meniu pe Windows 10/11 cu Alt+C (personalizabil).',
      },
    ],
    peerLinks: clipPeerLinks('paste'),
    related: [
      { href: '/ro/clip/alternatives/system-clipboard/', label: 'vs clipboard sistem' },
      { href: '/ro/clip/features/paste-queue/', label: 'Coadă de lipire' },
      { href: '/ro/clip/features/favorites/', label: 'Favorite' },
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternativă Ditto — manager clipboard Windows | VloamClip',
    description:
      'Fan Ditto vrea UI întreținut? VloamClip e manager nativ pentru Windows 10/11 cu căutare istoric, coadă de lipire și favorite.',
    kicker: 'ALTERNATIVĂ DITTO',
    h1: 'Ai depășit Ditto pe Windows?',
    lead: 'Ditto e utilitar clasic în tray. VloamClip adaugă căutare modernă, favorite, coadă de lipire și build Mac dacă schimbi mașina.',
    sections: [
      {
        heading: 'De ce echipele trec de la Ditto',
        body: 'UI vechi, căutare limitată și fără omolog Mac când echipa amestecă OS-uri.',
        bullets: [
          'Listele derulate nu scalează la sute de clipuri',
          'Fără coadă de lipire cu drag pentru formulare',
          'Echipe Mac/Windows mixte vor un singur workflow',
        ],
      },
      {
        heading: 'Ce adaugă VloamClip',
        body: 'Istoric FTS5, coadă cu drag, favorite după frecvență — aceeași aplicație pe macOS și Windows.',
        bullets: [
          'Căutare full-text pe zile de istoric',
          'Coadă FIFO/LIFO cu evidențiere „următor”',
          'Aplicație bară meniu cu pin și previzualizare',
        ],
      },
    ],
    switchTriggers: [
      'Căutarea Ditto nu găsește rapid ID-ul ticket de ieri',
      'Lipești cinci câmpuri în ordine și Ditto n-are coadă',
      'Echipa folosește și Mac și vrea același tool',
    ],
    comparisonHeading: 'Ditto vs VloamClip pe Windows',
    comparison: [
      { label: 'Era UI', them: 'Utilitar tray clasic', us: 'Aplicație modernă bară meniu' },
      { label: 'Căutare', them: 'Filtrare listă', us: 'FTS5 full-text' },
      { label: 'Coadă de lipire', them: 'Nu', us: 'FIFO/LIFO + reordonare' },
      { label: 'Cross-platform', them: 'Doar Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto e gratuit și familiar. VloamClip e când contează mai mult căutarea, coada și build Mac decât nostalgia.',
    faq: [
      {
        q: 'VloamClip e gratuit ca Ditto?',
        a: 'Autentificare pentru trial complet 15 zile, apoi deblocare unică — plătești o dată în loc să menții UI vechi.',
      },
      {
        q: 'Pot păstra scurtăturile Ditto?',
        a: 'VloamClip remapează panoul și coada; poți dezactiva preluarea Win+V dacă e nevoie.',
      },
    ],
    peerLinks: clipPeerLinks('ditto'),
    related: [
      { href: '/ro/clip/articles/clipboard-manager-windows/', label: 'Ghid manager clipboard Windows' },
      { href: '/ro/clip/features/clipboard-history/', label: 'Căutare istoric' },
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternativă ClipClip — manager clipboard | VloamClip',
    description:
      'Alternativă ClipClip cu căutare modernă, coadă de lipire și build-uri macOS + Windows. VloamClip: istoric FTS5, favorite, local-first.',
    kicker: 'ALTERNATIVĂ CLIPCLIP',
    h1: 'Alternativă ClipClip cu coadă de lipire și suport Mac',
    lead: 'ClipClip e manager clipboard Windows cu foldere și fragmente. O alternativă ca VloamClip adaugă căutare full-text, coadă de lipire și aceeași aplicație pe macOS — când workflow-ul doar cu foldere nu mai ajunge.',
    sections: [
      {
        heading: 'Limitele ClipClip pe care le simt echipele',
        body: 'Ierarhiile de foldere ajută până ai nevoie de căutare full-text în sute de clipuri sau lipire ordonată în câmpuri CRM.',
        bullets: [
          'Doar Windows — fără build Mac pentru flote mixte',
          'Căutare grea de parcurs vs FTS instant',
          'Fără coadă FIFO/LIFO pentru formulare',
        ],
      },
      {
        heading: 'Ce adaugă VloamClip',
        body: 'Aplicație bară meniu cu tab-uri Istoric, Favorite și Coadă. Căutare FTS5, coadă cu drag, stocare locală implicit.',
      },
    ],
    switchTriggers: [
      'Gestionezi foldere ClipClip dar tot pierzi clipuri peste noapte',
      'Support are nevoie de coadă pe Windows și Mac',
      'Vrei căutare full-text, nu navigare în foldere',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Platforme', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organizare', them: 'Foldere', us: 'Căutare + favorite' },
      { label: 'Coadă de lipire', them: 'Limitată', us: 'FIFO/LIFO + reordonare' },
      { label: 'Căutare', them: 'Răsfoire/filtru', us: 'FTS5 full-text' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip potrivește workflow-uri Windows centrate pe foldere. VloamClip e alternativa când contează căutarea, coada și paritatea Mac.',
    faq: [
      {
        q: 'Pot importa date ClipClip?',
        a: 'Reconstruiește favorite din căutarea în istoric în trial — fără export obligatoriu de la vendor.',
      },
    ],
    peerLinks: clipPeerLinks('clipclip'),
    related: [
      { href: '/ro/clip/features/paste-queue/', label: 'Coadă de lipire' },
      { href: '/ro/clip/articles/clipboard-manager-windows/', label: 'Ghid clipboard Windows' },
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternativă CopyQ — manager clipboard modern | VloamClip',
    description:
      'Alternativă CopyQ pentru power useri: istoric căutabil, coadă de lipire și UI întreținut pe macOS și Windows — nu doar tab-uri scriptabile.',
    kicker: 'ALTERNATIVĂ COPYQ',
    h1: 'Alternativă CopyQ când scripturile nu spun tot',
    lead: 'CopyQ e manager clipboard scriptabil pentru power useri. O alternativă ca VloamClip schimbă tab-urile infinite cu căutare FTS, coadă de lipire și UI bară meniu pe care întreaga echipă îl poate adopta — nu doar colegul care scrie Lua.',
    sections: [
      {
        heading: 'Puncte forte și goluri CopyQ',
        body: 'Tab-uri, comenzi și automatizare sunt puternice — dar integrarea echipelor de suport sau design pe CopyQ cere efort.',
        bullets: [
          'Curbă de învățare abruptă pentru non-scriptori',
          'UI utilitar pe macOS/Windows modern',
          'Coada de lipire necesită setup custom',
        ],
      },
      {
        heading: 'VloamClip pentru echipe',
        body: 'Căutare istoric, favorite după frecvență, coadă de lipire din cutie — local-first, trial apoi deblocare unică.',
      },
    ],
    switchTriggers: [
      'Doar un inginer înțelege scripturile CopyQ',
      'Ai nevoie de coadă fără fișiere de configurare',
      'Utilizatorii Mac și Windows ar trebui să împartă același tool clipboard',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Setup', them: 'Tab-uri scriptabile', us: 'Coadă + căutare gata făcute' },
      { label: 'Curbă', them: 'Ridicată', us: 'Scăzută pentru lipire zilnică' },
      { label: 'Platforme', them: 'Linux + Windows + macOS', us: 'macOS + Windows native' },
      { label: 'Preț', them: 'OSS gratuit', us: 'Trial + deblocare unică' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Păstrează CopyQ dacă automatizarea e produsul. VloamClip e alternativa când întreaga echipă are nevoie de căutare în istoric azi.',
    faq: [
      {
        q: 'VloamClip suportă scripting stil CopyQ?',
        a: 'Nu — se concentrează pe căutare, coadă și favorite, nu tab-uri de comenzi custom.',
      },
    ],
    peerLinks: clipPeerLinks('copyq'),
    related: [
      { href: '/ro/clip/features/clipboard-history/', label: 'Căutare istoric clipboard' },
      { href: '/ro/clip/alternatives/ditto/', label: 'Alternativă Ditto' },
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Când clipboard-ul sistem nu ajunge — ghid | VloamClip',
    description:
      'Mac sau PC păstrează doar ultima copiere. Trei goluri: istoric căutabil, favorite, coadă de lipire — plus confidențialitate și plan trial 10 minute.',
    kicker: 'GHID',
    h1: 'Când clipboard-ul sistem nu ajunge',
    lead:
      'Copiezi linkuri, coduri și note toată ziua. Clipboard-ul sistem păstrează doar ultimul element. Acest ghid arată ce pierzi, ce trei funcții rezolvă și când merită un manager clipboard.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Echipa de produs VloamClip',
    authorHref: '/ro/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Începe cu problema pe care o simți deja',
        body: 'Copiezi ceva util. Apoi altceva. Primul element dispare. Asta e designul clipboard-ului integrat: un slot, fără căutare, fără lipire ordonată. Dacă tiparul îți pierde timp, ai nevoie de mai mult decât default-ul OS.',
      },
      {
        heading: 'Vezi ce oferă deja macOS și Windows',
        body: 'macOS poate partaja clipuri între dispozitive cu Universal Clipboard. Pe un Mac ai tot un singur element activ. Windows 10 și 11 adaugă istoric Win+V — ajută. Tot lipsește o coadă puternică și căutare full-text profundă pentru muncă toată ziua.',
        bullets: [
          'macOS: handoff excelent, istoric local lung slab',
          'Windows Win+V: istoric real, căutare și coadă limitate',
          'Ambele: ok pentru uz ușor, subțire pentru copiere toată ziua',
        ],
      },
      {
        heading: 'Potrivește durerea la una din trei remedii',
        body: 'Majoritatea celor care caută „clipboard” vor una din trei lucruri. Num-o pe a ta. Apoi compară aplicații după nevoie, nu după listă lungă de funcții.',
        bullets: [
          'Suprascrii clipuri utile → istoric căutabil',
          'Lipești același text des → favorite sau fragmente',
          'Copiezi multe, apoi lipești în ordine → coadă de lipire',
        ],
      },
      {
        heading: 'Detalii Mac dacă lucrezi pe Apple Silicon',
        body: 'Utilizatorii Mac simt mai des limita unui slot, pentru că Win+V nu e în memoria musculară. Caută aplicație ușoară în bara meniu. Preferă build Apple Silicon. Scurtăturile să nu lupte cu IDE sau metoda de input.',
      },
      {
        heading: 'Depășește Win+V pe Windows',
        body: 'Win+V e un început bun. Istoric greu de scanat e motiv de schimbare. Lipire multiplă ordonată e altul. Clipuri de lucru care trebuie off cloud — al treilea. Testează ferestre admin: lipirea în aplicații ridicate cere adesea aceleași drepturi.',
      },
      {
        heading: 'Tratează confidențialitatea ca must-have',
        body: 'Istoricul clipboard poate ține parole, token-uri și date clienți. Păstrează clipuri pe dispozitiv implicit. Sync cloud oprit până alegi tu. Blochează aplicațiile de parole la captură.',
        bullets: [
          'Date pe dispozitiv implicit',
          'Sync cloud doar dacă ai nevoie',
          'Exclude aplicații parole de la captură',
        ],
      },
      {
        heading: 'Instalează manager doar când costul e clar',
        body: 'Un manager merită când copiezi mai mult decât lipești într-un pas. Sau când pierzi des ID-uri și linkuri, sau Mac și Windows trebuie același obicei. Sari peste dacă aproape mereu lipești imediat după o copiere. Pe scurt: cumpără timp, nu funcții.',
      },
      {
        heading: 'Rulează un trial de zece minute înainte să te angajezi',
        body: 'Nu te baza doar pe landing. Copiază cinci clipuri reale de la muncă. Caută un cuvânt de ieri. Pune trei elemente în coadă și lipește în ordine. Schimbă o scurtătură. Citește setările de confidențialitate. Dacă un pas e lent, continuă căutarea.',
        bullets: [
          'Recuperează cinci clipuri recente',
          'Caută un cuvânt cheie vechi',
          'Lipește trei elemente din coadă',
          'Schimbă o scurtătură globală',
          'Confirmă stocare locală și excluderi',
        ],
      },
      {
        heading: 'Încearcă VloamClip dacă cele trei remedii se potrivesc zilei tale',
        body: 'VloamClip adaugă istoric căutabil, favorite și coadă de lipire pe macOS și Windows. Datele rămân pe dispozitiv implicit. Autentificare pentru trial complet 15 zile, apoi deblocare unică dacă se potrivește. Începe cu ghidul Mac sau Windows pentru checklist mai adânc.',
      },
    ],
    verdict:
      'Concluzia e simplă: păstrează clipboard-ul sistem pentru lipire ocazională. Adaugă manager când vrei căutare, favorite sau lipire ordonată — și abia după un trial scurt pe clipurile tale reale.',
    faq: [
      {
        q: '„Clipboard” și greșeala chinezească „剪切板” sunt același lucru?',
        a: 'Da pentru majoritatea căutărilor. Oamenii se referă la același buffer de copiere-lipire. Folosește ortografia audienței; problema e aceeași.',
      },
      {
        q: 'Istoricul clipboard Windows e suficient?',
        a: 'Pentru recuperare ușoară da. Nu e suficient pentru căutare profundă, coadă de lipire sau aceeași aplicație pe Mac.',
      },
      {
        q: 'Un manager clipboard îmi încarcă copierile?',
        a: 'Doar dacă produsul sincronizează implicit sau pornești sync. Preferă aplicații local-first și verifică excluderi pentru unelte parole.',
      },
      {
        q: 'VloamClip înlocuiește Universal Clipboard?',
        a: 'Nu. Îl completează. Universal Clipboard gestionează handoff între dispozitive. VloamClip gestionează istoric căutabil și coadă pe desktop.',
      },
    ],
    related: [
      { href: '/ro/clip/alternatives/system-clipboard/', label: 'Clipboard sistem vs manager' },
      { href: '/ro/clip/articles/clipboard-manager-mac/', label: 'Ghid clipboard Mac' },
      { href: '/ro/clip/articles/clipboard-manager-windows/', label: 'Ghid clipboard Windows' },
      { href: '/ro/clip/features/clipboard-history/', label: 'Istoric căutabil' },
      { href: '/ro/clip/features/paste-queue/', label: 'Coadă de lipire' },
      { href: '/ro/clip/features/privacy/', label: 'Confidențialitate și excluderi' },
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Cum alegi manager clipboard pe Mac în 2026 | VloamClip',
    description:
      'Istoric vs fragmente vs coadă de lipire: ce contează pe macOS — confidențialitate, Apple Silicon, workflow tastatură. Include VloamClip.',
    kicker: 'GHID',
    h1: 'Alegerea unui manager clipboard pe Mac',
    lead: 'Ai nevoie de căutare istoric fiabilă, coadă opțională și date locale — nu sync cloud pe care n-ai cerut-o.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Echipa de produs VloamClip',
    authorHref: '/ro/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Decide ce copiezi toată ziua',
        body: 'Rolurile cu mult text au nevoie de căutare și favorite. Ops și suport — coadă de lipire. Dezvoltatorii adesea ambele, plus istoric prietenos cu regex.',
        bullets: [
          'Lipești aceleași fragmente? → favorite',
          'Lipești multe elemente în secvență? → coadă',
          'Manipulezi șiruri sensibile? → doar local',
        ],
      },
      {
        heading: 'Verificări specifice Mac',
        body: 'Aspect nativ, amprentă rezonabilă în bara meniu, build Apple Silicon, scurtături fără conflict cu IDE-ul.',
      },
    ],
    related: [
      { href: '/ro/clip/articles/clipboard-beyond-system/', label: 'Când clipboard-ul sistem nu ajunge' },
      { href: '/ro/clip/alternatives/system-clipboard/', label: 'Dincolo de clipboard sistem' },
      { href: '/ro/changelog/', label: 'Note de lansare' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Cel mai bun manager clipboard Windows 10/11 în 2026 | VloamClip',
    description:
      'Compară Ditto, ClipClip și aplicații moderne. Pe Windows contează: căutare istoric, coadă de lipire, confidențialitate, tastatură. Include VloamClip.',
    kicker: 'GHID WINDOWS',
    h1: 'Alegerea unui manager clipboard pe Windows',
    lead: 'Copiezi toată ziua — linkuri, ID-uri, boilerplate. OS-ul păstrează un element. Ai nevoie de căutare, coadă de lipire și stocare locală.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Echipa de produs VloamClip',
    authorHref: '/ro/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Funcții obligatorii',
        body: 'Sari jucăriile cu zece elemente. Caută căutare full-text, coadă opțională și default-uri clare de confidențialitate.',
        bullets: [
          'Istoric căutabil (nu doar listă derulată)',
          'Coadă de lipire pentru formulare repetitive',
          'Fără sync cloud forțat pentru clipuri de lucru',
        ],
      },
      {
        heading: 'Evaluează cu clipurile tale reale',
        body: 'Încearcă o săptămână de macro-uri de suport sau fragmente SQL. VloamClip rulează pe Windows 10/11 cu trial complet 15 zile după autentificare.',
      },
    ],
    related: [
      { href: '/ro/clip/articles/clipboard-beyond-system/', label: 'Când clipboard-ul sistem nu ajunge' },
      { href: '/ro/clip/alternatives/ditto/', label: 'Alternativă Ditto' },
      { href: '/ro/clip/articles/clipboard-manager-mac/', label: 'Ghid clipboard Mac' },
    ],
  },
};
