import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const DB_PEER_SLUGS = ["navicat","tableplus","dbeaver","beekeeper-studio","datagrip","mysql-workbench","heidi-sql"] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return DB_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/pt/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_LABELS: Record<string, string> = {
  navicat: "Alternativa ao Navicat",
  tableplus: "Alternativa ao TablePlus",
  dbeaver: "Alternativa ao DBeaver",
  "beekeeper-studio": "Alternativa ao Beekeeper Studio para MySQL",
  datagrip: "Alternativa leve ao DataGrip para MySQL",
  "mysql-workbench": "Alternativa ao MySQL Workbench",
  "heidi-sql": "Alternativa ao HeidiSQL",
};

export const ptPages: Record<string, ContentPageData> = {
  "alternatives/navicat": {
    category: "alternatives",
    slug: "navicat",
    title: "Alternativa ao Navicat — cliente MySQL leve para Mac e Windows",
    description: "Alternativa ao Navicat? O VloamDb é um cliente MySQL de secretária focado, com atalhos IDEA, bases marcadas e privacidade local. Teste em macOS e Windows.",
    kicker: "ALTERNATIVA AO NAVICAT",
    h1: "Navicat demasiado pesado ou caro? Experimente um cliente só MySQL.",
    lead: "Uma alternativa ao Navicat faz sentido quando o dia é ligar → encontrar tabela → executar SQL—não precisa de um suite para todas as bases. O VloamDb mantém o fluxo MySQL diário rápido e local.",
    sections: [
      {
        heading: "Quando o Navicat parece excessivo",
        body: "As equipas pagam frequentemente por funcionalidades multi-base que nunca abrem. Desenvolvedores a solo e equipas pequenas precisam sobretudo de acesso fiável a MySQL, ligações de produção seguras e uma grelha rápida—não de mais um pacote empresarial.",
        bullets: [
          "Custo de subscrição ou licença acumula por posto",
          "Arranque lento e UI densa atrasam tarefas simples",
          "Muitas funcionalidades visam DBAs, não o desenvolvimento diário de apps",
        ],
      },
      {
        heading: "O que o VloamDb otimiza em alternativa",
        body: "O VloamDb faz bem um motor. Marque as bases que abre todas as manhãs, faça Duplo-Shift para saltar para uma tabela e mantenha o histórico SQL e os resultados num só sítio.",
        bullets: [
          "Só MySQL — menos superfície, sensação mais rápida",
          "Atalhos ao estilo JetBrains — pesquisa Shift×2, teclas de execução familiares",
          "Modo só de leitura e etiquetas de cor para produção",
          "Os dados ficam na sua máquina por predefinição",
        ],
      },
      {
        heading: "Para quem é isto",
        body: "Desenvolvedores backend, indie hackers e pessoal de ops que vivem em MySQL mas não querem um cliente pesado a correr o dia todo.",
      },
    ],
    switchTriggers: [
      "Só usa MySQL mas paga por um suite multi-base",
      "Tempo de arranque e profundidade de menus atrasam SELECT simples",
      "Quer pesquisa por teclado e produção só de leitura sem ruído de DBA",
    ],
    comparisonHeading: "Navicat vs VloamDb no trabalho MySQL diário",
    comparison: [
      {
        label: "Âmbito",
        them: "Muitos motores de base de dados",
        us: "Só MySQL",
      },
      {
        label: "Foco diário",
        them: "Kit de admin amplo",
        us: "Ligar, explorar, SQL",
      },
      {
        label: "Preço",
        them: "Subscrição / níveis de licença",
        us: "Teste, depois desbloqueio único",
      },
      {
        label: "Privacidade",
        them: "Depende da configuração",
        us: "Local em primeiro lugar por predefinição",
      },
    ],
    comparisonThemLabel: "Navicat",
    comparisonUsLabel: "VloamDb",
    verdict: "Se o MySQL é o seu motor diário, o VloamDb troca a amplitude do suite por um ciclo mais rápido ligar → pesquisar → SQL—com teste e desbloqueio único em vez de outra subscrição por posto.",
    faq: [
      {
        q: "O VloamDb substitui totalmente o Navicat?",
        a: "Para o trabalho MySQL diário—sim para muitos desenvolvedores. Se precisar de Oracle, SQL Server ou ferramentas avançadas de DBA, mantenha uma ferramenta especializada junto com o VloamDb.",
      },
      {
        q: "Suporta túneis SSH?",
        a: "Sim. As ligações com nome podem usar SSH quando o ambiente o exige.",
      },
      {
        q: "Posso migrar definições de ligação do Navicat?",
        a: "Recrie ligações com nome no VloamDb—as credenciais ficam locais. A maioria das equipas muda em menos de uma hora para um teste em staging.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa de tabelas com Duplo-Shift",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL e scripts",
      },
      {
        href: "/pt/db/features/production-readonly/",
        label: "Modo só de leitura em produção",
      },
      {
        href: "/pt/db/articles/mysql-client-mac/",
        label: "Como escolher um cliente MySQL no Mac",
      },
    ],
    peerLinks: peerLinks("navicat", PEER_LABELS),
  },
  "features/shift-search": {
    category: "features",
    slug: "shift-search",
    title: "Pesquisa MySQL com Duplo-Shift — estilo IDEA | VloamDb",
    description: "Deixe de percorrer a árvore. Duplo-Shift abre uma paleta para encontrar qualquer tabela MySQL pelo nome e saltar para os dados. Para Mac e Windows.",
    kicker: "PESQUISA SHIFT ×2",
    h1: "Duplo Shift. Tabela encontrada.",
    lead: "A mesma memória muscular do IntelliJ: abrir pesquisa, escrever o nome da tabela, Enter—sem caçar por centenas de nós.",
    sections: [
      {
        heading: "Feito para schemas grandes",
        body: "Conhece o nome da tabela. A UI não deveria obrigá-lo a clicar dez vezes para lá chegar.",
        bullets: [
          "Funciona de qualquer sítio no workspace",
          "Correspondência por tokens com espaço e destaque",
          "Salto direto para a grelha de dados",
          "Remapeie o atalho nas Definições se quiser",
        ],
      },
      {
        heading: "Combina com o hábito de reabrir todos os dias",
        body: "Marque as bases que abre todas as manhãs e use Duplo-Shift quando precisar de uma tabela dentro delas.",
      },
    ],
    faq: [
      {
        q: "Qual é o atalho?",
        a: "Duplo-Shift por predefinição—semelhante ao gesto de pesquisa do IntelliJ. Pode alterá-lo nas Definições.",
      },
      {
        q: "Manter Shift premido abre a pesquisa no Windows?",
        a: "Não. A partir da v3.0.6, pressões longas de Shift são ignoradas para raros abertos acidentais.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/starred-databases/",
        label: "Bases de dados marcadas",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/pt/db/features/themes-and-shortcuts/",
        label: "Temas e atalhos",
      },
      {
        href: "/pt/db/features/production-readonly/",
        label: "Produção só de leitura",
      },
    ],
  },
  "features/production-readonly": {
    category: "features",
    slug: "production-readonly",
    title: "Ligações MySQL só de leitura para produção | VloamDb",
    description: "Etiquete bases de produção com cores e ative o modo só de leitura para bloquear escritas acidentais. Cliente MySQL diário mais seguro para macOS e Windows.",
    kicker: "SEGURANÇA EM PRODUÇÃO",
    h1: "As ligações de produção devem parecer perigosas—e ficar só de leitura.",
    lead: "Um clique errado em produção dói. O VloamDb torna a produção óbvia com etiquetas de cor e modo só de leitura opcional.",
    sections: [
      {
        heading: "Ver a produção de relance",
        body: "Dê nomes claros às ligações e atribua etiquetas de cor para que staging e produção nunca se pareçam iguais na barra lateral.",
      },
      {
        heading: "Só de leitura quando importa",
        body: "Ative só de leitura em ligações sensíveis. As escritas são bloqueadas antes de se tornarem incidentes. Importação e exportação também respeitam só de leitura.",
        bullets: [
          "Túnel SSH opcional",
          "Continua a explorar tabelas e a executar SELECT",
          "As credenciais ficam na sua máquina",
        ],
      },
    ],
    related: [
      {
        href: "/pt/db/features/connections/",
        label: "Ligações e SSH",
      },
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
      {
        href: "/pt/db/features/results-grid/",
        label: "Grelha de resultados",
      },
    ],
  },
  "features/connections": {
    category: "features",
    slug: "connections",
    title: "Ligações MySQL com túnel SSH | Cliente VloamDb",
    description: "Ligações MySQL com nome, etiquetas de cor, túnel SSH opcional (palavra-passe ou chave), teste de ligação e credenciais só locais em macOS e Windows.",
    kicker: "LIGAÇÕES",
    h1: "Ligue uma vez. Abra da mesma forma todos os dias.",
    lead: "Guarde ligações MySQL com nome na sua máquina. Adicione SSH quando a rede o exigir. Etiquetas de cor separam produção e staging.",
    sections: [
      {
        heading: "Detalhes da ligação diária",
        body: "Anfitrião, porta, utilizador e palavra-passe—mais opções que importam em equipas reais.",
        bullets: [
          "Ligações com nome para reabrir depressa",
          "Túnel SSH com palavra-passe ou chave privada",
          "Testar a ligação antes de guardar e esquecer",
          "Atualizar a lista de bases quando os schemas mudam",
        ],
      },
    ],
    related: [
      {
        href: "/pt/db/features/production-readonly/",
        label: "Produção só de leitura",
      },
      {
        href: "/pt/db/features/starred-databases/",
        label: "Bases de dados marcadas",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/starred-databases": {
    category: "features",
    slug: "starred-databases",
    title: "Bases MySQL marcadas — reabrir depressa | VloamDb",
    description: "Marque bases MySQL frequentes e reabra-as como Ligação/Base—sem percorrer a árvore todas as manhãs. Disponível para macOS e Windows.",
    kicker: "BASES MARCADAS",
    h1: "Salte direto para as bases que usa.",
    lead: "Marque as bases que abre todos os dias. Aparecem como Ligação/Base para o arranque matinal ficar curto.",
    sections: [
      {
        heading: "Menos cliques na árvore",
        body: "Árvores de ligação grandes desperdiçam tempo. As estrelas colocam as suas bases diárias reais a um clique—depois o Duplo-Shift encontra a tabela.",
        bullets: [
          "Marcar por ligação/base",
          "Ecrã de boas-vindas: recentes + atalhos marcados",
          "Abrir como separador de workspace que já conhece",
        ],
      },
    ],
    related: [
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
      {
        href: "/pt/db/features/connections/",
        label: "Ligações e SSH",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/sql-console": {
    category: "features",
    slug: "sql-console",
    title: "Consola SQL MySQL — scripts, histórico, executar | VloamDb",
    description: "Escreva e execute SQL MySQL com destaque, execução de instrução/seleção/tudo, scripts e pastas, snippets, histórico de consultas e parar. macOS e Windows.",
    kicker: "CONSOLA SQL",
    h1: "Um sítio inteligente para escrever e executar SQL.",
    lead: "Destaque de sintaxe, atalhos familiares, scripts por base e resultados sob a instrução—sem uma IDE pesada.",
    sections: [
      {
        heading: "Execute como pretende",
        body: "Execute a instrução atual, a seleção ou o script inteiro. Pare uma consulta longa quando precisar. A execução na margem fica a um clique.",
        bullets: [
          "Histórico de consultas pesquisável e reabrível",
          "Scripts e pastas por base de dados",
          "Snippets SQL incorporados e personalizados",
          "Formatar, localizar/substituir e teclas ao estilo JetBrains",
        ],
      },
      {
        heading: "Fluido em ficheiros grandes",
        body: "Scroll e lint mantêm-se responsivos em scripts grandes. Os separadores de resultado numeram para além de limites antigos. Os erros aparecem num cartão claro que pode copiar.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/results-grid/",
        label: "Grelha de resultados",
      },
      {
        href: "/pt/db/features/themes-and-shortcuts/",
        label: "Temas e atalhos",
      },
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
    ],
  },
  "features/results-grid": {
    category: "features",
    slug: "results-grid",
    title: "Grelha de resultados MySQL — filtrar e editar | VloamDb",
    description: "Explore resultados MySQL com barra WHERE, atalhos de tempo, grelha canvas, ajudas de célula, carregar valores longos completos e exportação CSV/JSON em macOS e Windows.",
    kicker: "RESULTADOS",
    h1: "Barra WHERE, atalhos de tempo, grelha rápida.",
    lead: "Filtre com histórico, copie células como SQL, inspecione valores longos na íntegra e navegue conjuntos grandes sem a sensação pesada.",
    sections: [
      {
        heading: "Filtrar sem reescrever a consulta toda",
        body: "Use a barra WHERE com sugestões de coluna, histórico WHERE e chips de tempo (hoje, ontem, mês passado e mais).",
        bullets: [
          "Navegação paginada com tamanho de página predefinido configurável",
          "Mostrar/ocultar colunas; pesquisa na grelha com destaque",
          "Ordenar colunas (cabeçalho sincroniza com ORDER BY); grelha canvas por predefinição (ou DOM)",
          "Vários separadores de resultado sob uma consola",
        ],
      },
      {
        heading: "Ordenação no cabeçalho alinhada com o que executa",
        body: "Clique nas setas das colunas para ordenar; a alteração escreve no ORDER BY visível. Listas multi-coluna mantêm chaves secundárias em vez de as apagar.",
      },
      {
        heading: "Células e linhas que ajudam a entregar",
        body: "Copie células, construa listas IN, filtre por valor, veja JSON da linha e copie INSERT / UPDATE / DELETE. Abra detalhes da célula para texto em bruto, JSON ou descodificação de URL—e carregue o valor completo quando estava truncado.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/pt/db/features/import-export/",
        label: "Importação e exportação",
      },
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
    ],
  },
  "features/import-export": {
    category: "features",
    slug: "import-export",
    title: "Importação, exportação e gráficos MySQL | VloamDb",
    description: "Exporte/importe SQL de bases MySQL em stream com progresso e cancelar. Exporte resultados de consultas para CSV/JSON. Faça gráficos de conjuntos pequenos. macOS e Windows.",
    kicker: "IMPORTAÇÃO / EXPORTAÇÃO",
    h1: "Mova dados para dentro e fora sem drama.",
    lead: "Exporte uma base como SQL, importe um dump com progresso cancelável e envie resultados de consultas como CSV ou JSON. Gráficos opcionais para conjuntos pequenos.",
    sections: [
      {
        heading: "Dumps de base de dados",
        body: "Escolha tabelas, faça stream do ficheiro, acompanhe o progresso, cancele se precisar. Ligações só de leitura bloqueiam escritas de importação/exportação.",
      },
      {
        heading: "Resultados e gráficos",
        body: "Exporte em stream o resultado atual. Crie gráficos de barras, linhas ou pizza quando um conjunto pequeno chega para ver a forma.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/results-grid/",
        label: "Grelha de resultados",
      },
      {
        href: "/pt/db/features/production-readonly/",
        label: "Produção só de leitura",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/themes-and-shortcuts": {
    category: "features",
    slug: "themes-and-shortcuts",
    title: "Temas, tipos de letra e atalhos do cliente MySQL | VloamDb",
    description: "Temas claro/escuro, paletas de IDE, tipos de letra da UI e do editor, atalhos ao estilo JetBrains personalizáveis e UI en/zh-CN. VloamDb em macOS e Windows.",
    kicker: "TEMAS E ATALHOS",
    h1: "Faça-o parecer o seu editor.",
    lead: "Escolha um tema e tipo de letra que combinem com a sua IDE. Remapeie atalhos. Mude entre inglês ou 中文. O cliente deve caber nas suas mãos.",
    sections: [
      {
        heading: "Aspeto e escrita à sua maneira",
        body: "Claro, escuro ou seguir o sistema. Paletas inspiradas em IDEs familiares. Tipo de letra da UI separado dos do editor/grelha.",
      },
      {
        heading: "Atalhos que pode alterar",
        body: "Predefinições ao estilo JetBrains para pesquisar e executar—depois remapeie teclas do editor e globais nas Definições. O ecrã de boas-vindas mostra as que mais usa.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
      {
        href: "/pt/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/pt/db/features/connections/",
        label: "Ligações e SSH",
      },
    ],
  },
  "articles/mysql-client-mac": {
    category: "articles",
    slug: "mysql-client-mac",
    order: 20,
    title: "Cliente MySQL rápido para Mac: guia | VloamDb",
    description: "Procura um cliente MySQL rápido para Mac? Compare suites vs. clientes focados: Apple Silicon, SSH, produção só de leitura e pesquisa por teclado. Inclui VloamDb.",
    kicker: "GUIA",
    h1: "Cliente MySQL rápido para Mac",
    lead: "Precisa de velocidade, segurança em produção e teclas que combinem com a sua IDE—não de todas as funcionalidades do catálogo.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Equipa de produto VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Comece pelo fluxo de trabalho diário",
        body: "Liste o que faz todos os dias: ligar, inspecionar o schema, executar SELECT/UPDATE, exportar linhas. Ignore funcionalidades que toca uma vez por trimestre.",
        bullets: [
          "Só usa MySQL? Um cliente de um só motor costuma ser mais rápido",
          "Salta entre muitas tabelas? A pesquisa por paleta bate cliques na árvore",
          "Toca em produção? Só de leitura + etiquetas de cor são inegociáveis",
        ],
      },
      {
        heading: "Verificações específicas do Mac",
        body: "Prefira apps nativas ou bem empacotadas com builds Apple Silicon, uso razoável de memória e atalhos que não lutem com o macOS.",
      },
      {
        heading: "Experimente antes de se comprometer",
        body: "Descarregue um build de teste, ligue a uma base de staging e execute a sua rotina matinal real. O VloamDb oferece 15 dias de teste completo após início de sessão e desbloqueio único.",
      },
    ],
    related: [
      {
        href: "/pt/db/articles/mysql-client-recommendations/",
        label: "Melhores clientes MySQL comparados",
      },
      {
        href: "/pt/db/alternatives/navicat/",
        label: "Alternativa ao Navicat",
      },
      {
        href: "/pt/db/changelog/",
        label: "Notas de lançamento",
      },
    ],
  },
  "alternatives/tableplus": {
    category: "alternatives",
    slug: "tableplus",
    title: "Alternativa ao TablePlus — cliente MySQL leve | VloamDb",
    description: "Procura uma alternativa ao TablePlus no Mac ou Windows? O VloamDb é um cliente MySQL de secretária focado, com pesquisa Duplo-Shift, produção só de leitura e desbloqueio único.",
    kicker: "ALTERNATIVA AO TABLEPLUS",
    h1: "O TablePlus parece pesado? Experimente um cliente de secretária só MySQL.",
    lead: "Uma alternativa ao TablePlus encaixa quando liga sobretudo a MySQL, explora tabelas e executa SQL—um cliente de um só motor pode abrir mais depressa e ser mais fácil de pagar uma vez.",
    sections: [
      {
        heading: "Quando o TablePlus é mais do que precisa",
        body: "O TablePlus suporta muitas bases e empacota muita UI. Ótimo para equipas poliglotas—mas desenvolvedores a solo e equipas só MySQL pagam frequentemente por amplitude que nunca abrem.",
        bullets: [
          "Licença ou subscrição por posto acumula",
          "Grande superfície de UI para SELECT/UPDATE diários simples",
          "Muitas funcionalidades avançadas visam admins multi-DB",
        ],
      },
      {
        heading: "O que o VloamDb otimiza",
        body: "Só MySQL. Bases marcadas, pesquisa Duplo-Shift ao estilo JetBrains, consola SQL e ligações de produção só de leitura—local em primeiro lugar por predefinição.",
        bullets: [
          "Paleta Duplo-Shift para saltar para qualquer tabela",
          "Etiquetas de cor + só de leitura para produção",
          "Teste, depois desbloqueio único—não outra subscrição",
        ],
      },
      {
        heading: "Quem deve experimentar a mudança",
        body: "Desenvolvedores backend e equipas pequenas em que o MySQL é 90 %+ do trabalho de base de dados. Mantenha o TablePlus se ainda precisar de Postgres ou Redis semanalmente.",
      },
    ],
    switchTriggers: [
      "Abre o TablePlus sobretudo para ligações MySQL",
      "Encontrar uma tabela ainda significa clicar pela árvore da barra lateral",
      "Quer uma app nativa Mac/Windows com um modelo de pagamento único mais simples",
    ],
    comparisonHeading: "TablePlus vs VloamDb para MySQL",
    comparison: [
      {
        label: "Âmbito de bases",
        them: "Muitos motores",
        us: "Só MySQL",
      },
      {
        label: "Encontrar tabela",
        them: "Árvore + pesquisa",
        us: "Paleta Duplo-Shift",
      },
      {
        label: "Segurança em produção",
        them: "Varia",
        us: "Só de leitura + etiquetas de cor",
      },
      {
        label: "Preço",
        them: "Licença / subscrição",
        us: "Teste + desbloqueio único",
      },
    ],
    comparisonThemLabel: "TablePlus",
    comparisonUsLabel: "VloamDb",
    verdict: "O TablePlus brilha quando joga com vários motores. O VloamDb ganha quando o MySQL é o trabalho—ciclo diário mais leve, pesquisa por teclado e sem taxa recorrente por posto.",
    faq: [
      {
        q: "O VloamDb suporta PostgreSQL como o TablePlus?",
        a: "Não—o VloamDb é só MySQL de propósito. Mantenha o TablePlus ou outra ferramenta se precisar de vários motores.",
      },
      {
        q: "Posso usar túneis SSH?",
        a: "Sim. As ligações com nome suportam SSH quando o ambiente o exige.",
      },
      {
        q: "Há um período de teste?",
        a: "Sim—descarregue para macOS ou Windows, execute o fluxo real em staging e desbloqueie uma vez se encaixar.",
      },
    ],
    related: [
      {
        href: "/pt/db/alternatives/navicat/",
        label: "Alternativa ao Navicat",
      },
      {
        href: "/pt/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
    ],
    peerLinks: peerLinks("tableplus", PEER_LABELS),
  },
  "alternatives/beekeeper-studio": {
    category: "alternatives",
    slug: "beekeeper-studio",
    title: "Alternativa ao Beekeeper Studio para MySQL | VloamDb",
    description: "Compare o Beekeeper Studio com um cliente só MySQL. O VloamDb foca o trabalho MySQL diário com atalhos IDEA, bases marcadas e privacidade local no Mac e Windows.",
    kicker: "ALTERNATIVA AO BEEKEEPER",
    h1: "O Beekeeper é ótimo—quando o MySQL é 90 % do seu dia",
    lead: "O Beekeeper open-source cobre muitas bases. O VloamDb troca amplitude por um fluxo MySQL diário mais apertado e um desbloqueio único simples.",
    sections: [
      {
        heading: "Escolha o Beekeeper quando",
        body: "Precisa de um cliente gratuito para MySQL, Postgres, SQLite e mais—ou faz self-host e quer open source.",
        bullets: [
          "Cobertura multi-base numa UI com separadores",
          "A edição comunitária é gratuita para começar",
          "A trilha de auditoria open-source importa à sua equipa",
        ],
      },
      {
        heading: "Escolha o VloamDb quando",
        body: "O MySQL é o trabalho. Quer pesquisa de tabelas com Duplo-Shift, produção só de leitura por predefinição e uma app nativa afinada para esse ciclo—não mais um separador numa shell multi-DB.",
        bullets: [
          "Pesquisa e SQL com teclado em primeiro lugar",
          "Bases marcadas para o arranque matinal",
          "Teste, depois desbloqueio WeChat único (sem subscrição)",
        ],
      },
    ],
    switchTriggers: [
      "Os separadores do Beekeeper multiplicam-se mas só consulta MySQL",
      "Quer atalhos ao estilo IDEA em vez de caçar menus",
      "Produção só de leitura e etiquetas de cor são requisitos diários",
    ],
    comparisonHeading: "Beekeeper Studio vs VloamDb",
    comparison: [
      {
        label: "Âmbito",
        them: "Multi-DB open-source",
        us: "App nativa só MySQL",
      },
      {
        label: "Pesquisar tabelas",
        them: "Barra lateral + filtros",
        us: "Paleta Duplo-Shift",
      },
      {
        label: "Preço",
        them: "Nível gratuito + planos pagos",
        us: "Teste + desbloqueio único",
      },
      {
        label: "Privacidade",
        them: "Local por predefinição",
        us: "Local em primeiro lugar por predefinição",
      },
    ],
    comparisonThemLabel: "Beekeeper",
    comparisonUsLabel: "VloamDb",
    verdict: "Mantenha o Beekeeper para trabalho poliglota. Mude para o VloamDb quando o MySQL é o único motor que abre antes do almoço—e quer esse ciclo otimizado.",
    faq: [
      {
        q: "O VloamDb é open source como o Beekeeper?",
        a: "Não—é uma app de secretária comercial focada, com teste generoso e desbloqueio único, não um modelo de edição comunitária.",
      },
      {
        q: "Posso usar os dois?",
        a: "Sim. Muitos desenvolvedores mantêm o Beekeeper para Postgres/SQLite e o VloamDb para o MySQL diário.",
      },
    ],
    related: [
      {
        href: "/pt/db/alternatives/tableplus/",
        label: "Alternativa ao TablePlus",
      },
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
    ],
    peerLinks: peerLinks("beekeeper-studio", PEER_LABELS),
  },
  "alternatives/dbeaver": {
    category: "alternatives",
    slug: "dbeaver",
    title: "Alternativa ao DBeaver — cliente MySQL focado | VloamDb",
    description: "DBeaver demasiado pesado para MySQL diário? VloamDb é um cliente MySQL leve com pesquisa por teclado, produção só de leitura e desbloqueio único no Mac e Windows.",
    kicker: "ALTERNATIVA AO DBEAVER",
    h1: "O DBeaver faz tudo—até só precisar de MySQL",
    lead: "O DBeaver é o canivete suíço das ferramentas de base de dados. O VloamDb é o bisturi: ligar, encontrar uma tabela, executar SQL—sem o peso do Eclipse.",
    sections: [
      {
        heading: "Quando o DBeaver parece lento para MySQL",
        body: "Peso Java/Electron, proliferação de plugins e painéis orientados a DBA ajudam quando administra dez motores—mas atrasam um SELECT simples numa base MySQL de staging.",
        bullets: [
          "Arranque a frio longo em portáteis mais antigos",
          "A navegação em árvore domina a exploração simples",
          "Funcionalidades empresariais que nunca clica ainda carregam",
        ],
      },
      {
        heading: "O que o VloamDb remove",
        body: "Sem marketplace de plugins—apenas ligações MySQL, bases marcadas, pesquisa de tabelas com Duplo-Shift, consola SQL e uma grelha rápida.",
        bullets: [
          "App nativa Mac/Windows—sensação mais leve",
          "Atalhos ao estilo IDEA de imediato",
          "Ligações de produção só de leitura incorporadas",
        ],
      },
      {
        heading: "Mantenha o DBeaver quando",
        body: "Precisa de diagramas ER entre motores, ferramentas de DBA para a equipa ou JDBC para tudo o que o JDBC suporte. O VloamDb não tenta substituir isso.",
      },
    ],
    switchTriggers: [
      "Espera pelo arranque do DBeaver só para uma consulta MySQL",
      "A equipa padronizou em MySQL mas ainda envia um cliente universal",
      "Quer pesquisa de tabelas com teclado em primeiro lugar sem plugins",
    ],
    comparisonHeading: "DBeaver vs VloamDb para desenvolvedores MySQL",
    comparison: [
      {
        label: "Peso da app",
        them: "Shell JDBC universal",
        us: "App nativa só MySQL",
      },
      {
        label: "Ciclo diário",
        them: "Árvore + editor SQL + plugins",
        us: "Ligar → Shift×2 → SQL",
      },
      {
        label: "Utilizador-alvo",
        them: "DBA + dev poliglota",
        us: "Desenvolvedores de apps em MySQL",
      },
      {
        label: "Preço",
        them: "Community + Enterprise",
        us: "Teste + desbloqueio único",
      },
    ],
    comparisonThemLabel: "DBeaver",
    comparisonUsLabel: "VloamDb",
    verdict: "Use o DBeaver quando o panorama de bases é confuso. Use o VloamDb quando o MySQL é o único separador que abre a semana toda.",
    faq: [
      {
        q: "O VloamDb liga a Postgres ou Oracle?",
        a: "Não—de propósito. Mantenha o DBeaver para esses motores e use o VloamDb para o MySQL diário.",
      },
      {
        q: "Importa ligações do DBeaver?",
        a: "Não automaticamente—recrie ligações com nome no VloamDb. As credenciais ficam na sua máquina.",
      },
      {
        q: "SSH e SSL?",
        a: "As ligações MySQL com nome suportam túneis SSH quando o ambiente o exige.",
      },
    ],
    related: [
      {
        href: "/pt/db/articles/mysql-client-windows/",
        label: "Cliente MySQL para Windows",
      },
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa Duplo-Shift",
      },
    ],
    peerLinks: peerLinks("dbeaver", PEER_LABELS),
  },
  "alternatives/datagrip": {
    category: "alternatives",
    slug: "datagrip",
    title: "Alternativa leve ao DataGrip para MySQL | VloamDb",
    description: "Alternativa leve ao DataGrip para MySQL: fluxo com teclado, etiquetas de cor e modo só de leitura em produção. Local-first em macOS e Windows.",
    kicker: "ALTERNATIVA AO DATAGRIP",
    h1: "Uma alternativa leve ao DataGrip para MySQL",
    lead: "O DataGrip é uma IDE multi-base forte. O VloamDb é a opção mais estreita quando o MySQL é o trabalho—rápido a abrir, teclado em primeiro lugar e cuidadoso com a produção.",
    sections: [
      {
        heading: "Quando o DataGrip é mais do que o MySQL diário precisa",
        body: "O DataGrip destaca-se em Postgres, Redis, Mongo e mais. Equipas de apps que só consultam MySQL pagam frequentemente por tooling cross-engine e um footprint JVM mais pesado.",
        bullets: [
          "Subscrição ligada ao ecossistema JetBrains",
          "Custo de arranque a frio e memória em portáteis",
          "Funcionalidades avançadas para DBAs poliglotas",
        ],
      },
      {
        heading: "O que o VloamDb mantém do playbook JetBrains",
        body: "Pesquisa de tabelas com Duplo-Shift, atalhos da consola SQL, bases marcadas e produção só de leitura—afinados para MySQL, não para quinze drivers.",
        bullets: [
          "Pesquisa de tabelas com teclado em primeiro lugar (Shift×2)",
          "Ligações com nome + SSH opcional",
          "Armazenamento de credenciais local em primeiro lugar",
        ],
      },
      {
        heading: "Contraste de preço e licenciamento",
        body: "O DataGrip é baseado em subscrição via JetBrains. O VloamDb oferece 15 dias de teste completo após início de sessão em macOS e Windows, depois um desbloqueio único—sem fatura recorrente por posto para um fluxo de um só motor.",
      },
    ],
    switchTriggers: [
      "A licença JetBrains cobre a IDE mas não outro posto DataGrip",
      "Só liga a staging e produção MySQL",
      "Quer teclas ao estilo IDEA sem o custo de arranque da JVM",
    ],
    comparisonHeading: "DataGrip vs VloamDb para MySQL",
    comparison: [
      {
        label: "Foco MySQL",
        them: "Sim (entre muitos motores)",
        us: "Sim — só MySQL",
      },
      {
        label: "Fluxo por teclado",
        them: "Sim",
        us: "Sim",
      },
      {
        label: "Multi-base de dados",
        them: "Sim",
        us: "Não",
      },
      {
        label: "Cliente leve",
        them: "Não",
        us: "Sim",
      },
      {
        label: "IDE completa de base de dados",
        them: "Sim",
        us: "Não",
      },
      {
        label: "Segurança em produção",
        them: "Sim",
        us: "Etiquetas de cor + só de leitura",
      },
    ],
    comparisonThemLabel: "DataGrip",
    comparisonUsLabel: "VloamDb",
    verdict: "Escolha o DataGrip quando precisa de uma IDE multi-motor completa. Escolha o VloamDb quando o MySQL é o trabalho diário e quer um cliente mais leve, com teclado em primeiro lugar, etiquetas de cor e modo só de leitura em produção.",
    faq: [
      {
        q: "O VloamDb suporta Redis ou Postgres como o DataGrip?",
        a: "Não—só MySQL. Use o DataGrip ou outra ferramenta para outros motores juntamente com o VloamDb.",
      },
      {
        q: "Os atalhos de teclado são semelhantes?",
        a: "Sim—a pesquisa Duplo-Shift e as teclas de execução familiares espelham hábitos do IntelliJ/DataGrip.",
      },
      {
        q: "As equipas podem testar antes de mudar?",
        a: "Sim—descarregue builds macOS ou Windows e execute primeiro a rotina de segunda-feira em staging.",
      },
    ],
    related: [
      {
        href: "/pt/db/features/shift-search/",
        label: "Pesquisa de tabelas com Duplo-Shift",
      },
      {
        href: "/pt/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
    ],
    peerLinks: peerLinks("datagrip", PEER_LABELS),
  },
  "alternatives/mysql-workbench": {
    category: "alternatives",
    slug: "mysql-workbench",
    title: "Alternativa ao MySQL Workbench — GUI leve | VloamDb",
    description: "Alternativa ao MySQL Workbench para o dia a dia: cliente nativo mais rápido, pesquisa por teclado, produção só de leitura. Teste em macOS e Windows.",
    kicker: "ALTERNATIVA AO MYSQL WORKBENCH",
    h1: "Alternativa ao MySQL Workbench para consultas diárias de desenvolvimento",
    lead: "O MySQL Workbench é gratuito e oficial—mas lento para o ciclo ligar → encontrar tabela → executar SQL. Uma alternativa como o VloamDb visa desenvolvedores que vivem em SELECT, não em modelação de schemas.",
    sections: [
      {
        heading: "Onde o Workbench mostra a idade",
        body: "Ferramentas de modelação, migração e administração de servidor acrescentam peso quando só precisa de uma grelha e um editor SQL.",
        bullets: [
          "UI pesada para tarefas simples de exploração",
          "Encontrar uma tabela muitas vezes significa expandir schemas à mão",
          "Opiniões mistas sobre Apple Silicon e a sensação no Windows 11",
        ],
      },
      {
        heading: "O que um cliente de uso diário acrescenta",
        body: "O VloamDb deixa de lado suites de modelação em favor da pesquisa Duplo-Shift, bases marcadas, histórico SQL e etiquetas de produção só de leitura.",
      },
      {
        heading: "Quando manter o Workbench instalado",
        body: "Engenharia inversa de diagramas ER, assistentes de administração de servidor ou ferramentas de migração da Oracle—o Workbench continua a encaixar. Use o VloamDb ao lado para acesso MySQL de hora a hora.",
      },
    ],
    switchTriggers: [
      "Nunca abre o separador de modelação mas inicia o Workbench todos os dias",
      "Encontrar uma tabela leva mais cliques do que escrever a consulta",
      "Quer ligações de produção só de leitura sem ruído de administração",
    ],
    comparisonHeading: "MySQL Workbench vs VloamDb",
    comparison: [
      {
        label: "Foco",
        them: "Modelo + admin + SQL",
        us: "Ligar diariamente + SQL",
      },
      {
        label: "Encontrar tabela",
        them: "Árvore de schema",
        us: "Paleta Duplo-Shift",
      },
      {
        label: "Custo",
        them: "Gratuito (Oracle)",
        us: "Teste + desbloqueio único",
      },
      {
        label: "Plataformas",
        them: "Mac / Windows / Linux",
        us: "macOS + Windows",
      },
    ],
    comparisonThemLabel: "MySQL Workbench",
    comparisonUsLabel: "VloamDb",
    verdict: "O gratuito vence o pago quando precisa de modelação. O VloamDb ganha como alternativa ao MySQL Workbench quando a velocidade e o fluxo por teclado importam mais do que diagramas ER.",
    faq: [
      {
        q: "O VloamDb é gratuito como o Workbench?",
        a: "Inicie sessão para 15 dias de teste completo da app; o uso a longo prazo precisa de um desbloqueio único—não de uma subscrição.",
      },
      {
        q: "Substitui as migrações do Workbench?",
        a: "Não—mantenha o Workbench para modelação/migração; use o VloamDb para consultas diárias.",
      },
    ],
    related: [
      {
        href: "/pt/db/articles/mysql-client-windows/",
        label: "Cliente MySQL para Windows",
      },
      {
        href: "/pt/db/alternatives/dbeaver/",
        label: "Alternativa ao DBeaver",
      },
    ],
    peerLinks: peerLinks("mysql-workbench", PEER_LABELS),
  },
  "alternatives/heidi-sql": {
    category: "alternatives",
    slug: "heidi-sql",
    title: "Alternativa ao HeidiSQL — cliente MySQL para Mac e Windows",
    description: "Compare o HeidiSQL com um cliente MySQL focado. O VloamDb acrescenta pesquisa Duplo-Shift, ligações com etiquetas de cor e produção só de leitura no Mac e Windows.",
    kicker: "ALTERNATIVA AO HEIDISQL",
    h1: "Uma alternativa ao HeidiSQL para trabalho MySQL com teclado em primeiro lugar",
    lead: "O HeidiSQL é gratuito, open source e está agora disponível em Windows, Linux e macOS. O VloamDb é a opção mais estreita para desenvolvedores MySQL que valorizam pesquisa por paleta, bases marcadas e um fluxo de produção só de leitura óbvio.",
    sections: [
      {
        heading: "Porque um utilizador do HeidiSQL ainda compara",
        body: "O suporte de plataforma já não é o fator decisivo. A diferença é a interação diária: o VloamDb reduz a navegação em árvore e torna ligações sensíveis visualmente distintas.",
        bullets: [
          "Paleta Duplo-Shift em vez de navegação repetida na árvore",
          "Bases marcadas para os schemas que reabre todos os dias",
          "Etiquetas de cor e modo só de leitura opcional para produção",
        ],
      },
      {
        heading: "Fluxo diário multiplataforma",
        body: "O VloamDb envia .dmg e .exe com os mesmos atalhos: pesquisa Duplo-Shift, bases marcadas, consola SQL, produção só de leitura.",
      },
    ],
    switchTriggers: [
      "Encontrar uma tabela ainda significa navegar árvores longas",
      "Quer que as ligações de produção pareçam diferentes e fiquem só de leitura",
      "O seu trabalho de base de dados é só MySQL no Mac e Windows",
    ],
    comparisonHeading: "HeidiSQL vs VloamDb",
    comparison: [
      {
        label: "Plataformas",
        them: "Windows, Linux, macOS",
        us: "macOS, Windows",
      },
      {
        label: "Âmbito de bases",
        them: "Vários motores",
        us: "Só MySQL",
      },
      {
        label: "Pesquisa",
        them: "Filtrar listas",
        us: "Paleta Duplo-Shift",
      },
      {
        label: "Preço",
        them: "Gratuito / donativo",
        us: "Teste + desbloqueio único",
      },
    ],
    comparisonThemLabel: "HeidiSQL",
    comparisonUsLabel: "VloamDb",
    verdict: "Escolha o HeidiSQL quando gratuito, open-source e cobertura multi-motor importam mais. Experimente o VloamDb quando o MySQL é o trabalho e a pesquisa por teclado mais salvaguardas de produção poupam mais tempo.",
    faq: [
      {
        q: "Posso importar exportações de sessão do HeidiSQL?",
        a: "Recrie as ligações manualmente—as credenciais ficam locais. A maioria dos desenvolvedores espelha anfitrião/utilizador/base em minutos.",
      },
    ],
    related: [
      {
        href: "/pt/db/alternatives/mysql-workbench/",
        label: "Alternativa ao MySQL Workbench",
      },
      {
        href: "/pt/db/articles/mysql-client-windows/",
        label: "Guia do cliente MySQL para Windows",
      },
    ],
    peerLinks: peerLinks("heidi-sql", PEER_LABELS),
  },
  "articles/mysql-client-windows": {
    category: "articles",
    slug: "mysql-client-windows",
    order: 30,
    title: "Cliente MySQL rápido no Windows | VloamDb",
    description: "Procura um cliente MySQL rápido para Windows? Priorize sensação nativa, SSH, produção só de leitura e pesquisa por teclado. Inclui teste VloamDb para Windows 10/11.",
    kicker: "GUIA WINDOWS",
    h1: "Cliente MySQL rápido para Windows",
    lead: "Evite o peso Electron se puder. Priorize sensação nativa, ligações de produção seguras e atalhos que combinem com a forma como já trabalha numa IDE.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Equipa de produto VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Lista de verificação do fluxo diário",
        body: "Ligar → encontrar tabela → executar SQL → exportar linhas. O cliente deve tornar esses quatro passos rápidos, não exibir quinze motores de base de dados.",
        bullets: [
          "Ligações com nome + túnel SSH",
          "Modo só de leitura para produção",
          "Pesquisa de tabelas sem clicar na árvore",
        ],
      },
      {
        heading: "Experimente antes de padronizar",
        body: "Instale numa base de staging e execute a sua rotina real de segunda-feira. O VloamDb oferece um teste limitado no Windows e desbloqueio único.",
      },
    ],
    related: [
      {
        href: "/pt/db/articles/mysql-client-recommendations/",
        label: "Melhores clientes MySQL comparados",
      },
      {
        href: "/pt/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
      {
        href: "/pt/db/alternatives/dbeaver/",
        label: "Alternativa ao DBeaver",
      },
    ],
  },
  "articles/mysql-client-recommendations": {
    category: "articles",
    slug: "mysql-client-recommendations",
    order: 1,
    title: "Melhores clientes MySQL em 2026: 6 ferramentas GUI",
    description: "Compare Navicat, DBeaver, MySQL Workbench, HeidiSQL, TablePlus e VloamDb por preço, plataforma, suporte de bases, SSH e fluxo diário.",
    kicker: "GUIA DE CLIENTES MYSQL 2026",
    h1: "Melhores clientes MySQL em 2026: escolha pelo trabalho real",
    lead: "Não existe um único melhor cliente MySQL. A escolha certa depende de precisar de muitos motores de base de dados, ferramentas de modelação, uma app Windows gratuita ou um ciclo curto ligar → encontrar tabela → executar SQL. Este guia dá a cada uma de seis ferramentas populares um caso de uso justo e mostra como as testar na sua própria base de staging.",
    publishedDate: "2026-09-09",
    updatedDate: "2026-09-09",
    author: "Equipa de produto VloamDb",
    authorHref: "/about/",
    readingMinutes: 8,
    editorialNote: "Divulgação: este guia é publicado pela equipa por trás do VloamDb. As nossas observações sobre o VloamDb vêm de construir e usar o produto. Os detalhes dos concorrentes baseiam-se nas páginas oficiais de produto ligadas abaixo; isto é um guia de casos de uso, não um benchmark independente nem um ranking pago.",
    sections: [
      {
        heading: "Resposta curta: escolha pelo caso de uso",
        body: "Comece pelo trabalho que repete todos os dias, não pela lista de funcionalidades mais longa. Um suite amplo de bases é valioso quando gere vários motores. Se quase todo o trabalho é em MySQL, um cliente focado pode remover menus e configuração que nunca usa.",
        bullets: [
          "Escolha o Navicat para um suite comercial maduro e administração avançada",
          "Escolha o DBeaver quando suporte multi-base gratuito e open-source importa mais",
          "Escolha o MySQL Workbench para ferramentas oficiais de modelação e administração MySQL",
          "Escolha o HeidiSQL para um cliente gratuito e open-source com longa história no Windows",
          "Escolha o TablePlus para uma experiência de secretária multi-base polida",
          "Experimente o VloamDb para um fluxo MySQL focado em macOS ou Windows",
        ],
      },
      {
        heading: "Avalie os minutos que repete, não funcionalidades raras",
        body: "No desenvolvimento diário, ações pequenas dominam a experiência: abrir uma ligação, encontrar uma tabela, executar uma instrução, ler um valor longo e exportar algumas linhas. Uma funcionalidade usada uma vez por trimestre não deve pesar mais do que o atrito que sente cinquenta vezes por dia.",
        bullets: [
          "Cronometre quanto demora a abrir a base e a tabela habituais",
          "Verifique se os atalhos de teclado combinam com os hábitos do editor",
          "Confirme SSH, armazenamento de credenciais e salvaguardas de produção",
          "Abra um schema grande e um ficheiro SQL longo antes de julgar a responsividade",
          "Calcule o custo real por membro da equipa, incluindo renovações",
        ],
      },
      {
        heading: "Navicat: maduro e amplo, com preço comercial",
        body: "O Navicat é uma escolha sensata quando precisa de um suite polido, vários motores de base de dados, transferência de dados, modelação e administração mais profunda num só produto. O compromisso é o custo e uma superfície maior do que um desenvolvedor só MySQL pode precisar. Se usa as ferramentas avançadas todas as semanas, o preço pode justificar-se; se sobretudo executa SELECT, compare primeiro um cliente mais pequeno.",
      },
      {
        heading: "DBeaver: a forte predefinição multi-base gratuita",
        body: "O DBeaver Community é muitas vezes a recomendação mais segura para desenvolvedores que alternam entre MySQL, PostgreSQL, SQLite e outros motores. É gratuito, open source e extensível. Essa amplitude também significa mais painéis e configuração. Teste o arranque, a navegação de tabelas e o uso de memória no seu computador em vez de aceitar «potente» ou «pesado» como veredicto universal.",
      },
      {
        heading: "MySQL Workbench: escolha-o pelo tooling oficial",
        body: "O MySQL Workbench encaixa em utilizadores que valorizam uma ferramenta mantida pela Oracle, modelação visual, administração de servidor e desenho de schemas. Pode parecer menos direto para a exploração diária rápida do que clientes mais recentes. Escolha-o porque precisa do fluxo de modelação ou administração—não só porque é o download oficial.",
      },
      {
        heading: "HeidiSQL: prático, gratuito e já não só Windows",
        body: "O HeidiSQL continua mais conhecido como cliente Windows rápido, mas o site oficial lista agora também builds Linux e macOS. É gratuito e open source, com uma interface prática para consultas e tarefas de dados comuns. Como as releases fora do Windows são mais recentes, teste o build e o fluxo exatos de que a sua equipa precisa em vez de confiar na antiga reputação só Windows.",
      },
      {
        heading: "TablePlus: polido quando trabalha entre motores",
        body: "O TablePlus serve desenvolvedores que querem uma interface de secretária limpa e ligam a mais do que MySQL. O suporte amplo de motores é útil, mas o licenciamento e os limites de funcionalidades devem ser verificados face ao plano atual. Encaixa melhor quando o acabamento visual e o trabalho multi-base importam mais do que um fluxo só MySQL.",
      },
      {
        heading: "VloamDb: focado no ciclo MySQL diário",
        body: "O VloamDb é para desenvolvedores que passam a maior parte do dia em MySQL no macOS ou Windows. Pesquisa de tabelas com Duplo-Shift, bases marcadas, consola SQL, ligações com etiquetas de cor e modo só de leitura opcional em produção encurtam o trabalho repetido. Não é a escolha certa para PostgreSQL, Oracle, modelação cross-engine ou um kit pesado de DBA. Inicie sessão para 15 dias de teste completo e depois desbloqueie o uso a longo prazo com um pagamento único de 4,99 $ se o fluxo encaixar.",
      },
      {
        heading: "Faça este teste de staging de 30 minutos antes de mudar",
        body: "Um teste em staging diz mais do que capturas de ecrã ou tabelas de funcionalidades. Use a mesma ligação e as mesmas tarefas em dois clientes e note onde pausa, alcança o rato ou teme cometer um erro. Usamos este fluxo ao refinar o VloamDb porque ações repetidas revelam atrito mais depressa do que uma lista longa.",
        bullets: [
          "Crie uma ligação com nome através da configuração SSH que a equipa realmente usa",
          "Abra um schema com muitas tabelas e encontre três tabelas de memória",
          "Execute uma instrução, uma seleção e um script mais longo",
          "Filtre e ordene resultados, inspecione uma célula JSON ou texto longa e depois exporte CSV",
          "Marque uma ligação como produção e confirme como as escritas são impedidas",
          "Feche a app, reabra-a e volte à mesma base e ao mesmo script",
        ],
      },
      {
        heading: "O melhor cliente é o que remove o atrito diário",
        body: "Em resumo, escolha amplitude quando o trabalho é amplo e foco quando o trabalho é focado. DBeaver e TablePlus servem desenvolvedores multi-base; o Workbench serve modelação e administração oficial; o HeidiSQL oferece uma opção gratuita open-source; o Navicat serve equipas que usam um suite comercial maduro. Se a rotina é simplesmente ligar → encontrar tabela → executar SQL em MySQL, teste o VloamDb contra essa rotina exacta.",
      },
    ],
    faq: [
      {
        q: "Qual é o melhor cliente MySQL gratuito?",
        a: "O DBeaver Community é uma forte escolha multiplataforma, enquanto o HeidiSQL é gratuito, open source e lista agora builds Windows, Linux e macOS. O MySQL Workbench é gratuito e encaixa em utilizadores que precisam de ferramentas oficiais de modelação ou administração.",
      },
      {
        q: "Qual o melhor cliente MySQL para macOS?",
        a: "Depende do trabalho. O TablePlus serve trabalho multi-base, o DBeaver oferece cobertura gratuita ampla e o VloamDb oferece um fluxo só MySQL focado. Teste cada um em Apple Silicon com o seu schema real.",
      },
      {
        q: "Que cliente é mais seguro para uma base MySQL de produção?",
        a: "Use primeiro uma conta de base com permissões só de leitura no servidor. O modo só de leitura no cliente e etiquetas de cor claras acrescentam uma segunda salvaguarda útil, mas não substituem as permissões da base de dados.",
      },
      {
        q: "O VloamDb é gratuito?",
        a: "Tem 15 dias de teste completo após início de sessão. O uso a longo prazo custa um desbloqueio único de 4,99 $; não é uma subscrição.",
      },
    ],
    sources: [
      {
        href: "https://www.navicat.com/en/products/navicat-for-mysql",
        label: "Navicat for MySQL — página oficial do produto",
      },
      {
        href: "https://dbeaver.io/",
        label: "DBeaver — página oficial do produto",
      },
      {
        href: "https://dev.mysql.com/downloads/workbench/",
        label: "MySQL Workbench — página oficial de download",
      },
      {
        href: "https://www.heidisql.com/",
        label: "HeidiSQL — página oficial do produto",
      },
      {
        href: "https://tableplus.com/",
        label: "TablePlus — página oficial do produto",
      },
      {
        href: "https://vloam.com/db/",
        label: "VloamDb — página oficial do produto",
      },
    ],
    related: [
      {
        href: "/pt/db/alternatives/navicat/",
        label: "Alternativa ao Navicat para MySQL",
      },
      {
        href: "/pt/db/alternatives/dbeaver/",
        label: "Alternativa ao DBeaver para MySQL",
      },
      {
        href: "/pt/db/articles/mysql-client-mac/",
        label: "Como escolher um cliente MySQL para Mac",
      },
      {
        href: "/pt/db/articles/mysql-client-windows/",
        label: "Como escolher um cliente MySQL para Windows",
      },
      {
        href: "/pt/db/features/production-readonly/",
        label: "Ligações de produção só de leitura",
      },
    ],
  },
};
