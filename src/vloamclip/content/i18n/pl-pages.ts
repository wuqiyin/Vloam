import type { ContentPageData } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function clipPeerLinks(exclude: string) {
  const labels: Record<string, string> = {
    paste: 'Alternatywa dla Paste',
    ditto: 'Alternatywa dla Ditto',
    'system-clipboard': 'vs schowek systemowy',
    clipclip: 'Alternatywa dla ClipClip',
    copyq: 'Alternatywa dla CopyQ',
  };
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/pl/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const R = {
  queue: { slug: 'paste-queue', label: 'Kolejka wklejania' },
  history: { slug: 'clipboard-history', label: 'Historia schowka' },
  favorites: { slug: 'favorites', label: 'Ulubione' },
  shortcuts: { slug: 'shortcuts', label: 'Skróty i wklejanie jako tekst' },
  preview: { slug: 'content-preview', label: 'Podgląd treści' },
  privacy: { slug: 'privacy', label: 'Prywatność i wykluczenia' },
  tray: { slug: 'tray-and-window', label: 'Zasobnik i okno na wierzchu' },
} as const;

function related(items: Array<{ slug: string; label: string }>) {
  return items.map((item) => ({
    href: `/pl/features/${item.slug}/`,
    label: item.label,
  }));
}

export const plPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Kolejka wklejania — kopiuj wiele, wklej po kolei | VloamClip',
    description:
      'Kolejka na macOS i Windows: auto-dodawanie przy kopiowaniu, FIFO/LIFO, sortowanie, ⌘V/Ctrl+V wkleja następne, wklej poprzednie, wyjście gdy pusto.',
    kicker: 'KOLEJKA WKLEJANIA',
    h1: 'Kopiuj hurtowo. Wklejaj po kolei.',
    lead: 'Włącz tryb kolejki — każde kopiowanie trafia na stos. W docelowej aplikacji wciskaj ⌘V / Ctrl+V w kółko. Albo wklej ostatni element jeszcze raz bez zmiany kolejki.',
    sections: [
      {
        heading: 'Do powtarzalnego wklejania',
        body: 'Odpowiedzi supportu, arkusze i checklisty mają ten sam schemat. Zbierz fragmenty, potem wklejaj po kolei — bez skakania do źródła.',
        bullets: [
          'Kolejność FIFO lub LIFO',
          'Kopiowanie dodaje do kolejki, gdy tryb jest włączony',
          'Przeciągnij, by zmienić kolejność; upuść na kosz, by usunąć',
          'Podświetlenie „następnego” + podpowiedź ⌘V / Ctrl+V w stopce',
        ],
      },
      {
        heading: 'Wklejanie z klawiatury',
        body: 'Gdy kolejka ma elementy, systemowy skrót wkleja następny. Gdy jest pusta, VloamClip wychodzi z trybu kolejki — nie wkleisz ostatniego klipu przez pomyłkę.',
        bullets: [
          'Opcjonalne pomijanie kolejnych duplikatów',
          'Mały toast przy kursorze pokazuje indeks + podgląd',
          'Wklej poprzednie (⌥⇧V / Ctrl+Shift+B) — ponownie ostatni element kolejki',
          'Dodaj z historii: prawy przycisk lub →',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy tryb kolejki zastępuje zwykłe wklejanie?',
        a: 'Tylko gdy kolejka jest włączona i niepusta. Po ostatnim elemencie wraca normalne wklejanie.',
      },
      {
        q: 'Czy mogę wkleić ten sam element dwa razy?',
        a: 'Tak. Użyj Wklej poprzednie, by ponowić ostatni element bez pobierania następnego.',
      },
    ],
    related: related([R.history, R.favorites, R.shortcuts, R.preview]),
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Przeszukiwalna historia schowka (FTS5) | VloamClip',
    description:
      'Lokalna historia schowka na macOS i Windows: wyszukiwanie pełnotekstowe, klik — kopiuj, dwuklik — wklej, znaczniki czasu, limity i płynne długie listy.',
    kicker: 'HISTORIA',
    h1: 'Szukaj tego, co kopiowałeś — nie tylko ostatniego.',
    lead: 'VloamClip zapisuje skopiowany tekst na Macu lub PC. Szukaj, podglądaj, kopiuj lub wklejaj — bez utraty poprzedniego klipu przy kolejnym kopiowaniu.',
    sections: [
      {
        heading: 'Gdy pytasz „co właśnie skopiowałem?”',
        body: 'Linki, tokeny, SQL i ID klientów znikają ze schowka systemowego, gdy skopiujesz coś innego. Wyszukiwanie w historii je przywraca.',
        bullets: [
          'Wyszukiwanie pełnotekstowe podczas pisania',
          'Pojedyncze kliknięcie kopiuje; dwuklik wkleja do aktywnej aplikacji',
          '↑/↓ wybór · Enter kopiuj · ⌘/Ctrl+Enter wklej · Spacja podgląd',
          'Prawy przycisk: ulubione, do kolejki, usuń',
        ],
      },
      {
        heading: 'Historia łatwa do skanowania',
        body: 'Długie listy pozostają płynne. Czasy w prostej osi — dziś jako GG:mm, wcześniej MM-DD.',
        bullets: [
          'Limit historii (domyślnie 500)',
          'Opcjonalny maks. rozmiar klipu (domyślnie 4 MB)',
          'Ten sam tekst aktualizuje jeden wiersz zamiast duplikatów',
          'Podejrzane klipy mogą mieć odznakę wrażliwości',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy historia jest wysyłana do chmury?',
        a: 'Nie. Klipy zostają w lokalnej bazie na Twoim komputerze.',
      },
      {
        q: 'A bardzo duże wklejki?',
        a: 'Możesz pomijać zbyt duże klipy. Import JSON też ma limit 20 MiB.',
      },
    ],
    related: related([R.favorites, R.queue, R.preview, R.privacy]),
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Ulubione — często używane klipy | VloamClip',
    description:
      'Przypnij odpowiedzi ticketów, hosty SSH, nagłówki faktur i codzienne fragmenty w Ulubionych. Ten sam flow klik/dwuklik co w historii, na macOS i Windows.',
    kicker: 'ULUBIONE',
    h1: 'To, czego wklejasz najczęściej, w jednej zakładce.',
    lead: 'Dodaj klipy używane cały dzień do Ulubionych. Zostają, gdy stara historia jest czyszczona.',
    sections: [
      {
        heading: 'Linie, które wklejasz codziennie',
        body: 'Odpowiedzi supportu, adresy hostów i stopki nie powinny ginąć w głośnej historii. Ulubione mają własną zakładkę.',
        bullets: [
          'Dodaj lub usuń z menu prawego przycisku w historii',
          'Ten sam flow: klik kopiuje / dwuklik wkleja',
          'Przetrwa zwykłe czyszczenie historii (chyba że wyczyścisz wszystko)',
          'Opcjonalnie: przenieś klip na górę przy ponownym wklejeniu',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy ulubione synchronizują się z chmurą?',
        a: 'Nie. Ulubione są w tej samej lokalnej bazie co historia.',
      },
    ],
    related: related([R.history, R.queue, R.privacy]),
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Skróty globalne i wklejanie jako tekst | VloamClip',
    description:
      'Panel, wklejanie jako zwykły tekst, wklej poprzednie, kolejka i opcjonalne Win+V. Domyślne skróty omijają konflikt ⌘⌥V w Finderze na macOS.',
    kicker: 'SKRÓTY',
    h1: 'Schowek z klawiatury na pierwszym miejscu.',
    lead: 'Otwórz panel, wklej czysty tekst lub ponów ostatni element kolejki — bez myszy. Wszystkie skróty zmienisz w Ustawieniach.',
    sections: [
      {
        heading: 'Domyślne skróty dopasowane do aplikacji',
        body: 'VloamClip ma skróty unikające typowych konfliktów systemowych i nadal znajome.',
        bullets: [
          'Pokaż / ukryj panel — Alt+C (lub podwójne Alt / Ctrl)',
          'Wklej jako tekst — ⌘⇧V / Ctrl+Shift+V (bez formatowania)',
          'Wklej poprzedni z kolejki — ⌥⇧V na Macu / Ctrl+Shift+B w Windows',
          'Kolejka: następne — ⌘V / Ctrl+V gdy kolejka aktywna',
        ],
      },
      {
        heading: 'Dodatki w Windows',
        body: 'Możesz przejąć Win+V, by otwierał VloamClip zamiast historii systemowej. Wklejając do okien administratora, uruchom VloamClip z tymi samymi uprawnieniami.',
        bullets: [
          'Przejęcie Win+V domyślnie wyłączone — włącz, jeśli chcesz',
          'Rejestrator wstrzymuje globalne skróty podczas ustawiania nowego',
          'Sprawdzanie konfliktów pomaga unikać zajętych klawiszy',
        ],
      },
    ],
    faq: [
      {
        q: 'Dlaczego nie ⌘⌥V dla wklej poprzednie na Macu?',
        a: 'Finder używa ⌘⌥V („Przenieś element tutaj”). VloamClip domyślnie ma ⌥⇧V, by skrót działał.',
      },
    ],
    related: related([R.queue, R.tray, R.history]),
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Podgląd schowka — najedź lub Spacja | VloamClip',
    description:
      'Podgląd długich klipów obok panelu: Spacja (domyślnie) lub opóźnienie najazdu — styl EcoPaste, bez wklejania. macOS i Windows.',
    kicker: 'PODGLĄD',
    h1: 'Przeczytaj cały klip przed wklejeniem.',
    lead: 'Długi JSON, maile i logi trudno ocenić z jednej linii listy. Przytrzymaj Spację — lub włącz najazd — by otworzyć podgląd z boku.',
    sections: [
      {
        heading: 'Podgląd bez wklejania',
        body: 'Sprawdź, czy masz właściwy token lub akapit. Potem kliknij lub dwukliknij, gdy jesteś gotowy.',
        bullets: [
          'Podgląd Spacją domyślnie włączony',
          'Opcjonalny podgląd najazdem: 300 / 500 / 1000 ms',
          'Przewijany podgląd obok głównego okna',
          'Działa w Historii, Ulubionych i Kolejce',
        ],
      },
    ],
    related: related([R.history, R.queue, R.favorites]),
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Prywatność schowka — lokalnie i wykluczenia | VloamClip',
    description:
      'Schowek lokalny: pomijaj sekrety z menedżerów haseł, wyklucz aplikacje, ukryj wrażliwe w liście, polityka historii, import/eksport JSON (limit 20 MiB).',
    kicker: 'PRYWATNOŚĆ',
    h1: 'Twoje klipy zostają na Twoim komputerze.',
    lead: 'Historia jest w lokalnej bazie. Logowanie sprawdza tylko odblokowanie konta — tekst schowka nie jest wysyłany.',
    sections: [
      {
        heading: 'Pomiń to, czego nie wolno logować',
        body: 'Menedżery haseł i sekretopodobne ciągi można filtrować przed zapisem w historii.',
        bullets: [
          'Pomiń ukryte typy schowka z menedżerów haseł (Mac i Windows)',
          'Opcjonalne wykrywanie tokenów i podobnych sekretów',
          'Ukryj wrażliwe w liście; kopiowanie i wklejanie używa pełnego tekstu',
          'Wyklucz aplikacje po Bundle ID (Mac) lub ścieżce (Windows)',
        ],
      },
      {
        heading: 'Historia po Twojemu',
        body: 'Trzymaj historię na zawsze lub auto-czyść starsze pozycje spoza ulubionych. Eksport JSON do backupu; import ma twardy limit.',
        bullets: [
          'Na zawsze lub auto-czyszczenie po 24 h / 7 d / 30 d',
          'Opcjonalnie: wyczyść historię bez ulubionych przy zamknięciu',
          'Eksport całej historii lub tylko ulubionych',
          'Import ograniczony do 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'Czy logowanie wysyła historię schowka?',
        a: 'Nie. Logowanie dotyczy konta i odblokowania. Treść schowka zostaje lokalnie.',
      },
    ],
    related: related([R.history, R.favorites, R.tray]),
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Pasek menu, zasobnik i okno na wierzchu | VloamClip',
    description:
      'Schowek w pasku menu / zasobniku: panel Alt+C, przypięcie na wierzchu, ukrywanie po utracie fokusu, autostart, UI dwujęzyczne, ikony platform.',
    kicker: 'ZASOBNIK I OKNO',
    h1: 'Jeden skrót stąd — nigdy na przeszkodzie.',
    lead: 'VloamClip mieszka w pasku menu lub zasobniku. Otwórz, gdy potrzebujesz historii lub kolejki; schowaj, gdy nie.',
    sections: [
      {
        heading: 'Dostępny bez bałaganu w Docku',
        body: 'Kliknij ikonę zasobnika lub naciśnij Alt+C (możesz zmienić). Prawy przycisk na zasobniku: Ustawienia lub Zakończ.',
        bullets: [
          'Ikona paska menu macOS dopasowuje się do jasnego/ciemnego trybu',
          'Kolorowa ikona w Windows / Linux na ciemny pasek zadań',
          'Uruchamianie przy logowaniu',
          'Domyślny rozmiar panelu',
          'Język UI: English / 中文',
        ],
      },
      {
        heading: 'Na wierzchu przy wypełnianiu formularzy',
        body: 'Trzymaj panel na wierzchu i nie chowaj po utracie fokusu. Wyłącz przypięcie, gdy skończysz. Tylko na bieżącą sesję.',
        bullets: [
          'Przypnij / odblokuj z panelu',
          'Auto-ukrywanie po utracie fokusu, gdy nie przypięte',
          'Okno logowania zostaje otwarte — nie znika z panelem',
        ],
      },
    ],
    related: related([R.shortcuts, R.queue, R.privacy]),
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternatywa dla schowka systemowego | VloamClip',
    description:
      'macOS i Windows: jeden klip. VloamClip dodaje historię, ulubione i kolejkę — lokalnie, 15 dni trial po logowaniu, jednorazowe odblokowanie.',
    kicker: 'SCHOWEK SYSTEMOWY',
    h1: 'Schowek systemowy zapomina. VloamClip pamięta.',
    lead: 'Skopiuj dziesięć rzeczy i wklej po kolei. Szukaj tego z wczoraj. Trzymaj codzienne fragmenty — wszystko na Twoim komputerze.',
    sections: [
      {
        heading: 'Czego brakuje schowkowi OS',
        body: 'Jedno miejsce, bez wyszukiwania, bez kolejki. Kolejne kopiowanie kasuje poprzedni element, chyba że wkleisz od razu.',
        bullets: [
          'Brak historii po nowym kopiowaniu',
          'Brak ulubionych dla szablonów',
          'Brak uporządkowanego wklejania do formularzy lub arkuszy',
        ],
      },
      {
        heading: 'Co dodaje VloamClip',
        body: 'Menadżer schowka na pulpicie — z tyłu, dopóki go nie potrzebujesz.',
        bullets: [
          'Wyszukiwanie FTS5 w historii schowka',
          'Ulubione sortowane według częstotliwości',
          'Kolejka wklejania FIFO/LIFO z przeciąganiem',
          'Przechowywanie lokalne — domyślnie bez wysyłki',
        ],
      },
    ],
    switchTriggers: [
      'Kopiujesz więcej niż trzy elementy, zanim wkleisz raz',
      'Gubisz ID i linki, bo OS trzyma tylko ostatni klip',
      'Support lub ops potrzebuje wklejania po kolei, nie jednego slotu',
    ],
    comparisonHeading: 'Schowek systemowy vs VloamClip',
    comparison: [
      { label: 'Historia', them: 'Tylko ostatni', us: 'Przeszukiwalne archiwum' },
      { label: 'Wiele wklejek', them: 'Po jednym', us: 'Kolejka wklejania' },
      { label: 'Prywatność', them: 'Zarządzany przez OS', us: 'Aplikacja lokalna' },
      { label: 'Cena', them: 'Wbudowany', us: 'Trial + jednorazowe odblokowanie' },
    ],
    comparisonThemLabel: 'Schowek systemowy',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Schowek OS wystarczy na jedno kopiuj-wklej. VloamClip jest dla tych, którzy kopiują cały dzień i potrzebują wyszukiwania, kolejki i ulubionych.',
    faq: [
      {
        q: 'Czy zastępuje Universal Clipboard na macOS?',
        a: 'Uzupełnia go. VloamClip daje przeszukiwalną historię i kolejkę na desktopie; Universal Clipboard nadal obsługuje przekaz między urządzeniami.',
      },
      {
        q: 'Czy historia schowka Windows 11 to wystarczy?',
        a: 'Win+V pomaga, ale brakuje kolejki, ulubionych według częstotliwości i tej samej aplikacji na Macu.',
      },
    ],
    peerLinks: clipPeerLinks('system-clipboard'),
    related: [
      { href: '/pl/clip/articles/clipboard-beyond-system/', label: 'Gdy schowek systemowy nie wystarcza' },
      { href: '/pl/clip/features/paste-queue/', label: 'Kolejka wklejania' },
      { href: '/pl/clip/features/clipboard-history/', label: 'Wyszukiwanie historii schowka' },
      { href: '/pl/clip/features/favorites/', label: 'Ulubione' },
      { href: '/pl/clip/features/privacy/', label: 'Prywatność i wykluczenia' },
      { href: '/pl/clip/articles/clipboard-manager-mac/', label: 'Menadżer schowka na Macu' },
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternatywa dla Paste — schowek Mac i Windows | VloamClip',
    description:
      'Szukasz alternatywy dla Paste? VloamClip: przeszukiwalna historia, ulubione, kolejka wklejania, lokalnie — trial i jednorazowe odblokowanie na Macu i Windows.',
    kicker: 'ALTERNATYWA PASTE',
    h1: 'Subskrypcja Paste droga? Spróbuj klienta z kolejką i historią.',
    lead: 'Paste spopularyzowało historię schowka na Macu. VloamClip obejmuje historię, ulubione i wklejanie po kolei — z wersją Windows i lokalnym przechowywaniem.',
    sections: [
      {
        heading: 'Czego użytkownicy Paste nadal potrzebują',
        body: 'Fragmenty, wyszukiwanie i szybkie wklejanie. VloamClip dodaje wyraźną kolejkę wklejania (FIFO/LIFO) i wyszukiwanie FTS5 na macOS i Windows.',
        bullets: [
          'Kolejka do formularzy i arkuszy',
          'Ulubione sortowane według użycia',
          'Dane domyślnie na urządzeniu',
        ],
      },
      {
        heading: 'Różnica w cenie',
        body: 'Paste opiera się na subskrypcji. VloamClip: 15 dni pełnego trialu po logowaniu, potem jednorazowe odblokowanie — bez comiesięcznej opłaty za stanowisko.',
      },
      {
        heading: 'Windows i mieszane zespoły',
        body: 'Paste jest skoncentrowane na Macu. VloamClip oferuje ten sam workflow historii + kolejki w Windows 10/11 — gdy support lub ops używa obu systemów.',
      },
    ],
    switchTriggers: [
      'Odnowienie Paste trudno uzasadnić na jednym stanowisku dev',
      'Potrzebujesz kolejki wklejania i Windows, nie tylko sync iCloud',
      'Wrażliwe klipy powinny zostać lokalnie — nie kolejna powierzchnia sync w chmurze',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Platformy', them: 'Głównie Mac', us: 'macOS + Windows' },
      { label: 'Kolejka wklejania', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + sortowanie' },
      { label: 'Wyszukiwanie historii', them: 'Tak', us: 'FTS5 pełnotekstowo' },
      { label: 'Cena', them: 'Subskrypcja', us: 'Trial + jednorazowe odblokowanie' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste zdefiniowało kategorię na Macu. VloamClip dodaje kolejkę, Windows i lokalne przechowywanie — z płatnością jednorazową po trialu.',
    faq: [
      {
        q: 'Czy VloamClip synchronizuje przez iCloud jak Paste?',
        a: 'Nie — VloamClip jest lokalny. Wrażliwe klipy nie trafiają na sync w chmurze, którego nie skonfigurowałeś.',
      },
      {
        q: 'Czy mogę zaimportować fragmenty z Paste?',
        a: 'Skopiuj ulubione ręcznie lub odbuduj z wyszukiwania w historii — trial nie wymaga eksportu od vendora.',
      },
      {
        q: 'Czy jest wersja na Windows?',
        a: 'Tak — ten sam workflow z paska menu w Windows 10/11 z Alt+C (konfigurowalne).',
      },
    ],
    peerLinks: clipPeerLinks('paste'),
    related: [
      { href: '/pl/clip/alternatives/system-clipboard/', label: 'vs schowek systemowy' },
      { href: '/pl/clip/features/paste-queue/', label: 'Kolejka wklejania' },
      { href: '/pl/clip/features/favorites/', label: 'Ulubione' },
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternatywa dla Ditto — menadżer schowka Windows | VloamClip',
    description:
      'Fan Ditto szuka nowoczesnego UI? VloamClip to natywny menadżer schowka dla Windows 10/11 z wyszukiwaniem, kolejką wklejania i ulubionymi.',
    kicker: 'ALTERNATYWA DITTO',
    h1: 'Wyrastałeś z Ditto w Windows?',
    lead: 'Ditto to klasyczna aplikacja w zasobniku. VloamClip dodaje nowoczesne wyszukiwanie, ulubione, kolejkę wklejania i wersję na Maca, gdy zmieniasz sprzęt.',
    sections: [
      {
        heading: 'Dlaczego zespoły odchodzą od Ditto',
        body: 'Stare UI, słabe wyszukiwanie i brak odpowiednika na Macu, gdy zespół miesza systemy.',
        bullets: [
          'Przewijane listy nie skalują się do setek klipów',
          'Brak kolejki wklejania z przeciąganiem do formularzy',
          'Mieszane zespoły Mac/Windows potrzebują jednego workflow',
        ],
      },
      {
        heading: 'Co dodaje VloamClip',
        body: 'Historia FTS5, kolejka z przeciąganiem, ulubione według częstotliwości — ta sama aplikacja na macOS i Windows.',
        bullets: [
          'Wyszukiwanie pełnotekstowe w historii z wielu dni',
          'Kolejka FIFO/LIFO z podświetleniem „następnego”',
          'Aplikacja z paska menu z przypięciem i podglądem',
        ],
      },
    ],
    switchTriggers: [
      'Wyszukiwanie w Ditto nie znajduje szybko wczorajszego ID ticketu',
      'Wklejasz pięć pól po kolei, a Ditto nie ma kolejki',
      'Zespół używa też Maców i chce ten sam tool',
    ],
    comparisonHeading: 'Ditto vs VloamClip w Windows',
    comparison: [
      { label: 'Era UI', them: 'Klasyczny zasobnik', us: 'Nowoczesna aplikacja z paska menu' },
      { label: 'Wyszukiwanie', them: 'Filtrowanie listy', us: 'FTS5 pełnotekstowo' },
      { label: 'Kolejka wklejania', them: 'Nie', us: 'FIFO/LIFO + sortowanie' },
      { label: 'Cross-platform', them: 'Tylko Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto jest darmowe i znane. VloamClip jest dla tych, którym ważniejsze są wyszukiwanie, kolejka i Mac niż nostalgia.',
    faq: [
      {
        q: 'Czy VloamClip jest darmowy jak Ditto?',
        a: 'Zaloguj się na 15 dni pełnego trialu, potem jednorazowe odblokowanie — płacisz raz zamiast utrzymywać stare UI.',
      },
      {
        q: 'Czy mogę zachować skróty z Ditto?',
        a: 'VloamClip mapuje panel i kolejkę; możesz wyłączyć przejęcie Win+V, jeśli trzeba.',
      },
    ],
    peerLinks: clipPeerLinks('ditto'),
    related: [
      { href: '/pl/clip/articles/clipboard-manager-windows/', label: 'Przewodnik menadżera schowka Windows' },
      { href: '/pl/clip/features/clipboard-history/', label: 'Wyszukiwanie historii' },
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternatywa dla ClipClip — menadżer schowka | VloamClip',
    description:
      'Alternatywa ClipClip z nowoczesnym wyszukiwaniem, kolejką wklejania i buildami macOS + Windows. VloamClip: historia FTS5, ulubione, lokalnie.',
    kicker: 'ALTERNATYWA CLIPCLIP',
    h1: 'Alternatywa ClipClip z kolejką wklejania i wsparciem Mac',
    lead: 'ClipClip to menadżer schowka Windows z folderami i fragmentami. Alternatywa jak VloamClip dodaje wyszukiwanie pełnotekstowe, kolejkę wklejania i tę samą aplikację na macOS — gdy folderowy workflow już nie wystarcza.',
    sections: [
      {
        heading: 'Ograniczenia ClipClip, które czują zespoły',
        body: 'Hierarchie folderów pomagają, dopóki nie potrzebujesz wyszukiwania pełnotekstowego w setkach klipów lub wklejania po kolei do pól CRM.',
        bullets: [
          'Tylko Windows — brak Maca w mieszanych flotach',
          'Wyszukiwanie oparte na przeglądaniu vs natychmiastowe FTS',
          'Brak kolejki FIFO/LIFO do formularzy',
        ],
      },
      {
        heading: 'Co dodaje VloamClip',
        body: 'Aplikacja z paska menu z zakładkami Historia, Ulubione i Kolejka. Wyszukiwanie FTS5, kolejka z przeciąganiem, domyślnie lokalnie.',
      },
    ],
    switchTriggers: [
      'Masz foldery ClipClip, ale nadal gubisz klipy po nocy',
      'Support potrzebuje kolejki wklejania na Windows i Macu',
      'Chcesz wyszukiwanie pełnotekstowe, nie wiercenie w folderach',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Platformy', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organizacja', them: 'Foldery', us: 'Wyszukiwanie + ulubione' },
      { label: 'Kolejka wklejania', them: 'Ograniczona', us: 'FIFO/LIFO + sortowanie' },
      { label: 'Wyszukiwanie', them: 'Przeglądaj/filtruj', us: 'FTS5 pełnotekstowo' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip pasuje do workflow opartego o foldery w Windows. VloamClip to alternatywa, gdy liczą się wyszukiwanie, kolejka i Mac.',
    faq: [
      {
        q: 'Czy mogę zaimportować dane ClipClip?',
        a: 'Odbuduj ulubione z wyszukiwania w historii w trialu — bez wymaganego eksportu od vendora.',
      },
    ],
    peerLinks: clipPeerLinks('clipclip'),
    related: [
      { href: '/pl/clip/features/paste-queue/', label: 'Kolejka wklejania' },
      { href: '/pl/clip/articles/clipboard-manager-windows/', label: 'Przewodnik schowka Windows' },
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternatywa dla CopyQ — nowoczesny menadżer schowka | VloamClip',
    description:
      'Alternatywa CopyQ dla power userów: przeszukiwalna historia, kolejka wklejania i utrzymywane UI na macOS i Windows — nie tylko skryptowalne zakładki.',
    kicker: 'ALTERNATYWA COPYQ',
    h1: 'Alternatywa CopyQ, gdy skrypty to nie wszystko',
    lead: 'CopyQ to skryptowalny menadżer schowka dla power userów. Alternatywa jak VloamClip zamienia nieskończone zakładki na wyszukiwanie FTS, kolejkę wklejania i UI z paska menu dla całego zespołu — nie tylko dla autora skryptów Lua.',
    sections: [
      {
        heading: 'Mocne strony i luki CopyQ',
        body: 'Zakładki, polecenia i automatyzacja są potężne — ale wdrożenie supportu czy designu w CopyQ wymaga pracy.',
        bullets: [
          'Stroma krzywa dla osób bez skryptów',
          'UI użytkowe na nowoczesnym macOS/Windows',
          'Kolejka wklejania wymaga własnej konfiguracji',
        ],
      },
      {
        heading: 'VloamClip dla zespołów',
        body: 'Wyszukiwanie historii, ulubione według częstotliwości, kolejka od razu — lokalnie, trial potem jednorazowe odblokowanie.',
      },
    ],
    switchTriggers: [
      'Tylko jeden inżynier rozumie skrypty CopyQ',
      'Potrzebujesz kolejki wklejania bez plików konfiguracyjnych',
      'Użytkownicy Mac i Windows powinni mieć jeden tool schowka',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Konfiguracja', them: 'Skryptowalne zakładki', us: 'Gotowa kolejka + wyszukiwanie' },
      { label: 'Krzywa uczenia', them: 'Wysoka', us: 'Niska do codziennego wklejania' },
      { label: 'Platformy', them: 'Linux + Windows + macOS', us: 'Natywnie macOS + Windows' },
      { label: 'Cena', them: 'Darmowe OSS', us: 'Trial + jednorazowe odblokowanie' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Zostań przy CopyQ, jeśli automatyzacja jest produktem. VloamClip to alternatywa, gdy cały zespół potrzebuje wyszukiwania historii schowka już dziś.',
    faq: [
      {
        q: 'Czy VloamClip wspiera skryptowanie jak CopyQ?',
        a: 'Nie — skupia się na wyszukiwaniu, kolejce i ulubionych, nie na własnych zakładkach poleceń.',
      },
    ],
    peerLinks: clipPeerLinks('copyq'),
    related: [
      { href: '/pl/clip/features/clipboard-history/', label: 'Wyszukiwanie historii schowka' },
      { href: '/pl/clip/alternatives/ditto/', label: 'Alternatywa dla Ditto' },
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Gdy schowek systemowy nie wystarcza — historia i kolejka',
    description:
      'Mac lub PC trzyma tylko ostatnie kopiowanie. Trzy luki: przeszukiwalna historia, ulubione, kolejka wklejania — plus prywatność i plan trialu na 10 minut.',
    kicker: 'PORADNIK',
    h1: 'Gdy schowek systemowy nie wystarcza',
    lead:
      'Kopiujesz linki, kody i notatki cały dzień. Schowek systemowy trzyma tylko ostatni element. Ten poradnik pokazuje, co tracisz, które trzy funkcje to naprawiają i kiedy warto zainstalować menadżer schowka.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Zespół produktowy VloamClip',
    authorHref: '/pl/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Zacznij od problemu, który już czujesz',
        body: 'Kopiujesz coś przydatnego. Potem coś innego. Pierwszy element znika. Taki jest wbudowany schowek: jeden slot, bez wyszukiwania, bez wklejania po kolei. Jeśli ten schemat marnuje czas, potrzebujesz więcej niż domyślne OS.',
      },
      {
        heading: 'Co macOS i Windows już dają',
        body: 'macOS może udostępniać klipy między urządzeniami przez Universal Clipboard. Na jednym Macu nadal masz jeden aktywny element. Windows 10 i 11 dodają historię Win+V — to pomaga. Nadal brakuje mocnej kolejki wklejania i głębokiego wyszukiwania pełnotekstowego przy całodziennym kopiowaniu.',
        bullets: [
          'macOS: świetne przekazanie, słaba długa lokalna historia',
          'Windows Win+V: prawdziwa historia, ograniczone wyszukiwanie i kolejka',
          'Oba: OK na lekki użytek, cienkie przy pracy cały dzień',
        ],
      },
      {
        heading: 'Dopasuj ból do jednej z trzech napraw',
        body: 'Większość szukających „schowek” potrzebuje jednej z trzech rzeczy. Nazwij swoją. Potem porównuj aplikacje pod ten need, nie pod długą listę funkcji.',
        bullets: [
          'Nadpisujesz przydatne klipy → przeszukiwalna historia',
          'Często wklejasz ten sam tekst → ulubione lub fragmenty',
          'Kopiujesz wiele, potem wklejasz po kolei → kolejka wklejania',
        ],
      },
      {
        heading: 'Szczegóły Mac, jeśli pracujesz na Apple Silicon',
        body: 'Użytkownicy Mac częściej czują limit jednego slotu, bo Win+V nie jest w pamięci mięśniowej. Szukaj lekkiej aplikacji w pasku menu. Preferuj build Apple Silicon. Skróty nie powinny walczyć z IDE lub metodą wprowadzania.',
      },
      {
        heading: 'Poza Win+V w Windows',
        body: 'Win+V to dobry start. Historia trudna do skanowania to powód zmiany. Kolejne wielokrotne wklejanie to kolejny. Klipy robocze, które nie mogą trafić do chmury — trzeci. Testuj okna admina: wklejanie do podniesionych aplikacji często wymaga tych samych uprawnień.',
      },
      {
        heading: 'Traktuj prywatność jako must-have',
        body: 'Historia schowka może trzymać hasła, tokeny i dane klientów. Domyślnie trzymaj klipy na urządzeniu. Sync w chmurze wyłączony, dopóki go nie włączysz. Blokuj aplikacje haseł przed przechwytywaniem.',
        bullets: [
          'Domyślnie dane na urządzeniu',
          'Sync w chmurze tylko gdy potrzebujesz',
          'Wyklucz aplikacje haseł z przechwytywania',
        ],
      },
      {
        heading: 'Instaluj menadżer, gdy koszt jest jasny',
        body: 'Menadżer się opłaca, gdy kopiujesz więcej niż wklejasz w jednym kroku. Albo gdy często gubisz ID i linki, albo Mac i Windows mają mieć ten sam nawyk. Pomiń, jeśli prawie zawsze wklejasz zaraz po jednym kopiowaniu. Krótko: odkup czas, nie funkcje.',
      },
      {
        heading: 'Zrób dziesięciominutowy trial przed decyzją',
        body: 'Nie ufaj samemu landing page. Skopiuj pięć realnych klipów z pracy. Wyszukaj słowo z wczoraj. Ułóż trzy elementy w kolejce i wklej po kolei. Zmień jeden skrót. Przeczytaj ustawienia prywatności. Jeśli krok jest wolny — szukaj dalej.',
        bullets: [
          'Odzyskaj pięć ostatnich klipów',
          'Wyszukaj jedno stare słowo kluczowe',
          'Wklej trzy elementy z kolejki',
          'Zmień jeden skrót globalny',
          'Potwierdź lokalne przechowywanie i wykluczenia',
        ],
      },
      {
        heading: 'Wypróbuj VloamClip, gdy te trzy naprawy pasują do dnia',
        body: 'VloamClip dodaje przeszukiwalną historię, ulubione i kolejkę wklejania na macOS i Windows. Dane domyślnie na urządzeniu. Zaloguj się na 15 dni pełnego trialu, potem jednorazowe odblokowanie, jeśli pasuje. Zacznij od przewodnika Mac lub Windows dla głębszej checklisty.',
      },
    ],
    verdict:
      'Wniosek jest prosty: schowek systemowy na jednorazowe wklejenie. Menadżer, gdy potrzebujesz wyszukiwania, ulubionych lub wklejania po kolei — i dopiero po krótkim trialu na realnych klipach.',
    faq: [
      {
        q: 'Czy „clipboard” i chiński błąd „剪切板” to to samo?',
        a: 'Tak w większości wyszukiwań. Chodzi o ten sam bufor kopiuj-wklej. Użyj pisowni odbiorcy; problem jest ten sam.',
      },
      {
        q: 'Czy historia schowka Windows wystarczy?',
        a: 'Na lekkie odzyskiwanie tak. Nie wystarczy przy głębokim wyszukiwaniu, kolejce wklejania lub tej samej aplikacji na Macu.',
      },
      {
        q: 'Czy menadżer schowka wyśle moje kopie?',
        a: 'Tylko jeśli produkt domyślnie synchronizuje lub włączysz sync. Preferuj aplikacje lokalne i sprawdź wykluczenia dla narzędzi haseł.',
      },
      {
        q: 'Czy VloamClip zastępuje Universal Clipboard?',
        a: 'Nie. Uzupełnia go. Universal Clipboard obsługuje przekaz między urządzeniami. VloamClip — przeszukiwalną historię i kolejkę na desktopie.',
      },
    ],
    related: [
      { href: '/pl/clip/alternatives/system-clipboard/', label: 'Schowek systemowy vs menadżer' },
      { href: '/pl/clip/articles/clipboard-manager-mac/', label: 'Przewodnik schowka na Macu' },
      { href: '/pl/clip/articles/clipboard-manager-windows/', label: 'Przewodnik schowka Windows' },
      { href: '/pl/clip/features/clipboard-history/', label: 'Przeszukiwalna historia' },
      { href: '/pl/clip/features/paste-queue/', label: 'Kolejka wklejania' },
      { href: '/pl/clip/features/privacy/', label: 'Prywatność i wykluczenia' },
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Jak wybrać menadżer schowka na Macu w 2026 | VloamClip',
    description:
      'Historia vs fragmenty vs kolejka wklejania: na co patrzeć w macOS — prywatność, Apple Silicon, workflow klawiatury. Z VloamClip.',
    kicker: 'PORADNIK',
    h1: 'Wybór menadżera schowka na Macu',
    lead: 'Potrzebujesz niezawodnego wyszukiwania historii, opcjonalnej kolejki wklejania i danych lokalnych — nie sync w chmurze, o który nie prosiłeś.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Zespół produktowy VloamClip',
    authorHref: '/pl/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Zdecyduj, co kopiujesz cały dzień',
        body: 'Role tekstowe potrzebują wyszukiwania i ulubionych. Ops i support — kolejki wklejania. Deweloperzy często obu plus historii przyjaznej regexom.',
        bullets: [
          'Wklejasz te same fragmenty? → ulubione',
          'Wklejasz wiele elementów po kolei? → kolejka',
          'Obsługujesz wrażliwe ciągi? → tylko lokalnie',
        ],
      },
      {
        heading: 'Sprawdzenia specyficzne dla Mac',
        body: 'Natywne wrażenie, rozsądna obecność w pasku menu, build Apple Silicon, skróty bez konfliktu z IDE.',
      },
    ],
    related: [
      { href: '/pl/clip/articles/clipboard-beyond-system/', label: 'Gdy schowek systemowy nie wystarcza' },
      { href: '/pl/clip/alternatives/system-clipboard/', label: 'Poza schowkiem systemowym' },
      { href: '/pl/changelog/', label: 'Informacje o wydaniach' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Najlepszy menadżer schowka Windows 10/11 w 2026 | VloamClip',
    description:
      'Porównaj Ditto, ClipClip i nowoczesne aplikacje. Na Windows liczy się: wyszukiwanie historii, kolejka wklejania, prywatność, skróty. Z VloamClip.',
    kicker: 'PORADNIK WINDOWS',
    h1: 'Wybór menadżera schowka w Windows',
    lead: 'Kopiujesz cały dzień — linki, ID, szablony. System trzyma jeden element. Potrzebujesz wyszukiwania, kolejki wklejania i lokalnego przechowywania.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Zespół produktowy VloamClip',
    authorHref: '/pl/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Funkcje must-have',
        body: 'Omijaj zabawki na dziesięć elementów. Szukaj wyszukiwania pełnotekstowego, opcjonalnej kolejki i jasnych domyślnych ustawień prywatności.',
        bullets: [
          'Przeszukiwalna historia (nie tylko przewijana lista)',
          'Kolejka wklejania do powtarzalnych formularzy',
          'Bez wymuszonego sync w chmurze dla klipów roboczych',
        ],
      },
      {
        heading: 'Oceń na realnych klipach',
        body: 'Wypróbuj tydzień makr supportu lub fragmentów SQL. VloamClip działa w Windows 10/11 z 15-dniowym pełnym trialem po logowaniu.',
      },
    ],
    related: [
      { href: '/pl/clip/articles/clipboard-beyond-system/', label: 'Gdy schowek systemowy nie wystarcza' },
      { href: '/pl/clip/alternatives/ditto/', label: 'Alternatywa dla Ditto' },
      { href: '/pl/clip/articles/clipboard-manager-mac/', label: 'Przewodnik schowka Mac' },
    ],
  },
};
