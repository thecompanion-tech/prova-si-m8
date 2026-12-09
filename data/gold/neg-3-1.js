/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 3.1 (Negócios)
   BI, Inteligência de Mercado & Mapa Perceptual
   Blueprint: Q12 (Fácil) · Q13 (Média · Mapa Perceptual) · Q21b (Dissertativa)
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['neg-3-1'] = {
  id: 'neg-3-1',
  code: '3.1',
  axis: 'neg',
  axisLabel: 'Negócios',
  title: 'BI, Inteligência de Mercado & Mapa Perceptual',
  nextUrl: 'study.html?id=neg-3-2',
  nextLabel: 'Lição 3.2 · Transformação Digital, Inovação Aberta & Omnichannel',

  terms: {
    bi: {
      pt: 'Business Intelligence (BI)',
      en: 'Business Intelligence',
      def: 'Conjunto de sistemas computacionais, ferramentas e práticas (como Data Warehouse, OLAP e dashboards) que organizam e visualizam dados para apoiar decisões.'
    },
    im: {
      pt: 'Inteligência Empresarial / de Mercado',
      en: 'Market / Business Intelligence (Broader)',
      def: 'Função organizacional híbrida que integra sistemas computacionais de BI ao planejamento estratégico, à pesquisa de marketing e à leitura do ambiente competitivo.'
    },
    dw: {
      pt: 'Data Warehouse (DW)',
      en: 'Data Warehouse',
      def: 'Repositório centralizado e histórico que consolida dados limpos de múltiplas fontes corporativas para análises analíticas.'
    },
    datamart: {
      pt: 'Data Mart',
      en: 'Data Mart',
      def: 'Subconjunto temático de um Data Warehouse focado em uma área específica de negócio (como Comercial ou Finanças) para consultas rápidas.'
    },
    olap: {
      pt: 'OLAP',
      en: 'Online Analytical Processing',
      def: 'Processamento analítico multidimensional que permite cruzar, filtrar, agregar e rotacionar métricas de negócio por múltiplas dimensões.'
    },
    kpi: {
      pt: 'KPI',
      en: 'Key Performance Indicator',
      def: 'Indicador-chave de desempenho usado para acompanhar se uma meta estratégica ou operacional está sendo atingida.'
    },
    benchmark: {
      pt: 'Benchmark',
      en: 'Industry Benchmark',
      def: 'Referência comparativa de desempenho do setor ou de concorrentes usada para avaliar se um indicador interno está acima ou abaixo do mercado.'
    },
    cemiterio: {
      pt: 'Cemitério de Dados',
      en: 'Data Graveyard',
      def: 'Acúmulo dispendioso de dados coletados sem pergunta de negócio clara, que gera ruído e custos de armazenamento sem apoiar decisões.'
    },
    cradle: {
      pt: 'Gestão Cradle-to-Grave',
      en: 'Cradle-to-Grave Data Management',
      def: 'Governança contínua do dado desde a captura até a retenção, auditoria, recuperação (e-discovery) e descarte em conformidade, mesmo em canais fragmentados.'
    },
    ediscovery: {
      pt: 'E-Discovery',
      en: 'Electronic Discovery',
      def: 'Capacidade de localizar, recuperar e apresentar registros eletrônicos de forma auditável em investigações regulatórias ou jurídicas.'
    },
    edge: {
      pt: 'Inteligência na Borda (Edge)',
      en: 'Edge Intelligence',
      def: 'Processamento local de dados próximo de onde são gerados (PDVs, sensores, dispositivos) para agir com baixa latência e enviar só dados filtrados à nuvem.'
    },
    cloud: {
      pt: 'Análise em Nuvem',
      en: 'Cloud Analytics',
      def: 'Processamento centralizado em servidores remotos ideal para consolidar séries históricas amplas e cruzar grandes volumes de dados.'
    },
    rede_comp: {
      pt: 'Rede de Competição',
      en: 'Competition Network',
      def: 'Mapa relacional de quem uma empresa realmente percebe como rival; essas percepções direcionam a inovação mais do que a simples sobreposição de produtos.'
    },
    concorrente_dir: {
      pt: 'Concorrente Direto',
      en: 'Direct Competitor',
      def: 'Marca que oferece um produto ou serviço da mesma categoria para satisfazer exatamente a mesma necessidade do cliente.'
    },
    concorrente_ind: {
      pt: 'Concorrente Indireto',
      en: 'Indirect Competitor',
      def: 'Marca de outra categoria que disputa a mesma ocasião de consumo ou resolve a mesma necessidade do cliente por um caminho diferente.'
    },
    concorrente_perif: {
      pt: 'Concorrente Periférico',
      en: 'Peripheral Rival',
      def: 'Ator posicionado nas bordas da rede competitiva que muitas empresas ignoram, mas que frequentemente traz ameaças disruptivas ou inspira inovação.'
    },
    mapa_perceptual: {
      pt: 'Mapa Perceptual',
      en: 'Perceptual Map',
      def: 'Diagrama bidimensional que posiciona marcas segundo a percepção real dos clientes sobre dois atributos-chave, revelando aglomerações e espaços vazios.'
    },
    commoditizacao: {
      pt: 'Commoditização',
      en: 'Commoditization',
      def: 'Perda de diferenciação percebida entre marcas concorrentes, que empurra o mercado para disputas baseadas quase exclusivamente em preço e corrói margens.'
    },
    whitespace: {
      pt: 'Espaço Vazio (White Space)',
      en: 'White Space',
      def: 'Região pouco ocupada no mapa perceptual que indica uma hipótese de diferenciação, mas só vira oportunidade real se houver demanda comprovada de clientes.'
    },
    star_schema: {
      pt: 'Star Schema (Esquema Estrela)',
      en: 'Star Schema',
      def: 'Modelagem dimensional com uma tabela Fato central contendo métricas numéricas cercada diretamente por tabelas Dimensão descritivas.'
    },
    tabela_fato: {
      pt: 'Tabela Fato',
      en: 'Fact Table',
      def: 'Tabela central do Star Schema que armazena as métricas numéricas mensuráveis do evento de negócio (receita, margem, unidades) e chaves para as dimensões.'
    },
    dimensao: {
      pt: 'Tabela Dimensão',
      en: 'Dimension Table',
      def: 'Tabela descritiva que fornece o contexto de análise (Tempo, Produto, Canal, Região, Cliente) usado para filtrar e agrupar a Tabela Fato.'
    },
    grao: {
      pt: 'Grão (Granularidade)',
      en: 'Grain',
      def: 'Definição exata do que uma única linha da Tabela Fato representa (por exemplo, um item vendido em um pedido em uma data e loja específicas).'
    },
    slice: {
      pt: 'Slice (Fatia)',
      en: 'OLAP Slice',
      def: 'Operação OLAP que fixa exatamente um valor em uma única dimensão do cubo, gerando um subcubo focado (por exemplo, apenas Canal = Loja Física).'
    },
    dice: {
      pt: 'Dice (Dado / Recorte)',
      en: 'OLAP Dice',
      def: 'Operação OLAP que aplica filtros simultâneos em duas ou mais dimensões do cubo (por exemplo, Trimestre = T3, Região = Sudeste e Canal = Físico ou Digital).'
    },
    rollup: {
      pt: 'Roll-up (Agregação)',
      en: 'OLAP Roll-up',
      def: 'Operação OLAP que sobe na hierarquia de uma dimensão para consolidar números (por exemplo, agregar vendas de dia para mês ou de cidade para região).'
    },
    drilldown: {
      pt: 'Drill-down (Detalhamento)',
      en: 'OLAP Drill-down',
      def: 'Operação OLAP que desce na hierarquia de uma dimensão para abrir um número consolidado em partes menores (por exemplo, abrir o 3º trimestre mês a mês).'
    },
    pivot: {
      pt: 'Pivot (Rotação)',
      en: 'OLAP Pivot',
      def: 'Operação OLAP que gira os eixos de linhas e colunas da visualização analítica para facilitar comparações cruzadas (por exemplo, canais nas colunas e categorias nas linhas).'
    }
  },

  steps: [
    /* ══════════════════════ ARCO 1 · BI vs. IM ══════════════════════ */
    {
      id: 's01',
      arc: 'Arco 1 · BI vs. Inteligência de Mercado',
      title: 'Painéis verdes, margem caindo',
      kind: 'editorial',
      arcBanner: 'Arco 1 · BI vs. Inteligência de Mercado',
      heading: 'Os gráficos estavam todos verdes, mas o caixa encolheu',
      prose: [
        'Imagine que você entrou na equipe de estratégia da <b>Brisa</b>, uma marca brasileira de chás gelados artesanais e águas saborizadas vendida em supermercados, conveniências e no e-commerce próprio. No ano passado, a diretoria investiu pesado em painéis bonitos de {{bi|Business Intelligence}} que atualizam vendas a cada hora.',
        'Só que no fechamento do terceiro trimestre veio o susto. Mesmo com o volume de garrafas estável no painel, a margem bruta caiu quase sete pontos percentuais porque a equipe comercial precisou dar descontos agressivos para manter espaço nas gôndolas. Ninguém na sala sabia explicar exatamente quem estava roubando clientes da Brisa nem em qual canal o sangramento começou.',
        'Esse contraste expõe o ponto de partida de toda decisão orientada por dados: montar telas bonitas e empilhar tabelas não é a mesma coisa que construir inteligência estratégica. Para resolver o caso da Brisa, precisamos primeiro separar duas peças que quase todo mundo mistura.'
      ],
      visualTitle: 'Retrato do 3º trimestre da Brisa',
      visualBadge: 'Diagnóstico inicial',
      visualHtml: `<div class="v-grid3">
        <div class="v-box ok"><div class="v-k">Volume de garrafas</div><div class="v-t">+2,4% vs. T2</div><div class="v-p">O painel operacional mostrava meta batida em unidades entregues.</div></div>
        <div class="v-box bad"><div class="v-k">Margem bruta</div><div class="v-t">-6,8 p.p.</div><div class="v-p">Descontos emergenciais no atacado e promoções sem critério derrubaram o lucro.</div></div>
        <div class="v-box warn"><div class="v-k">Ponto cego</div><div class="v-t">Zero leitura externa</div><div class="v-p">Os painéis só olhavam para dentro e ignoravam novos rivais e a percepção do cliente.</div></div>
      </div>`
    },

    {
      id: 's02',
      arc: 'Arco 1 · BI vs. Inteligência de Mercado',
      title: 'BI vs. Inteligência Empresarial',
      kind: 'split',
      prose: [
        'Para entender por que os painéis da Brisa não evitaram a queda de margem, vale olhar para a distinção clássica formulada por Eduardo Maróstica (apoiado em Matheus & Parreiras e Tyson). Muita gente usa {{bi|BI}} e {{im|Inteligência Empresarial}} como sinônimos perfeitos, mas eles têm escopos diferentes.',
        'O {{bi|BI}} concentra-se nos <b>sistemas computacionais</b>: construir {{dw|Data Warehouses}}, estruturar consultas {{olap|OLAP}}, gerar relatórios, acompanhar {{kpi|KPIs}} e comparar {{benchmark|benchmarks}} internos. Ele é o motor técnico que limpa, organiza e visualiza os dados.',
        'Já a {{im|Inteligência Empresarial}} (ou Inteligência de Mercado) tem um papel mais amplo e híbrido: ela une o planejamento estratégico à pesquisa de marketing para <b>integrar esses sistemas computacionais aos sistemas organizacionais</b>. Seu objetivo é transformar sinais dispersos sobre clientes, concorrentes e tendências em vantagem competitiva e redução de risco.',
        'Na Brisa, o {{bi|BI}} estava funcionando bem na camada técnica, mas faltava a camada organizacional de {{im|Inteligência de Mercado}} para conectar os números internos ao que estava mudando na cabeça do consumidor e nas gôndolas.'
      ],
      caderno: '<b>BI</b> foca nos sistemas computacionais (DW, OLAP, dashboards, KPIs e benchmarks). <b>Inteligência Empresarial / de Mercado</b> (Maróstica) integra esses sistemas computacionais aos sistemas organizacionais (planejamento estratégico, pesquisa de marketing e leitura competitiva) para orientar decisões.',
      visualTitle: 'Como o BI se encaixa na Inteligência Empresarial',
      visualBadge: 'Maróstica · Cap. 1.1',
      visualHtml: `<svg viewBox="0 0 520 198" style="width:100%;height:auto;display:block" role="img" aria-label="Diagrama mostrando BI como núcleo computacional dentro da Inteligência Empresarial">
        <rect x="8" y="8" width="504" height="182" rx="14" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.6"/>
        <text x="24" y="32" fill="var(--mat)" font-family="var(--chrome)" font-size="11" font-weight="700" letter-spacing="1.2">INTELIGÊNCIA EMPRESARIAL / DE MERCADO</text>
        <text x="24" y="50" fill="var(--ink-2)" font-family="var(--body)" font-size="12">Integra tecnologia + planejamento estratégico + pesquisa de marketing + ambiente competitivo</text>
        <rect x="24" y="64" width="262" height="110" rx="11" fill="var(--card)" stroke="var(--brand)" stroke-width="1.6"/>
        <text x="38" y="86" fill="var(--brand)" font-family="var(--chrome)" font-size="11" font-weight="700" letter-spacing="1">BUSINESS INTELLIGENCE (BI)</text>
        <text x="38" y="105" fill="var(--ink)" font-family="var(--body)" font-size="12" font-weight="600">Sistemas computacionais</text>
        <text x="38" y="124" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Data Warehouse e Data Marts</text>
        <text x="38" y="141" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Consultas OLAP e visualização</text>
        <text x="38" y="158" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Dashboards, KPIs e benchmarks</text>
        <rect x="300" y="64" width="196" height="110" rx="11" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.2"/>
        <text x="314" y="86" fill="var(--ink)" font-family="var(--chrome)" font-size="11" font-weight="700" letter-spacing=".8">CAMADA ORGANIZACIONAL</text>
        <text x="314" y="106" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Pesquisa com clientes</text>
        <text x="314" y="124" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Monitoramento de rivais</text>
        <text x="314" y="142" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Redução de riscos</text>
        <text x="314" y="160" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Decisão e vantagem real</text>
      </svg>
      <table class="v-tbl">
        <thead><tr><th>Dimensão</th><th>5 Benefícios do BI bem implantado</th><th>5 Desafios frequentes</th></tr></thead>
        <tbody>
          <tr><td><b>Prática</b></td><td>Decisões ágeis, monitoramento de {{kpi|KPIs}} e {{benchmark|benchmarks}}, eficiência operacional, insights de clientes e lucratividade.</td><td>Baixa qualidade dos dados, definições inconsistentes de métricas, dados em silos, baixa adoção pelos usuários e lacunas de governança.</td></tr>
        </tbody>
      </table>`
    },

    {
      id: 's03',
      arc: 'Arco 1 · BI vs. Inteligência de Mercado',
      title: 'A Era do Cemitério de Dados',
      kind: 'split',
      prose: [
        'Quando a diretoria da Brisa percebeu que faltavam dados externos e de comportamento, a primeira reação de um gerente foi previsível: "Vamos coletar absolutamente tudo, cada clique no site, cada post em rede social e cada planilha de vendedor, e depois vemos o que serve."',
        'Esse impulso cria exatamente o fenômeno conhecido como {{cemiterio|Cemitério de Dados}}. Armazenar montanhas de registros sem uma pergunta de negócio definida multiplica o custo de infraestrutura, polui as análises com ruído e faz os analistas perderem semanas limpando colunas que ninguém vai usar.',
        'Uma estratégia madura de {{bi|BI}} e {{im|Inteligência de Mercado}} faz o caminho inverso: começa pela pergunta que precisa ser respondida, seleciona criteriosamente apenas as variáveis relevantes para construir um perfil único e útil do cliente (permitindo personalização real) e revisa continuamente as fontes conforme o mercado muda.'
      ],
      caderno: 'Coletar tudo sem objetivo gera o <b>Cemitério de Dados</b> (custo e ruído sem valor decisório). A coleta deve ser orientada a perguntas de negócio, com seleção criteriosa para formar um perfil útil do cliente e atualização contínua das fontes.',
      visualTitle: 'Do Cemitério de Dados à Coleta Orientada a Objetivos',
      visualBadge: 'Seleção criteriosa',
      visualHtml: `<div class="v-grid2">
        <div class="v-box bad">
          <div class="v-k">Armadilha · Cemitério de Dados</div>
          <div class="v-t">Coletar tudo "por via das dúvidas"</div>
          <div class="v-p">Volume inflado, definições conflitantes entre áreas, perfis fragmentados e relatórios que ninguém lê para decidir.</div>
        </div>
        <div class="v-box ok">
          <div class="v-k">Prática madura · Orientada a objetivos</div>
          <div class="v-t">Pergunta primeiro, fonte depois</div>
          <div class="v-p">Captura enxuta ligada a {{kpi|KPIs}} claros, perfil único do cliente para personalização e revisão periódica das fontes.</div>
        </div>
      </div>
      <div class="v-flow">
        <div class="v-step hi"><div class="v-n">1</div><div><div class="v-t">Definir a pergunta de negócio</div><div class="v-p">Ex.: "Em quais canais e sabores a margem da Brisa caiu após a entrada de novos rivais?"</div></div></div>
        <div class="v-step"><div class="v-n">2</div><div><div class="v-t">Selecionar fontes com critério</div><div class="v-p">Cruzar sell-out de PDVs, vendas do e-commerce, descontos comerciais e avaliações reais de consumidores.</div></div></div>
        <div class="v-step"><div class="v-n">3</div><div><div class="v-t">Acompanhar métricas e alertas</div><div class="v-p">Estabelecer {{kpi|KPIs}} consistentes e {{benchmark|benchmarks}} do setor com alertas automáticos de desvio.</div></div></div>
        <div class="v-step"><div class="v-n">4</div><div><div class="v-t">Atualizar fontes continuamente</div><div class="v-p">Conforme o comportamento do público muda, fontes obsoletas saem e novos canais entram no radar.</div></div></div>
      </div>`
    },

    {
      id: 's04',
      arc: 'Arco 1 · BI vs. Inteligência de Mercado',
      title: 'Cradle-to-Grave e Edge vs. Cloud',
      kind: 'split',
      prose: [
        'Mesmo selecionando os dados certos, a Brisa esbarrou em dois problemas práticos de arquitetura e governança. Primeiro, muitos representantes fechavam acordos de desconto pelo WhatsApp pessoal ou por canais externos criptografados. Quando o financeiro tentou auditar a queda de margem, metade dos registros simplesmente não existia nos sistemas oficiais.',
        'É aí que entra a gestão {{cradle|cradle-to-grave}} (do berço ao túmulo). Em ambientes com comunicações fragmentadas, a empresa precisa governar o ciclo completo do dado: captura autorizada, retenção segura, arquivamento, capacidade de recuperação rápida para auditorias ({{ediscovery|e-discovery}}) e conformidade regulatória.',
        'O segundo dilema apareceu nas geladeiras inteligentes instaladas pela Brisa em lojas parceiras. Enviar cada leitura de sensor segundo a segundo para a {{cloud|nuvem}} gerava atraso e custo de banda desnecessário. A solução foi dividir o trabalho: usar {{edge|Edge Intelligence}} localmente para reagir em tempo real (como disparar alerta de temperatura ou falta de estoque na gôndola) e enviar à nuvem apenas dados filtrados e agregados para análise histórica de longo prazo.'
      ],
      caderno: '<b>Cradle-to-grave</b> cobre captura, retenção, conformidade e recuperação auditável (e-discovery) mesmo em canais fragmentados. <b>Edge Intelligence</b> processa localmente com baixa latência para ação imediata e envia só dados filtrados/agregados à <b>nuvem</b> para análise histórica.',
      visualTitle: 'Governança de Ponta a Ponta e Arquitetura Edge vs. Cloud',
      visualBadge: 'Interativo · explore as abas',
      renderVisual: function (vb, ctx) {
        const tabs = [
          {
            id: 'edge',
            label: 'Edge vs. Cloud',
            html: `<svg viewBox="0 0 520 185" style="width:100%;height:auto;display:block" role="img" aria-label="Arquitetura comparando processamento local na borda e histórico na nuvem">
              <rect x="10" y="18" width="210" height="148" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
              <text x="26" y="42" fill="var(--ok)" font-family="var(--chrome)" font-size="11" font-weight="700" letter-spacing="1">BORDA (EDGE INTELLIGENCE)</text>
              <text x="26" y="64" fill="var(--ink)" font-family="var(--body)" font-size="12.5" font-weight="600">Geladeiras, PDVs e sensores</text>
              <text x="26" y="86" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Processamento local instantâneo</text>
              <text x="26" y="105" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Baixa latência para ação imediata</text>
              <text x="26" y="124" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Filtra ruído e agrega eventos</text>
              <text x="26" y="148" fill="var(--ok)" font-family="var(--mono)" font-size="10.5">Ex.: alerta de ruptura na gôndola</text>
              <line x1="224" y1="92" x2="292" y2="92" stroke="var(--mat)" stroke-width="2" stroke-dasharray="4 3"/>
              <polygon points="292,86 304,92 292,98" fill="var(--mat)"/>
              <text x="260" y="78" text-anchor="middle" fill="var(--mat)" font-family="var(--mono)" font-size="10">só dados</text>
              <text x="260" y="112" text-anchor="middle" fill="var(--mat)" font-family="var(--mono)" font-size="10">filtrados</text>
              <rect x="308" y="18" width="202" height="148" rx="12" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.5"/>
              <text x="324" y="42" fill="var(--mat)" font-family="var(--chrome)" font-size="11" font-weight="700" letter-spacing="1">NUVEM (CLOUD ANALYTICS)</text>
              <text x="324" y="64" fill="var(--ink)" font-family="var(--body)" font-size="12.5" font-weight="600">DW, Data Marts e BI</text>
              <text x="324" y="86" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Consolida meses e anos</text>
              <text x="324" y="105" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Cruza regiões e canais</text>
              <text x="324" y="124" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">• Tendências e estratégia</text>
              <text x="324" y="148" fill="var(--mat)" font-family="var(--mono)" font-size="10.5">Ex.: margem trimestral por rede</text>
            </svg>`
          },
          {
            id: 'cradle',
            label: 'Ciclo Cradle-to-Grave',
            html: `<div class="v-flow">
              <div class="v-step hi"><div class="v-n">1</div><div><div class="v-t">Captura sem lacunas</div><div class="v-p">Registrar dados e comunicações críticas mesmo quando ocorrem em apps móveis ou canais externos.</div></div></div>
              <div class="v-step"><div class="v-n">2</div><div><div class="v-t">Retenção e arquivamento seguro</div><div class="v-p">Aplicar políticas claras de guarda, criptografia governada e integridade para evitar perda de histórico.</div></div></div>
              <div class="v-step"><div class="v-n">3</div><div><div class="v-t">Recuperação e {{ediscovery|e-discovery}}</div><div class="v-p">Garantir busca rápida e rastreável diante de auditorias, disputas comerciais ou fiscalização regulatória.</div></div></div>
              <div class="v-step"><div class="v-n">4</div><div><div class="v-t">Análise e descarte em conformidade</div><div class="v-p">Alimentar o {{bi|BI}} com segurança jurídica e descartar o que venceu o prazo legal sem deixar passivos.</div></div></div>
            </div>`
          }
        ];
        let active = 'edge';
        function paint() {
          const cur = tabs.find(t => t.id === active);
          vb.innerHTML = `<div class="v-tabs">${tabs.map(t => `<button type="button" class="v-tab ${t.id === active ? 'on' : ''}" data-t="${t.id}">${t.label}</button>`).join('')}</div><div>${ctx.rich(cur.html)}</div>`;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = b.dataset.t; paint(); }));
        }
        paint();
      }
    },

    /* ══════════════════════ ARCO 2 · MAPA PERCEPTUAL ══════════════════════ */
    {
      id: 's05',
      arc: 'Arco 2 · Análise Competitiva & Mapa Perceptual',
      title: 'Quem realmente disputa seu cliente',
      kind: 'editorial',
      arcBanner: 'Arco 2 · Análise Competitiva & Mapa Perceptual',
      heading: 'O rival que roubava vendas da Brisa não vendia chá gelado',
      prose: [
        'Com os dados internos finalmente organizados, o time de {{im|Inteligência de Mercado}} da Brisa foi a campo entrevistar consumidores que tinham deixado de comprar a marca no terceiro trimestre. A resposta derrubou a premissa da diretoria: eles não tinham migrado para outro chá gelado. Estavam levando águas com gás botânicas e drinques prontos leves para o almoço e o fim de semana.',
        'Pesquisadores de Stanford (Riitta Katila e Sruthi Thatchenkery) chamam essa estrutura de {{rede_comp|Rede de Competição}}. Quem uma empresa <b>percebe</b> como rival importa mais para sua capacidade de inovar do que a mera sobreposição técnica de produtos. Quando uma organização monitora apenas os vizinhos óbvios e ignora {{concorrente_perif|concorrentes periféricos}} nas bordas da rede (como no caso clássico da Axent frente à Cyberguard), ela perde o ritmo de inovação.',
        'Da mesma forma, Jill Avery (Harvard Business School) lembra o caso da <b>White Claw</b> (um hard seltzer) disputando diretamente a ocasião de consumo da cerveja <b>Corona</b>: marcas de categorias diferentes são {{concorrente_ind|concorrentes indiretos}} quando atendem a mesma necessidade do consumidor. E aqui entra o alerta estratégico de Alex M. H. Smith: tentar competir cabeça a cabeça nos mesmos atributos de sempre destrói margens. Grandes estratégias preferem recusar a briga frontal, construir um nicho diferenciado e usar pesquisa de mercado para criar uma perspectiva provocativa que desafie o status quo interno.'
      ],
      caderno: 'Na <b>Rede de Competição</b>, importa quem a empresa percebe como rival: monitore <b>diretos</b> (mesma categoria), <b>indiretos</b> (outra categoria, mesma ocasião, como White Claw vs. Corona) e <b>periféricos</b> nas bordas da rede. Evite brigar cabeça a cabeça nos mesmos atributos (Alex M. H. Smith).',
      visualTitle: 'As 3 camadas da Rede de Competição',
      visualBadge: 'Diretos · Indiretos · Periféricos',
      visualHtml: `<svg viewBox="0 0 640 176" style="width:100%;height:auto;display:block" role="img" aria-label="Três camadas de concorrentes: diretos, indiretos e periféricos">
        <rect x="8" y="14" width="194" height="148" rx="12" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.4"/>
        <text x="22" y="38" fill="var(--bad)" font-family="var(--chrome)" font-size="10.5" font-weight="700" letter-spacing="1">1. CONCORRENTES DIRETOS</text>
        <text x="22" y="60" fill="var(--ink)" font-family="var(--body)" font-size="12.5" font-weight="600">Mesma categoria</text>
        <text x="22" y="82" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">Disputam o mesmo produto</text>
        <text x="22" y="99" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">lado a lado na prateleira.</text>
        <text x="22" y="128" fill="var(--bad)" font-family="var(--mono)" font-size="10.5">Brisa vs. outros chás gelados</text>
        <text x="22" y="145" fill="var(--muted)" font-family="var(--body)" font-size="10.5">Risco: guerra de descontos</text>

        <rect x="222" y="14" width="196" height="148" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.4"/>
        <text x="236" y="38" fill="var(--warn)" font-family="var(--chrome)" font-size="10.5" font-weight="700" letter-spacing="1">2. CONCORRENTES INDIRETOS</text>
        <text x="236" y="60" fill="var(--ink)" font-family="var(--body)" font-size="12.5" font-weight="600">Outra categoria, mesma dor</text>
        <text x="236" y="82" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">Substituem a marca na mesma</text>
        <text x="236" y="99" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">ocasião de consumo.</text>
        <text x="236" y="128" fill="var(--warn)" font-family="var(--mono)" font-size="10.5">White Claw vs. Corona</text>
        <text x="236" y="145" fill="var(--muted)" font-family="var(--body)" font-size="10.5">Brisa vs. águas botânicas</text>

        <rect x="438" y="14" width="194" height="148" rx="12" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.4"/>
        <text x="452" y="38" fill="var(--mat)" font-family="var(--chrome)" font-size="10.5" font-weight="700" letter-spacing="1">3. RIVAIS PERIFÉRICOS</text>
        <text x="452" y="60" fill="var(--ink)" font-family="var(--body)" font-size="12.5" font-weight="600">Bordas da rede competitiva</text>
        <text x="452" y="82" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">Fora do radar imediato, mas</text>
        <text x="452" y="99" fill="var(--ink-2)" font-family="var(--body)" font-size="11.5">impulsionam inovação rápida.</text>
        <text x="452" y="128" fill="var(--mat)" font-family="var(--mono)" font-size="10.5">Caso Axent vs. Cyberguard</text>
        <text x="452" y="145" fill="var(--muted)" font-family="var(--body)" font-size="10.5">Monitorar antes da disrupção</text>
      </svg>`
    },

    {
      id: 's06',
      arc: 'Arco 2 · Análise Competitiva & Mapa Perceptual',
      title: 'Construindo um Mapa Perceptual em 4 passos',
      kind: 'split',
      prose: [
        'Agora que a Brisa enxergou tanto seus {{concorrente_dir|concorrentes diretos}} quanto os {{concorrente_ind|indiretos}}, ela precisa colocar todo mundo no mesmo plano visual para descobrir onde está espremida e onde pode se diferenciar. A ferramenta padrão para isso é o {{mapa_perceptual|Mapa Perceptual}}, estruturado por Jill Avery (Harvard Business School) em quatro passos claros.',
        'Primeiro, escolha <b>dois atributos realmente decisivos para o cliente</b> e alinhados ao objetivo estratégico (por exemplo, Preço Percebido e Qualidade/Saudabilidade Percebida). Segundo, liste os concorrentes diretos e indiretos relevantes.',
        'O terceiro passo é o mais crítico e onde quase todo erro acontece: <b>posicione as marcas com base em evidências reais da percepção dos clientes</b>, obtidas via pesquisas, entrevistas, avaliações on-line e indicadores comportamentais. Nunca use o achismo da diretoria nem a ficha técnica do laboratório.',
        'Por que essa distinção importa tanto? Porque um mapa perceptual mede <b>o que mora na cabeça do consumidor</b>, não o que está impresso na especificação de engenharia. Se a Brisa usa ingredientes caros e naturais, mas os clientes a enxergam como um refrigerante comum, essa distância entre realidade técnica e percepção é um alerta estratégico imediato.'
      ],
      caderno: '<b>4 passos do Mapa Perceptual (Jill Avery / HBS):</b> (1) escolher 2 atributos relevantes ao cliente; (2) incluir concorrentes diretos e indiretos; (3) posicionar com <b>evidências reais de percepção do cliente</b> (nunca achismo interno nem ficha técnica); (4) interpretar aglomerações e espaços vazios.',
      visualTitle: 'Método dos 4 Passos (Jill Avery · HBS)',
      visualBadge: 'Percepção ≠ Ficha técnica',
      visualHtml: `<div class="v-flow">
        <div class="v-step hi"><div class="v-n">1</div><div><div class="v-t">Escolher 2 atributos-chave</div><div class="v-p">Eixos que realmente pesam na escolha do consumidor (ex.: Preço × Qualidade, Conveniência × Personalização).</div></div></div>
        <div class="v-step"><div class="v-n">2</div><div><div class="v-t">Selecionar rivais diretos e indiretos</div><div class="v-p">Incluir outras categorias que disputam a mesma ocasião de compra (não olhar só para a própria prateleira).</div></div></div>
        <div class="v-step hi"><div class="v-n">3</div><div><div class="v-t">Plotar com evidências de percepção</div><div class="v-p">Usar pesquisas, reviews e feedback real. <b>Proibido</b> preencher o mapa com opinião da diretoria ou ficha técnica.</div></div></div>
        <div class="v-step"><div class="v-n">4</div><div><div class="v-t">Interpretar proximidade e vazios</div><div class="v-p">Detectar risco de {{commoditizacao|commoditização}} onde marcas se amontoam e testar se {{whitespace|espaços vazios}} têm demanda real.</div></div></div>
      </div>
      <div class="v-grid2">
        <div class="v-box bad"><div class="v-k">Erro clássico</div><div class="v-t">"Nosso produto é top na engenharia"</div><div class="v-p">Ficha técnica excelente não garante posição superior se a comunicação e a experiência não transmitirem valor ao cliente.</div></div>
        <div class="v-box ok"><div class="v-k">Uso correto</div><div class="v-t">Gap = diagnóstico acionável</div><div class="v-p">Quando a percepção fica abaixo da entrega real, o mapa revela exatamente qual atributo precisa ser reposicionado.</div></div>
      </div>`
    },

    {
      id: 's07',
      arc: 'Arco 2 · Análise Competitiva & Mapa Perceptual',
      title: 'Lendo aglomerações e espaços vazios no mapa',
      kind: 'split',
      prose: [
        'Veja ao lado o {{mapa_perceptual|Mapa Perceptual}} construído pela equipe da Brisa a partir de 1.400 avaliações e entrevistas com consumidores. Seis marcas aparecem plotadas nos eixos <b>Preço Percebido</b> (horizontal) e <b>Saudabilidade / Qualidade Percebida</b> (vertical).',
        'Repare no quadrante inferior esquerdo e centro: <b>CháPop</b>, <b>SucoFlex</b> e <b>RefriMix</b> estão praticamente coladas umas nas outras. Quando várias marcas ocupam o mesmo pedaço do mapa, os consumidores passam a tratá-las como intercambiáveis. Esse amontoamento é o sinal clássico de {{commoditizacao|commoditização}} e guerra de preços.',
        'Agora olhe para a <b>Brisa</b>: ela está sendo percebida como cara, mas com saudabilidade apenas mediana, apesar de sua fórmula artesanal. Enquanto isso, o quadrante superior esquerdo (alta saudabilidade percebida com preço acessível) está completamente desocupado.',
        'Esse quadrante livre é um {{whitespace|white space}} (espaço vazio). Atenção a um detalhe vital: um espaço vazio <b>não é automaticamente uma mina de ouro</b>. Ele pode existir porque ninguém atendeu uma demanda latente, ou porque simplesmente não há clientes dispostos a comprar aquela combinação (ou ela não fecha a conta economicamente). O mapa aponta a hipótese; pesquisa e teste de mercado validam a demanda.'
      ],
      caderno: '<b>Leitura do Mapa Perceptual:</b> quadrante aglomerado = risco de <b>commoditização</b> e guerra de preços. Quadrante vazio (<b>white space</b>) = potencial oportunidade de diferenciação, <b>desde que haja demanda real e viabilidade confirmadas por evidências</b>.',
      visualTitle: 'Mapa Perceptual da Brisa (evidência de 1.400 clientes)',
      visualBadge: 'Interativo · inspecione zonas',
      renderVisual: function (vb, ctx) {
        const modes = [
          { id: 'all', label: 'Visão geral', note: 'Seis marcas plotadas segundo a percepção real dos clientes (diretos e indiretos).' },
          { id: 'crowd', label: 'Quadrante aglomerado', note: 'CháPop, SucoFlex e RefriMix disputam o mesmo espaço: risco alto de {{commoditizacao|commoditização}} e guerra de descontos.' },
          { id: 'white', label: 'White Space', note: 'Alta saudabilidade + preço acessível está livre: hipótese promissora de {{whitespace|white space}} se pesquisas confirmarem demanda e margem viável.' },
          { id: 'gap', label: 'Alerta da Brisa', note: 'A Brisa tem fórmula artesanal cara, mas é percebida com saudabilidade mediana e preço alto: descompasso claro entre engenharia e percepção.' }
        ];
        let mode = 'all';
        function paint() {
          const m = modes.find(x => x.id === mode);
          const crowdOp = mode === 'crowd' ? '0.28' : '0.10';
          const whiteOp = mode === 'white' ? '0.28' : '0.10';
          const brisaStroke = mode === 'gap' ? '3' : '1.5';
          vb.innerHTML = `
            <div class="v-tabs">${modes.map(x => `<button type="button" class="v-tab ${x.id === mode ? 'on' : ''}" data-m="${x.id}">${x.label}</button>`).join('')}</div>
            <svg viewBox="0 0 500 310" style="width:100%;height:auto;display:block;border-radius:10px;background:var(--surface);border:1px solid var(--hair)" role="img" aria-label="Mapa perceptual com 6 marcas plotadas em Preço Percebido versus Saudabilidade Percebida">
              <!-- Quadrants highlight -->
              <rect x="46" y="34" width="204" height="121" fill="var(--ok)" fill-opacity="${whiteOp}" rx="4"/>
              <rect x="46" y="155" width="204" height="121" fill="var(--bad)" fill-opacity="${crowdOp}" rx="4"/>
              <!-- Grid & Axes -->
              <line x1="250" y1="30" x2="250" y2="280" stroke="var(--hair-2)" stroke-width="1.5"/>
              <line x1="42" y1="155" x2="462" y2="155" stroke="var(--hair-2)" stroke-width="1.5"/>
              <!-- Axis labels -->
              <text x="250" y="20" text-anchor="middle" fill="var(--ink)" font-family="var(--chrome)" font-size="11" font-weight="700">ALTA SAUDABILIDADE / QUALIDADE PERCEBIDA</text>
              <text x="250" y="298" text-anchor="middle" fill="var(--muted)" font-family="var(--chrome)" font-size="10.5" font-weight="600">BAIXA SAUDABILIDADE / QUALIDADE PERCEBIDA</text>
              <text x="48" y="147" text-anchor="start" fill="var(--muted)" font-family="var(--chrome)" font-size="10" font-weight="700">PREÇO BAIXO</text>
              <text x="458" y="147" text-anchor="end" fill="var(--muted)" font-family="var(--chrome)" font-size="10" font-weight="700">PREÇO ALTO</text>
              <!-- White space callout -->
              <rect x="68" y="64" width="154" height="52" rx="8" fill="none" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 4"/>
              <text x="145" y="86" text-anchor="middle" fill="var(--ok)" font-family="var(--chrome)" font-size="10.5" font-weight="700">WHITE SPACE</text>
              <text x="145" y="102" text-anchor="middle" fill="var(--ink-2)" font-family="var(--body)" font-size="10">Validar demanda real</text>
              <!-- Crowded cluster circle -->
              <ellipse cx="152" cy="218" rx="76" ry="40" fill="none" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="4 3"/>
              <text x="152" y="270" text-anchor="middle" fill="var(--bad)" font-family="var(--chrome)" font-size="10" font-weight="700">ZONA DE COMMODITIZAÇÃO</text>
              <!-- 6 Brands -->
              <circle cx="118" cy="214" r="7" fill="var(--bad)"/>
              <text x="118" y="202" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="600">CháPop</text>
              <circle cx="156" cy="228" r="7" fill="var(--bad)"/>
              <text x="156" y="246" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="600">SucoFlex</text>
              <circle cx="188" cy="204" r="7" fill="var(--bad)"/>
              <text x="192" y="193" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="600">RefriMix</text>

              <circle cx="386" cy="68" r="7.5" fill="var(--brand)"/>
              <text x="386" y="55" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="600">AuraBotânica</text>
              <circle cx="352" cy="108" r="7.5" fill="var(--brand)"/>
              <text x="352" y="96" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="600">SeltzerVibe (indireto)</text>

              <circle cx="336" cy="176" r="9" fill="var(--warn)" stroke="var(--ink)" stroke-width="${brisaStroke}"/>
              <text x="336" y="199" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="12" font-weight="700">Brisa (hoje)</text>
              <path d="M 326 170 Q 252 124 185 95" fill="none" stroke="var(--mat)" stroke-width="1.6" stroke-dasharray="4 3"/>
              <polygon points="183,90 175,93 181,100" fill="var(--mat)"/>
            </svg>
            <div class="v-box hi"><div class="v-k">Leitura ativa</div><div class="v-p">${ctx.rich(m.note)}</div></div>`;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; paint(); }));
        }
        paint();
      }
    },

    /* ══════════════════════ ARCO 3 · DATA MART + OLAP ══════════════════════ */
    {
      id: 's08',
      arc: 'Arco 3 · Ponte Analítica: Data Mart + OLAP',
      title: 'Da pergunta de mercado ao Data Mart em Star Schema',
      kind: 'split',
      arcBanner: 'Arco 3 · Ponte Analítica: Data Mart + OLAP',
      prose: [
        'Agora junte os dois mundos. A diretoria da Brisa quer responder a uma pergunta concreta de {{im|Inteligência de Mercado}}: <b>"Quais categorias perderam margem bruta no 3º trimestre, comparando canal físico e digital por região?"</b>',
        'Se você tentar rodar essa pergunta direto no banco transacional de vendas, vai enfrentar dezenas de tabelas normalizadas, junções lentas e risco de travar o faturamento da loja. O caminho profissional é construir um {{datamart|Data Mart}} Comercial modelado em {{star_schema|Star Schema}}.',
        'No centro da estrela fica a {{tabela_fato|Tabela Fato}} (<code>Fato_Vendas</code>), que define claramente seu {{grao|grão}} (por exemplo, um item vendido em um pedido) e guarda apenas <b>métricas numéricas mensuráveis e aditivas</b> (<code>receita_liquida</code>, <code>margem_bruta</code>, <code>unidades_vendidas</code>, <code>desconto</code>) mais as chaves estrangeiras.',
        'Ao redor dela conectam-se diretamente as {{dimensao|Tabelas Dimensão}} descritivas: <code>Dim_Tempo</code> (dia, mês, trimestre, ano), <code>Dim_Produto</code> (SKU, sabor, categoria), <code>Dim_Canal</code> (loja física, e-commerce, app) e <code>Dim_Regiao</code> (cidade, estado, região). Cada dimensão traduz exatamente um filtro ou agrupamento da pergunta de negócio.'
      ],
      caderno: 'Para responder a uma pergunta de Inteligência de Mercado com agilidade, projete um <b>Data Mart em Star Schema</b>: 1 <b>Tabela Fato</b> com grão explícito e métricas numéricas aditivas (receita, margem, unidades) + <b>Dimensões</b> descritivas (Tempo, Produto, Canal, Região) ligadas diretamente à fato.',
      visualTitle: 'Data Mart Comercial da Brisa · Star Schema',
      visualBadge: '1 Fato + 4 Dimensões',
      visualHtml: `<svg viewBox="0 0 520 268" style="width:100%;height:auto;display:block" role="img" aria-label="Diagrama Star Schema com Fato_Vendas no centro ligada a Dim_Tempo, Dim_Produto, Dim_Canal e Dim_Regiao">
        <!-- Connector lines -->
        <line x1="168" y1="68" x2="215" y2="108" stroke="var(--mat)" stroke-width="1.8"/>
        <line x1="352" y1="68" x2="305" y2="108" stroke="var(--mat)" stroke-width="1.8"/>
        <line x1="168" y1="202" x2="215" y2="164" stroke="var(--mat)" stroke-width="1.8"/>
        <line x1="352" y1="202" x2="305" y2="164" stroke="var(--mat)" stroke-width="1.8"/>

        <!-- Dim_Tempo -->
        <rect x="14" y="16" width="160" height="82" rx="10" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
        <text x="26" y="36" fill="var(--mat)" font-family="var(--mono)" font-size="11" font-weight="600">Dim_Tempo</text>
        <text x="26" y="54" fill="var(--ink-2)" font-family="var(--mono)" font-size="10">id_tempo (PK)</text>
        <text x="26" y="69" fill="var(--ink-2)" font-family="var(--body)" font-size="11">dia, mês, trimestre, ano</text>
        <text x="26" y="86" fill="var(--muted)" font-family="var(--body)" font-size="10">Hierarquia temporal</text>

        <!-- Dim_Produto -->
        <rect x="346" y="16" width="160" height="82" rx="10" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
        <text x="358" y="36" fill="var(--mat)" font-family="var(--mono)" font-size="11" font-weight="600">Dim_Produto</text>
        <text x="358" y="54" fill="var(--ink-2)" font-family="var(--mono)" font-size="10">id_produto (PK)</text>
        <text x="358" y="69" fill="var(--ink-2)" font-family="var(--body)" font-size="11">sku, sabor, categoria</text>
        <text x="358" y="86" fill="var(--muted)" font-family="var(--body)" font-size="10">Linha e segmento</text>

        <!-- Center Fact -->
        <rect x="182" y="88" width="156" height="96" rx="12" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="2"/>
        <text x="260" y="108" text-anchor="middle" fill="var(--mat)" font-family="var(--mono)" font-size="11.5" font-weight="700">Fato_Vendas</text>
        <text x="194" y="126" fill="var(--ink)" font-family="var(--mono)" font-size="10">FKs: tempo, prod, canal, reg</text>
        <text x="194" y="143" fill="var(--ink)" font-family="var(--mono)" font-size="10.5">+ receita_liquida</text>
        <text x="194" y="158" fill="var(--ink)" font-family="var(--mono)" font-size="10.5">+ margem_bruta</text>
        <text x="194" y="173" fill="var(--ink)" font-family="var(--mono)" font-size="10.5">+ unidades_vendidas</text>

        <!-- Dim_Canal -->
        <rect x="14" y="170" width="160" height="82" rx="10" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
        <text x="26" y="190" fill="var(--mat)" font-family="var(--mono)" font-size="11" font-weight="600">Dim_Canal</text>
        <text x="26" y="208" fill="var(--ink-2)" font-family="var(--mono)" font-size="10">id_canal (PK)</text>
        <text x="26" y="223" fill="var(--ink-2)" font-family="var(--body)" font-size="11">físico, e-commerce, app</text>
        <text x="26" y="240" fill="var(--muted)" font-family="var(--body)" font-size="10">Tipo de ponto de venda</text>

        <!-- Dim_Regiao -->
        <rect x="346" y="170" width="160" height="82" rx="10" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
        <text x="358" y="190" fill="var(--mat)" font-family="var(--mono)" font-size="11" font-weight="600">Dim_Regiao</text>
        <text x="358" y="208" fill="var(--ink-2)" font-family="var(--mono)" font-size="10">id_regiao (PK)</text>
        <text x="358" y="223" fill="var(--ink-2)" font-family="var(--body)" font-size="11">cidade, estado, região</text>
        <text x="358" y="240" fill="var(--muted)" font-family="var(--body)" font-size="10">Hierarquia geográfica</text>
      </svg>
      <div class="v-box"><div class="v-k">Grão da Fato_Vendas</div><div class="v-p"><b>1 linha = 1 item vendido em um pedido</b>, permitindo somar receita, margem e unidades sem duplicação em qualquer corte das quatro dimensões.</div></div>`
    },

    {
      id: 's09',
      arc: 'Arco 3 · Ponte Analítica: Data Mart + OLAP',
      title: 'Qual operação OLAP responde à pergunta',
      kind: 'split',
      prose: [
        'Com o {{datamart|Data Mart}} da Brisa pronto, chegamos ao passo decisivo: escolher a operação {{olap|OLAP}} exata que extrai a resposta sem ambiguidade. Cada operação manipula o cubo multidimensional de um jeito preciso.',
        'Se a analista fixa <b>uma única dimensão</b> (por exemplo, isola apenas <code>Trimestre = T3</code>), ela está fazendo um {{slice|Slice}}. Mas quando ela aplica filtros em <b>duas ou mais dimensões ao mesmo tempo</b> (por exemplo, <code>Trimestre = T3</code>, <code>Canal IN (Físico, E-commerce)</code> e <code>Região = Sudeste</code>), a operação é {{dice|Dice}}.',
        'Depois do recorte, o cubo permite navegar nas hierarquias: {{rollup|Roll-up}} sobe o nível de agregação (soma cidades em regiões, ou meses no trimestre inteiro), enquanto {{drilldown|Drill-down}} faz o caminho inverso e abre um total em detalhes menores (abre o 3º trimestre em Julho, Agosto e Setembro para achar o mês exato em que a margem caiu).',
        'Por fim, se a diretoria quiser colocar <code>Canal</code> nas colunas e <code>Categoria</code> nas linhas para comparar lado a lado onde houve queda, ela aplica um {{pivot|Pivot}}. Explore cada operação no painel interativo ao lado para fixar a diferença.'
      ],
      caderno: '<b>Operações OLAP:</b> <b>Slice</b> = fixa 1 dimensão; <b>Dice</b> = filtra 2 ou mais dimensões simultaneamente; <b>Roll-up</b> = sobe hierarquia (cidade → região); <b>Drill-down</b> = desce hierarquia (trimestre → mês); <b>Pivot</b> = gira linhas e colunas para comparação cruzada.',
      visualTitle: 'Simulador das 5 Operações OLAP na Brisa',
      visualBadge: 'Interativo · clique para testar',
      renderVisual: function (vb, ctx) {
        const ops = [
          {
            id: 'slice',
            name: 'Slice',
            rule: 'Fixa exatamente 1 dimensão',
            query: 'WHERE Dim_Canal.canal = "Loja Física"',
            why: 'Isola uma única fatia do cubo para ver toda a margem do varejo físico sem misturar com o digital.',
            tbl: `<thead><tr><th>Categoria</th><th class="num">T2 Margem</th><th class="num">T3 Margem</th></tr></thead>
              <tbody><tr><td><b>Chá Gelado</b></td><td class="num">34,2%</td><td class="num">26,1%</td></tr>
              <tr><td><b>Água Saborizada</b></td><td class="num">38,0%</td><td class="num">36,9%</td></tr></tbody>`
          },
          {
            id: 'dice',
            name: 'Dice',
            rule: 'Filtra 2 ou mais dimensões ao mesmo tempo',
            query: 'WHERE trimestre = "T3" AND regiao = "Sudeste" AND canal IN ("Físico","Digital")',
            why: 'Recorta um subcubo exato cruzando tempo, região e canais para responder à pergunta central da diretoria.',
            tbl: `<thead><tr><th>Categoria (Sudeste · T3)</th><th class="num">Físico</th><th class="num">Digital</th></tr></thead>
              <tbody><tr class="bad"><td><b>Chá Gelado</b></td><td class="num">24,8%</td><td class="num">31,4%</td></tr>
              <tr><td><b>Água Saborizada</b></td><td class="num">36,2%</td><td class="num">37,5%</td></tr></tbody>`
          },
          {
            id: 'drill',
            name: 'Drill-down',
            rule: 'Desce na hierarquia (Trimestre → Mês)',
            query: 'Abrir T3 (Chá Gelado · Físico) em Jul, Ago e Set',
            why: 'Revela que a queda não foi uniforme: o tombo começou em Agosto, logo após o lançamento do concorrente indireto.',
            tbl: `<thead><tr><th>Mês (T3)</th><th class="num">Margem Físico</th><th class="num">Desconto Médio</th></tr></thead>
              <tbody><tr><td>Julho</td><td class="num">33,5%</td><td class="num">4,1%</td></tr>
              <tr class="bad"><td><b>Agosto</b></td><td class="num">23,0%</td><td class="num">14,8%</td></tr>
              <tr class="bad"><td><b>Setembro</b></td><td class="num">21,9%</td><td class="num">16,2%</td></tr></tbody>`
          },
          {
            id: 'roll',
            name: 'Roll-up',
            rule: 'Sobe na hierarquia (Cidade → Região)',
            query: 'Agrupar 42 cidades nas macrorregiões Sul e Sudeste',
            why: 'Consolida os números locais numa visão executiva para priorizar onde renegociar contratos de distribuição.',
            tbl: `<thead><tr><th>Região (T3)</th><th class="num">Receita Líq.</th><th class="num">Margem Média</th></tr></thead>
              <tbody><tr class="hi"><td><b>Sudeste</b> (26 cidades)</td><td class="num">R$ 4,8M</td><td class="num">28,1%</td></tr>
              <tr><td><b>Sul</b> (16 cidades)</td><td class="num">R$ 2,1M</td><td class="num">34,6%</td></tr></tbody>`
          },
          {
            id: 'pivot',
            name: 'Pivot',
            rule: 'Rotaciona eixos (linhas e colunas)',
            query: 'Linhas = Categoria · Colunas = Região × Canal',
            why: 'Permite leitura cruzada instantânea sem mudar os números do subcubo, destacando o ponto exato de erosão.',
            tbl: `<thead><tr><th>Categoria</th><th class="num">SE · Físico</th><th class="num">SE · Digital</th><th class="num">Sul · Físico</th></tr></thead>
              <tbody><tr class="bad"><td><b>Chá Gelado</b></td><td class="num">24,8%</td><td class="num">31,4%</td><td class="num">33,0%</td></tr>
              <tr><td><b>Água Saborizada</b></td><td class="num">36,2%</td><td class="num">37,5%</td><td class="num">37,9%</td></tr></tbody>`
          }
        ];
        let curId = 'dice';
        function paint() {
          const o = ops.find(x => x.id === curId);
          vb.innerHTML = `
            <div class="v-tabs">${ops.map(x => `<button type="button" class="v-tab ${x.id === curId ? 'on' : ''}" data-op="${x.id}">${x.name}</button>`).join('')}</div>
            <div class="v-box hi">
              <div class="v-k">${o.name} · ${o.rule}</div>
              <div class="v-p"><code>${o.query}</code></div>
              <div class="v-p">${ctx.rich(o.why)}</div>
            </div>
            <table class="v-tbl">${o.tbl}</table>`;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { curId = b.dataset.op; paint(); }));
        }
        paint();
      }
    },

    /* ══════════════════════ SIMULADO DRILLS (Q12, Q13, Q21b) ══════════════════════ */
    {
      id: 'd01',
      arc: 'Simulado · Q12',
      title: 'BI vs. Inteligência Empresarial',
      kind: 'mc',
      examTag: 'Q12 · Fácil · Complementação simples',
      stem: 'Uma rede de farmácias implantou um {{dw|Data Warehouse}} moderno e painéis de vendas em tempo real, mas seus executivos continuam sendo surpreendidos por movimentos agressivos de concorrentes e mudanças no perfil dos clientes. Considerando a distinção apresentada por Eduardo Maróstica (apoiado em Matheus & Parreiras), assinale a alternativa que melhor diferencia {{bi|Business Intelligence (BI)}} de {{im|Inteligência Empresarial}}.',
      opts: [
        'O {{bi|BI}} substitui integralmente o planejamento estratégico e a pesquisa de marketing, enquanto a {{im|Inteligência Empresarial}} limita-se à infraestrutura de servidores.',
        'O {{bi|BI}} concentra-se no desenvolvimento e uso de sistemas computacionais (como {{dw|DW}}, {{olap|OLAP}} e dashboards), enquanto a {{im|Inteligência Empresarial}} busca integrar esses sistemas aos sistemas organizacionais, conectando planejamento estratégico, pesquisa de mercado e análise competitiva.',
        'A {{im|Inteligência Empresarial}} trata exclusivamente de dados financeiros internos auditados, ao passo que o {{bi|BI}} foca apenas em pesquisas qualitativas com clientes.',
        'O {{bi|BI}} só pode operar em empresas industriais com sensores conectados, enquanto a {{im|Inteligência Empresarial}} aplica-se apenas a empresas puramente digitais.',
        'Não há distinção conceitual entre os dois termos: ambos designam apenas a geração automática de relatórios gráficos a partir de planilhas departamentais.'
      ],
      ans: 1,
      exp: '<b>Gabarito B.</b> Conforme Maróstica (Cap. 1.1, citando Matheus & Parreiras), o {{bi|BI}} foca nos sistemas de informação computacionais (DW, OLAP, dashboards, KPIs), enquanto a {{im|Inteligência Empresarial}} integra esses sistemas computacionais aos sistemas organizacionais (planejamento estratégico, pesquisa de marketing e leitura do ambiente competitivo) para gerar vantagem competitiva e reduzir riscos.'
    },

    {
      id: 'd02',
      arc: 'Simulado · Q12',
      title: 'Cemitério de Dados e Edge Intelligence',
      kind: 'tf',
      examTag: 'Q12 · Fácil · Verdadeiro ou Falso',
      stem: 'Julgue a afirmativa a seguir como Verdadeira ou Falsa:<br><br>Para evitar pontos cegos em {{im|Inteligência de Mercado}}, a melhor prática corporativa é coletar e armazenar na {{cloud|nuvem}} o máximo volume possível de dados brutos de todos os sensores e canais sem filtrar previamente por perguntas de negócio, deixando o processamento de alertas em tempo real exclusivamente para a nuvem central.',
      ans: 1,
      exp: '<b>Falso.</b> A afirmativa comete dois erros clássicos: (1) coletar tudo sem pergunta de negócio cria o {{cemiterio|Cemitério de Dados}}, elevando custos e ruído sem gerar valor decisório; (2) alertas operacionais em tempo real beneficiam-se de {{edge|Edge Intelligence}} (processamento local com baixa latência), enviando para a {{cloud|nuvem}} apenas dados filtrados e agregados para análise histórica.'
    },

    {
      id: 'd03',
      arc: 'Simulado · Q12',
      title: 'Governança Cradle-to-Grave, Edge e Seleção de Dados',
      kind: 'multi',
      examTag: 'Q12 · Fácil · Análise de Afirmativas',
      stem: 'Uma instituição financeira de grande porte percebeu que seus gerentes negociam condições comerciais em aplicativos criptografados externos, enquanto seus terminais de autoatendimento geram milhões de eventos por minuto. Analise as afirmativas abaixo:',
      statements: [
        'A fragmentação de comunicações em canais externos exige gestão {{cradle|cradle-to-grave}}, abrangendo captura, retenção segura, conformidade regulatória e recuperação auditável ({{ediscovery|e-discovery}}).',
        'Aplicar {{edge|Edge Intelligence}} nos pontos de geração permite filtrar ruído e agir localmente com baixa latência, enviando à {{cloud|nuvem}} apenas os dados relevantes ou agregados para análises de longo prazo.',
        'Para construir um perfil útil do cliente e evitar o {{cemiterio|Cemitério de Dados}}, a instituição deve orientar a coleta por objetivos de negócio claros e revisar suas fontes continuamente.'
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas I e II estão corretas.',
        'Apenas II e III estão corretas.',
        'Apenas I e III estão corretas.',
        'I, II e III estão corretas.'
      ],
      ans: 4,
      exp: '<b>Gabarito E (I, II e III).</b> Todas as três afirmativas refletem boas práticas centrais: (I) governança {{cradle|cradle-to-grave}} fecha lacunas de retenção e {{ediscovery|e-discovery}} em canais fragmentados; (II) {{edge|Edge Intelligence}} processa localmente para ação imediata e filtra o que sobe à {{cloud|nuvem}}; (III) seleção orientada a objetivos evita o {{cemiterio|Cemitério de Dados}} e sustenta um perfil único útil do cliente.'
    },

    {
      id: 'd04',
      arc: 'Simulado · Q13',
      title: 'Interpretação de Mapa Perceptual · Cafeterias',
      kind: 'mc',
      examTag: 'Q13 · Média · Interpretação de Mapa Perceptual',
      stem: 'Cenário novo, mesma lógica. Uma rede de cafeterias urbanas realizou uma pesquisa com 2.000 consumidores e montou o {{mapa_perceptual|Mapa Perceptual}} abaixo sobre dois atributos decisivos: <b>Conveniência / Rapidez</b> (horizontal) e <b>Personalização da Experiência</b> (vertical). Com base na leitura do mapa, assinale a análise estratégica correta.',
      contextHtml: `<svg viewBox="0 0 500 290" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border-radius:10px;background:var(--card);border:1px solid var(--hair)" role="img" aria-label="Mapa perceptual de 6 cafeterias em Conveniência versus Personalização">
        <rect x="250" y="34" width="206" height="112" fill="var(--ok)" fill-opacity="0.11" rx="4"/>
        <rect x="250" y="146" width="206" height="112" fill="var(--bad)" fill-opacity="0.11" rx="4"/>
        <line x1="250" y1="28" x2="250" y2="262" stroke="var(--hair-2)" stroke-width="1.5"/>
        <line x1="44" y1="146" x2="458" y2="146" stroke="var(--hair-2)" stroke-width="1.5"/>
        <text x="250" y="19" text-anchor="middle" fill="var(--ink)" font-family="var(--chrome)" font-size="10.5" font-weight="700">ALTA PERSONALIZAÇÃO PERCEBIDA</text>
        <text x="250" y="279" text-anchor="middle" fill="var(--muted)" font-family="var(--chrome)" font-size="10" font-weight="600">BAIXA PERSONALIZAÇÃO (PADRONIZADO)</text>
        <text x="48" y="139" text-anchor="start" fill="var(--muted)" font-family="var(--chrome)" font-size="9.5" font-weight="700">BAIXA RAPIDEZ</text>
        <text x="454" y="139" text-anchor="end" fill="var(--muted)" font-family="var(--chrome)" font-size="9.5" font-weight="700">ALTA RAPIDEZ</text>
        <rect x="282" y="56" width="144" height="52" rx="8" fill="none" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="354" y="78" text-anchor="middle" fill="var(--ok)" font-family="var(--chrome)" font-size="10.5" font-weight="700">QUADRANTE LIVRE</text>
        <text x="354" y="95" text-anchor="middle" fill="var(--ink-2)" font-family="var(--body)" font-size="10">Alta rapidez + personalização</text>
        <ellipse cx="356" cy="204" rx="74" ry="38" fill="none" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="316" cy="198" r="6.5" fill="var(--bad)"/>
        <text x="316" y="187" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">CaféJá</text>
        <circle cx="358" cy="214" r="6.5" fill="var(--bad)"/>
        <text x="358" y="232" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">Expresso10</text>
        <circle cx="394" cy="194" r="6.5" fill="var(--bad)"/>
        <text x="396" y="183" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">GrãoFast</text>
        <circle cx="116" cy="72" r="7" fill="var(--brand)"/>
        <text x="116" y="59" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">Ateliê Torra</text>
        <circle cx="176" cy="98" r="7" fill="var(--brand)"/>
        <text x="176" y="86" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">Casa Barista</text>
        <circle cx="132" cy="208" r="7" fill="var(--warn)"/>
        <text x="132" y="196" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">Padaria Sol</text>
      </svg>`,
      opts: [
        'O quadrante inferior direito (CaféJá, Expresso10 e GrãoFast) é o mais seguro para entrar sem diferenciação, pois a aglomeração garante margens elevadas e ausência de disputa por preço.',
        'O quadrante superior direito representa um {{whitespace|white space}} que deve ser ocupado imediatamente sem pesquisa adicional, já que todo espaço vazio garante retorno financeiro automático.',
        'CaféJá, Expresso10 e GrãoFast enfrentam alto risco de {{commoditizacao|commoditização}} e guerra de preços no quadrante inferior direito, enquanto o quadrante superior direito sinaliza um {{whitespace|white space}} promissor, desde que pesquisas validem demanda real e viabilidade operacional.',
        'Como a Ateliê Torra possui máquinas de espresso tecnicamente mais rápidas que as da GrãoFast, o mapa está matematicamente errado e deveria ser refeito pela engenharia interna.',
        'A presença da Padaria Sol no mapa é metodologicamente inválida, pois um mapa perceptual só pode incluir concorrentes diretos do mesmo CNAE.'
      ],
      ans: 2,
      exp: '<b>Gabarito C.</b> (C) lê o mapa corretamente: o quadrante inferior direito está aglomerado (sinal clássico de {{commoditizacao|commoditização}} e guerra de preços), e o superior direito é um {{whitespace|white space}} que sinaliza oportunidade condicional à validação de demanda real. (A) inverte o significado de aglomeração; (B) cai na armadilha de achar que todo espaço vazio tem demanda automática; (D) confunde percepção do cliente com ficha técnica; (E) ignora que {{concorrente_ind|concorrentes indiretos}} (como padarias na mesma ocasião de café) devem entrar no mapa.'
    },

    {
      id: 'd05',
      arc: 'Simulado · Q13',
      title: 'Mapa Perceptual, Percepção vs. Engenharia e Rivais Indiretos',
      kind: 'multi',
      examTag: 'Q13 · Média · Mapa Perceptual & Rede Competitiva',
      stem: 'Uma operadora de bicicletas elétricas compartilhadas (<b>PedalGo</b>) avaliou seu posicionamento em deslocamentos curtos (até 3 km) plotando marcas diretas e indiretas no mapa abaixo. Analise as afirmativas a seguir:',
      contextHtml: `<svg viewBox="0 0 500 250" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border-radius:10px;background:var(--card);border:1px solid var(--hair)" role="img" aria-label="Mapa perceptual de mobilidade urbana com PedalGo, apps de carro e transporte público">
        <line x1="250" y1="26" x2="250" y2="224" stroke="var(--hair-2)" stroke-width="1.5"/>
        <line x1="40" y1="125" x2="460" y2="125" stroke="var(--hair-2)" stroke-width="1.5"/>
        <text x="250" y="18" text-anchor="middle" fill="var(--ink)" font-family="var(--chrome)" font-size="10.5" font-weight="700">ALTA CONFIABILIDADE PERCEBIDA</text>
        <text x="250" y="242" text-anchor="middle" fill="var(--muted)" font-family="var(--chrome)" font-size="10" font-weight="600">BAIXA CONFIABILIDADE PERCEBIDA</text>
        <text x="44" y="118" text-anchor="start" fill="var(--muted)" font-family="var(--chrome)" font-size="9.5" font-weight="700">PREÇO BAIXO</text>
        <text x="456" y="118" text-anchor="end" fill="var(--muted)" font-family="var(--chrome)" font-size="9.5" font-weight="700">PREÇO ALTO</text>
        <circle cx="378" cy="64" r="7" fill="var(--brand)"/>
        <text x="378" y="52" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">CarroApp (indireto)</text>
        <circle cx="132" cy="182" r="7" fill="var(--bad)"/>
        <text x="132" y="170" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">Ônibus Local</text>
        <circle cx="182" cy="168" r="7" fill="var(--warn)"/>
        <text x="192" y="190" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="11" font-weight="700">PedalGo</text>
        <circle cx="290" cy="162" r="6.5" fill="var(--bad)"/>
        <text x="296" y="150" text-anchor="middle" fill="var(--ink)" font-family="var(--body)" font-size="10.5" font-weight="600">PatineteX</text>
        <rect x="68" y="44" width="150" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="5 4"/>
        <text x="143" y="66" text-anchor="middle" fill="var(--ok)" font-family="var(--chrome)" font-size="10" font-weight="700">WHITE SPACE</text>
        <text x="143" y="82" text-anchor="middle" fill="var(--ink-2)" font-family="var(--body)" font-size="9.5">Preço baixo + alta confiabilidade</text>
      </svg>`,
      statements: [
        'Incluir o <b>CarroApp</b> no mapa da PedalGo faz sentido estratégico porque, em trajetos curtos, ele atua como {{concorrente_ind|concorrente indireto}} disputando a mesma necessidade de deslocamento na {{rede_comp|rede de competição}}.',
        'Se o relatório interno de manutenção provar que 98% das bicicletas da PedalGo funcionam perfeitamente, a equipe deve mover o ponto da PedalGo para cima imediatamente, pois mapas perceptuais devem refletir dados técnicos objetivos em vez da percepção do usuário.',
        'O {{whitespace|white space}} no quadrante superior esquerdo (preço baixo e alta confiabilidade percebida) indica uma hipótese de diferenciação atraente, mas sua exploração depende de validar demanda real e capacidade operacional para sustentar essa promessa.'
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas II está correta.',
        'Apenas I e III estão corretas.',
        'Apenas II e III estão corretas.',
        'I, II e III estão corretas.'
      ],
      ans: 2,
      exp: '<b>Gabarito C (I e III).</b> A afirmativa I é correta: incluir {{concorrente_ind|concorrentes indiretos}} na mesma ocasião de uso é essencial (como White Claw vs. Corona). A afirmativa III é correta: um {{whitespace|white space}} é uma oportunidade condicional à validação de demanda e viabilidade. A afirmativa II é <b>falsa</b>: o {{mapa_perceptual|Mapa Perceptual}} retrata a <b>percepção do cliente</b>; se os dados técnicos dizem 98% mas o usuário percebe baixa confiabilidade, o mapa revelou um problema real de experiência ou comunicação, e não um erro do gráfico.'
    },

    {
      id: 'd06',
      arc: 'Simulado · Q21b',
      title: 'Dissertativa · Data Mart + OLAP para Inteligência de Mercado',
      kind: 'essay',
      badge: 'Simulado · Dissertativa Transversal',
      examTag: 'Q21b · Média · Data Mart + OLAP',
      prompt: 'A rede varejista de eletrônicos <b>NorteTech</b> enfrentou queda inesperada de lucro e precisa responder à seguinte questão de {{im|Inteligência de Mercado}}: <b>"Quais categorias de produtos perderam margem bruta no 3º trimestre de 2026 nas lojas físicas em comparação ao e-commerce, detalhando os meses críticos por região?"</b><br><br>Em 4 a 6 linhas: (1) projete o {{datamart|Data Mart}} em {{star_schema|Star Schema}} indicando a {{tabela_fato|Tabela Fato}} (com seu {{grao|grão}} e métricas numéricas) e as {{dimensao|Tabelas Dimensão}} necessárias; (2) indique e justifique as operações {{olap|OLAP}} exatas que respondem à pergunta da diretoria.',
      contextHtml: '<b>Dica de estrutura:</b> ligue cada pedaço da pergunta de negócio a uma dimensão ou métrica específica (trimestre/mês → Tempo; categoria → Produto; loja física vs. e-commerce → Canal; região → Região; margem bruta → Fato) e nomeie as operações OLAP com precisão (<code>Dice</code>, <code>Drill-down</code>, <code>Pivot</code> ou <code>Roll-up</code>).',
      gradeKind: 'essay',
      rubric: [
        { id: 'fact', label: 'Define corretamente a Tabela Fato (ex.: Fato_Vendas) com grão explícito e métricas numéricas aditivas (como receita_liquida, custo/margem_bruta e unidades_vendidas).' },
        { id: 'dims', label: 'Especifica as 4 Dimensões em Star Schema diretamente ligadas à fato: Dim_Tempo (ano/trimestre/mês), Dim_Produto (categoria/SKU), Dim_Canal (loja física/e-commerce) e Dim_Regiao (cidade/estado/região).' },
        { id: 'olap_filter', label: 'Aplica e justifica corretamente Dice (filtrando simultaneamente 2+ dimensões, como Trimestre = T3/2026 e Canal IN [Físico, E-commerce]) — distinguindo de Slice (que fixa apenas 1 dimensão).' },
        { id: 'olap_nav', label: 'Aplica e justifica Drill-down (descendo de trimestre para meses para achar os meses críticos) e Pivot (rotacionando canais nas colunas vs. categorias/regiões nas linhas para comparação direta).' }
      ],
      modelAnswer: 'Para responder à pergunta da NorteTech, projeta-se um {{datamart|Data Mart}} Comercial em {{star_schema|Star Schema}} centrado na {{tabela_fato|Tabela Fato}} <code>Fato_Vendas</code>, com {{grao|grão}} de um item vendido por pedido, armazenando as chaves estrangeiras e as métricas numéricas aditivas <code>receita_liquida</code>, <code>custo_produto</code>, <code>margem_bruta</code> e <code>unidades_vendidas</code>. Ligadas diretamente a ela ficam quatro {{dimensao|Dimensões}}: <code>Dim_Tempo</code> (dia, mês, trimestre, ano), <code>Dim_Produto</code> (SKU, marca, categoria), <code>Dim_Canal</code> (loja física, e-commerce) e <code>Dim_Regiao</code> (cidade, estado, região). Para extrair a resposta no cubo {{olap|OLAP}}, aplica-se primeiro um {{dice|Dice}} filtrando simultaneamente <code>Dim_Tempo.trimestre = T3/2026</code> e <code>Dim_Canal IN (Loja Física, E-commerce)</code> (diferente de {{slice|Slice}}, que fixaria apenas uma dimensão). Em seguida, executa-se um {{drilldown|Drill-down}} em <code>Dim_Tempo</code> (abrindo o 3º trimestre em julho, agosto e setembro) para identificar os meses críticos, um {{rollup|Roll-up}} geográfico se necessário para consolidar lojas por região, e um {{pivot|Pivot}} colocando <code>Canal</code> nas colunas e <code>Categoria/Região</code> nas linhas para comparar lado a lado onde houve erosão de margem.',
      caderno: '<b>Roteiro completo de modelagem e consulta:</b> (1) <b>Fato</b> (grão + métricas numéricas aditivas) + (2) <b>Dimensões</b> ligadas direto à fato (Star Schema) + (3) <b>Dice</b> (filtra 2+ dimensões) + <b>Drill-down</b> (trimestre → mês) + <b>Pivot</b> (comparação cruzada canal × categoria).'
    }
  ]
};
