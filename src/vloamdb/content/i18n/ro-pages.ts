import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const DB_PEER_SLUGS = ["navicat","tableplus","dbeaver","beekeeper-studio","datagrip","mysql-workbench","heidi-sql"] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return DB_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/ro/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_LABELS: Record<string, string> = {
  navicat: "Alternativă la Navicat",
  tableplus: "Alternativă la TablePlus",
  dbeaver: "Alternativă la DBeaver",
  "beekeeper-studio": "Alternativă la Beekeeper Studio pentru MySQL",
  datagrip: "O alternativă ușoară la DataGrip pentru MySQL",
  "mysql-workbench": "Alternativă la MySQL Workbench",
  "heidi-sql": "Alternativă la HeidiSQL",
};

export const roPages: Record<string, ContentPageData> = {
  "alternatives/navicat": {
    category: "alternatives",
    slug: "navicat",
    title: "Alternativă la Navicat — client MySQL ușor pentru Mac și Windows",
    description: "Cauți o alternativă la Navicat? VloamDb este un client desktop MySQL concentrat, cu scurtături în stil IDEA, baze marcate cu stea și confidențialitate local-first. Încearcă gratuit pe macOS și Wind…",
    kicker: "ALTERNATIVĂ LA NAVICAT",
    h1: "Navicat prea greu sau prea scump? Încearcă un client doar pentru MySQL.",
    lead: "O alternativă la Navicat are sens când ziua ta este conectare → găsește tabel → rulează SQL — nu ai nevoie de o suită pentru fiecare bază. VloamDb păstrează fluxul zilnic MySQL rapid și local.",
    sections: [
      {
        heading: "Când Navicat pare excesiv",
        body: "Echipele plătesc adesea pentru funcții multi-bază pe care nu le deschid niciodată. Dezvoltatorii solo și echipele mici au de obicei nevoie de acces MySQL de încredere, conexiuni de producție sigure și o grilă rapidă — nu încă un pachet enterprise.",
        bullets: [
          "Abonamentul sau licența se adună pe fiecare loc",
          "Pornirea lungă și UI-ul dens încetinesc sarcinile simple",
          "Multe funcții vizează DBA-ii, nu dezvoltarea zilnică de aplicații",
        ],
      },
      {
        heading: "Ce optimizează VloamDb în schimb",
        body: "VloamDb face un singur motor bine. Marchează cu stea bazele pe care le deschizi în fiecare dimineață, dublu-Shift sare la un tabel, iar istoricul SQL și rezultatele rămân sub același acoperiș.",
        bullets: [
          "Doar MySQL — mai puțină suprafață, senzație mai rapidă",
          "Scurtături în stil JetBrains — căutare Shift×2, taste de rulare familiare",
          "Mod doar citire și etichete colorate pentru producție",
          "Datele rămân pe mașina ta în mod implicit",
        ],
      },
      {
        heading: "Pentru cine este",
        body: "Dezvoltatori backend, indie hackeri și oameni de ops care trăiesc în MySQL, dar nu vor un client greu care rulează toată ziua.",
      },
    ],
    switchTriggers: [
      "Atingi doar MySQL, dar plătești pentru o suită multi-bază",
      "Timpul de pornire și meniurile adânci încetinesc un SELECT simplu",
      "Vrei căutare de la tastatură și producție doar citire fără clutter DBA",
    ],
    comparisonHeading: "Navicat vs VloamDb pentru munca zilnică MySQL",
    comparison: [
      {
        label: "Domeniu",
        them: "Multe motoare de baze de date",
        us: "Doar MySQL",
      },
      {
        label: "Focus zilnic",
        them: "Kit larg de administrare",
        us: "Conectează, navighează, SQL",
      },
      {
        label: "Prețuri",
        them: "Abonament / niveluri de licență",
        us: "Probă, apoi unlock o singură dată",
      },
      {
        label: "Confidențialitate",
        them: "Variază după configurare",
        us: "Local-first în mod implicit",
      },
    ],
    comparisonThemLabel: "Navicat",
    comparisonUsLabel: "VloamDb",
    verdict: "Dacă MySQL este driverul tău zilnic, VloamDb schimbă amploarea suitei pe o buclă mai rapidă conectare → căutare → SQL — cu o perioadă de probă și unlock o singură dată în loc de încă un abonament pe loc.",
    faq: [
      {
        q: "Este VloamDb un înlocuitor complet pentru Navicat?",
        a: "Pentru munca zilnică MySQL — da, pentru mulți dezvoltatori. Dacă ai nevoie de Oracle, SQL Server sau instrumente DBA avansate, păstrează un instrument specializat alături de VloamDb.",
      },
      {
        q: "Suportă tuneluri SSH?",
        a: "Da. Conexiunile denumite pot folosi SSH acolo unde mediul tău o cere.",
      },
      {
        q: "Pot migra setările de conexiune din Navicat?",
        a: "Recreează conexiunile denumite în VloamDb — acreditările rămân locale. Majoritatea echipelor trec în mai puțin de o oră pe o bază staging de probă.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare tabele cu dublu-Shift",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL și scripturi",
      },
      {
        href: "/ro/db/features/production-readonly/",
        label: "Mod doar citire pentru producție",
      },
      {
        href: "/ro/db/articles/mysql-client-mac/",
        label: "Cum alegi un client MySQL pe Mac",
      },
    ],
    peerLinks: peerLinks("navicat", PEER_LABELS),
  },
  "features/shift-search": {
    category: "features",
    slug: "shift-search",
    title: "Căutare tabele MySQL cu dublu-Shift — stil IDEA | VloamDb",
    description: "Nu mai răsfoi arborele din sidebar. Dublu-Shift deschide o paletă ca să găsești orice tabel MySQL după nume și să sari direct la date. Personalizabil. Pentru Mac și Windows.",
    kicker: "CĂUTARE SHIFT ×2",
    h1: "Dublu Shift. Tabel găsit.",
    lead: "Aceeași memorie musculară ca în IntelliJ: deschide căutarea, tastează numele tabelului, Enter — fără să vânezi printre sute de noduri.",
    sections: [
      {
        heading: "Creat pentru scheme mari",
        body: "Cunoști numele tabelului. UI-ul nu ar trebui să te forțeze să dai click de zece ori ca să ajungi acolo.",
        bullets: [
          "Funcționează de oriunde din workspace",
          "Potrivire pe tokenuri cu spațiu și evidențiere",
          "Salt direct în grila de date",
          "Remapează scurtătura din Setări dacă vrei",
        ],
      },
      {
        heading: "Se potrivește cu obiceiurile de redeschidere zilnică",
        body: "Marchează cu stea bazele pe care le deschizi în fiecare dimineață, apoi dublu-Shift când ai nevoie de un tabel înăuntru.",
      },
    ],
    faq: [
      {
        q: "Care este scurtătura?",
        a: "Dublu-Shift în mod implicit — similar gestului de căutare din IntelliJ. O poți schimba din Setări.",
      },
      {
        q: "Ținerea Shift deschide căutarea pe Windows?",
        a: "Nu. De la v3.0.6+ ținerile lungi pe Shift sunt ignorate, așa că deschiderile false sunt rare.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/starred-databases/",
        label: "Baze marcate cu stea",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
      {
        href: "/ro/db/features/themes-and-shortcuts/",
        label: "Teme și scurtături",
      },
      {
        href: "/ro/db/features/production-readonly/",
        label: "Producție doar citire",
      },
    ],
  },
  "features/production-readonly": {
    category: "features",
    slug: "production-readonly",
    title: "Conexiuni MySQL doar citire pentru producție | VloamDb",
    description: "Etichetează color bazele de producție și activează modul doar citire ca scrierile accidentale să fie blocate. Client MySQL zilnic mai sigur pentru macOS și Windows.",
    kicker: "SIGURANȚĂ PRODUCȚIE",
    h1: "Conexiunile de producție ar trebui să arate înfricoșător — și să rămână doar citire.",
    lead: "Un click greșit pe prod doare. VloamDb face producția evidentă cu etichete color și mod opțional doar citire.",
    sections: [
      {
        heading: "Vezi producția dintr-o privire",
        body: "Denumeste conexiunile clar și atribuie etichete color ca staging și producție să nu arate la fel niciodată în sidebar.",
      },
      {
        heading: "Doar citire când contează",
        body: "Activează doar citire pentru conexiunile sensibile. Scrierile sunt blocate înainte să devină incidente. Importul și exportul respectă și ele doar citirea.",
        bullets: [
          "Tunel SSH opțional",
          "Tot poți naviga tabele și rula SELECT",
          "Acreditările rămân pe mașina ta",
        ],
      },
    ],
    related: [
      {
        href: "/ro/db/features/connections/",
        label: "Conexiuni și SSH",
      },
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
      {
        href: "/ro/db/features/results-grid/",
        label: "Grilă de rezultate",
      },
    ],
  },
  "features/connections": {
    category: "features",
    slug: "connections",
    title: "Conexiuni MySQL cu tunel SSH | VloamDb",
    description: "Conexiuni MySQL denumite cu etichete color, tunel SSH opțional (parolă sau cheie), test de conexiune și acreditări doar locale pe macOS și Windows.",
    kicker: "CONEXIUNI",
    h1: "Conectează o dată. Deschide la fel în fiecare zi.",
    lead: "Salvează conexiuni MySQL denumite pe mașina ta. Adaugă SSH când rețeaua o cere. Etichetele color țin prod și staging separate.",
    sections: [
      {
        heading: "Detalii de conexiune zilnice",
        body: "Host, port, utilizator și parolă — plus opțiuni care contează în echipe reale.",
        bullets: [
          "Conexiuni denumite pe care le redeschizi rapid",
          "Tunel SSH cu parolă sau cheie privată",
          "Testează conexiunea înainte să salvezi și să uiți",
          "Reîmprospătează lista de baze când schemele se schimbă",
        ],
      },
    ],
    related: [
      {
        href: "/ro/db/features/production-readonly/",
        label: "Producție doar citire",
      },
      {
        href: "/ro/db/features/starred-databases/",
        label: "Baze marcate cu stea",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
    ],
  },
  "features/starred-databases": {
    category: "features",
    slug: "starred-databases",
    title: "Baze MySQL cu stea — redeschidere rapidă | VloamDb",
    description: "Marchează cu stea bazele MySQL frecvente și redeschide-le ca Connection/Database — fără să răsfoi arborele în fiecare dimineață. macOS și Windows.",
    kicker: "BAZE CU STEA",
    h1: "Sari direct la bazele pe care le folosești.",
    lead: "Marchează cu stea bazele pe care le deschizi în fiecare zi. Apar ca Connection/Database, astfel că pornirea de dimineață rămâne scurtă.",
    sections: [
      {
        heading: "Mai puține clickuri în arbore",
        body: "Arborii mari de conexiuni pierd timp. Stelele pun bazele tale zilnice reale la un click distanță — apoi dublu-Shift găsește tabelul.",
        bullets: [
          "Stea per conexiune/bază",
          "Ecran de bun venit: recente + scurtături cu stea",
          "Deschide ca un tab de workspace pe care îl cunoști deja",
        ],
      },
    ],
    related: [
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
      {
        href: "/ro/db/features/connections/",
        label: "Conexiuni și SSH",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
    ],
  },
  "features/sql-console": {
    category: "features",
    slug: "sql-console",
    title: "Consolă SQL MySQL — scripturi, istoric, rulare | VloamDb",
    description: "Scrie și rulează SQL MySQL cu evidențiere, rulare statement/selecție/tot, scripturi și foldere, snippeturi, istoric de interogări și stop. macOS și Windows.",
    kicker: "CONSOLĂ SQL",
    h1: "Un loc inteligent unde scrii și rulezi SQL.",
    lead: "Evidențiere sintaxă, scurtături familiare, scripturi per bază și rezultate sub statement — fără un IDE greu.",
    sections: [
      {
        heading: "Rulează așa cum intenționezi",
        body: "Rulează statementul curent, selecția sau întregul script. Oprește o interogare lungă când ai nevoie. Rularea din gutter rămâne la un click distanță.",
        bullets: [
          "Istoric de interogări pe care îl poți căuta și redeschide",
          "Scripturi și foldere per bază",
          "Snippeturi SQL integrate și personalizate",
          "Formatare, găsește/înlocuiește și taste ca în JetBrains",
        ],
      },
      {
        heading: "Fluid pe fișiere mari",
        body: "Scrollul și lintul rămân responsive pe scripturi mari. Taburile de rezultate păstrează numerotarea dincolo de limitele vechi. Erorile apar într-un card clar pe care îl poți copia.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/results-grid/",
        label: "Grilă de rezultate",
      },
      {
        href: "/ro/db/features/themes-and-shortcuts/",
        label: "Teme și scurtături",
      },
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
    ],
  },
  "features/results-grid": {
    category: "features",
    slug: "results-grid",
    title: "Grilă rezultate MySQL — filtrare și editare | VloamDb",
    description: "Navighează rezultatele MySQL cu bară WHERE, scurtături de timp, grilă canvas, ajutoare pentru celule, încărcare valori lungi complete și export CSV/JSON pe macOS și Windows.",
    kicker: "REZULTATE",
    h1: "Bară WHERE, scurtături de timp, grilă rapidă.",
    lead: "Filtrează cu istoric, copiază celule ca SQL, inspectează valorile lungi complet și navighează seturi mari fără senzația de client greu.",
    sections: [
      {
        heading: "Filtrează fără să rescrii toată interogarea",
        body: "Folosește bara WHERE cu indicii de coloane, istoric WHERE și chipuri de timp (azi, ieri, luna trecută și altele).",
        bullets: [
          "Navigare paginată cu o dimensiune de pagină implicită pe care o setezi",
          "Arată/ascunde coloane; căutare în grilă cu evidențiere",
          "Sortează coloanele (antetul se sincronizează cu ORDER BY); grilă canvas implicit (sau DOM)",
          "Taburi multi-rezultat sub o singură consolă",
        ],
      },
      {
        heading: "Sortare pe antet care se potrivește cu ce rulezi",
        body: "Click pe săgețile coloanei pentru sortare; schimbarea se scrie în ORDER BY vizibil. Listele multi-coloană păstrează cheile secundare în loc să le șteargă.",
      },
      {
        heading: "Celule și rânduri care te ajută să livrezi",
        body: "Copiază celule, construiește liste IN, filtrează după valoare, vezi JSON-ul rândului și copiază INSERT / UPDATE / DELETE. Deschide detaliile celulei pentru text brut, JSON sau decodare URL — și încarcă valoarea completă când a fost truncată.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
      {
        href: "/ro/db/features/import-export/",
        label: "Import și export",
      },
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
    ],
  },
  "features/import-export": {
    category: "features",
    slug: "import-export",
    title: "Import, export MySQL și grafice | VloamDb",
    description: "Export/import SQL al bazei MySQL în streaming cu progres și anulare. Exportă rezultatele interogărilor în CSV/JSON. Grafice pentru seturi mici. macOS și Windows.",
    kicker: "IMPORT / EXPORT",
    h1: "Mută datele înăuntru și afară fără dramă.",
    lead: "Exportă o bază ca SQL, importă un dump cu progres pe care îl poți anula și trimite rezultatele interogărilor ca CSV sau JSON. Grafice opționale pentru seturi mici.",
    sections: [
      {
        heading: "Dump-uri de baze",
        body: "Alege tabelele, streamează fișierul, urmărește progresul, anulează dacă e nevoie. Conexiunile doar citire blochează scrierile de import/export.",
      },
      {
        heading: "Rezultate și grafice",
        body: "Exportă în streaming rezultatul curent. Construiește grafice bară, linie sau pie când un set mic e suficient ca să vezi forma.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/results-grid/",
        label: "Grilă de rezultate",
      },
      {
        href: "/ro/db/features/production-readonly/",
        label: "Producție doar citire",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
    ],
  },
  "features/themes-and-shortcuts": {
    category: "features",
    slug: "themes-and-shortcuts",
    title: "Teme, fonturi și scurtături pentru clientul MySQL | VloamDb",
    description: "Teme light/dark, palete IDE, fonturi UI și editor, scurtături personalizabile în stil JetBrains și UI en/zh-CN. VloamDb pe macOS și Windows.",
    kicker: "TEME ȘI SCURTĂTURI",
    h1: "Fă-l să se simtă ca editorul tău.",
    lead: "Alege o temă și un font care se potrivesc cu IDE-ul tău. Remapează scurtăturile. Comută English sau 中文. Clientul ar trebui să se potrivească cu mâinile tale.",
    sections: [
      {
        heading: "Arată și tastează pe stilul tău",
        body: "Light, dark sau urmează sistemul. Palete inspirate de IDE-uri familiare. Font UI separat și fonturi pentru editor/grilă.",
      },
      {
        heading: "Scurtături pe care le poți schimba",
        body: "Valori implicite ca în JetBrains pentru căutare și rulare — apoi remapează tastele editorului și cele globale din Setări. Ecranul de bun venit arată pe cele pe care le folosești cel mai mult.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
      {
        href: "/ro/db/features/sql-console/",
        label: "Consolă SQL",
      },
      {
        href: "/ro/db/features/connections/",
        label: "Conexiuni și SSH",
      },
    ],
  },
  "articles/mysql-client-mac": {
    category: "articles",
    slug: "mysql-client-mac",
    order: 20,
    title: "Client MySQL rapid pentru Mac | VloamDb",
    description: "Cauți un client MySQL rapid pentru Mac? Compară suite vs clienți concentrați: Apple Silicon, SSH, producție doar citire și căutare de la tastatură. Include VloamDb.",
    kicker: "GHID",
    h1: "Client MySQL rapid pentru Mac",
    lead: "Ai nevoie de viteză, siguranță pe producție și taste care se potrivesc cu IDE-ul — nu fiecare funcție din catalog.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Echipa de produs VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Pornește de la fluxul tău zilnic",
        body: "Listează ce faci în fiecare zi: conectează, inspectează schema, rulează SELECT/UPDATE, exportă rânduri. Ignoră funcțiile pe care le atingi o dată pe trimestru.",
        bullets: [
          "Folosești doar MySQL? Un client pe un singur motor e adesea mai rapid",
          "Sari între multe tabele? Căutarea din paletă bate clickurile în arbore",
          "Atingi producția? Doar citire + etichete color sunt obligatorii",
        ],
      },
      {
        heading: "Verificări specifice Mac",
        body: "Preferă aplicații native sau bine împachetate cu build-uri Apple Silicon, consum rezonabil de memorie și scurtături care nu se luptă cu macOS.",
      },
      {
        heading: "Încearcă înainte să te angajezi",
        body: "Descarcă un build de probă, conectează-te la o bază staging și rulează rutina ta reală de dimineață. VloamDb oferă o probă completă de 15 zile după autentificare și unlock o singură dată.",
      },
    ],
    related: [
      {
        href: "/ro/db/articles/mysql-client-recommendations/",
        label: "Cei mai buni clienți MySQL comparați",
      },
      {
        href: "/ro/db/alternatives/navicat/",
        label: "Alternativă la Navicat",
      },
      {
        href: "/ro/db/changelog/",
        label: "Note de lansare",
      },
    ],
  },
  "alternatives/tableplus": {
    category: "alternatives",
    slug: "tableplus",
    title: "Alternativă la TablePlus — client MySQL ușor | VloamDb",
    description: "Cauți o alternativă la TablePlus pe Mac sau Windows? VloamDb este un client desktop MySQL concentrat, cu căutare tabele dublu-Shift, mod prod doar citire și unlock o singură dată.",
    kicker: "ALTERNATIVĂ LA TABLEPLUS",
    h1: "TablePlus ți se pare greu? Încearcă un client desktop doar pentru MySQL.",
    lead: "O alternativă la TablePlus se potrivește când te conectezi mai ales la MySQL, navighezi tabele și rulezi SQL — un client pe un singur motor poate fi mai rapid de deschis și mai ușor de plătit o dată.",
    sections: [
      {
        heading: "Când TablePlus e mai mult decât ai nevoie",
        body: "TablePlus suportă multe baze și împachetează mult UI. E grozav pentru echipe poliglote — dar developerii solo și echipele doar MySQL plătesc adesea pentru amploare pe care nu o deschid niciodată.",
        bullets: [
          "Licența sau abonamentul pe loc se adună",
          "Suprafață UI mare pentru SELECT/UPDATE zilnic simplu",
          "Multe power-feature-uri vizează adminii multi-DB",
        ],
      },
      {
        heading: "Ce optimizează VloamDb",
        body: "Doar MySQL. Baze cu stea, căutare dublu-Shift în stil JetBrains, consolă SQL și conexiuni de producție doar citire — local-first în mod implicit.",
        bullets: [
          "Paletă dublu-Shift ca să sari la orice tabel",
          "Etichete color + doar citire pentru producție",
          "Probă, apoi unlock o singură dată — nu încă un abonament",
        ],
      },
      {
        heading: "Cine ar trebui să încerce trecerea",
        body: "Dezvoltatori backend și echipe mici unde MySQL e 90%+ din munca cu baze. Păstrează TablePlus alături dacă tot ai nevoie de Postgres sau Redis săptămânal.",
      },
    ],
    switchTriggers: [
      "Deschizi TablePlus mai ales pentru conexiuni MySQL",
      "Căutarea unui tabel tot înseamnă clickuri prin arborele din sidebar",
      "Vrei o aplicație nativă Mac/Windows cu un model mai simplu plătește-o-dată",
    ],
    comparisonHeading: "TablePlus vs VloamDb pentru MySQL",
    comparison: [
      {
        label: "Domeniu baze",
        them: "Multe motoare",
        us: "Doar MySQL",
      },
      {
        label: "Găsire tabel",
        them: "Arbore + căutare",
        us: "Paletă dublu-Shift",
      },
      {
        label: "Siguranță producție",
        them: "Variază",
        us: "Doar citire + etichete color",
      },
      {
        label: "Prețuri",
        them: "Licență / abonament",
        us: "Probă + unlock o singură dată",
      },
    ],
    comparisonThemLabel: "TablePlus",
    comparisonUsLabel: "VloamDb",
    verdict: "TablePlus strălucește când jonglezi motoare. VloamDb câștigă când MySQL e treaba — buclă zilnică mai ușoară, căutare de la tastatură și fără taxă recurentă pe loc.",
    faq: [
      {
        q: "VloamDb suportă PostgreSQL ca TablePlus?",
        a: "Nu — VloamDb este doar MySQL prin design. Păstrează TablePlus sau alt instrument alături dacă ai nevoie de mai multe motoare.",
      },
      {
        q: "Pot folosi tuneluri SSH?",
        a: "Da. Conexiunile denumite suportă SSH acolo unde mediul tău o cere.",
      },
      {
        q: "Există o perioadă de probă?",
        a: "Da — descarcă pe macOS sau Windows, rulează fluxul real pe staging, apoi deblochează o dată dacă se potrivește.",
      },
    ],
    related: [
      {
        href: "/ro/db/alternatives/navicat/",
        label: "Alternativă la Navicat",
      },
      {
        href: "/ro/db/articles/mysql-client-mac/",
        label: "Client MySQL pentru Mac",
      },
    ],
    peerLinks: peerLinks("tableplus", PEER_LABELS),
  },
  "alternatives/beekeeper-studio": {
    category: "alternatives",
    slug: "beekeeper-studio",
    title: "Alternativă la Beekeeper Studio pentru MySQL | VloamDb",
    description: "Compară Beekeeper Studio cu un client doar MySQL. VloamDb țintește munca zilnică MySQL cu scurtături IDEA, baze cu stea și confidențialitate local-first pe Mac și Windows.",
    kicker: "ALTERNATIVĂ LA BEEKEEPER",
    h1: "Beekeeper e grozav — când MySQL e 90% din ziua ta",
    lead: "Beekeeper open-source acoperă multe baze. VloamDb schimbă amploarea pe un flux zilnic MySQL mai strâns și un unlock simplu o singură dată.",
    sections: [
      {
        heading: "Alege Beekeeper când",
        body: "Ai nevoie de un client gratuit pentru MySQL, Postgres, SQLite și altele — sau self-hostezi și vrei open source.",
        bullets: [
          "Acoperire multi-bază într-un UI cu taburi",
          "Ediția community e gratuită la început",
          "Urmărirea auditului open source contează pentru echipă",
        ],
      },
      {
        heading: "Alege VloamDb când",
        body: "MySQL e treaba. Vrei căutare tabele dublu-Shift, producție doar citire implicit și o aplicație nativă tunată pe acea buclă — nu încă un tab într-un shell multi-DB.",
        bullets: [
          "Căutare și SQL cu tastatura pe primul loc",
          "Baze cu stea pentru pornirea de dimineață",
          "Probă, apoi unlock WeChat o singură dată (nu abonament)",
        ],
      },
    ],
    switchTriggers: [
      "Taburile Beekeeper se înmulțesc, dar interoghezi doar MySQL",
      "Vrei scurtături în stil IDEA în loc să cauți prin meniuri",
      "Producție doar citire și etichete color sunt cerințe zilnice",
    ],
    comparisonHeading: "Beekeeper Studio vs VloamDb",
    comparison: [
      {
        label: "Domeniu",
        them: "Open-source multi-DB",
        us: "Aplicație nativă doar MySQL",
      },
      {
        label: "Căutare tabele",
        them: "Sidebar + filtre",
        us: "Paletă dublu-Shift",
      },
      {
        label: "Prețuri",
        them: "Nivel gratuit + planuri plătite",
        us: "Probă + unlock o singură dată",
      },
      {
        label: "Confidențialitate",
        them: "Local în mod implicit",
        us: "Local-first în mod implicit",
      },
    ],
    comparisonThemLabel: "Beekeeper",
    comparisonUsLabel: "VloamDb",
    verdict: "Păstrează Beekeeper pentru munca poliglotă. Treci la VloamDb când MySQL e singurul motor pe care îl deschizi înainte de prânz — și vrei acea buclă optimizată.",
    faq: [
      {
        q: "Este VloamDb open source ca Beekeeper?",
        a: "Nu — este o aplicație desktop comercială concentrată, cu o probă generoasă și unlock o singură dată, nu un model community edition.",
      },
      {
        q: "Pot rula ambele?",
        a: "Da. Mulți dezvoltatori păstrează Beekeeper pentru Postgres/SQLite și VloamDb pentru MySQL zilnic.",
      },
    ],
    related: [
      {
        href: "/ro/db/alternatives/tableplus/",
        label: "Alternativă la TablePlus",
      },
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
    ],
    peerLinks: peerLinks("beekeeper-studio", PEER_LABELS),
  },
  "alternatives/dbeaver": {
    category: "alternatives",
    slug: "dbeaver",
    title: "Alternativă la DBeaver — client MySQL concentrat | VloamDb",
    description: "DBeaver prea greu pentru MySQL zilnic? VloamDb este un client desktop MySQL ușor, cu căutare de la tastatură, mod prod doar citire și unlock o singură dată pe Mac și Windows.",
    kicker: "ALTERNATIVĂ LA DBEAVER",
    h1: "DBeaver alimentează totul — până când ai nevoie doar de MySQL",
    lead: "DBeaver este briceagul elvețian al instrumentelor de baze. VloamDb e bisturiul: conectează, găsește un tabel, rulează SQL — fără bagajul Eclipse.",
    sections: [
      {
        heading: "Când DBeaver se simte lent pe MySQL",
        body: "Greutatea Java/Electron, proliferarea pluginurilor și panourile orientate pe DBA ajută când administrezi zece motoare — dar încetinesc un SELECT simplu pe o bază MySQL staging.",
        bullets: [
          "Pornire la rece lungă pe laptopuri mai vechi",
          "Navigarea pe arbore domină munca simplă de browse",
          "Funcțiile enterprise pe care nu le dai click tot se încarcă",
        ],
      },
      {
        heading: "Ce taie VloamDb",
        body: "Fără marketplace de pluginuri — doar conexiuni MySQL, baze cu stea, căutare tabele dublu-Shift, consolă SQL și o grilă rapidă.",
        bullets: [
          "Aplicație nativă Mac/Windows — senzație mai ușoară",
          "Scurtături în stil IDEA din cutie",
          "Conexiuni de producție doar citire integrate",
        ],
      },
      {
        heading: "Păstrează DBeaver când",
        body: "Ai nevoie de diagrame ER între motoare, instrumente DBA la nivel de echipă sau JDBC către orice suportă JDBC. VloamDb nu încearcă să înlocuiască asta.",
      },
    ],
    switchTriggers: [
      "Aștepți pornirea DBeaver doar ca să rulezi o interogare MySQL",
      "Echipa s-a standardizat pe MySQL, dar tot livrează un client universal",
      "Vrei căutare tabele cu tastatura pe primul loc, fără pluginuri",
    ],
    comparisonHeading: "DBeaver vs VloamDb pentru dezvoltatori MySQL",
    comparison: [
      {
        label: "Greutate aplicație",
        them: "Shell JDBC universal",
        us: "Aplicație nativă doar MySQL",
      },
      {
        label: "Buclă zilnică",
        them: "Arbore + editor SQL + pluginuri",
        us: "Conectează → Shift×2 → SQL",
      },
      {
        label: "Utilizator țintă",
        them: "DBA + dev poliglot",
        us: "Dezvoltatori de aplicații pe MySQL",
      },
      {
        label: "Prețuri",
        them: "Community + Enterprise",
        us: "Probă + unlock o singură dată",
      },
    ],
    comparisonThemLabel: "DBeaver",
    comparisonUsLabel: "VloamDb",
    verdict: "Folosește DBeaver când peisajul de baze e dezordonat. Folosește VloamDb când MySQL e singurul tab pe care îl deschizi toată săptămâna.",
    faq: [
      {
        q: "Se poate conecta VloamDb la Postgres sau Oracle?",
        a: "Nu — prin design. Păstrează DBeaver pentru acele motoare și folosește VloamDb pentru munca zilnică MySQL.",
      },
      {
        q: "Importă conexiunile DBeaver?",
        a: "Nu automat — recreează conexiunile denumite în VloamDb. Acreditările rămân pe mașina ta.",
      },
      {
        q: "SSH și SSL?",
        a: "Conexiunile MySQL denumite suportă tuneluri SSH acolo unde mediul tău o cere.",
      },
    ],
    related: [
      {
        href: "/ro/db/articles/mysql-client-windows/",
        label: "Client MySQL pentru Windows",
      },
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare dublu-Shift",
      },
    ],
    peerLinks: peerLinks("dbeaver", PEER_LABELS),
  },
  "alternatives/datagrip": {
    category: "alternatives",
    slug: "datagrip",
    title: "O alternativă ușoară la DataGrip pentru MySQL | VloamDb",
    description: "VloamDb este o alternativă ușoară la DataGrip pentru dezvoltatori MySQL: flux cu tastatura pe primul loc, etichete color de producție și mod doar citire, local-first pe macOS și Windows.",
    kicker: "ALTERNATIVĂ LA DATAGRIP",
    h1: "O alternativă ușoară la DataGrip pentru MySQL",
    lead: "DataGrip este un IDE multi-bază puternic. VloamDb e opțiunea mai îngustă când MySQL e treaba — rapid de deschis, cu tastatura pe primul loc și atent la producție.",
    sections: [
      {
        heading: "Când DataGrip e mai mult decât nevoile zilnice MySQL",
        body: "DataGrip excelează pe Postgres, Redis, Mongo și altele. Echipele de aplicații care interoghează doar MySQL plătesc adesea pentru tooling cross-engine și un footprint JVM mai greu.",
        bullets: [
          "Abonament legat de ecosistemul JetBrains",
          "Cost de pornire la rece și memorie pe laptopuri",
          "Funcții avansate țintite spre DBA poligloți",
        ],
      },
      {
        heading: "Ce păstrează VloamDb din playbook-ul JetBrains",
        body: "Căutare tabele dublu-Shift, scurtături consolă SQL, baze cu stea și producție doar citire — tunate pentru MySQL, nu pentru cincisprezece drivere.",
        bullets: [
          "Căutare tabele cu tastatura pe primul loc (Shift×2)",
          "Conexiuni denumite + SSH opțional",
          "Stocare acreditări local-first",
        ],
      },
      {
        heading: "Contrast de prețuri și licențiere",
        body: "DataGrip e pe abonament prin JetBrains. VloamDb oferă o probă completă de 15 zile după autentificare pe macOS și Windows, apoi unlock o singură dată — fără factură recurentă pe loc pentru un flux pe un singur motor.",
      },
    ],
    switchTriggers: [
      "Licența JetBrains acoperă IDE-ul, dar nu încă un loc DataGrip",
      "Te conectezi doar la staging și producție MySQL",
      "Vrei taste ca în IDEA fără costul de pornire JVM",
    ],
    comparisonHeading: "DataGrip vs VloamDb pentru MySQL",
    comparison: [
      {
        label: "Focus MySQL",
        them: "Da (printre multe motoare)",
        us: "Da — doar MySQL",
      },
      {
        label: "Flux de la tastatură",
        them: "Da",
        us: "Da",
      },
      {
        label: "Multi-bază",
        them: "Da",
        us: "Nu",
      },
      {
        label: "Client ușor",
        them: "Nu",
        us: "Da",
      },
      {
        label: "IDE complet de baze",
        them: "Da",
        us: "Nu",
      },
      {
        label: "Siguranță producție",
        them: "Da",
        us: "Etichete color + doar citire",
      },
    ],
    comparisonThemLabel: "DataGrip",
    comparisonUsLabel: "VloamDb",
    verdict: "Alege DataGrip când ai nevoie de un IDE multi-engine complet. Alege VloamDb când MySQL e treaba zilnică și vrei un client mai ușor, cu tastatura pe primul loc, cu etichete color de producție și mod doar citire.",
    faq: [
      {
        q: "VloamDb suportă Redis sau Postgres ca DataGrip?",
        a: "Nu — doar MySQL. Folosește DataGrip sau alt instrument pentru celelalte motoare alături de VloamDb.",
      },
      {
        q: "Scurtăturile de tastatură sunt similare?",
        a: "Da — căutarea dublu-Shift și tastele familiare de rulare oglindesc obiceiurile IntelliJ/DataGrip.",
      },
      {
        q: "Echipele pot încerca înainte să treacă?",
        a: "Da — descarcă build-urile macOS sau Windows și rulează mai întâi rutina de luni pe staging.",
      },
    ],
    related: [
      {
        href: "/ro/db/features/shift-search/",
        label: "Căutare tabele dublu-Shift",
      },
      {
        href: "/ro/db/articles/mysql-client-mac/",
        label: "Client MySQL pentru Mac",
      },
    ],
    peerLinks: peerLinks("datagrip", PEER_LABELS),
  },
  "alternatives/mysql-workbench": {
    category: "alternatives",
    slug: "mysql-workbench",
    title: "Alternativă la MySQL Workbench — GUI ușor | VloamDb",
    description: "Alternativă la MySQL Workbench pentru munca zilnică de dev: client nativ mai rapid, căutare tabele de la tastatură, producție doar citire, descărcare de probă pe macOS și Windows.",
    kicker: "ALTERNATIVĂ LA MYSQL WORKBENCH",
    h1: "Alternativă la MySQL Workbench pentru interogări zilnice de dezvoltare",
    lead: "MySQL Workbench e gratuit și oficial — dar lent pentru bucla conectare → găsește tabel → rulează SQL. O alternativă ca VloamDb țintește dezvoltatorii care trăiesc în SELECT, nu în modelarea de schema.",
    sections: [
      {
        heading: "Unde Workbench își arată vârsta",
        body: "Modelarea, migrarea și instrumentele de admin server adaugă greutate când ai nevoie doar de o grilă și un editor SQL.",
        bullets: [
          "UI greu pentru sarcini simple de browse",
          "Căutarea unui tabel înseamnă adesea expandarea manuală a schemelor",
          "Recenzii mixte despre senzația pe Apple Silicon și Windows 11",
        ],
      },
      {
        heading: "Ce adaugă un client de zi cu zi",
        body: "VloamDb renunță la suitele de modelare pentru căutare dublu-Shift, baze cu stea, istoric SQL și etichete de producție doar citire.",
      },
      {
        heading: "Când să lași Workbench instalat",
        body: "Reverse-engineer de diagrame ER, vrăjitori de admin server sau instrumentele de migrare Oracle — Workbench tot se potrivește. Folosește VloamDb alături pentru accesul orar la MySQL.",
      },
    ],
    switchTriggers: [
      "Nu deschizi niciodată tab-ul de modelare, dar lansezi Workbench zilnic",
      "Găsirea unui tabel ia mai multe clickuri decât scrierea interogării",
      "Vrei conexiuni prod doar citire fără clutter de admin",
    ],
    comparisonHeading: "MySQL Workbench vs VloamDb",
    comparison: [
      {
        label: "Focus",
        them: "Model + admin + SQL",
        us: "Conectare zilnică + SQL",
      },
      {
        label: "Găsire tabel",
        them: "Arbore de schemă",
        us: "Paletă dublu-Shift",
      },
      {
        label: "Cost",
        them: "Gratuit (Oracle)",
        us: "Probă + unlock o singură dată",
      },
      {
        label: "Platforme",
        them: "Mac / Windows / Linux",
        us: "macOS + Windows",
      },
    ],
    comparisonThemLabel: "MySQL Workbench",
    comparisonUsLabel: "VloamDb",
    verdict: "Gratuitul bate plătitul când ai nevoie de modelare. VloamDb câștigă ca alternativă la MySQL Workbench când viteza și fluxul de la tastatură contează mai mult decât diagramele ER.",
    faq: [
      {
        q: "Este VloamDb gratuit ca Workbench?",
        a: "Autentifică-te pentru o probă completă de 15 zile; folosirea pe termen lung necesită unlock o singură dată — nu un abonament.",
      },
      {
        q: "Înlocuiește migrările Workbench?",
        a: "Nu — păstrează Workbench pentru modelare/migrare; folosește VloamDb pentru interogările zilnice.",
      },
    ],
    related: [
      {
        href: "/ro/db/articles/mysql-client-windows/",
        label: "Client MySQL pentru Windows",
      },
      {
        href: "/ro/db/alternatives/dbeaver/",
        label: "Alternativă la DBeaver",
      },
    ],
    peerLinks: peerLinks("mysql-workbench", PEER_LABELS),
  },
  "alternatives/heidi-sql": {
    category: "alternatives",
    slug: "heidi-sql",
    title: "Alternativă la HeidiSQL — client MySQL pentru Mac și Windows",
    description: "Compară HeidiSQL cu un client MySQL concentrat. VloamDb adaugă căutare tabele dublu-Shift, conexiuni cu etichete color și producție doar citire pe Mac și Windows.",
    kicker: "ALTERNATIVĂ LA HEIDISQL",
    h1: "O alternativă la HeidiSQL pentru munca MySQL cu tastatura pe primul loc",
    lead: "HeidiSQL e gratuit, open source și acum disponibil pe Windows, Linux și macOS. VloamDb e opțiunea mai îngustă pentru dezvoltatorii MySQL care prețuiesc căutarea din paletă, bazele cu stea și un flux evident de producție doar citire.",
    sections: [
      {
        heading: "De ce un utilizator HeidiSQL tot compară",
        body: "Suportul de platformă nu mai e factorul decisiv. Diferența e interacțiunea zilnică: VloamDb reduce navigarea pe arbore și face conexiunile sensibile vizual distincte.",
        bullets: [
          "Paletă dublu-Shift în loc de navigare repetată pe arbore",
          "Baze cu stea pentru schemele pe care le redeschizi zilnic",
          "Etichete color și mod opțional doar citire pentru producție",
        ],
      },
      {
        heading: "Flux zilnic cross-platform",
        body: "VloamDb livrează .dmg și .exe cu aceleași scurtături: căutare dublu-Shift, baze cu stea, consolă SQL, producție doar citire.",
      },
    ],
    switchTriggers: [
      "Găsirea unui tabel tot înseamnă navigare pe arbori lungi",
      "Vrei ca conexiunile de producție să arate altfel și să rămână doar citire",
      "Munca ta cu baze e doar MySQL pe Mac și Windows",
    ],
    comparisonHeading: "HeidiSQL vs VloamDb",
    comparison: [
      {
        label: "Platforme",
        them: "Windows, Linux, macOS",
        us: "macOS, Windows",
      },
      {
        label: "Domeniu baze",
        them: "Mai multe motoare",
        us: "Doar MySQL",
      },
      {
        label: "Căutare",
        them: "Liste filtrate",
        us: "Paletă dublu-Shift",
      },
      {
        label: "Prețuri",
        them: "Gratuit / donate",
        us: "Probă + unlock o singură dată",
      },
    ],
    comparisonThemLabel: "HeidiSQL",
    comparisonUsLabel: "VloamDb",
    verdict: "Alege HeidiSQL când acoperirea gratuită, open-source, multi-engine contează cel mai mult. Încearcă VloamDb când MySQL e treaba și căutarea de la tastatură plus garanțiile de producție economisesc mai mult timp.",
    faq: [
      {
        q: "Pot importa exporturi de sesiune HeidiSQL?",
        a: "Recreează conexiunile manual — acreditările rămân locale. Majoritatea developerilor oglindesc host/user/database în câteva minute.",
      },
    ],
    related: [
      {
        href: "/ro/db/alternatives/mysql-workbench/",
        label: "Alternativă la MySQL Workbench",
      },
      {
        href: "/ro/db/articles/mysql-client-windows/",
        label: "Ghid client MySQL pe Windows",
      },
    ],
    peerLinks: peerLinks("heidi-sql", PEER_LABELS),
  },
  "articles/mysql-client-windows": {
    category: "articles",
    slug: "mysql-client-windows",
    order: 30,
    title: "Client MySQL rapid pentru Windows | VloamDb",
    description: "Cauți un client MySQL rapid pentru Windows? Prioritizează senzația nativă, SSH, producție doar citire și căutare de la tastatură. Include proba VloamDb pe Windows 10/11.",
    kicker: "GHID WINDOWS",
    h1: "Client MySQL rapid pentru Windows",
    lead: "Evită bloat-ul Electron dacă poți. Prioritizează senzația nativă, conexiuni prod sigure și scurtături care se potrivesc cu felul în care lucrezi deja într-un IDE.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Echipa de produs VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Checklist pentru fluxul zilnic",
        body: "Conectează → găsește tabel → rulează SQL → exportă rânduri. Clientul tău ar trebui să facă acești patru pași rapizi, nu să arate cincisprezece motoare de baze.",
        bullets: [
          "Conexiuni denumite + tunel SSH",
          "Mod doar citire pentru producție",
          "Căutare tabele fără clickuri în arbore",
        ],
      },
      {
        heading: "Încearcă înainte să standardizezi",
        body: "Instalează pe o bază staging și rulează rutina ta reală de luni. VloamDb oferă o probă limitată pe Windows și unlock o singură dată.",
      },
    ],
    related: [
      {
        href: "/ro/db/articles/mysql-client-recommendations/",
        label: "Cei mai buni clienți MySQL comparați",
      },
      {
        href: "/ro/db/articles/mysql-client-mac/",
        label: "Client MySQL pentru Mac",
      },
      {
        href: "/ro/db/alternatives/dbeaver/",
        label: "Alternativă la DBeaver",
      },
    ],
  },
  "articles/mysql-client-recommendations": {
    category: "articles",
    slug: "mysql-client-recommendations",
    order: 1,
    title: "Cei mai buni clienți MySQL în 2026: 6 instrumente GUI comparate",
    description: "Compară Navicat, DBeaver, MySQL Workbench, HeidiSQL, TablePlus și VloamDb după preț, platformă, suport baze, SSH și flux zilnic.",
    kicker: "GHID CLIENȚI MYSQL 2026",
    h1: "Cei mai buni clienți MySQL în 2026: alege după munca reală",
    lead: "Nu există un singur cel mai bun client MySQL. Alegerea corectă depinde dacă ai nevoie de multe motoare de baze, instrumente de modelare, o aplicație Windows gratuită sau o buclă scurtă conectare → găsește tabel → rulează SQL. Acest ghid oferă fiecăruia dintre cele șase instrumente populare un use case corect, apoi arată cum să le testezi pe propria bază staging.",
    publishedDate: "2026-09-09",
    updatedDate: "2026-09-09",
    author: "Echipa de produs VloamDb",
    authorHref: "/about/",
    readingMinutes: 8,
    editorialNote: "Dezvăluire: acest ghid este publicat de echipa din spatele VloamDb. Observațiile despre VloamDb vin din construirea și folosirea produsului. Detaliile competitorilor se bazează pe paginile oficiale de produs linkate mai jos; este un ghid pe use case, nu un benchmark independent sau un ranking plătit.",
    sections: [
      {
        heading: "Răspunsul scurt: alege după use case",
        body: "Pornește de la munca pe care o repeți în fiecare zi, nu de pe cea mai lungă listă de funcții. O suită largă de baze e valoroasă când gestionezi mai multe motoare. Dacă aproape toată munca e în MySQL, un client concentrat poate elimina meniuri și setup pe care nu le folosești niciodată.",
        bullets: [
          "Alege Navicat pentru o suită comercială matură și administrare avansată",
          "Alege DBeaver când suportul gratuit, open-source, multi-bază contează cel mai mult",
          "Alege MySQL Workbench pentru instrumentele oficiale de modelare și administrare MySQL",
          "Alege HeidiSQL pentru un client gratuit, open-source, cu o lungă istorie pe Windows",
          "Alege TablePlus pentru o experiență desktop multi-bază șlefuită",
          "Încearcă VloamDb pentru un flux MySQL concentrat pe macOS sau Windows",
        ],
      },
      {
        heading: "Judecă minutele pe care le repeți, nu funcțiile rare",
        body: "În dezvoltarea zilnică, acțiunile mici domină experiența: deschiderea unei conexiuni, găsirea unui tabel, rularea unui statement, citirea unei valori lungi și exportul câtorva rânduri. O funcție folosită o dată pe trimestru nu ar trebui să cântărească mai greu decât fricțiunea pe care o simți de cincizeci de ori pe zi.",
        bullets: [
          "Cronometrează cât durează să deschizi baza și tabelul obișnuit",
          "Verifică dacă scurtăturile de tastatură se potrivesc cu obiceiurile din editor",
          "Confirmă SSH, stocarea acreditărilor și garanțiile de producție",
          "Deschide o schemă mare și un fișier SQL lung înainte să judeci responsivitatea",
          "Calculează costul real pentru fiecare membru al echipei, inclusiv reînnoirile",
        ],
      },
      {
        heading: "Navicat: matur și larg, cu un preț comercial",
        body: "Navicat e o alegere rezonabilă când ai nevoie de o suită șlefuită, mai multe motoare de baze, transfer de date, modelare și administrare mai profundă într-un singur produs. Compromisul e costul și o suprafață mai mare decât ar putea avea nevoie un dezvoltator doar MySQL. Dacă folosești instrumentele avansate în fiecare săptămână, prețul poate fi justificat; dacă rulezi mai ales SELECT, compară mai întâi un client mai mic.",
      },
      {
        heading: "DBeaver: puternicul default gratuit multi-bază",
        body: "DBeaver Community e adesea cea mai sigură recomandare pentru dezvoltatorii care comută între MySQL, PostgreSQL, SQLite și alte motoare. E gratuit, open source și extensibil. Acea amploare înseamnă și mai multe panouri și configurare. Testează pornirea, navigarea tabelelor și consumul de memorie pe propriul computer în loc să accepți fie „puternic”, fie „greu” ca verdict universal.",
      },
      {
        heading: "MySQL Workbench: alege-l pentru tooling-ul oficial",
        body: "MySQL Workbench se potrivește utilizatorilor care prețuiesc un instrument întreținut de Oracle, modelare vizuală, administrare de server și proiectare de schemă. Poate părea mai puțin direct pentru browsing-ul zilnic rapid decât clienții mai noi. Alege-l pentru că ai nevoie de fluxul de modelare sau administrare — nu doar pentru că e download-ul oficial.",
      },
      {
        heading: "HeidiSQL: practic, gratuit și nu mai e doar Windows",
        body: "HeidiSQL rămâne cel mai cunoscut ca un client Windows rapid, dar site-ul oficial listează acum și build-uri Linux și macOS. E gratuit și open source, cu o interfață practică pentru interogări și sarcini de date comune. Pentru că lansările non-Windows sunt mai noi, testează exact build-ul și fluxul de care are nevoie echipa ta, în loc să te bazezi pe vechea reputație „doar Windows”.",
      },
      {
        heading: "TablePlus: șlefuit când lucrezi pe mai multe motoare",
        body: "TablePlus se potrivește dezvoltatorilor care vor o interfață desktop curată și se conectează la mai mult decât MySQL. Suportul larg de motoare e util, dar licențierea și limitele de funcții ar trebui verificate față de planul actual. Se potrivește mai bine când polish-ul vizual și munca multi-bază contează mai mult decât un flux doar MySQL.",
      },
      {
        heading: "VloamDb: concentrat pe bucla zilnică MySQL",
        body: "VloamDb e pentru dezvoltatorii care petrec cea mai mare parte a zilei în MySQL pe macOS sau Windows. Căutarea tabelelor dublu-Shift, bazele cu stea, consola SQL, conexiunile cu etichete color și modul opțional de producție doar citire scurtează munca repetată. Nu e alegerea potrivită pentru PostgreSQL, Oracle, modelare cross-engine sau un toolkit DBA greu. Autentifică-te pentru o probă completă de 15 zile, apoi deblochează folosirea pe termen lung cu o plată unică de $4.99 dacă fluxul se potrivește.",
      },
      {
        heading: "Rulează acest test de 30 de minute pe staging înainte să treci",
        body: "Un test pe staging îți spune mai mult decât screenshot-uri sau tabele de funcții. Folosește aceeași conexiune și aceleași sarcini în două clienți și notează unde te oprești, întinzi mâna după mouse sau te temi să greșești. Folosim acest flux când rafinăm VloamDb pentru că acțiunile repetate dezvăluie fricțiunea mai repede decât o checklistă lungă.",
        bullets: [
          "Creează o conexiune denumită prin setup-ul SSH pe care echipa îl folosește cu adevărat",
          "Deschide o schemă cu multe tabele și găsește trei tabele din memorie",
          "Rulează un statement, o selecție și un script mai lung",
          "Filtrează și sortează rezultatele, inspectează o celulă JSON sau text lungă, apoi exportă CSV",
          "Marchează o conexiune ca producție și confirmă cum sunt prevenite scrierile",
          "Închide aplicația, redeschide-o și revino la aceeași bază și același script",
        ],
      },
      {
        heading: "Cel mai bun client e cel care elimină fricțiunea zilnică",
        body: "Pe scurt, alege amploarea când munca e largă și focusul când munca e concentrată. DBeaver și TablePlus servesc dezvoltatorii multi-bază; Workbench servește modelarea și administrarea oficială; HeidiSQL oferă o opțiune open-source gratuită; Navicat servește echipele care folosesc o suită comercială matură. Dacă rutina ta e pur și simplu conectare → găsește tabel → rulează SQL în MySQL, testează VloamDb exact pe acea rutină.",
      },
    ],
    faq: [
      {
        q: "Care e cel mai bun client MySQL gratuit?",
        a: "DBeaver Community e o alegere puternică cross-platform, în timp ce HeidiSQL e gratuit, open source și acum listează build-uri Windows, Linux și macOS. MySQL Workbench e gratuit și se potrivește utilizatorilor care au nevoie de instrumente oficiale de modelare sau administrare.",
      },
      {
        q: "Care client MySQL e cel mai bun pe macOS?",
        a: "Depinde de treabă. TablePlus se potrivește muncii multi-bază, DBeaver oferă acoperire gratuită largă, iar VloamDb oferă un flux concentrat doar MySQL. Testează fiecare pe Apple Silicon cu schema ta reală.",
      },
      {
        q: "Care client e mai sigur pentru o bază MySQL de producție?",
        a: "Folosește mai întâi un cont de bază cu permisiuni doar citire pe server. Modul doar citire pe client și etichetele color clare adaugă o a doua gardă utilă, dar nu înlocuiesc permisiunile bazei.",
      },
      {
        q: "Este VloamDb gratuit?",
        a: "Are o probă completă de 15 zile după autentificare. Folosirea pe termen lung costă un unlock unic de $4.99; nu e un abonament.",
      },
    ],
    sources: [
      {
        href: "https://www.navicat.com/en/products/navicat-for-mysql",
        label: "Navicat for MySQL — pagina oficială de produs",
      },
      {
        href: "https://dbeaver.io/",
        label: "DBeaver — pagina oficială de produs",
      },
      {
        href: "https://dev.mysql.com/downloads/workbench/",
        label: "MySQL Workbench — pagina oficială de descărcare",
      },
      {
        href: "https://www.heidisql.com/",
        label: "HeidiSQL — pagina oficială de produs",
      },
      {
        href: "https://tableplus.com/",
        label: "TablePlus — pagina oficială de produs",
      },
      {
        href: "https://vloam.com/db/",
        label: "VloamDb — pagina oficială de produs",
      },
    ],
    related: [
      {
        href: "/ro/db/alternatives/navicat/",
        label: "Alternativă la Navicat pentru MySQL",
      },
      {
        href: "/ro/db/alternatives/dbeaver/",
        label: "Alternativă la DBeaver pentru MySQL",
      },
      {
        href: "/ro/db/articles/mysql-client-mac/",
        label: "Cum alegi un client MySQL pentru Mac",
      },
      {
        href: "/ro/db/articles/mysql-client-windows/",
        label: "Cum alegi un client MySQL pentru Windows",
      },
      {
        href: "/ro/db/features/production-readonly/",
        label: "Conexiuni de producție doar citire",
      },
    ],
  },
};
