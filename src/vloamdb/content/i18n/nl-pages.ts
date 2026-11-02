import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const DB_PEER_SLUGS = ["navicat","tableplus","dbeaver","beekeeper-studio","datagrip","mysql-workbench","heidi-sql"] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return DB_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/nl/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_LABELS: Record<string, string> = {
  navicat: "Navicat-alternatief",
  tableplus: "TablePlus-alternatief",
  dbeaver: "DBeaver-alternatief",
  "beekeeper-studio": "Beekeeper Studio-alternatief voor MySQL",
  datagrip: "Een licht DataGrip-alternatief voor MySQL",
  "mysql-workbench": "MySQL Workbench-alternatief",
  "heidi-sql": "HeidiSQL-alternatief",
};

export const nlPages: Record<string, ContentPageData> = {
  "alternatives/navicat": {
    category: "alternatives",
    slug: "navicat",
    title: "Navicat-alternatief — Lichte MySQL-client voor Mac & Windows",
    description: "Op zoek naar een Navicat-alternatief? VloamDb is een gerichte MySQL-desktopclient met IDEA-achtige sneltoetsen, favoriete databases en local-first privacy. Probeer gratis op macOS en Windows.",
    kicker: "NAVICAT-ALTERNATIEF",
    h1: "Navicat te zwaar of te duur? Probeer een MySQL-only client.",
    lead: "Een Navicat-alternatief past als je dag connect → tabel vinden → SQL draaien is—je hebt geen suite voor elke database nodig. VloamDb houdt de dagelijkse MySQL-workflow snel en lokaal.",
    sections: [
      {
        heading: "Wanneer Navicat overkill voelt",
        body: "Teams betalen vaak voor multi-databasefuncties die ze nooit openen. Solo-developers en kleine teams hebben meestal betrouwbare MySQL-toegang, veilige productieverbindingen en een snel raster nodig—niet weer een enterprise-pakket.",
        bullets: [
          "Abonnement of licentiekosten stapelen per seat op",
          "Lange opstart en dichte UI vertragen eenvoudige taken",
          "Veel functies mikken op DBA's, niet op dagelijkse app-ontwikkeling",
        ],
      },
      {
        heading: "Wat VloamDb in plaats daarvan optimaliseert",
        body: "VloamDb doet één engine goed. Ster databases die je elke ochtend opent, dubbele Shift om naar een tabel te springen, en houd SQL-geschiedenis en resultaten onder één dak.",
        bullets: [
          "Alleen MySQL — minder oppervlak, sneller gevoel",
          "JetBrains-achtige sneltoetsen — Shift×2-zoeken, vertrouwde uitvoertoetsen",
          "Alleen-lezenmodus en kleurtags voor productie",
          "Data blijft standaard op je machine",
        ],
      },
      {
        heading: "Voor wie dit is",
        body: "Backend-developers, indie hackers en ops-mensen die in MySQL leven maar geen zware client de hele dag open willen hebben.",
      },
    ],
    switchTriggers: [
      "Je raakt alleen MySQL aan maar betaalt voor een multi-database-suite",
      "Opstarttijd en menudiepte vertragen eenvoudig SELECT-werk",
      "Je wilt toetsenbordzoeken en alleen-lezen productie zonder DBA-rommel",
    ],
    comparisonHeading: "Navicat vs VloamDb voor dagelijks MySQL-werk",
    comparison: [
      {
        label: "Bereik",
        them: "Veel database-engines",
        us: "Alleen MySQL",
      },
      {
        label: "Dagelijks focus",
        them: "Brede admin-toolkit",
        us: "Verbinden, bladeren, SQL",
      },
      {
        label: "Prijs",
        them: "Abonnement / licentielagen",
        us: "Proef, daarna eenmalige unlock",
      },
      {
        label: "Privacy",
        them: "Verschilt per setup",
        us: "Local-first standaard",
      },
    ],
    comparisonThemLabel: "Navicat",
    comparisonUsLabel: "VloamDb",
    verdict: "Als MySQL je dagelijkse driver is, ruilt VloamDb suite-breedte in voor een snellere connect → zoek → SQL-lus—met een proef en eenmalige unlock in plaats van weer een seat-abonnement.",
    faq: [
      {
        q: "Is VloamDb een volledige Navicat-vervanging?",
        a: "Voor dagelijks MySQL-werk—ja voor veel developers. Heb je Oracle, SQL Server of geavanceerde DBA-tooling nodig, houd dan een specialistische tool naast VloamDb.",
      },
      {
        q: "Ondersteunt het SSH-tunnels?",
        a: "Ja. Benoemde verbindingen kunnen SSH gebruiken waar je omgeving dat vereist.",
      },
      {
        q: "Kan ik verbindingsinstellingen uit Navicat migreren?",
        a: "Maak benoemde verbindingen opnieuw in VloamDb—credentials blijven lokaal. De meeste teams schakelen in minder dan een uur over met een proef op een staging-database.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift tabelzoeken",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console & scripts",
      },
      {
        href: "/nl/db/features/production-readonly/",
        label: "Productie alleen-lezenmodus",
      },
      {
        href: "/nl/db/articles/mysql-client-mac/",
        label: "Hoe kies je een MySQL-client op Mac",
      },
    ],
    peerLinks: peerLinks("navicat", PEER_LABELS),
  },
  "features/shift-search": {
    category: "features",
    slug: "shift-search",
    title: "Dubbele-Shift MySQL-tabelzoeken — IDEA-stijl | VloamDb",
    description: "Stop met graven in de zijbalkboom. Dubbele Shift opent een palette om elke MySQL-tabel op naam te vinden en meteen naar data te springen. Aanpasbaar. Voor Mac en Windows.",
    kicker: "SHIFT ×2 ZOEKEN",
    h1: "Dubbele Shift. Tabel gevonden.",
    lead: "Dezelfde spiergeheugen als IntelliJ: open zoeken, typ een tabelnaam, druk Enter—zonder te jagen door honderden knopen.",
    sections: [
      {
        heading: "Gebouwd voor grote schema's",
        body: "Je kent de tabelnaam. De UI moet je niet tien keer laten klikken om er te komen.",
        bullets: [
          "Werkt overal in de workspace",
          "Spatie-token match met highlight",
          "Spring direct naar het dataraster",
          "Wijs de sneltoets opnieuw toe in Instellingen als je wilt",
        ],
      },
      {
        heading: "Past bij dagelijkse heropen-gewoonten",
        body: "Ster de databases die je elke ochtend opent, gebruik daarna Dubbele Shift wanneer je een tabel erin nodig hebt.",
      },
    ],
    faq: [
      {
        q: "Welke sneltoets is het?",
        a: "Dubbele Shift standaard—vergelijkbaar met IntelliJ's zoekgebaar. Je kunt het wijzigen in Instellingen.",
      },
      {
        q: "Opent Shift vasthouden zoeken op Windows?",
        a: "Nee. v3.0.6+ negeert lange Shift-houdingen zodat valse opens zeldzaam zijn.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/starred-databases/",
        label: "Favoriete databases",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
      {
        href: "/nl/db/features/themes-and-shortcuts/",
        label: "Thema's & sneltoetsen",
      },
      {
        href: "/nl/db/features/production-readonly/",
        label: "Productie alleen-lezen",
      },
    ],
  },
  "features/production-readonly": {
    category: "features",
    slug: "production-readonly",
    title: "Alleen-lezen MySQL-verbindingen voor productie | VloamDb",
    description: "Geef productiedatabases een kleurtag en schakel alleen-lezenmodus in zodat onbedoelde writes worden geblokkeerd. Veiligere dagelijkse MySQL-client voor macOS en Windows.",
    kicker: "PRODUCTIEVEILIGHEID",
    h1: "Productieverbindingen moeten er eng uitzien—en alleen-lezen blijven.",
    lead: "Eén verkeerde klik op prod doet pijn. VloamDb maakt productie duidelijk met kleurlabels en optionele alleen-lezenmodus.",
    sections: [
      {
        heading: "Zie productie in één oogopslag",
        body: "Geef verbindingen duidelijke namen en kleurtags zodat staging en productie nooit hetzelfde lijken in de zijbalk.",
      },
      {
        heading: "Alleen-lezen wanneer het telt",
        body: "Zet alleen-lezen aan voor gevoelige verbindingen. Writes worden geblokkeerd voordat ze incidenten worden. Import en export respecteren ook alleen-lezen.",
        bullets: [
          "Optionele SSH-tunnel",
          "Nog steeds tabellen bladeren en SELECT draaien",
          "Credentials blijven op je machine",
        ],
      },
    ],
    related: [
      {
        href: "/nl/db/features/connections/",
        label: "Verbindingen & SSH",
      },
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
      {
        href: "/nl/db/features/results-grid/",
        label: "Resultatenraster",
      },
    ],
  },
  "features/connections": {
    category: "features",
    slug: "connections",
    title: "MySQL-verbindingen met SSH-tunnel | VloamDb",
    description: "Benoemde MySQL-verbindingen met kleurtags, optionele SSH-tunnel (wachtwoord of sleutel), verbinding testen en alleen-lokale credentials op macOS en Windows.",
    kicker: "VERBINDINGEN",
    h1: "Eén keer verbinden. Elke dag op dezelfde manier openen.",
    lead: "Sla benoemde MySQL-verbindingen op je machine op. Voeg SSH toe wanneer je netwerk dat nodig heeft. Kleurtags houden prod en staging uit elkaar.",
    sections: [
      {
        heading: "Dagelijkse verbindingsdetails",
        body: "Host, poort, gebruiker en wachtwoord—plus opties die ertoe doen in echte teams.",
        bullets: [
          "Benoemde verbindingen die je snel opnieuw opent",
          "SSH-tunnel met wachtwoord of privésleutel",
          "Test de verbinding voordat je opslaat en vergeet",
          "Vernieuw de databaselijst wanneer schema's wijzigen",
        ],
      },
    ],
    related: [
      {
        href: "/nl/db/features/production-readonly/",
        label: "Productie alleen-lezen",
      },
      {
        href: "/nl/db/features/starred-databases/",
        label: "Favoriete databases",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
    ],
  },
  "features/starred-databases": {
    category: "features",
    slug: "starred-databases",
    title: "Favoriete MySQL-databases — Snel heropenen | VloamDb",
    description: "Ster frequente MySQL-databases en open ze opnieuw als Verbinding/Database—zonder elke ochtend door de boom te graven. macOS en Windows.",
    kicker: "FAVORIETE DATABASES",
    h1: "Spring meteen naar de databases die je gebruikt.",
    lead: "Ster de databases die je elke dag opent. Ze verschijnen als Verbinding/Database zodat de ochtendstart kort blijft.",
    sections: [
      {
        heading: "Minder boomklikken",
        body: "Grote verbindingsbomen kosten tijd. Sterren zetten je echte dagelijkse databases één klik weg—daarna vindt Dubbele Shift de tabel.",
        bullets: [
          "Ster per verbinding/database",
          "Welkomstscherm met recent + favoriete snelkoppelingen",
          "Open als een workspace-tab die je al kent",
        ],
      },
    ],
    related: [
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
      {
        href: "/nl/db/features/connections/",
        label: "Verbindingen & SSH",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
    ],
  },
  "features/sql-console": {
    category: "features",
    slug: "sql-console",
    title: "MySQL SQL-console — Scripts, geschiedenis, uitvoeren | VloamDb",
    description: "Schrijf en voer MySQL SQL uit met highlighting, statement/selectie/alles uitvoeren, scripts en mappen, snippets, querygeschiedenis en stop. macOS en Windows.",
    kicker: "SQL-CONSOLE",
    h1: "Een slimme plek om SQL te schrijven en uit te voeren.",
    lead: "Syntax highlighting, vertrouwde sneltoetsen, scripts per database en resultaten onder je statement—zonder een zware IDE.",
    sections: [
      {
        heading: "Voer uit zoals je bedoelt",
        body: "Voer het huidige statement, de selectie of het hele script uit. Stop een lange query wanneer nodig. Uitvoeren vanuit de gutter blijft één klik weg.",
        bullets: [
          "Querygeschiedenis die je kunt doorzoeken en heropenen",
          "Scripts en mappen per database",
          "Ingebouwde en aangepaste SQL-snippets",
          "Formatteren, zoeken/vervangen en JetBrains-achtige toetsen",
        ],
      },
      {
        heading: "Vloeiend bij grote bestanden",
        body: "Scrollen en lint blijven responsief op grote scripts. Resultaattabs blijven nummeren voorbij eerdere limieten. Fouten tonen in een duidelijke card die je kunt kopiëren.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/results-grid/",
        label: "Resultatenraster",
      },
      {
        href: "/nl/db/features/themes-and-shortcuts/",
        label: "Thema's & sneltoetsen",
      },
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
    ],
  },
  "features/results-grid": {
    category: "features",
    slug: "results-grid",
    title: "MySQL-resultatenraster — filteren en bewerken | VloamDb",
    description: "Blader door MySQL-resultaten met een WHERE-balk, tijdsnelkoppelingen, canvas-raster, celhelpers, volledige lange waarden laden en CSV/JSON-export op macOS en Windows.",
    kicker: "RESULTATEN",
    h1: "WHERE-balk, tijdsnelkoppelingen, snel raster.",
    lead: "Filter met geschiedenis, kopieer cellen als SQL, inspecteer lange waarden volledig en blader door grote resultsets zonder het zware gevoel.",
    sections: [
      {
        heading: "Filter zonder de hele query te herschrijven",
        body: "Gebruik de WHERE-balk met kolomhints, WHERE-geschiedenis en tijdchips (vandaag, gisteren, vorige maand en meer).",
        bullets: [
          "Gepagineerd bladeren met een standaard paginagrootte die je kunt instellen",
          "Kolommen tonen/verbergen; zoeken in raster met highlight",
          "Kolommen sorteren (header synchroniseert met ORDER BY); canvas-raster standaard (of DOM)",
          "Meerdere resultaattabs onder één console",
        ],
      },
      {
        heading: "Headersortering die matcht met wat je uitvoert",
        body: "Klik kolompijlen om te sorteren; de wijziging schrijft naar de zichtbare ORDER BY. Multi-kolomlijsten behouden secundaire sleutels in plaats van ze te wissen.",
      },
      {
        heading: "Cellen en rijen die je helpen shippen",
        body: "Kopieer cellen, bouw IN-lijsten, filter op waarde, bekijk rij-JSON en kopieer INSERT / UPDATE / DELETE. Open celdetails voor ruwe tekst, JSON of URL-decode—en laad de volledige waarde wanneer die was afgekapt.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
      {
        href: "/nl/db/features/import-export/",
        label: "Import & export",
      },
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
    ],
  },
  "features/import-export": {
    category: "features",
    slug: "import-export",
    title: "MySQL import export & grafieken | VloamDb",
    description: "Stream MySQL-database SQL-export/import met voortgang en annuleren. Exporteer queryresultaten naar CSV/JSON. Grafiek kleine resultsets. macOS en Windows.",
    kicker: "IMPORT / EXPORT",
    h1: "Verplaats data in en uit zonder drama.",
    lead: "Exporteer een database als SQL, importeer een dump met voortgang die je kunt annuleren, en lever queryresultaten als CSV of JSON. Optionele grafieken voor kleine sets.",
    sections: [
      {
        heading: "Databasedumps",
        body: "Kies tabellen, stream het bestand, bekijk de voortgang, annuleer indien nodig. Alleen-lezenverbindingen blokkeren import/export-writes.",
      },
      {
        heading: "Resultaten en grafieken",
        body: "Stream-exporteer het huidige resultaat. Bouw staaf-, lijn- of cirkeldiagrammen wanneer een kleine resultset genoeg is om de vorm te zien.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/results-grid/",
        label: "Resultatenraster",
      },
      {
        href: "/nl/db/features/production-readonly/",
        label: "Productie alleen-lezen",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
    ],
  },
  "features/themes-and-shortcuts": {
    category: "features",
    slug: "themes-and-shortcuts",
    title: "MySQL-client thema's, lettertypen & sneltoetsen | VloamDb",
    description: "Lichte/donkere thema's, IDE-paletten, UI- en editorlettertypen, aanpasbare JetBrains-achtige sneltoetsen en en/zh-CN UI. VloamDb op macOS en Windows.",
    kicker: "THEMA'S & SNELTOETSEN",
    h1: "Laat het voelen als je editor.",
    lead: "Kies een thema en lettertype dat bij je IDE past. Remap sneltoetsen. Wissel Engels of 中文. De client moet bij je handen passen.",
    sections: [
      {
        heading: "Look en typ op jouw manier",
        body: "Licht, donker of volg systeem. Paletten geïnspireerd op vertrouwde IDE's. Aparte UI-font en editor/rasterfonts.",
      },
      {
        heading: "Sneltoetsen die je kunt wijzigen",
        body: "JetBrains-achtige defaults voor zoeken en uitvoeren—remap daarna editor- en globale toetsen in Instellingen. Het welkomstscherm toont die je het meest gebruikt.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
      {
        href: "/nl/db/features/sql-console/",
        label: "SQL-console",
      },
      {
        href: "/nl/db/features/connections/",
        label: "Verbindingen & SSH",
      },
    ],
  },
  "articles/mysql-client-mac": {
    category: "articles",
    slug: "mysql-client-mac",
    order: 20,
    title: "Snelle MySQL-client voor Mac | VloamDb",
    description: "Op zoek naar een snelle MySQL-client voor Mac? Vergelijk suites vs gerichte clients: Apple Silicon, SSH, alleen-lezen productie en toetsenbordzoeken. Inclusief VloamDb.",
    kicker: "GIDS",
    h1: "Snelle MySQL-client voor Mac",
    lead: "Je hebt snelheid, veiligheid op productie en toetsen die bij je IDE passen nodig—niet elke functie in de catalogus.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "VloamDb productteam",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Begin bij je dagelijkse workflow",
        body: "Noteer wat je elke dag doet: verbinden, schema inspecteren, SELECT/UPDATE draaien, rijen exporteren. Negeer functies die je eens per kwartaal aanraakt.",
        bullets: [
          "Gebruik je alleen MySQL? Een single-engine client is vaak sneller",
          "Spring je tussen veel tabellen? Palette-zoeken wint van boomklikken",
          "Raak je productie aan? Alleen-lezen + kleurtags zijn non-negotiable",
        ],
      },
      {
        heading: "Mac-specifieke checks",
        body: "Kies native of goed verpakte apps met Apple Silicon-builds, redelijk geheugengebruik en sneltoetsen die niet tegen macOS vechten.",
      },
      {
        heading: "Probeer voordat je commit",
        body: "Download een proefbuild, verbind met een staging-database en draai je echte ochtendroutine. VloamDb biedt een 15-daagse volledige proef na inloggen en een eenmalige unlock.",
      },
    ],
    related: [
      {
        href: "/nl/db/articles/mysql-client-recommendations/",
        label: "Beste MySQL-clients vergeleken",
      },
      {
        href: "/nl/db/alternatives/navicat/",
        label: "Navicat-alternatief",
      },
      {
        href: "/nl/db/changelog/",
        label: "Release notes",
      },
    ],
  },
  "alternatives/tableplus": {
    category: "alternatives",
    slug: "tableplus",
    title: "TablePlus-alternatief — Lichte MySQL-client | VloamDb",
    description: "Op zoek naar een TablePlus-alternatief op Mac of Windows? VloamDb is een gerichte MySQL-desktopclient met dubbele-Shift tabelzoeken, alleen-lezen prod-modus en een eenmalige unlock.",
    kicker: "TABLEPLUS-ALTERNATIEF",
    h1: "Voelt TablePlus zwaar? Probeer een MySQL-only desktopclient.",
    lead: "Een TablePlus-alternatief past wanneer je vooral met MySQL verbindt, tabellen bladert en SQL draait—een single-engine client kan sneller openen en makkelijker eenmalig te betalen zijn.",
    sections: [
      {
        heading: "Wanneer TablePlus meer is dan je nodig hebt",
        body: "TablePlus ondersteunt veel databases en pakt veel UI. Dat is geweldig voor polyglot-teams—maar solo-devs en MySQL-only squads betalen vaak voor breedte die ze nooit openen.",
        bullets: [
          "Licentie of abonnement per seat stapelt op",
          "Groot UI-oppervlak voor eenvoudig dagelijks SELECT/UPDATE-werk",
          "Veel powerfeatures mikken op multi-DB-admins",
        ],
      },
      {
        heading: "Wat VloamDb optimaliseert",
        body: "Alleen MySQL. Favoriete databases, JetBrains-achtige dubbele-Shift zoeken, SQL-console en alleen-lezen productieverbindingen—local-first standaard.",
        bullets: [
          "Dubbele-Shift palette om naar elke tabel te springen",
          "Kleurtags + alleen-lezen voor productie",
          "Proef, daarna eenmalige unlock—geen nieuw abonnement",
        ],
      },
      {
        heading: "Wie de switch moet proberen",
        body: "Backend-developers en kleine teams waar MySQL 90%+ van databasewerk is. Houd TablePlus ernaast als je wekelijks nog Postgres of Redis nodig hebt.",
      },
    ],
    switchTriggers: [
      "Je opent TablePlus vooral voor MySQL-verbindingen",
      "Tabelzoeken betekent nog steeds klikken door de zijbalkboom",
      "Je wilt een native Mac/Windows-app met een simpeler pay-once model",
    ],
    comparisonHeading: "TablePlus vs VloamDb voor MySQL",
    comparison: [
      {
        label: "Databasebereik",
        them: "Veel engines",
        us: "Alleen MySQL",
      },
      {
        label: "Tabel vinden",
        them: "Boom + zoeken",
        us: "Dubbele-Shift palette",
      },
      {
        label: "Productieveiligheid",
        them: "Verschilt",
        us: "Alleen-lezen + kleurtags",
      },
      {
        label: "Prijs",
        them: "Licentie / abonnement",
        us: "Proef + eenmalige unlock",
      },
    ],
    comparisonThemLabel: "TablePlus",
    comparisonUsLabel: "VloamDb",
    verdict: "TablePlus schittert wanneer je engines jongleert. VloamDb wint wanneer MySQL de job is—lichtere dagelijkse lus, toetsenbordzoeken en geen terugkerende seat-fee.",
    faq: [
      {
        q: "Ondersteunt VloamDb PostgreSQL zoals TablePlus?",
        a: "Nee—VloamDb is MySQL-only by design. Houd TablePlus of een andere tool ernaast als je meerdere engines nodig hebt.",
      },
      {
        q: "Kan ik SSH-tunnels gebruiken?",
        a: "Ja. Benoemde verbindingen ondersteunen SSH waar je omgeving dat vereist.",
      },
      {
        q: "Is er een proef?",
        a: "Ja—download voor macOS of Windows, draai je echte workflow op staging, unlock daarna eenmaal als het past.",
      },
    ],
    related: [
      {
        href: "/nl/db/alternatives/navicat/",
        label: "Navicat-alternatief",
      },
      {
        href: "/nl/db/articles/mysql-client-mac/",
        label: "MySQL-client voor Mac",
      },
    ],
    peerLinks: peerLinks("tableplus", PEER_LABELS),
  },
  "alternatives/beekeeper-studio": {
    category: "alternatives",
    slug: "beekeeper-studio",
    title: "Beekeeper Studio-alternatief voor MySQL | VloamDb",
    description: "Vergelijk Beekeeper Studio met een MySQL-only client. VloamDb mikt op dagelijks MySQL-werk met IDEA-sneltoetsen, favoriete DB's en local-first privacy op Mac en Windows.",
    kicker: "BEEKEEPER-ALTERNATIEF",
    h1: "Beekeeper is geweldig—wanneer MySQL 90% van je dag is",
    lead: "Open-source Beekeeper dekt veel databases. VloamDb ruilt breedte in voor een strakkere dagelijkse MySQL-workflow en een eenvoudige eenmalige unlock.",
    sections: [
      {
        heading: "Kies Beekeeper wanneer",
        body: "Je één gratis client nodig hebt voor MySQL, Postgres, SQLite en meer—of je self-host en open source wilt.",
        bullets: [
          "Multi-databasedekking in één getabde UI",
          "Community edition is gratis om te starten",
          "Open-source audittrail telt voor je team",
        ],
      },
      {
        heading: "Kies VloamDb wanneer",
        body: "MySQL is de job. Je wilt dubbele-Shift tabelzoeken, productie alleen-lezen standaard, en een native app getuned op die lus—niet nog een tab in een multi-DB shell.",
        bullets: [
          "Toetsenbord-first zoeken en SQL",
          "Favoriete databases voor ochtendstart",
          "Proef, daarna eenmalige WeChat-unlock (geen abonnement)",
        ],
      },
    ],
    switchTriggers: [
      "Beekeeper-tabs vermenigvuldigen zich maar je query't alleen MySQL",
      "Je wilt IDEA-achtige sneltoetsen in plaats van menu's zoeken",
      "Productie alleen-lezen en kleurtags zijn dagelijkse eisen",
    ],
    comparisonHeading: "Beekeeper Studio vs VloamDb",
    comparison: [
      {
        label: "Bereik",
        them: "Open-source multi-DB",
        us: "MySQL-only native app",
      },
      {
        label: "Tabellen zoeken",
        them: "Zijbalk + filters",
        us: "Dubbele-Shift palette",
      },
      {
        label: "Prijs",
        them: "Gratis tier + betaalde plannen",
        us: "Proef + eenmalige unlock",
      },
      {
        label: "Privacy",
        them: "Lokaal standaard",
        us: "Local-first standaard",
      },
    ],
    comparisonThemLabel: "Beekeeper",
    comparisonUsLabel: "VloamDb",
    verdict: "Houd Beekeeper voor polyglot-werk. Schakel over naar VloamDb wanneer MySQL de enige engine is die je vóór de lunch opent—en je die lus geoptimaliseerd wilt.",
    faq: [
      {
        q: "Is VloamDb open source zoals Beekeeper?",
        a: "Nee—het is een gerichte commerciële desktop-app met een genereuze proef en eenmalige unlock, geen community-editionmodel.",
      },
      {
        q: "Kan ik beide gebruiken?",
        a: "Ja. Veel developers houden Beekeeper voor Postgres/SQLite en VloamDb voor dagelijks MySQL.",
      },
    ],
    related: [
      {
        href: "/nl/db/alternatives/tableplus/",
        label: "TablePlus-alternatief",
      },
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
    ],
    peerLinks: peerLinks("beekeeper-studio", PEER_LABELS),
  },
  "alternatives/dbeaver": {
    category: "alternatives",
    slug: "dbeaver",
    title: "DBeaver-alternatief — Gerichte MySQL-client | VloamDb",
    description: "DBeaver te zwaar voor dagelijks MySQL? VloamDb is een lichte MySQL-desktopclient met toetsenbordzoeken, alleen-lezen prod-modus en eenmalige unlock op Mac en Windows.",
    kicker: "DBEAVER-ALTERNATIEF",
    h1: "DBeaver kan alles—tot je alleen MySQL nodig hebt",
    lead: "DBeaver is het Zwitserse zakmes van databasetools. VloamDb is het scalpel: verbinden, tabel vinden, SQL draaien—zonder Eclipse-bagage.",
    sections: [
      {
        heading: "Wanneer DBeaver traag voelt voor MySQL",
        body: "Java/Electron-gewicht, plugin-sprawl en DBA-georiënteerde panelen helpen wanneer je tien engines beheert—maar vertragen een eenvoudige SELECT op één MySQL-staging-DB.",
        bullets: [
          "Lange cold start op oudere laptops",
          "Boomnavigatie domineert eenvoudig browsewerk",
          "Enterprise-functies die je nooit klikt laden toch",
        ],
      },
      {
        heading: "Wat VloamDb wegsnijdt",
        body: "Geen plugin-marketplace—alleen MySQL-verbindingen, favoriete databases, dubbele-Shift tabelzoeken, SQL-console en een snel raster.",
        bullets: [
          "Native Mac/Windows-app—lichter gevoel",
          "IDEA-achtige sneltoetsen out of the box",
          "Alleen-lezen productieverbindingen ingebouwd",
        ],
      },
      {
        heading: "Houd DBeaver wanneer",
        body: "Je ER-diagrammen over engines nodig hebt, team-brede DBA-tooling, of JDBC naar alles wat JDBC ondersteunt. VloamDb probeert dat niet te vervangen.",
      },
    ],
    switchTriggers: [
      "Je wacht op DBeaver-opstart om één MySQL-query te draaien",
      "Je team gestandaardiseerd op MySQL maar levert nog een universele client",
      "Je wilt toetsenbord-first tabelzoeken zonder plugins",
    ],
    comparisonHeading: "DBeaver vs VloamDb voor MySQL-developers",
    comparison: [
      {
        label: "App-gewicht",
        them: "Universele JDBC-shell",
        us: "MySQL-only native app",
      },
      {
        label: "Dagelijkse lus",
        them: "Boom + SQL-editor + plugins",
        us: "Connect → Shift×2 → SQL",
      },
      {
        label: "Doelgebruiker",
        them: "DBA + polyglot-dev",
        us: "App-developers op MySQL",
      },
      {
        label: "Prijs",
        them: "Community + Enterprise",
        us: "Proef + eenmalige unlock",
      },
    ],
    comparisonThemLabel: "DBeaver",
    comparisonUsLabel: "VloamDb",
    verdict: "Gebruik DBeaver wanneer het databasenlandschap rommelig is. Gebruik VloamDb wanneer MySQL de enige tab is die je de hele week opent.",
    faq: [
      {
        q: "Kan VloamDb verbinden met Postgres of Oracle?",
        a: "Nee—by design. Houd DBeaver voor die engines en gebruik VloamDb voor dagelijks MySQL-werk.",
      },
      {
        q: "Importeert het DBeaver-verbindingen?",
        a: "Niet automatisch—maak benoemde verbindingen opnieuw in VloamDb. Credentials blijven op je machine.",
      },
      {
        q: "SSH en SSL?",
        a: "Benoemde MySQL-verbindingen ondersteunen SSH-tunnels waar je omgeving dat vereist.",
      },
    ],
    related: [
      {
        href: "/nl/db/articles/mysql-client-windows/",
        label: "MySQL-client voor Windows",
      },
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift zoeken",
      },
    ],
    peerLinks: peerLinks("dbeaver", PEER_LABELS),
  },
  "alternatives/datagrip": {
    category: "alternatives",
    slug: "datagrip",
    title: "Een licht DataGrip-alternatief voor MySQL | VloamDb",
    description: "VloamDb is een licht DataGrip-alternatief voor MySQL-developers: toetsenbord-first workflow, productiekleurtags en alleen-lezenmodus, local-first op macOS en Windows.",
    kicker: "DATAGRIP-ALTERNATIEF",
    h1: "Een licht DataGrip-alternatief voor MySQL",
    lead: "DataGrip is een sterke multi-database IDE. VloamDb is de smallere optie wanneer MySQL de job is—snel te openen, toetsenbord-first, en voorzichtig rond productie.",
    sections: [
      {
        heading: "Wanneer DataGrip meer is dan dagelijks MySQL nodig heeft",
        body: "DataGrip blinkt uit over Postgres, Redis, Mongo en meer. App-teams die alleen MySQL query'en betalen vaak voor cross-engine tooling en een zwaardere JVM-footprint.",
        bullets: [
          "Abonnement gekoppeld aan het JetBrains-ecosysteem",
          "Cold start- en geheugenkosten op laptops",
          "Geavanceerde functies gericht op polyglot-DBA's",
        ],
      },
      {
        heading: "Wat VloamDb uit het JetBrains-playbook houdt",
        body: "Dubbele-Shift tabelzoeken, SQL-consolesneltoetsen, favoriete databases en productie alleen-lezen—getuned voor MySQL, niet vijftien drivers.",
        bullets: [
          "Toetsenbord-first tabelzoeken (Shift×2)",
          "Benoemde verbindingen + optionele SSH",
          "Local-first credentials-opslag",
        ],
      },
      {
        heading: "Prijs- en licentiecontrast",
        body: "DataGrip is abonnementsgebaseerd via JetBrains. VloamDb biedt een 15-daagse volledige proef na inloggen op macOS en Windows, daarna een eenmalige unlock—geen terugkerende seat-factuur voor een single-engine workflow.",
      },
    ],
    switchTriggers: [
      "Je JetBrains-licentie dekt de IDE maar niet nog een DataGrip-seat",
      "Je verbindt alleen met MySQL staging en productie",
      "Je wilt IDEA-achtige toetsen zonder JVM-opstartkosten",
    ],
    comparisonHeading: "DataGrip vs VloamDb voor MySQL",
    comparison: [
      {
        label: "MySQL-focus",
        them: "Ja (onder veel engines)",
        us: "Ja — alleen MySQL",
      },
      {
        label: "Toetsenbordworkflow",
        them: "Ja",
        us: "Ja",
      },
      {
        label: "Multi-database",
        them: "Ja",
        us: "Nee",
      },
      {
        label: "Lichte client",
        them: "Nee",
        us: "Ja",
      },
      {
        label: "Volledige database-IDE",
        them: "Ja",
        us: "Nee",
      },
      {
        label: "Productieveiligheid",
        them: "Ja",
        us: "Kleurtags + alleen-lezen",
      },
    ],
    comparisonThemLabel: "DataGrip",
    comparisonUsLabel: "VloamDb",
    verdict: "Kies DataGrip wanneer je een volledige multi-engine IDE nodig hebt. Kies VloamDb wanneer MySQL de dagelijkse job is en je een lichtere, toetsenbord-first client wilt met productiekleurtags en alleen-lezenmodus.",
    faq: [
      {
        q: "Ondersteunt VloamDb Redis of Postgres zoals DataGrip?",
        a: "Nee—alleen MySQL. Gebruik DataGrip of een andere tool voor andere engines naast VloamDb.",
      },
      {
        q: "Lijken de sneltoetsen op elkaar?",
        a: "Ja—dubbele-Shift zoeken en vertrouwde uitvoertoetsen spiegelen IntelliJ/DataGrip-gewoonten.",
      },
      {
        q: "Kunnen teams proberen vóór de switch?",
        a: "Ja—download macOS- of Windows-builds en draai eerst je staging-maandagroutine.",
      },
    ],
    related: [
      {
        href: "/nl/db/features/shift-search/",
        label: "Dubbele-Shift tabelzoeken",
      },
      {
        href: "/nl/db/articles/mysql-client-mac/",
        label: "MySQL-client voor Mac",
      },
    ],
    peerLinks: peerLinks("datagrip", PEER_LABELS),
  },
  "alternatives/mysql-workbench": {
    category: "alternatives",
    slug: "mysql-workbench",
    title: "MySQL Workbench-alternatief — Lichte GUI | VloamDb",
    description: "MySQL Workbench-alternatief voor dagelijks ontwikkelaarswerk: snellere native client, toetsenbord-tabelzoeken, alleen-lezen productie, macOS- en Windows-proefdownload.",
    kicker: "MYSQL WORKBENCH-ALTERNATIEF",
    h1: "MySQL Workbench-alternatief voor alledaagse dev-queries",
    lead: "MySQL Workbench is gratis en officieel—maar traag voor de connect → tabel vinden → SQL-lus. Een MySQL Workbench-alternatief zoals VloamDb mikt op developers die in SELECT-statements leven, niet in schemamodellering.",
    sections: [
      {
        heading: "Waar Workbench zijn leeftijd toont",
        body: "Modellering, migratie en serveradmin-tools voegen gewicht toe wanneer je alleen een raster en een SQL-editor nodig hebt.",
        bullets: [
          "Zware UI voor eenvoudige browsetaken",
          "Tabelzoeken betekent vaak schema's handmatig uitklappen",
          "Gemengde reviews over Apple Silicon- en Windows 11-gevoel",
        ],
      },
      {
        heading: "Wat een daily-driver client toevoegt",
        body: "VloamDb laat modelleringssuites vallen voor dubbele-Shift zoeken, favoriete databases, SQL-geschiedenis en alleen-lezen productietags.",
      },
      {
        heading: "Wanneer Workbench geïnstalleerd houden",
        body: "Reverse-engineer ER-diagrammen, draai serveradmin-wizards of gebruik Oracle's migratietools—Workbench past nog. Gebruik VloamDb ernaast voor uurlijkse MySQL-toegang.",
      },
    ],
    switchTriggers: [
      "Je opent nooit de modelleringstab maar start Workbench dagelijks",
      "Een tabel vinden kost meer klikken dan de query schrijven",
      "Je wilt alleen-lezen prod-verbindingen zonder admin-rommel",
    ],
    comparisonHeading: "MySQL Workbench vs VloamDb",
    comparison: [
      {
        label: "Focus",
        them: "Model + admin + SQL",
        us: "Dagelijks verbinden + SQL",
      },
      {
        label: "Tabel vinden",
        them: "Schemaboom",
        us: "Dubbele-Shift palette",
      },
      {
        label: "Kosten",
        them: "Gratis (Oracle)",
        us: "Proef + eenmalige unlock",
      },
      {
        label: "Platformen",
        them: "Mac / Windows / Linux",
        us: "macOS + Windows",
      },
    ],
    comparisonThemLabel: "MySQL Workbench",
    comparisonUsLabel: "VloamDb",
    verdict: "Gratis wint van betaald wanneer je modellering nodig hebt. VloamDb wint als MySQL Workbench-alternatief wanneer snelheid en toetsenbordflow meer tellen dan ER-diagrammen.",
    faq: [
      {
        q: "Is VloamDb gratis zoals Workbench?",
        a: "Log in voor een 15-daagse volledige-app-proef; langdurig gebruik vereist een eenmalige unlock—geen abonnement.",
      },
      {
        q: "Vervangt het Workbench-migraties?",
        a: "Nee—houd Workbench voor modellering/migratie; gebruik VloamDb voor dagelijkse queries.",
      },
    ],
    related: [
      {
        href: "/nl/db/articles/mysql-client-windows/",
        label: "MySQL-client voor Windows",
      },
      {
        href: "/nl/db/alternatives/dbeaver/",
        label: "DBeaver-alternatief",
      },
    ],
    peerLinks: peerLinks("mysql-workbench", PEER_LABELS),
  },
  "alternatives/heidi-sql": {
    category: "alternatives",
    slug: "heidi-sql",
    title: "HeidiSQL-alternatief — MySQL-client voor Mac & Windows",
    description: "Vergelijk HeidiSQL met een gerichte MySQL-client. VloamDb voegt dubbele-Shift tabelzoeken, kleurgetagde verbindingen en productie alleen-lezen toe op Mac en Windows.",
    kicker: "HEIDISQL-ALTERNATIEF",
    h1: "Een HeidiSQL-alternatief voor toetsenbord-first MySQL-werk",
    lead: "HeidiSQL is gratis, open source en nu beschikbaar op Windows, Linux en macOS. VloamDb is de smallere optie voor MySQL-developers die palette-zoeken, favoriete databases en een duidelijke alleen-lezen productie-workflow waarderen.",
    sections: [
      {
        heading: "Waarom een HeidiSQL-gebruiker toch vergelijkt",
        body: "Platformondersteuning is niet langer de beslissende factor. Het verschil is dagelijkse interactie: VloamDb vermindert boomnavigatie en maakt gevoelige verbindingen visueel onderscheidend.",
        bullets: [
          "Dubbele-Shift palette in plaats van herhaalde boomnavigatie",
          "Favoriete databases voor de schema's die je elke dag heropent",
          "Kleurtags en optionele alleen-lezenmodus voor productie",
        ],
      },
      {
        heading: "Cross-platform dagelijkse workflow",
        body: "VloamDb levert .dmg en .exe met dezelfde sneltoetsen: dubbele-Shift zoeken, favoriete DB's, SQL-console, alleen-lezen productie.",
      },
    ],
    switchTriggers: [
      "Een tabel vinden betekent nog steeds lange bomen navigeren",
      "Je wilt dat productieverbindingen er anders uitzien en alleen-lezen blijven",
      "Je databasewerk is MySQL-only op Mac en Windows",
    ],
    comparisonHeading: "HeidiSQL vs VloamDb",
    comparison: [
      {
        label: "Platformen",
        them: "Windows, Linux, macOS",
        us: "macOS, Windows",
      },
      {
        label: "Databasebereik",
        them: "Meerdere engines",
        us: "Alleen MySQL",
      },
      {
        label: "Zoeken",
        them: "Filterlijsten",
        us: "Dubbele-Shift palette",
      },
      {
        label: "Prijs",
        them: "Gratis / donatie",
        us: "Proef + eenmalige unlock",
      },
    ],
    comparisonThemLabel: "HeidiSQL",
    comparisonUsLabel: "VloamDb",
    verdict: "Kies HeidiSQL wanneer gratis, open-source, multi-engine dekking het meest telt. Probeer VloamDb wanneer MySQL de job is en toetsenbordzoeken plus productiewaarborgen meer tijd besparen.",
    faq: [
      {
        q: "Kan ik HeidiSQL-sessie-exports importeren?",
        a: "Maak verbindingen handmatig opnieuw—credentials blijven lokaal. De meeste developers spiegelen host/user/database in minuten.",
      },
    ],
    related: [
      {
        href: "/nl/db/alternatives/mysql-workbench/",
        label: "MySQL Workbench-alternatief",
      },
      {
        href: "/nl/db/articles/mysql-client-windows/",
        label: "Windows MySQL-clientgids",
      },
    ],
    peerLinks: peerLinks("heidi-sql", PEER_LABELS),
  },
  "articles/mysql-client-windows": {
    category: "articles",
    slug: "mysql-client-windows",
    order: 30,
    title: "Snelle MySQL-client voor Windows | VloamDb",
    description: "Op zoek naar een snelle MySQL-client voor Windows? Prioriteer native gevoel, SSH, alleen-lezen productie en toetsenbordzoeken. Inclusief VloamDb-proef voor Windows 10/11.",
    kicker: "WINDOWS-GIDS",
    h1: "Snelle MySQL-client voor Windows",
    lead: "Vermijd Electron-bloat als je kunt. Prioriteer native gevoel, veilige prod-verbindingen en sneltoetsen die matchen met hoe je al in een IDE werkt.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "VloamDb productteam",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Checklist dagelijkse workflow",
        body: "Verbinden → tabel vinden → SQL draaien → rijen exporteren. Je client moet die vier stappen snel maken, niet vijftien database-engines showcasen.",
        bullets: [
          "Benoemde verbindingen + SSH-tunnel",
          "Alleen-lezenmodus voor productie",
          "Tabelzoeken zonder de boom te klikken",
        ],
      },
      {
        heading: "Probeer voordat je standaardiseert",
        body: "Installeer op een staging-database en draai je echte maandagroutine. VloamDb biedt een beperkte Windows-proef en eenmalige unlock.",
      },
    ],
    related: [
      {
        href: "/nl/db/articles/mysql-client-recommendations/",
        label: "Beste MySQL-clients vergeleken",
      },
      {
        href: "/nl/db/articles/mysql-client-mac/",
        label: "MySQL-client voor Mac",
      },
      {
        href: "/nl/db/alternatives/dbeaver/",
        label: "DBeaver-alternatief",
      },
    ],
  },
  "articles/mysql-client-recommendations": {
    category: "articles",
    slug: "mysql-client-recommendations",
    order: 1,
    title: "Beste MySQL-clients in 2026: 6 GUI-tools vergeleken",
    description: "Vergelijk Navicat, DBeaver, MySQL Workbench, HeidiSQL, TablePlus en VloamDb op prijs, platform, databaseondersteuning, SSH en dagelijkse workflow.",
    kicker: "2026 MYSQL-CLIENTGIDS",
    h1: "Beste MySQL-clients in 2026: kies voor je echte werk",
    lead: "Er is geen enkele beste MySQL-client. De juiste keuze hangt af van of je veel database-engines, modelleringstools, een gratis Windows-app of een korte connect → tabel vinden → SQL-lus nodig hebt. Deze gids geeft elk van zes populaire tools een eerlijke use case, en toont daarna hoe je ze op je eigen staging-database test.",
    publishedDate: "2026-09-09",
    updatedDate: "2026-09-09",
    author: "VloamDb productteam",
    authorHref: "/about/",
    readingMinutes: 8,
    editorialNote: "Disclosure: deze gids is gepubliceerd door het team achter VloamDb. Onze VloamDb-observaties komen uit het bouwen en gebruiken van het product. Concurrentdetails zijn gebaseerd op de officiële productpagina's hieronder; dit is een use-casegids, geen onafhankelijke benchmark of betaalde ranking.",
    sections: [
      {
        heading: "Het korte antwoord: kies op use case",
        body: "Begin met het werk dat je elke dag herhaalt, niet met de langste featurelijst. Een brede databasesuite is waardevol wanneer je meerdere engines beheert. Als bijna al je werk in MySQL zit, kan een gerichte client menu's en setup wegnemen die je nooit gebruikt.",
        bullets: [
          "Kies Navicat voor een mature commerciële suite en geavanceerde administratie",
          "Kies DBeaver wanneer gratis, open-source, multi-databaseondersteuning het meest telt",
          "Kies MySQL Workbench voor officiële MySQL-modellering en administratietools",
          "Kies HeidiSQL voor een gratis, open-source client met een lange Windows-geschiedenis",
          "Kies TablePlus voor een gepolijste multi-database desktopervaring",
          "Probeer VloamDb voor een gerichte MySQL-workflow op macOS of Windows",
        ],
      },
      {
        heading: "Beoordeel de minuten die je herhaalt, niet zeldzame features",
        body: "In dagelijkse ontwikkeling domineren kleine acties de ervaring: een verbinding openen, een tabel vinden, een statement uitvoeren, een lange waarde lezen en een paar rijen exporteren. Een feature die je eens per kwartaal gebruikt mag niet zwaarder wegen dan frictie die je vijftig keer per dag voelt.",
        bullets: [
          "Meet hoe lang het duurt om je gebruikelijke database en tabel te openen",
          "Check of sneltoetsen matchen met je editorgewoonten",
          "Bevestig SSH, credentials-opslag en productiewaarborgen",
          "Open een groot schema en een lang SQL-bestand voordat je responsiviteit beoordeelt",
          "Bereken de echte kosten voor elk teamlid, inclusief verlengingen",
        ],
      },
      {
        heading: "Navicat: mature en breed, met een commerciële prijs",
        body: "Navicat is een verstandige keuze wanneer je een gepolijste suite, meerdere database-engines, dataoverdracht, modellering en diepere administratie in één product nodig hebt. De trade-off is kosten en een groter oppervlak dan een MySQL-only developer nodig heeft. Als je de geavanceerde tools elke week gebruikt, kan de prijs te rechtvaardigen zijn; als je vooral SELECT-statements draait, vergelijk eerst een kleinere client.",
      },
      {
        heading: "DBeaver: de sterke gratis multi-database default",
        body: "DBeaver Community is vaak de veiligste aanbeveling voor developers die wisselen tussen MySQL, PostgreSQL, SQLite en andere engines. Het is gratis, open source en uitbreidbaar. Die breedte betekent ook meer panelen en configuratie. Test opstart, tabelnavigatie en geheugengebruik op je eigen computer in plaats van «krachtig» of «zwaar» als universeel oordeel te accepteren.",
      },
      {
        heading: "MySQL Workbench: kies het voor officiële tooling",
        body: "MySQL Workbench past bij gebruikers die een door Oracle onderhouden tool, visuele modellering, serveradministratie en schemaontwerp waarderen. Het kan minder direct voelen voor snel dagelijks browsen dan nieuwere clients. Kies het omdat je de modellerings- of administratieworkflow nodig hebt—niet alleen omdat het de officiële download is.",
      },
      {
        heading: "HeidiSQL: praktisch, gratis en niet langer Windows-only",
        body: "HeidiSQL blijft vooral bekend als snelle Windows-client, maar de officiële site vermeldt nu ook Linux- en macOS-builds. Het is gratis en open source, met een praktische interface voor gangbare query- en datataken. Omdat de non-Windows releases nieuwer zijn, test de exacte build en workflow die je team nodig heeft in plaats van te vertrouwen op de oude Windows-only reputatie.",
      },
      {
        heading: "TablePlus: gepolijst wanneer je over engines werkt",
        body: "TablePlus past bij developers die een schone desktopinterface willen en met meer dan MySQL verbinden. Brede engine-ondersteuning is nuttig, maar licentie en featurelimieten moeten tegen het huidige plan worden gecheckt. Het past beter wanneer visuele polish en multi-databasewerk meer tellen dan een MySQL-only workflow.",
      },
      {
        heading: "VloamDb: gericht op de dagelijkse MySQL-lus",
        body: "VloamDb is voor developers die het grootste deel van de dag in MySQL doorbrengen op macOS of Windows. Dubbele-Shift tabelzoeken, favoriete databases, een SQL-console, kleurgetagde verbindingen en optionele productie alleen-lezenmodus verkorten herhaald werk. Het is niet de juiste keuze voor PostgreSQL, Oracle, cross-engine modellering of een zware DBA-toolkit. Log in voor een 15-daagse volledige proef, unlock daarna langdurig gebruik met een eenmalige betaling van $4.99 als de workflow past.",
      },
      {
        heading: "Draai deze 30-minuten staging-test vóór je switcht",
        body: "Een staging-test zegt meer dan screenshots of featuretabellen. Gebruik dezelfde verbinding en taken in twee clients, en noteer waar je pauzeert, naar de muis reikt of bang bent een fout te maken. We gebruiken deze workflow tijdens het verfijnen van VloamDb omdat herhaalde acties frictie sneller onthullen dan een lange checklist.",
        bullets: [
          "Maak een benoemde verbinding via de SSH-setup die je team echt gebruikt",
          "Open een schema met veel tabellen en vind drie tabellen uit het geheugen",
          "Draai één statement, één selectie en een langer script",
          "Filter en sorteer resultaten, inspecteer een lange JSON- of tekstcel, exporteer daarna CSV",
          "Markeer een verbinding als productie en bevestig hoe writes worden voorkomen",
          "Sluit de app, open opnieuw en keer terug naar dezelfde database en hetzelfde script",
        ],
      },
      {
        heading: "De beste client is die dagelijkse frictie wegneemt",
        body: "Kortom: kies breedte wanneer je werk breed is en focus wanneer je werk gericht is. DBeaver en TablePlus dienen multi-database developers; Workbench dient modellering en officiële administratie; HeidiSQL biedt een gratis open-source optie; Navicat dient teams die een mature commerciële suite gebruiken. Als je routine simpelweg connect → tabel vinden → SQL in MySQL is, test VloamDb tegen die exacte routine.",
      },
    ],
    faq: [
      {
        q: "Wat is de beste gratis MySQL-client?",
        a: "DBeaver Community is een sterke cross-platform keuze, terwijl HeidiSQL gratis, open source is en nu Windows-, Linux- en macOS-builds vermeldt. MySQL Workbench is gratis en past bij gebruikers die officiële modellerings- of administratietools nodig hebben.",
      },
      {
        q: "Welke MySQL-client is het best voor macOS?",
        a: "Het hangt van de job af. TablePlus past bij multi-databasewerk, DBeaver biedt brede gratis dekking, en VloamDb biedt een gerichte MySQL-only workflow. Test elk op Apple Silicon met je echte schema.",
      },
      {
        q: "Welke client is veiliger voor een productie-MySQL-database?",
        a: "Gebruik eerst een databaseaccount met server-side alleen-lezenrechten. Client-side alleen-lezenmodus en duidelijke kleurlabels voegen een nuttige tweede guard toe, maar vervangen databasepermissies niet.",
      },
      {
        q: "Is VloamDb gratis?",
        a: "Het heeft een 15-daagse volledige proef na inloggen. Langdurig gebruik kost een eenmalige unlock van $4.99; het is geen abonnement.",
      },
    ],
    sources: [
      {
        href: "https://www.navicat.com/en/products/navicat-for-mysql",
        label: "Navicat for MySQL — officiële productpagina",
      },
      {
        href: "https://dbeaver.io/",
        label: "DBeaver — officiële productpagina",
      },
      {
        href: "https://dev.mysql.com/downloads/workbench/",
        label: "MySQL Workbench — officiële downloadpagina",
      },
      {
        href: "https://www.heidisql.com/",
        label: "HeidiSQL — officiële productpagina",
      },
      {
        href: "https://tableplus.com/",
        label: "TablePlus — officiële productpagina",
      },
      {
        href: "https://vloam.com/db/",
        label: "VloamDb — officiële productpagina",
      },
    ],
    related: [
      {
        href: "/nl/db/alternatives/navicat/",
        label: "Navicat-alternatief voor MySQL",
      },
      {
        href: "/nl/db/alternatives/dbeaver/",
        label: "DBeaver-alternatief voor MySQL",
      },
      {
        href: "/nl/db/articles/mysql-client-mac/",
        label: "Hoe kies je een MySQL-client voor Mac",
      },
      {
        href: "/nl/db/articles/mysql-client-windows/",
        label: "Hoe kies je een MySQL-client voor Windows",
      },
      {
        href: "/nl/db/features/production-readonly/",
        label: "Productie alleen-lezenverbindingen",
      },
    ],
  },
};
