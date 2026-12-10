/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.3 (Gold Standard)
   Modelagem Dimensional (Star Schema) & Cubos OLAP
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['comp-1-3'] = {
  id: 'comp-1-3',
  axis: 'comp',
  axisLabel: 'Computação',
  code: '1.3',
  title: 'Modelagem Dimensional (Star Schema) & Cubos OLAP',
  nextUrl: 'study.html?id=comp-1-4',
  nextLabel: 'Lição 1.4 · DAGs, DataApp em Camadas, ATAM & pytest',

  terms: {
    bi: {
      pt: 'Inteligência de Negócios (BI)',
      en: 'Business Intelligence',
      def: 'Conjunto de painéis, relatórios e consultas analíticas usados por gestores para acompanhar indicadores e embasar decisões.',
    },
    oltp: {
      pt: 'OLTP',
      en: 'Online Transaction Processing',
      def: 'Banco operacional voltado ao dia a dia do negócio (checkout, caixa, aplicativo), otimizado para transações curtas, simultâneas e normalizadas.',
    },
    olap: {
      pt: 'OLAP',
      en: 'Online Analytical Processing',
      def: 'Ambiente analítico voltado à tomada de decisão, otimizado para leituras multidimensionais, filtros e agregações sobre grandes volumes históricos.',
    },
    fn3: {
      pt: 'Terceira Forma Normal (3FN)',
      en: 'Third Normal Form (3NF)',
      def: 'Nível de normalização relacional que elimina redundâncias entre atributos para proteger escritas no OLTP, mas exige muitos JOINs em consultas analíticas.',
    },
    join: {
      pt: 'Junção de Tabelas (JOIN)',
      en: 'SQL JOIN',
      def: 'Operação relacional que combina linhas de duas tabelas por uma chave comum. Cada salto adicional de JOIN aumenta a complexidade e o custo da consulta.',
    },
    dw: {
      pt: 'Data Warehouse (DW)',
      en: 'Enterprise Data Warehouse',
      def: 'Repositório analítico corporativo integrado, histórico e não volátil que consolida os dados da organização para suporte à decisão.',
    },
    mart: {
      pt: 'Data Mart',
      en: 'Data Mart',
      def: 'Recorte do Data Warehouse focado nas perguntas, nomenclatura e granularidade de uma área ou processo de negócio específico.',
    },
    silver: {
      pt: 'Camada Silver',
      en: 'Silver Layer',
      def: 'Camada intermediária do Lakehouse com dados limpos, padronizados, sem duplicatas e auditados, prontos para alimentar modelos analíticos.',
    },
    gold: {
      pt: 'Camada Gold',
      en: 'Gold Layer',
      def: 'Camada de consumo analítico estruturada na linguagem do negócio (modelos dimensionais, agregados e cubos) para painéis e aplicativos.',
    },
    modelagem: {
      pt: 'Modelagem Dimensional',
      en: 'Dimensional Modeling',
      def: 'Técnica sistematizada por Ralph Kimball que organiza dados analíticos em tabelas fato e tabelas dimensão ao redor de processos de negócio.',
    },
    grao: {
      pt: 'Grão (Granularidade)',
      en: 'Grain / Granularity',
      def: 'Frase exata que define o que uma única linha da tabela fato representa (por exemplo, um item vendido em um pedido, ou um produto por variante e data).',
    },
    teste_grao: {
      pt: 'Teste do Grão',
      en: 'Grain Test',
      def: 'Verificação obrigatória que confirma se o número total de linhas da tabela fato é igual ao número de combinações distintas da chave do grão.',
    },
    fato: {
      pt: 'Tabela Fato',
      en: 'Fact Table',
      def: 'Tabela central, longa e estreita, que armazena as chaves estrangeiras para as dimensões e as métricas numéricas mensuráveis do processo.',
    },
    fato_trans: {
      pt: 'Fato Transacional',
      en: 'Transaction Fact',
      def: 'Tabela fato com uma linha por evento discreto concluído, inserida uma vez e nunca atualizada (como cada item vendido em um pedido).',
    },
    fato_periodica: {
      pt: 'Fato de Foto Periódica',
      en: 'Periodic Snapshot Fact',
      def: 'Tabela fato com uma linha por entidade por período fixo, registrando o estado naquele instante (como preço diário ou saldo de estoque no fim do dia).',
    },
    fato_acum: {
      pt: 'Fato de Foto Acumulativa',
      en: 'Accumulating Snapshot Fact',
      def: 'Tabela fato com uma linha por ciclo de vida completo de um processo, atualizada conforme marcos são atingidos (compra, pagamento, envio e entrega).',
    },
    dimensao: {
      pt: 'Tabela Dimensão',
      en: 'Dimension Table',
      def: 'Tabela curta e larga que guarda atributos textuais e categóricos (quem, o quê, onde, quando) usados para filtrar, agrupar e rotular os fatos.',
    },
    dim_deg: {
      pt: 'Dimensão Degenerada',
      en: 'Degenerate Dimension',
      def: 'Identificador operacional guardado diretamente na tabela fato sem tabela dimensão própria (como o código do pedido ou número da nota fiscal).',
    },
    hierarquia: {
      pt: 'Hierarquia',
      en: 'Hierarchy',
      def: 'Caminho ordenado de atributos do geral para o específico dentro de uma dimensão (como Ano, Trimestre, Mês e Dia), base para roll-up e drill-down.',
    },
    star: {
      pt: 'Esquema Estrela',
      en: 'Star Schema',
      def: 'Modelo dimensional com uma tabela fato no centro ligada diretamente a dimensões desnormalizadas, exigindo apenas um JOIN por dimensão.',
    },
    snowflake: {
      pt: 'Esquema Floco de Neve',
      en: 'Snowflake Schema',
      def: 'Variação que normaliza as dimensões em subtabelas hierárquicas. Economiza pouco espaço em disco, mas obriga encadear múltiplos JOINs.',
    },
    data_vault: {
      pt: 'Data Vault',
      en: 'Data Vault',
      def: 'Abordagem de modelagem voltada à camada de integração (Silver), que separa chaves de negócio (hubs), relações (links) e histórico descritivo (satellites).',
    },
    conf: {
      pt: 'Dimensão Conformada',
      en: 'Conformed Dimension',
      def: 'Tabela dimensão com as mesmas chaves, atributos e significados compartilhada por múltiplos Data Marts, evitando métricas conflitantes entre áreas.',
    },
    bus_matrix: {
      pt: 'Matriz Barramento',
      en: 'Enterprise Bus Matrix',
      def: 'Grade de planejamento de Kimball que mapeia quais processos de negócio (Data Marts) compartilham quais dimensões conformadas.',
    },
    chave_nat: {
      pt: 'Chave Natural',
      en: 'Natural Key',
      def: 'Código identificador originado no sistema transacional (como sigla de coleção, SKU ou CPF), sujeito a reciclagem, alterações ou colisões entre sistemas.',
    },
    chave_sub: {
      pt: 'Chave Substituta',
      en: 'Surrogate Key',
      def: 'Identificador inteiro sequencial criado e controlado pelo Data Warehouse para isolar a dimensão de mudanças na origem e permitir histórico SCD.',
    },
    scd: {
      pt: 'Dimensão Lentamente Variável (SCD)',
      en: 'Slowly Changing Dimension',
      def: 'Conjunto de técnicas para tratar atributos de dimensão que mudam ao longo do tempo: Tipo 1 sobrescreve o valor; Tipo 2 cria nova versão com data de início e fim.',
    },
    erp: {
      pt: 'Sistema de Gestão Integrada (ERP)',
      en: 'Enterprise Resource Planning',
      def: 'Sistema operacional corporativo que registra rotinas transacionais de compras, faturamento, estoque e finanças.',
    },
    aditivo: {
      pt: 'Métrica Aditiva',
      en: 'Additive Measure',
      def: 'Medida numérica que pode ser somada com significado válido ao longo de todas as dimensões do modelo, inclusive na dimensão tempo.',
    },
    semi_aditivo: {
      pt: 'Métrica Semi-Aditiva',
      en: 'Semi-Additive Measure',
      def: 'Medida que pode ser somada entre entidades na mesma data (como lojas ou cartas), mas nunca ao longo da dimensão tempo (como saldo de estoque ou preço de catálogo).',
    },
    nao_aditivo: {
      pt: 'Métrica Não-Aditiva',
      en: 'Non-Additive Measure',
      def: 'Medida que não pode ser somada em nenhuma dimensão (como percentuais, margens e médias), devendo ser recalculada a partir do numerador e denominador na fato.',
    },
    cont_distinta: {
      pt: 'Contagem Distinta',
      en: 'Distinct Count',
      def: 'Contagem de identificadores únicos (como pedidos distintos em uma fato de itens). Em geral não é aditiva entre grupos que podem compartilhar a mesma entidade.',
    },
    cubo: {
      pt: 'Cubo OLAP',
      en: 'OLAP Cube / Data Cube',
      def: 'Estrutura multidimensional onde cada eixo representa uma dimensão e cada célula guarda métricas agregadas, incluindo subtotais nas bordas e faces.',
    },
    molap: {
      pt: 'MOLAP',
      en: 'Multidimensional OLAP',
      def: 'Motor OLAP que armazena o cubo em matrizes multidimensionais dedicadas e pré-calculadas. Muito rápido em leitura, mas menos elástico em grandes volumes esparsos.',
    },
    rolap: {
      pt: 'ROLAP',
      en: 'Relational OLAP',
      def: 'Abordagem que armazena o cubo dentro de um banco relacional ou colunar (como DuckDB ou ClickHouse) em tabelas sumarizadas calculadas do Star Schema.',
    },
    holap: {
      pt: 'HOLAP',
      en: 'Hybrid OLAP',
      def: 'Arquitetura híbrida que mantém dados granulares em tabelas relacionais (ROLAP) e resumos mais consultados em matrizes multidimensionais (MOLAP).',
    },
    rollup_op: {
      pt: 'Roll-up (Consolidar)',
      en: 'Roll-up',
      def: 'Operação OLAP que sobe em uma hierarquia (dia para mês, loja para região) ou remove uma dimensão, reduzindo o número de células para uma visão macro.',
    },
    drilldown: {
      pt: 'Drill-down (Detalhar)',
      en: 'Drill-down',
      def: 'Operação OLAP inversa ao roll-up: desce em uma hierarquia (categoria para produto, trimestre para mês) para aumentar o detalhamento da análise.',
    },
    slice: {
      pt: 'Slice (Fatiar)',
      en: 'Slice',
      def: 'Operação OLAP que fixa exatamente um único valor em uma única dimensão, cortando uma fatia plana que reduz em um o número de dimensões do cubo.',
    },
    dice: {
      pt: 'Dice (Recortar Subcubo)',
      en: 'Dice',
      def: 'Operação OLAP que filtra múltiplos valores em duas ou mais dimensões simultaneamente, gerando um subcubo menor que preserva as dimensões selecionadas.',
    },
    pivot: {
      pt: 'Pivot (Rotacionar)',
      en: 'Pivot / Rotate',
      def: 'Operação OLAP que troca a orientação dos eixos (linhas por colunas) para mudar a perspectiva visual, sem filtrar dados nem alterar a granularidade.',
    },
    grouping_id: {
      pt: 'Identificador de Agrupamento',
      en: 'grouping_id',
      def: 'Máscara de bits gerada em consultas CUBE ou ROLLUP (0 = coluna detalhada, 1 = coluna agregada) para distinguir um NULL de subtotal de um NULL real na base.',
    },
    view: {
      pt: 'Visão Comum (View)',
      en: 'SQL View',
      def: 'Objeto lógico que salva apenas a consulta SQL sem copiar dados em disco. Sempre reflete o estado atual da origem, mas recalcula tudo a cada leitura.',
    },
    mv: {
      pt: 'Visão Materializada (MV)',
      en: 'Materialized View',
      def: 'Objeto que grava fisicamente em disco o resultado de uma consulta para leitura instantânea, exigindo uma política de atualização (snapshot ou incremental).',
    },
    atomic_swap: {
      pt: 'Troca Atômica',
      en: 'Atomic Swap',
      def: 'Substituição instantânea da tabela antiga por uma versão recém-recalculada de uma Materialized View, impedindo que leitores vejam resultados pela metade.',
    },
  },

  steps: [
    /* ════════════════════════════════════════════════════════════════
       ARCO 1 · MODELAGEM DIMENSIONAL & STAR SCHEMA (KIMBALL)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a1-abertura',
      kind: 'editorial',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      arcBanner: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Por que tabelas limpas em 3FN ainda travam o BI',
      heading: 'A base está limpa. Por que duas diretorias ainda chegam a números diferentes?',
      prose: [
        'Imagine que a equipe de engenharia terminou a {{silver|camada Silver}} de um marketplace brasileiro (Olist) com <b>99.433 pedidos</b> e <b>112.642 itens vendidos</b>. Os registros estão limpos, sem duplicatas, com fusos corrigidos e organizados em tabelas normalizadas na {{fn3|Terceira Forma Normal (3FN)}}.',
        'Na segunda-feira de manhã, a diretora comercial entra na sala com uma pergunta direta: <i>“Quantas vendas fizemos por mês na região Norte em comparação com o Sudeste?”</i> Dois analistas abrem o banco para responder. Uma hora depois, voltam com números que não batem.',
        'Repare no motivo do conflito. Sobre tabelas normalizadas, cada analista precisa costurar uma cadeia de {{join|JOIN}}s entre pedidos, itens, clientes, cidades, estados e regiões, e ainda decidir sozinho o que significa <b>“uma venda”</b>: conta cada item do carrinho ou cada pedido inteiro? Inclui pedido cancelado? Usa a região do comprador ou a do vendedor? Para acabar com consultas lentas e definições conflitantes na {{gold|camada Gold}}, Ralph Kimball sistematizou a {{modelagem|Modelagem Dimensional}}: em vez de espelhar o banco transacional ({{oltp|OLTP}}), organizamos os dados ao redor da medição de um processo de negócio, escrevendo a regra de cada métrica uma única vez.',
      ],
      visualTitle: 'O que acontece quando o BI consulta tabelas 3FN direto',
      visualBadge: 'Silver 3FN -> Gold Dimensional',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box bad">
            <span class="v-k">Dor 1 · Cadeia de JOINs</span>
            <span class="v-t">Dezenas de tabelas ligadas</span>
            <span class="v-p">Para sair de um item vendido até a região do cliente em {{fn3|3FN}}, a consulta atravessa 5 ou 6 tabelas, deixando o {{bi|BI}} lento e difícil de manter.</span>
          </div>
          <div class="v-box warn">
            <span class="v-k">Dor 2 · Regra ambígua</span>
            <span class="v-t">Dois números pra mesma frase</span>
            <span class="v-p">Analista A contou itens (<code>112.642</code>) pela UF do vendedor; Analista B contou pedidos entregues (<code>96.470</code>) pela UF do cliente.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">Solução · {{modelagem|Kimball}}</span>
            <span class="v-t">Fatos + Dimensões na {{gold|Gold}}</span>
            <span class="v-p">A regra do processo fica gravada no modelo uma única vez. Qualquer analista consulta com poucos {{join|JOIN}}s e chega ao mesmo número.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-kimball-4passos',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Os 4 passos de Kimball na ordem exata',
      prose: [
        'Para transformar a pergunta da diretoria em tabelas sem deixar margem para interpretação, Ralph Kimball definiu um roteiro de <b>quatro decisões encadeadas</b>. A ordem aqui é inegociável porque cada decisão restringe fisicamente o que pode existir no passo seguinte.',
        'Primeiro, você escolhe o <b>processo de negócio</b> que quer medir (como venda de itens no marketplace ou precificação diária de cartas colecionáveis). Segundo, você declara o {{grao|grão}}, dizendo em uma frase exata o que <b>uma única linha</b> da tabela central representa. Terceiro, você identifica as {{dimensao|dimensões}} que contextualizam aquela linha (quem, o quê, onde e quando). Só no quarto passo você lista os {{fato|fatos}}, ou seja, as métricas numéricas mensuráveis que realmente existem naquele nível.',
        'Alterne no painel ao lado entre dois casos concretos que vamos acompanhar nesta lição: as vendas da <b>Olist</b> e as cotações diárias de cartas do <b>TCGplayer</b>. Repare como a frase do passo 2 trava imediatamente quais colunas entram nos passos 3 e 4.',
      ],
      caderno: 'Os <b>4 Passos de Kimball</b> (sempre nessa ordem): <b>1. Processo de negócio</b> -> <b>2. Declarar o {{grao|Grão}}</b> -> <b>3. Identificar {{dimensao|Dimensões}}</b> (quem, o quê, onde, quando) -> <b>4. Identificar {{fato|Fatos}}</b> (métricas numéricas + chaves estrangeiras).',
      visualTitle: 'Os 4 Passos de Kimball aplicados a dois casos reais',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const cases = [
          {
            id: 'olist',
            label: 'Olist (Vendas)',
            steps: [
              { n: '1', k: 'Processo de negócio', t: 'Venda de produtos no marketplace', p: 'Medir faturamento, frete e volume de vendas entre clientes e vendedores.' },
              { n: '2', k: 'Declarar o {{grao|Grão}}', t: '1 linha = 1 item de pedido (112.642 linhas)', p: 'Preço, frete, produto e vendedor só existem no nível do item, nunca no pedido consolidado.' },
              { n: '3', k: 'Identificar {{dimensao|Dimensões}}', t: 'dim_customer, dim_seller, dim_product, dim_date', p: 'Respondem quem comprou, quem vendeu, o que foi vendido e quando ocorreu o pedido.' },
              { n: '4', k: 'Identificar {{fato|Fatos}}', t: 'price, freight_value + chaves estrangeiras', p: 'Métricas numéricas no nível do item, além de order_id para contagem distinta de pedidos.' },
            ],
          },
          {
            id: 'tcg',
            label: 'TCGplayer (Preços de Cartas)',
            steps: [
              { n: '1', k: 'Processo de negócio', t: 'Precificação diária de cartas e produtos selados', p: 'Acompanhar evolução de preços de mercado por coleção, raridade e acabamento.' },
              { n: '2', k: 'Declarar o {{grao|Grão}}', t: '1 linha = 1 produto x 1 variante x 1 data (5.951 linhas)', p: 'Permite analisar tanto uma carta específica (Pikachu ex Holofoil) quanto a coleção inteira.' },
              { n: '3', k: 'Identificar {{dimensao|Dimensões}}', t: 'dim_set, dim_product, dim_variant, dim_date', p: 'Descrevem a coleção, a carta, a impressão (Normal, Holofoil, Reverse) e a data da captura.' },
              { n: '4', k: 'Identificar {{fato|Fatos}}', t: 'market_price, low_price, mid_price, high_price', p: 'Valores numéricos capturados naquela data, acompanhados das chaves estrangeiras das 4 dimensões.' },
            ],
          },
        ];
        let active = 0;

        function paint() {
          const c = cases[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${cases.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-flow" style="margin-top:8px">
              ${c.steps.map(st => `
                <div class="v-step ${st.n === '2' ? 'hi' : ''}">
                  <div class="v-n">${st.n}</div>
                  <div>
                    <div class="v-k">${st.k}</div>
                    <div class="v-t">${st.t}</div>
                    <div class="v-p">${st.p}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            active = +b.dataset.i;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a1-grao-teste',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'O Grão, o Teste do Grão e a armadilha do COUNT(*)',
      prose: [
        'Como o passo 2 trava o desenho inteiro, vale olhar sob o capô do {{grao|grão}}. Imagine notas fiscais de supermercado: se a tabela guarda 1 linha por nota fiscal, você sabe o total do caixa, mas perde para sempre a capacidade de perguntar quanto faturou a categoria Laticínios, porque a mesma nota mistura arroz, leite e sabão. Por isso existe uma regra de ouro: escolha sempre o <b>grão mais fino (atômico)</b> disponível. De 1 linha por item você sempre consegue subir para pedido ou mês; de 1 linha por pedido você nunca consegue recuperar os itens que já foram esmagados.',
        'Só que o grão fino cobra atenção redobrada na hora de contar. Na Olist, <code>fact_order_item</code> tem <b>112.642 linhas</b> (1 por item), correspondendo a apenas <b>99.433 pedidos</b> (sendo 96.470 entregues). Quando um pedido tem um fone e um cabo no mesmo carrinho, ele ocupa <b>2 linhas</b> na tabela fato. Quem roda <code>COUNT(*)</code> esperando contar pedidos infla o resultado em <b>+13,3%</b> em silêncio!',
        'Além disso, declarar o grão no papel não prova que os dados o respeitam. Todo modelo dimensional precisa passar pelo {{teste_grao|Teste do Grão}}: conferir se o total de linhas da tabela fato é rigorosamente igual ao número de combinações distintas da chave do grão. Se <code>COUNT(*)</code> for maior, há chaves duplicadas inflando todas as somas da empresa.',
      ],
      caderno: 'Escolha sempre o <b>{{grao|grão}} atômico</b>. Valide com o <b>{{teste_grao|Teste do Grão}}</b> ($\\text{COUNT}(*) = \\text{COUNT}(\\text{DISTINCT chave})$). Com grão de <b>item</b>, <code>COUNT(*)</code> conta itens (112.642); para contar pedidos (99.433), use {{cont_distinta|COUNT(DISTINCT order_id)}}.',
      visualTitle: 'A armadilha do COUNT(*) e o Teste do Grão',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'trap';
        function paint() {
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${mode === 'trap' ? 'on' : ''}" data-m="trap">COUNT(*) vs. Pedidos</button>
              <button type="button" class="v-tab ${mode === 'test' ? 'on' : ''}" data-m="test">{{teste_grao|Teste do Grão}}</button>
            </div>
            ${mode === 'trap' ? `
              <div class="v-grid2" style="margin-top:8px">
                <div class="v-box bad">
                  <span class="v-k">COUNT(*) na fato de itens</span>
                  <span class="v-t">112.642 “vendas” (+13,3%)</span>
                  <span class="v-p"><b>O que faz:</b> conta linhas de itens.<br><b>O que NÃO faz:</b> não distingue se 2 itens vieram no mesmo carrinho.</span>
                </div>
                <div class="v-box ok">
                  <span class="v-k">{{cont_distinta|COUNT(DISTINCT order_id)}}</span>
                  <span class="v-t">99.433 pedidos (96.470 entregues)</span>
                  <span class="v-p"><b>O que faz:</b> conta cada pedido 1 vez.<br><b>Cuidado:</b> filtre <code>order_status = 'delivered'</code> para vendas concluídas.</span>
                </div>
              </div>
              <div class="v-tbl-wrap" style="margin-top:8px">
                <table class="v-tbl">
                  <thead><tr><th>order_id</th><th>item</th><th>produto</th><th class="num">price</th></tr></thead>
                  <tbody>
                    <tr class="hi"><td><code>#A102</code></td><td>1</td><td>Fone BT</td><td class="num">R$ 180</td></tr>
                    <tr class="hi"><td><code>#A102</code></td><td>2</td><td>Cabo USB</td><td class="num">R$ 35</td></tr>
                    <tr><td><code>#A103</code></td><td>1</td><td>Teclado</td><td class="num">R$ 240</td></tr>
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="v-formula" style="margin-top:8px">
                $$\\text{COUNT}(*) = \\text{COUNT}(\\text{DISTINCT chave})$$
                <div class="f-cap">Se o total de linhas superar o de chaves distintas, há duplicatas inflando somas silenciosamente.</div>
              </div>
              <div class="v-grid2" style="margin-top:8px">
                <div class="v-box ok">
                  <span class="v-k">Olist · fact_order_item</span>
                  <span class="v-t">112.642 = 112.642</span>
                  <span class="v-p">Chave: <code>(order_id, item_seq)</code>. Zero duplicatas; grão íntegro.</span>
                </div>
                <div class="v-box ok">
                  <span class="v-k">TCGplayer · fact_price</span>
                  <span class="v-t">5.951 = 5.951</span>
                  <span class="v-p">Chave: <code>(date_unix, product_id, variant)</code>. Zero duplicatas; grão íntegro.</span>
                </div>
              </div>
            `}
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            mode = b.dataset.m;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a1-fato-dim-tipos',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Tabela Fato vs. Dimensão, os 3 tipos de fato e hierarquias',
      prose: [
        'Com o {{grao|grão}} validado, as tabelas do modelo assumem dois formatos físicos bem opostos. A {{fato|tabela fato}} é <b>longa e estreita</b>: cresce para milhões de linhas, mas traz poucas colunas, guardando apenas chaves estrangeiras para as dimensões, métricas numéricas e, às vezes, um código operacional como <code>order_id</code> ou <code>order_status</code> atuando como {{dim_deg|dimensão degenerada}} (para não criar uma tabela inteira só para guardar um código de pedido).',
        'Cada {{dimensao|tabela dimensão}} é <b>curta e larga</b>: tem bem menos linhas, porém dezenas de colunas textuais usadas para filtrar (<code>WHERE</code>), agrupar (<code>GROUP BY</code>) e rotular gráficos. Dentro das dimensões vivem as {{hierarquia|hierarquias}}, caminhos ordenados do geral para o específico como <code>Ano -> Trimestre -> Mês -> Dia</code> ou <code>Região -> Estado -> Cidade</code>. São essas hierarquias que vão guiar os movimentos de subir e descer num cubo analítico.',
        'Nem todo processo de negócio gera linhas na fato do mesmo jeito. Kimball classifica as tabelas fato em <b>três tipos</b>: {{fato_trans|Transacional}} (1 linha por evento discreto que nunca muda, como cada item vendido na Olist), {{fato_periodica|Foto Periódica}} (1 linha por entidade em cada data fixa, como o preço diário das cartas no TCGplayer ou o saldo de estoque no fim do dia) e {{fato_acum|Foto Acumulativa}} (1 linha por ciclo de vida completo, atualizada conforme o pedido passa por compra, pagamento, envio e entrega).',
      ],
      caderno: '<b>{{fato|Fato}}:</b> longa e estreita (FKs + métricas). <b>{{dimensao|Dimensão}}:</b> curta e larga (textos para filtrar/agrupar + {{hierarquia|hierarquias}}). <b>3 tipos de fato:</b> {{fato_trans|Transacional}} (evento), {{fato_periodica|Foto Periódica}} (estado por período) e {{fato_acum|Foto Acumulativa}} (marcos atualizados).',
      visualTitle: 'Fato vs. Dimensão e os 3 tipos de Tabela Fato',
      visualBadge: 'Anatomia Kimball',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box hi">
            <span class="v-k">{{fato|Tabela Fato}} · Longa e Estreita</span>
            <span class="v-t">Milhões de linhas · poucas colunas</span>
            <span class="v-p"><b>Guarda:</b> FKs (<code>date_sk</code>, <code>product_sk</code>), medidas numéricas (<code>price</code>, <code>freight</code>) e {{dim_deg|dimensão degenerada}} (<code>order_id</code>).<br><b>NÃO guarda:</b> textos longos repetidos como nome da cidade ou descrição do produto.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{dimensao|Tabela Dimensão}} · Curta e Larga</span>
            <span class="v-t">Poucas linhas · muitos atributos</span>
            <span class="v-p"><b>Guarda:</b> chave da dimensão + atributos descritivos em {{hierarquia|hierarquias}} (<code>Região › Estado › Cidade</code>).<br><b>NÃO guarda:</b> somas de transações ou eventos diários de venda.</span>
          </div>
        </div>
        <div class="v-grid3" style="margin-top:8px">
          <div class="v-box">
            <span class="v-k">1 · {{fato_trans|Transacional}}</span>
            <span class="v-t">1 evento = 1 linha</span>
            <span class="v-p">Inserida uma vez, nunca editada. Ex.: <code>fact_order_item</code> (Olist).</span>
          </div>
          <div class="v-box">
            <span class="v-k">2 · {{fato_periodica|Foto Periódica}}</span>
            <span class="v-t">1 entidade x 1 data</span>
            <span class="v-p">Grava o estado mesmo sem mudança. Ex.: <code>fact_price</code> (TCGplayer) ou estoque diário.</span>
          </div>
          <div class="v-box">
            <span class="v-k">3 · {{fato_acum|Foto Acumulativa}}</span>
            <span class="v-t">1 ciclo = 1 linha</span>
            <span class="v-p">Atualizada nos marcos: <code>dt_compra</code>, <code>dt_pago</code>, <code>dt_envio</code>, <code>dt_entrega</code>.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-star-vs-snowflake',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Star Schema vs. Snowflake Schema na mesma consulta',
      prose: [
        'Agora olhe para a geometria que conecta a fato às dimensões quando respondemos à pergunta da diretoria: <i>“Vendas por Região do cliente”</i>. No {{star|Esquema Estrela (Star Schema)}}, a fato fica no centro e cada dimensão guarda sua hierarquia inteira <b>desnormalizada na mesma tabela</b>: <code>city</code>, <code>state</code> e <code>region</code> moram lado a lado em <code>dim_customer</code>. O motor sai de <code>fact_order_item</code> até <code>region</code> em <b>1 único {{join|JOIN}}</b>.',
        'No {{snowflake|Esquema Floco de Neve (Snowflake)}}, a dimensão é fatiada em subtabelas normalizadas: <code>dim_customer -> dim_city -> dim_state -> dim_region</code>. Para responder à mesmíssima pergunta, o banco agora precisa encadear <b>3 ou 4 {{join|JOIN}}s seguidos</b>.',
        'Compare no painel ao lado o que cada desenho faz e deixa de fazer. No {{star|Star Schema}}, repetir o texto <code>"Sudeste"</code> dentro de <code>dim_customer</code> não elimina redundância de texto, mas em bancos colunares essa repetição comprime quase a zero em disco e entrega consultas curtas e rápidas. Já normalizar em {{fn3|3FN}} ou {{data_vault|Data Vault}} brilha na integração da {{silver|Silver}}, mas penaliza quem lê painéis na {{gold|Gold}}.',
      ],
      caderno: '<b>{{star|Star Schema}}:</b> dimensões desnormalizadas, <b>1 {{join|JOIN}}</b> até qualquer atributo, ideal para {{bi|BI}} na {{gold|Gold}} (não elimina repetição de texto, que comprime barato no colunar). <b>{{snowflake|Snowflake}}:</b> normaliza dimensões em subtabelas (economiza pouco texto, mas obriga vários {{join|JOIN}}s em cadeia).',
      visualTitle: 'Mesma consulta (“Vendas por Região”): Star vs. Snowflake',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let tab = 'star';

        const starSvg = `
          <svg viewBox="0 0 540 235" width="100%" role="img" aria-label="Diagrama do Esquema Estrela">
            <g stroke="var(--mat)" stroke-width="2" stroke-linecap="round">
              <line x1="195" y1="118" x2="145" y2="56"/>
              <line x1="195" y1="118" x2="145" y2="180"/>
              <line x1="345" y1="118" x2="395" y2="56"/>
              <line x1="345" y1="118" x2="395" y2="180"/>
            </g>
            <rect x="12" y="18" width="148" height="68" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
            <text x="86" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)" font-family="var(--mono)">dim_customer</text>
            <text x="86" y="54" text-anchor="middle" font-size="10" fill="var(--ink)">customer_sk (PK)</text>
            <text x="86" y="70" text-anchor="middle" font-size="10" fill="var(--ink-2)">city, state, region</text>

            <rect x="12" y="150" width="148" height="68" rx="9" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
            <text x="86" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--mat)" font-family="var(--mono)">dim_product</text>
            <text x="86" y="186" text-anchor="middle" font-size="10" fill="var(--ink-2)">product_sk (PK)</text>
            <text x="86" y="202" text-anchor="middle" font-size="10" fill="var(--muted)">category, subcat, sku</text>

            <rect x="380" y="18" width="148" height="68" rx="9" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
            <text x="454" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--mat)" font-family="var(--mono)">dim_date</text>
            <text x="454" y="54" text-anchor="middle" font-size="10" fill="var(--ink-2)">date_sk (PK)</text>
            <text x="454" y="70" text-anchor="middle" font-size="10" fill="var(--muted)">year, quarter, month</text>

            <rect x="380" y="150" width="148" height="68" rx="9" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.3"/>
            <text x="454" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--mat)" font-family="var(--mono)">dim_seller</text>
            <text x="454" y="186" text-anchor="middle" font-size="10" fill="var(--ink-2)">seller_sk (PK)</text>
            <text x="454" y="202" text-anchor="middle" font-size="10" fill="var(--muted)">city, state, region</text>

            <rect x="190" y="60" width="160" height="116" rx="11" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="2"/>
            <text x="270" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--mat)" font-family="var(--mono)">fact_order_item</text>
            <line x1="204" y1="91" x2="336" y2="91" stroke="var(--mat-line)" stroke-width="1"/>
            <text x="270" y="108" text-anchor="middle" font-size="10.5" fill="var(--ink)">customer_sk, date_sk (FK)</text>
            <text x="270" y="124" text-anchor="middle" font-size="10.5" fill="var(--ink)">product_sk, seller_sk (FK)</text>
            <text x="270" y="143" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ok)">price, freight_value</text>
            <text x="270" y="160" text-anchor="middle" font-size="10" fill="var(--muted)">order_id, order_status</text>
          </svg>
        `;

        const snowSvg = `
          <svg viewBox="0 0 540 215" width="100%" role="img" aria-label="Diagrama do Esquema Floco de Neve">
            <g stroke="var(--bad)" stroke-width="2" stroke-linecap="round">
              <line x1="116" y1="84" x2="148" y2="84"/>
              <line x1="256" y1="84" x2="288" y2="84"/>
              <line x1="396" y1="84" x2="428" y2="84"/>
            </g>
            <g stroke="var(--hair-2)" stroke-width="1.4" stroke-dasharray="4 3">
              <line x1="63" y1="118" x2="63" y2="152"/>
              <line x1="118" y1="178" x2="178" y2="178"/>
              <line x1="296" y1="178" x2="352" y2="178"/>
            </g>
            <rect x="10" y="50" width="106" height="68" rx="9" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.8"/>
            <text x="63" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--mat)" font-family="var(--mono)">fact_order_item</text>
            <text x="63" y="92" text-anchor="middle" font-size="10" fill="var(--ink-2)">customer_sk</text>
            <text x="63" y="106" text-anchor="middle" font-size="10" fill="var(--ok)">price, freight</text>

            <rect x="148" y="56" width="108" height="56" rx="8" fill="var(--surface)" stroke="var(--bad)" stroke-width="1.4"/>
            <text x="202" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)" font-family="var(--mono)">dim_customer</text>
            <text x="202" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">city_id (FK)</text>

            <rect x="288" y="56" width="108" height="56" rx="8" fill="var(--surface)" stroke="var(--bad)" stroke-width="1.4"/>
            <text x="342" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)" font-family="var(--mono)">dim_city</text>
            <text x="342" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">state_id (FK)</text>

            <rect x="428" y="56" width="102" height="56" rx="8" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.6"/>
            <text x="479" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)" font-family="var(--mono)">dim_region</text>
            <text x="479" y="96" text-anchor="middle" font-size="10" fill="var(--ink-2)">region_name</text>

            <rect x="10" y="152" width="108" height="50" rx="8" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.2"/>
            <text x="64" y="173" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)" font-family="var(--mono)">dim_product</text>
            <text x="64" y="189" text-anchor="middle" font-size="9.5" fill="var(--muted)">subcat_id (FK)</text>

            <rect x="178" y="152" width="118" height="50" rx="8" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.2"/>
            <text x="237" y="173" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)" font-family="var(--mono)">dim_subcat</text>
            <text x="237" y="189" text-anchor="middle" font-size="9.5" fill="var(--muted)">cat_id (FK)</text>

            <rect x="352" y="152" width="120" height="50" rx="8" fill="var(--surface)" stroke="var(--hair-2)" stroke-width="1.2"/>
            <text x="412" y="173" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)" font-family="var(--mono)">dim_category</text>
            <text x="412" y="189" text-anchor="middle" font-size="9.5" fill="var(--muted)">category_name</text>

            <rect x="150" y="12" width="240" height="24" rx="12" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1"/>
            <text x="270" y="28" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--bad)">3 JOINs em cadeia até dim_region</text>
          </svg>
        `;

        function paint() {
          const isStar = tab === 'star';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${isStar ? 'on' : ''}" data-t="star">{{star|Star Schema}} (1 JOIN)</button>
              <button type="button" class="v-tab ${!isStar ? 'on' : ''}" data-t="snow">{{snowflake|Snowflake}} (3+ JOINs)</button>
            </div>
            <div style="margin-top:6px">${isStar ? starSvg : snowSvg}</div>
            <div class="v-grid2" style="margin-top:4px">
              <div class="v-box ${isStar ? 'ok' : 'warn'}">
                <span class="v-k">O que ${isStar ? 'o Star FAZ' : 'o Snowflake FAZ'}</span>
                <span class="v-p">${isStar
                  ? 'Chega em <code>region</code> com <b>1 único JOIN</b>, acelera <i>star joins</i> e simplifica o {{bi|BI}}.'
                  : 'Elimina repetição textual de cidade/estado/região separando cada nível em sua subtabela.'}</span>
              </div>
              <div class="v-box ${isStar ? 'hi' : 'bad'}">
                <span class="v-k">O que ${isStar ? 'o Star NÃO faz' : 'o Snowflake NÃO faz'}</span>
                <span class="v-p">${isStar
                  ? 'Não elimina texto repetido nas dimensões (mas o armazenamento colunar comprime repetições quase de graça).'
                  : 'Não entrega leitura simples de 1 salto e quase não economiza espaço em motores colunares modernos.'}</span>
              </div>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            tab = b.dataset.t;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a1-bus-matrix',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Data Marts, Dimensões Conformadas e a Matriz Barramento',
      prose: [
        'Um único {{star|Star Schema}} atende muito bem o time Comercial da Olist. Mas o que acontece no mês seguinte, quando o time de Experiência cria um {{mart|Data Mart}} de Avaliações (<code>fact_review</code>) e o time de Logística cria um {{mart|Data Mart}} de Estoque (<code>fact_inventory</code>)?',
        'Se cada time construir sua própria tabela de clientes com nomes de regiões ou chaves diferentes, a empresa quebra em ilhas isoladas: na reunião da diretoria, não dá para cruzar o faturamento do Sudeste com a nota média de avaliação do Sudeste porque cada área agrupou estados de um jeito.',
        'A cola que transforma vários {{mart|Data Marts}} em um único {{dw|Data Warehouse}} coerente são as {{conf|Dimensões Conformadas}}: tabelas dimensão com <b>exatamente as mesmas chaves, os mesmos atributos e o mesmo significado</b> compartilhadas entre fatos diferentes. O mapa que planeja quais processos compartilham quais dimensões chama-se {{bus_matrix|Matriz Barramento (Bus Matrix)}}.',
      ],
      caderno: '<b>{{conf|Dimensões Conformadas}}</b> (mesmas chaves, atributos e significados entre fatos) + <b>{{bus_matrix|Matriz Barramento}}</b> permitem cruzar métricas de {{mart|Data Marts}} distintos (ex.: faturamento x nota de avaliação por região) sem contradição.',
      visualTitle: 'Matriz Barramento (Bus Matrix) na Olist',
      visualBadge: 'Dimensões Conformadas',
      visualHtml: `
        <div class="v-tbl-wrap">
          <table class="v-tbl">
            <thead>
              <tr>
                <th>{{mart|Data Mart}} (Fato)</th>
                <th>dim_date</th>
                <th>dim_customer</th>
                <th>dim_product</th>
                <th>dim_seller</th>
              </tr>
            </thead>
            <tbody>
              <tr class="hi"><td><b>Vendas (fact_order_item)</b></td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
              <tr><td><b>Avaliações (fact_review)</b></td><td>Sim</td><td>Sim</td><td>-</td><td>Sim</td></tr>
              <tr><td><b>Estoque (fact_inventory)</b></td><td>Sim</td><td>-</td><td>Sim</td><td>Sim</td></tr>
            </tbody>
          </table>
        </div>
        <div class="v-grid2" style="margin-top:8px">
          <div class="v-box ok">
            <span class="v-k">Com {{conf|Dimensões Conformadas}}</span>
            <span class="v-t">Cruzamento garantido</span>
            <span class="v-p">Vendas e Avaliações usam a mesma <code>dim_customer</code> e <code>dim_date</code>: comparar faturamento com nota média por região e mês bate no dígito.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Sem conformidade (cópias locais)</span>
            <span class="v-t">Silos incompatíveis</span>
            <span class="v-p">Cada área cria sua própria definição de região ou calendário fiscal, impedindo cruzar processos diferentes no mesmo gráfico.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-surrogate-key',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Chave Natural vs. Chave Substituta: a colisão real do 30C',
      prose: [
        'Com as dimensões conformadas definidas, surge uma armadilha física muito comum: usar a {{chave_nat|chave natural}} que vem do sistema de origem como chave primária da dimensão. Veja o que aconteceu de verdade no mercado de cartas TCGplayer: a plataforma atribuiu a <b>mesma sigla <code>30C</code></b> a duas coleções diferentes lançadas no mesmo dia (<i>ME: 30th Celebration</i> e <i>ME: 30th Celebration Classic Collection</i>). O mesmo desastre ocorre quando uma empresa integra dois {{erp|ERPs}} diferentes e o código de cliente <code>1042</code> existe nos dois sistemas pertencendo a pessoas distintas.',
        'Olhe o estrago sob o capô quando alguém usa <code>set_code</code> como chave da dimensão: o banco de dados não dispara nenhum erro de SQL, mas <b>funde as duas coleções em um único grupo corrompido</b>, somando o preço das duas juntas como se fossem uma só!',
        'Para blindar o {{dw|Data Warehouse}} contra códigos reciclados, alterados ou colidentes na origem, toda dimensão adota uma {{chave_sub|Chave Substituta (Surrogate Key)}}: um inteiro sequencial gerado exclusivamente pelo próprio {{dw|DW}} (<code>101, 102, 103...</code>). O código natural <code>30C</code> continua na tabela, mas apenas como coluna descritiva de exibição, nunca como identidade do {{join|JOIN}}.',
      ],
      caderno: '<b>{{chave_nat|Chave Natural}}</b> (da origem, como <code>30C</code>) pode repetir, mudar ou colidir entre {{erp|ERPs}}, fundindo entidades sem aviso. <b>{{chave_sub|Chave Substituta (Surrogate Key)}}</b> é um inteiro sequencial criado pelo {{dw|DW}} para isolar a identidade da dimensão.',
      visualTitle: 'Mesmos dados, duas chaves: Natural (30C) vs. Substituta',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'nat';
        function paint() {
          const isNat = mode === 'nat';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${isNat ? 'on' : ''}" data-m="nat">{{chave_nat|Chave Natural}} (PK = set_code)</button>
              <button type="button" class="v-tab ${!isNat ? 'on' : ''}" data-m="sub">{{chave_sub|Chave Substituta}} (PK = set_sk)</button>
            </div>
            <div class="v-tbl-wrap" style="margin-top:8px">
              ${isNat ? `
                <table class="v-tbl">
                  <thead><tr><th>set_code (PK)</th><th>Coleções misturadas</th><th class="num">Total exibido</th></tr></thead>
                  <tbody>
                    <tr class="bad"><td><code>30C</code></td><td>ME: 30th Celebration <b>+</b> Classic Collection (fundidas!)</td><td class="num"><b>Corrompido</b></td></tr>
                  </tbody>
                </table>
              ` : `
                <table class="v-tbl">
                  <thead><tr><th>set_sk (PK)</th><th>set_code (exibição)</th><th>set_name</th></tr></thead>
                  <tbody>
                    <tr class="ok"><td><code>101</code></td><td><code>30C</code></td><td>ME: 30th Celebration</td></tr>
                    <tr class="ok"><td><code>102</code></td><td><code>30C</code></td><td>ME: 30th Celebration Classic Collection</td></tr>
                  </tbody>
                </table>
              `}
            </div>
            <div class="v-grid2" style="margin-top:8px">
              <div class="v-box ${isNat ? 'warn' : 'ok'}">
                <span class="v-k">O que ${isNat ? 'a Chave Natural FAZ' : 'a Chave Substituta FAZ'}</span>
                <span class="v-p">${isNat
                  ? 'Mostra o código que humanos conhecem na tela (como sigla da coleção ou SKU).'
                  : 'Garante unicidade absoluta entre múltiplos {{erp|ERPs}}, acelera {{join|JOIN}}s por inteiro e permite histórico temporal.'}</span>
              </div>
              <div class="v-box ${isNat ? 'bad' : 'hi'}">
                <span class="v-k">O que ${isNat ? 'a Chave Natural NÃO faz' : 'a Chave Substituta NÃO faz'}</span>
                <span class="v-p">${isNat
                  ? 'Não impede reciclagem de código nem suporta duas versões históricas da mesma pessoa na mesma tabela.'
                  : 'Não carrega significado de negócio próprio (ninguém decora <code>set_sk = 101</code>); o código natural continua lá para exibição.'}</span>
              </div>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            mode = b.dataset.m;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a1-scd-historico',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Quando um atributo muda: SCD Tipo 1 vs. SCD Tipo 2',
      prose: [
        'Ter uma {{chave_sub|chave substituta}} inteira destrava um segundo superpoder indispensável em um {{dw|Data Warehouse}}: lidar com atributos que mudam de verdade ao longo dos anos, problema conhecido como {{scd|Dimensões Lentamente Variáveis (SCD)}}.',
        'Acompanhe a cliente Marina (código natural <code>C-88</code>). Em 2024 ela morava em <b>São Paulo (SP)</b> e fez R$ 2.000 em compras. Em setembro de 2025, Marina se mudou para <b>Curitiba (PR)</b> e fez R$ 500 em compras. Como a tabela <code>dim_customer</code> deve registrar essa mudança?',
        'Se você aplicar <b>SCD Tipo 1</b>, você simplesmente dá <code>UPDATE</code> na linha de Marina trocando <code>SP</code> por <code>PR</code>. Isso corrige erros de digitação rápido, mas <b>apaga o passado</b>: no relatório histórico de 2024, os R$ 2.000 comprados em São Paulo passam a aparecer misteriosamente no Paraná! Já com <b>SCD Tipo 2</b>, você fecha a linha antiga (<code>cust_sk = 501</code>, SP, <code>dt_fim = 2025-08-31</code>) e insere uma <b>nova linha</b> com uma nova chave substituta (<code>cust_sk = 942</code>, PR, <code>ativo = Sim</code>). Os pedidos de 2024 continuam apontando para <code>501</code> (SP) e os novos apontam para <code>942</code> (PR). Repare por que o SCD Tipo 2 só funciona graças à {{chave_sub|chave substituta}} do passo anterior: a mesma cliente <code>C-88</code> precisa ter duas chaves primárias diferentes!',
      ],
      caderno: '<b>{{scd|SCD}} Tipo 1:</b> sobrescreve o atributo (ideal para corrigir erro de digitação; <b>NÃO</b> guarda histórico). <b>{{scd|SCD}} Tipo 2:</b> cria nova linha com nova {{chave_sub|chave substituta}}, <code>dt_inicio</code>, <code>dt_fim</code> e <code>ativo</code> (preserva exatamente qual região/categoria valia na data de cada venda).',
      visualTitle: 'Marina se mudou de SP -> PR em set/2025: SCD Tipo 1 vs. Tipo 2',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let scd = 't2';
        function paint() {
          const isT2 = scd === 't2';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${!isT2 ? 'on' : ''}" data-s="t1">{{scd|SCD}} Tipo 1 (Sobrescrever)</button>
              <button type="button" class="v-tab ${isT2 ? 'on' : ''}" data-s="t2">{{scd|SCD}} Tipo 2 (Versionar Histórico)</button>
            </div>
            <div class="v-tbl-wrap" style="margin-top:8px">
              ${!isT2 ? `
                <table class="v-tbl">
                  <thead><tr><th>cust_sk</th><th>cod_nat</th><th>UF</th><th>Vendas 2024 (R$ 2k)</th><th>Vendas 2025 (R$ 500)</th></tr></thead>
                  <tbody>
                    <tr class="warn"><td><code>501</code></td><td><code>C-88</code></td><td><b>PR</b></td><td>Aparece em <b>PR</b> (reescrito!)</td><td>Aparece em <b>PR</b></td></tr>
                  </tbody>
                </table>
              ` : `
                <table class="v-tbl">
                  <thead><tr><th>cust_sk</th><th>cod_nat</th><th>UF</th><th>Vigência</th><th>Ativo</th></tr></thead>
                  <tbody>
                    <tr><td><code>501</code></td><td><code>C-88</code></td><td>SP</td><td>2024-01 a 2025-08</td><td>Não</td></tr>
                    <tr class="ok"><td><code>942</code></td><td><code>C-88</code></td><td>PR</td><td>2025-09 a atual</td><td>Sim</td></tr>
                  </tbody>
                </table>
              `}
            </div>
            <div class="v-grid2" style="margin-top:8px">
              <div class="v-box ${isT2 ? 'ok' : 'warn'}">
                <span class="v-k">O que ${isT2 ? 'o Tipo 2 FAZ' : 'o Tipo 1 FAZ'}</span>
                <span class="v-p">${isT2
                  ? 'Mantém R$ 2.000 de 2024 corretamente em <b>SP</b> (<code>sk=501</code>) e R$ 500 de 2025 em <b>PR</b> (<code>sk=942</code>).'
                  : 'Corrige na hora um erro de cadastro (ex.: nome escrito errado) sem aumentar o número de linhas da dimensão.'}</span>
              </div>
              <div class="v-box ${isT2 ? 'hi' : 'bad'}">
                <span class="v-k">O que ${isT2 ? 'o Tipo 2 NÃO faz' : 'o Tipo 1 NÃO faz'}</span>
                <span class="v-p">${isT2
                  ? 'Não reescreve o passado e não funciona usando <code>cod_nat</code> como PK única (exige {{chave_sub|Surrogate Key}}).'
                  : 'Não preserva histórico: relatórios fechados de 2024 mudam de estado assim que a cliente se muda.'}</span>
              </div>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            scd = b.dataset.s;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a1-aditividade',
      kind: 'split',
      arc: 'Arco 1 · Modelagem Dimensional & Star Schema',
      title: 'Aditividade de fatos: o que pode e o que explode ao somar',
      prose: [
        'Falta apenas uma peça fundamental antes de fecharmos o modelo dimensional: entender quais colunas numéricas da tabela fato podem receber <code>SUM()</code> e em quais direções. Achar que todo número pode ser somado cria os erros mais silenciosos da análise de dados.',
        'Uma métrica {{aditivo|aditiva}} (como <code>receita</code> ou <code>quantidade_vendida</code> em uma fato transacional) pode ser somada em <b>todas</b> as dimensões, inclusive ao longo dos dias e meses. Já uma métrica {{semi_aditivo|semi-aditiva}} (como <code>saldo_estoque</code>, <code>saldo_bancario</code> ou o <code>market_price</code> de cartas em uma {{fato_periodica|foto periódica}}) pode ser somada entre lojas ou cartas <b>na mesma data</b>, mas <b>nunca ao longo do tempo</b>. Pense fisicamente: se 10 caixas de um remédio ficaram paradas na prateleira nos dias 1, 2 e 3, somar o estoque dos 3 dias devolve <b>30 caixas</b> que nunca existiram! No TCGplayer, somar todas as cartas em 07/11/2026 dá <b>US$ 18.989,68</b> (real), mas somar as 5 datas de captura juntas explode para <b>US$ 51.967,84</b>.',
        'Por fim, uma métrica {{nao_aditivo|não-aditiva}} (como <code>margem_%</code> ou <code>ticket_medio</code>) não pode ser somada em <b>nenhuma</b> dimensão e tampouco agregada por “média de médias”. Veja com números reais: se a Loja A vendeu 1 item a R$ 100 e a Loja B vendeu 99 itens a R$ 10, tirar a média das duas médias dá <b>R$ 55,00</b>, quando o preço médio verdadeiro da rede é <b>R$ 10,90</b>! Guarde sempre o numerador e o denominador na fato e recalcule a razão no nível final.',
      ],
      caderno: '<b>{{aditivo|Aditivo}}:</b> soma em tudo (<code>receita</code>, <code>qtd</code>). <b>{{semi_aditivo|Semi-aditivo}}:</b> soma entre lojas/itens na mesma data, mas <b>NUNCA no tempo</b> (<code>estoque</code>, <code>saldo</code>, <code>market_price</code>). <b>{{nao_aditivo|Não-aditivo}}:</b> razões e percentuais (<code>margem_%</code>, <code>ticket_medio</code>) nunca se somam nem fazem média de médias: guarde numerador e denominador.',
      visualTitle: 'As 3 classes de aditividade sob o capô',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let view = 'sem';
        function paint() {
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${view === 'sem' ? 'on' : ''}" data-v="sem">Mapa das 3 Classes</button>
              <button type="button" class="v-tab ${view === 'stock' ? 'on' : ''}" data-v="stock">Explosão Semi-Aditiva</button>
              <button type="button" class="v-tab ${view === 'avg' ? 'on' : ''}" data-v="avg">Erro: Média de Médias</button>
            </div>
            ${view === 'sem' ? `
              <div class="v-tbl-wrap" style="margin-top:8px">
                <table class="v-tbl">
                  <thead><tr><th>Classe</th><th>Lojas / Itens</th><th>Tempo</th><th>Regra prática</th></tr></thead>
                  <tbody>
                    <tr class="ok"><td><b>{{aditivo|Aditiva}}</b></td><td>Pode somar</td><td>Pode somar</td><td><code>receita</code>, <code>frete</code>, <code>qtd_vendida</code></td></tr>
                    <tr class="hi"><td><b>{{semi_aditivo|Semi-aditiva}}</b></td><td>Pode somar</td><td><b>Proibido</b></td><td><code>estoque</code>, <code>saldo</code>, <code>market_price</code> (fixe 1 data ou faça média)</td></tr>
                    <tr class="bad"><td><b>{{nao_aditivo|Não-aditiva}}</b></td><td><b>Proibido</b></td><td><b>Proibido</b></td><td><code>margem_%</code>, <code>ticket_medio</code> (recalcule $\\sum \\text{num}/\\sum \\text{den}$)</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="v-box warn" style="margin-top:6px">
                <span class="v-k">Caso especial · {{cont_distinta|Contagem Distinta}}</span>
                <span class="v-p">Em geral <b>não é aditiva</b> entre categorias (um mesmo pedido pode conter itens de Beleza e Casa). Só soma sem duplicar entre grupos disjuntos (cada pedido tem 1 cliente e 1 data).</span>
              </div>
            ` : view === 'stock' ? `
              <div class="v-tbl-wrap" style="margin-top:8px">
                <table class="v-tbl">
                  <thead><tr><th>Dia (Estoque parado)</th><th class="num">Saldo real</th><th>O que SUM() no tempo faz</th></tr></thead>
                  <tbody>
                    <tr><td>Dia 01</td><td class="num">10 caixas</td><td>Conta as 10 caixas (1ª vez)</td></tr>
                    <tr><td>Dia 02</td><td class="num">10 caixas</td><td>Conta as mesmas 10 (2ª vez)</td></tr>
                    <tr><td>Dia 03</td><td class="num">10 caixas</td><td>Conta as mesmas 10 (3ª vez)</td></tr>
                    <tr class="bad"><td><b>SUM(saldo) 3 dias</b></td><td class="num"><b>30 caixas!</b></td><td>Triplicou o mesmo estoque físico</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="v-grid2" style="margin-top:8px">
                <div class="v-box ok">
                  <span class="v-k">TCGplayer · 1 data (07/11)</span>
                  <span class="v-t">US$ 18.989,68</span>
                  <span class="v-p">Soma entre cartas na mesma data: custo real de comprar 1 cópia de cada.</span>
                </div>
                <div class="v-box bad">
                  <span class="v-k">Erro · Somando 5 datas</span>
                  <span class="v-t">US$ 51.967,84</span>
                  <span class="v-p">Soma as mesmas cartas até 5 vezes ao longo do ano.</span>
                </div>
              </div>
            ` : `
              <div class="v-tbl-wrap" style="margin-top:8px">
                <table class="v-tbl">
                  <thead><tr><th>Loja</th><th class="num">Itens</th><th class="num">Receita</th><th class="num">Preço Médio</th></tr></thead>
                  <tbody>
                    <tr><td><b>Loja A</b></td><td class="num">1</td><td class="num">R$ 100</td><td class="num">R$ 100,00</td></tr>
                    <tr><td><b>Loja B</b></td><td class="num">99</td><td class="num">R$ 990</td><td class="num">R$ 10,00</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="v-grid2" style="margin-top:8px">
                <div class="v-box bad">
                  <span class="v-k">Errado · Média das médias</span>
                  <span class="v-t">R$ $(100 + 10)/2 = 55{,}00$</span>
                  <span class="v-p">Dá peso igual para 1 item e 99 itens, errando por mais de 5x!</span>
                </div>
                <div class="v-box ok">
                  <span class="v-k">Correto · Recalcular da fato</span>
                  <span class="v-t">R$ $(100 + 990)/100 = 10{,}90$</span>
                  <span class="v-p">Sempre guarde <code>receita</code> e <code>qtd</code> na fato e divida só no nível final.</span>
                </div>
              </div>
            `}
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            view = b.dataset.v;
            paint();
          }));
        }
        paint();
      },
    },

    /* ── SIMULADO ARCO 1 (Q5) ── */
    {
      id: 'dr-1-star-grao',
      kind: 'mc',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Grão, Star Schema e Contagem Distinta',
      examTag: 'Q5 · Modelagem Dimensional & Star Schema',
      stem: 'Uma rede de varejo online construiu um {{mart|Data Mart}} Comercial em {{star|Esquema Estrela}} formado pela tabela fato <code>fact_venda_item</code> e pelas dimensões <code>dim_tempo</code> (<code>ano -> trimestre -> mês -> dia</code>), <code>dim_cliente</code> (<code>região -> estado -> cidade</code>), <code>dim_produto</code> e <code>dim_vendedor</code>. O {{grao|grão}} declarado de <code>fact_venda_item</code> é <b>1 linha por item vendido dentro de um pedido</b> (<code>148.500</code> linhas correspondendo a <code>120.000</code> pedidos distintos), com colunas <code>order_id</code>, <code>item_seq</code>, chaves estrangeiras, <code>order_status</code>, <code>valor_item</code> e <code>valor_frete</code>. Um analista precisa calcular a <b>quantidade de pedidos entregues por região do cliente em cada mês</b>. Qual decisão técnica está correta?',
      opts: [
        'Executar <code>COUNT(*)</code> diretamente sobre <code>fact_venda_item</code> agrupando por mês e região, pois cada linha da tabela fato já corresponde a um pedido único entregue.',
        'Filtrar <code>order_status = \'delivered\'</code> e aplicar {{cont_distinta|COUNT(DISTINCT order_id)}}, porque o {{grao|grão}} é de item (e <code>COUNT(*)</code> inflaria o total); somar esses totais entre regiões e meses é válido apenas porque cada pedido pertence a um único cliente e a uma única data.',
        'Refatorar <code>dim_cliente</code> em três tabelas separadas (<code>dim_cidade</code>, <code>dim_estado</code> e <code>dim_regiao</code>), pois manter a hierarquia na mesma tabela viola o {{star|Esquema Estrela}} e aumenta o número de {{join|JOIN}}s.',
        'Evitar aplicar <code>SUM(valor_item)</code> ao longo dos meses para o faturamento total, visto que o valor de venda de um item em uma {{fato_trans|fato transacional}} é uma métrica {{semi_aditivo|semi-aditiva}}.',
        'Caso a empresa lance um segundo {{mart|Data Mart}} de Logística e Devoluções, criar uma cópia independente de <code>dim_cliente</code> com chaves e nomes de regiões próprios para desacoplar os dois times.',
      ],
      ans: 1,
      exp: `
        <p><b>B está correta.</b> Quando o {{grao|grão}} da tabela fato é <b>item de pedido</b>, rodar <code>COUNT(*)</code> conta itens (148.500), não pedidos (120.000). Filtrar entregues e aplicar {{cont_distinta|COUNT(DISTINCT order_id)}} resolve a contagem, e a soma entre regiões e meses permanece segura porque cada pedido tem exatamente 1 cliente e 1 data de compra.</p>
        <ul>
          <li><b>Por que A falha:</b> ignora o {{grao|grão}} da tabela fato e superestima as vendas sempre que um carrinho tem mais de um item.</li>
          <li><b>Por que C falha:</b> é o oposto exato. Manter cidade, estado e região juntos em <code>dim_cliente</code> é justamente a desnormalização deliberada do {{star|Star Schema}} (1 {{join|JOIN}}); fragmentar em três tabelas seria {{snowflake|Snowflake}}.</li>
          <li><b>Por que D falha:</b> em uma {{fato_trans|fato transacional}}, <code>valor_item</code> é uma métrica {{aditivo|aditiva}} e pode ser somada livremente no tempo.</li>
          <li><b>Por que E falha:</b> duplicar dimensões com chaves e nomes diferentes viola as {{conf|Dimensões Conformadas}} e impede cruzar vendas e devoluções com consistência.</li>
        </ul>
      `,
      caderno: 'Se a fato tem grão de <b>item</b>, nunca use <code>COUNT(*)</code> para contar pedidos: use {{cont_distinta|COUNT(DISTINCT order_id)}}. E lembre: desnormalizar a hierarquia dentro da dimensão é característica do {{star|Star Schema}} (1 {{join|JOIN}}), não um defeito.',
    },

    {
      id: 'dr-2-semi-aditivo-tf',
      kind: 'tf',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Verdadeiro ou Falso (Aditividade em Foto Periódica)',
      examTag: 'Q5 · Aditividade de Fatos',
      stem: 'Julgue a afirmação a seguir como Verdadeira ou Falsa: <i>“Em uma {{fato_periodica|tabela fato de foto periódica}} que registra diariamente o saldo de estoque disponível (<code>qtd_estoque</code>) de cada produto em cada filial, somar <code>qtd_estoque</code> entre todas as filiais no dia 30/11 gera um total válido do estoque da rede, e somar <code>qtd_estoque</code> da filial Centro ao longo dos 30 dias de novembro gera o estoque total disponível daquela filial no mês.”</i>',
      ans: 1,
      exp: `
        <p><b>Falso.</b> A primeira metade da frase está certa, mas a segunda metade comete a clássica violação de uma métrica {{semi_aditivo|semi-aditiva}}:</p>
        <ul>
          <li><b>Entre filiais na mesma data (válido):</b> somar o estoque de todas as lojas no dia 30/11 representa de fato quantas unidades físicas a rede possuía naquela data.</li>
          <li><b>Ao longo dos 30 dias (inválido):</b> se uma mesma unidade ficou parada na prateleira durante os 30 dias de novembro, somar <code>qtd_estoque</code> ao longo do tempo faz parecer que a loja tinha 30 unidades. Para resumir um mês de estoque, usa-se o saldo do último dia ou a média diária, nunca a soma temporal.</li>
        </ul>
      `,
    },

    {
      id: 'dr-3-surrogate-scd-ar',
      kind: 'ar',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Chave Substituta e Dimensões Lentamente Variáveis',
      examTag: 'Q5 · Surrogate Key & SCD',
      stem: 'Analise as duas asserções a seguir sobre chaves em tabelas dimensão e histórico de atributos, bem como a relação proposta entre elas:',
      p1: 'Em um {{star|Esquema Estrela}}, a chave primária de uma tabela dimensão deve ser uma {{chave_sub|chave substituta}} inteira controlada pelo {{dw|Data Warehouse}}, mantendo a {{chave_nat|chave natural}} da origem apenas como atributo descritivo.',
      p2: 'A {{chave_sub|chave substituta}} protege o modelo contra códigos naturais reciclados ou colidentes vindos de diferentes {{erp|ERPs}} (como duas coleções distintas compartilhando a sigla <code>30C</code>) e permite implementar {{scd|SCD Tipo 2}}, no qual a mesma entidade natural ganha múltiplas versões históricas com chaves distintas.',
      ans: 0,
      exp: `
        <p><b>A está correta: as asserções I e II são verdadeiras, e II justifica corretamente I.</b></p>
        <ul>
          <li><b>Asserção I (Verdadeira):</b> boas práticas de {{modelagem|modelagem dimensional}} recomendam isolar o {{dw|DW}} dos identificadores transacionais por meio de uma {{chave_sub|surrogate key}} inteira sequencial.</li>
          <li><b>Asserção II (Verdadeira e justificativa direta):</b> ela explica exatamente os dois motivos estruturais dessa escolha: (1) blindagem contra colisões e mudanças de {{chave_nat|chaves naturais}} entre fontes, e (2) viabilização do {{scd|SCD Tipo 2}}, que precisa guardar várias linhas com datas de vigência diferentes para o mesmo código natural (algo impossível se a chave natural fosse a PK única da tabela).</li>
        </ul>
      `,
      caderno: '<b>{{chave_sub|Surrogate Key}}</b> resolve dois problemas ao mesmo tempo: blinda contra colisão/reciclagem de {{chave_nat|chaves naturais}} (como <code>30C</code>) e viabiliza <b>{{scd|SCD Tipo 2}}</b> (múltiplas linhas históricas para a mesma entidade natural).',
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 2 · CUBO OLAP & AS 5 OPERAÇÕES CLÁSSICAS
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a2-abertura-cubo',
      kind: 'editorial',
      arc: 'Arco 2 · Cubo OLAP & As 5 Operações Clássicas',
      arcBanner: 'Arco 2 · Cubo OLAP & As 5 Operações Clássicas',
      title: 'Do Star Schema ao Cubo OLAP: a visão multidimensional',
      heading: 'Como um Star Schema se transforma em um Cubo OLAP?',
      prose: [
        'No Arco 1 você estruturou um {{star|Star Schema}} confiável, com grão validado, chaves substitutas e aditividade respeitada. Agora imagine que a equipe de negócios quer girar esses números em tempo real: ver preços por coleção, depois agrupar por raridade, depois isolar uma única coleção e comparar acabamentos lado a lado sem esperar varreduras repetidas a cada clique.',
        'É para responder a essa exploração interativa que existe o {{cubo|Cubo OLAP}}. Pense em um cubo mágico transparente sobre a mesa: cada <b>eixo</b> representa uma {{dimensao|dimensão}} (Coleção na largura, Raridade na altura e Variante na profundidade), e cada <b>célula interna</b> guarda as métricas resumidas daquela combinação exata. O diferencial do cubo é que ele também guarda pré-calculadas <b>as bordas, as faces e o total geral</b>. Com $n$ dimensões independentes, existem $2^n$ combinações de níveis (para 3 dimensões, $2^3 = 8$ níveis; no TCGplayer, apenas <b>524 células</b> resumem todas as <b>5.951 linhas</b> da fato, sempre fixando a data porque o preço é {{semi_aditivo|semi-aditivo}}).',
        'Fisicamente, um cubo pode ser implementado de três modos: {{molap|MOLAP}} (matriz multidimensional dedicada, ultrarrápida porém menos elástica para grandes volumes esparsos), {{rolap|ROLAP}} (tabelas sumarizadas dentro de um {{dw|DW}} relacional/colunar como ClickHouse ou DuckDB, padrão moderno de larga escala) ou {{holap|HOLAP}} (híbrido que mantém detalhes em {{rolap|ROLAP}} e resumos quentes em {{molap|MOLAP}}).',
      ],
      visualTitle: 'Cubo 3D e o que MOLAP, ROLAP e HOLAP fazem (e não fazem)',
      visualBadge: '2^n níveis',
      visualHtml: `
        <div class="v-grid2" style="align-items:center">
          <div>
            <svg viewBox="0 0 320 215" width="100%" role="img" aria-label="Cubo OLAP tridimensional">
              <polygon points="105,34 225,34 265,64 145,64" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.6"/>
              <rect x="105" y="64" width="120" height="105" fill="var(--card)" stroke="var(--mat)" stroke-width="1.6"/>
              <polygon points="225,64 265,34 265,139 225,169" fill="var(--surface)" stroke="var(--mat)" stroke-width="1.6"/>
              <line x1="145" y1="64" x2="145" y2="169" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="185" y1="64" x2="185" y2="169" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="105" y1="99" x2="225" y2="99" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="105" y1="134" x2="225" y2="134" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="145" y1="34" x2="185" y2="64" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="185" y1="34" x2="225" y2="64" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="125" y1="49" x2="245" y2="49" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="225" y1="99" x2="265" y2="69" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="225" y1="134" x2="265" y2="104" stroke="var(--mat-line)" stroke-width="1"/>
              <line x1="245" y1="49" x2="245" y2="154" stroke="var(--mat-line)" stroke-width="1"/>
              <rect x="145" y="99" width="40" height="35" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.8"/>
              <text x="165" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ok)" font-family="var(--mono)">$145</text>
              <text x="165" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Eixo X · Coleção (Set)</text>
              <text x="52" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Eixo Y</text>
              <text x="52" y="133" text-anchor="middle" font-size="10.5" fill="var(--muted)">Raridade</text>
              <text x="275" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Eixo Z</text>
              <text x="275" y="178" text-anchor="middle" font-size="10" fill="var(--muted)">Variante</text>
              <text x="185" y="20" text-anchor="middle" font-size="10" font-weight="600" fill="var(--mat)" font-family="var(--mono)">Data fixa: 07/11/2026</text>
            </svg>
          </div>
          <div class="v-flow">
            <div class="v-box">
              <span class="v-k">{{molap|MOLAP}} · Matriz dedicada</span>
              <span class="v-p"><b>Faz:</b> leitura ultrarrápida em matriz pré-calculada.<br><b>Não faz:</b> não escala bem para bilhões de linhas ou cubos esparsos.</span>
            </div>
            <div class="v-box ok">
              <span class="v-k">{{rolap|ROLAP}} · Relacional / Colunar (Padrão atual)</span>
              <span class="v-p"><b>Faz:</b> usa tabelas no {{dw|DW}} (ClickHouse, DuckDB, BigQuery) sem limite rígido de volume.<br><b>Não faz:</b> não exige servidor proprietário de matriz à parte.</span>
            </div>
            <div class="v-box hi">
              <span class="v-k">{{holap|HOLAP}} · Híbrido</span>
              <span class="v-p"><b>Faz:</b> une detalhe em {{rolap|ROLAP}} com agregados quentes em {{molap|MOLAP}}.<br><b>Trade-off:</b> maior complexidade operacional de manter dois motores.</span>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'a2-rollup-drilldown',
      kind: 'split',
      arc: 'Arco 2 · Cubo OLAP & As 5 Operações Clássicas',
      title: 'Movimento vertical nas hierarquias: Roll-up vs. Drill-down',
      prose: [
        'Toda exploração em um {{cubo|Cubo OLAP}} combina <b>cinco operações clássicas</b>. Vamos dividi-las em dois grupos para enxergar exatamente o que cada uma muda nos dados. O primeiro grupo caminha <b>na vertical pelas {{hierarquia|hierarquias}}</b>, alterando o nível de detalhe (a granularidade) do que aparece na tela.',
        'O {{rollup_op|Roll-up}} <b>sobe</b> na hierarquia ou remove uma dimensão (por exemplo, de Dia para Mês e Ano, de Loja para Região, ou de Carta individual para Raridade). Fisicamente, o cubo encolhe para menos células e entrega uma visão macro executiva. O que ele <b>não</b> faz é filtrar uma fatia específica ou girar eixos.',
        'O {{drilldown|Drill-down}} é o movimento oposto: <b>desce</b> na hierarquia (de Raridade para Cartas individuais, ou de Trimestre para Mês), expandindo o número de células para investigar o que causou uma anomalia. Repare no limite físico que conecta de volta ao Arco 1: o {{drilldown|Drill-down}} só consegue descer até o {{grao|grão}} da tabela fato, e <b>não</b> consegue inventar detalhe que foi descartado na modelagem. Teste ambos no cubo TCGplayer ao lado.',
      ],
      caderno: '<b>{{rollup_op|Roll-up}}:</b> sobe na {{hierarquia|hierarquia}} ou remove dimensão -> menos células, visão macro. <b>{{drilldown|Drill-down}}:</b> desce na hierarquia -> mais células, visão micro (limitado ao {{grao|grão}} da fato).',
      visualTitle: 'Movimento vertical no cubo TCGplayer (07/11/2026)',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let op = 'rollup';
        function paint() {
          const isUp = op === 'rollup';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${isUp ? 'on' : ''}" data-o="rollup">1. {{rollup_op|Roll-up}} (Subir / Macro)</button>
              <button type="button" class="v-tab ${!isUp ? 'on' : ''}" data-o="drill">2. {{drilldown|Drill-down}} (Descer / Micro)</button>
            </div>
            <div class="v-grid2" style="margin-top:8px;align-items:center">
              <div>
                ${isUp ? `
                  <svg viewBox="0 0 250 108" width="100%" role="img" aria-label="Movimento Roll-up">
                    <rect x="12" y="52" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--hair-2)"/>
                    <line x1="41" y1="52" x2="41" y2="96" stroke="var(--hair)"/>
                    <line x1="70" y1="52" x2="70" y2="96" stroke="var(--hair)"/>
                    <line x1="12" y1="74" x2="100" y2="74" stroke="var(--hair)"/>
                    <text x="56" y="106" text-anchor="middle" font-size="9.5" fill="var(--muted)">524 células</text>
                    <path d="M110 72 L142 50" stroke="var(--mat)" stroke-width="2.4" fill="none"/>
                    <polygon points="146,47 136,48 141,56" fill="var(--mat)"/>
                    <rect x="154" y="20" width="84" height="44" rx="8" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.8"/>
                    <text x="196" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--mat)">Raridade</text>
                    <text x="196" y="55" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">13 grupos</text>
                  </svg>
                ` : `
                  <svg viewBox="0 0 250 108" width="100%" role="img" aria-label="Movimento Drill-down">
                    <rect x="14" y="20" width="82" height="42" rx="8" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.8"/>
                    <text x="55" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--mat)">SIR (Média)</text>
                    <text x="55" y="52" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">US$ 76,32</text>
                    <path d="M106 44 L138 66" stroke="var(--ok)" stroke-width="2.4" fill="none"/>
                    <polygon points="142,69 137,60 132,68" fill="var(--ok)"/>
                    <rect x="150" y="40" width="88" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
                    <line x1="179" y1="40" x2="179" y2="92" stroke="var(--ok)" stroke-opacity=".35"/>
                    <line x1="208" y1="40" x2="208" y2="92" stroke="var(--ok)" stroke-opacity=".35"/>
                    <line x1="150" y1="66" x2="238" y2="66" stroke="var(--ok)" stroke-opacity=".35"/>
                    <text x="194" y="104" text-anchor="middle" font-size="9.5" fill="var(--ok)">Cartas individuais</text>
                  </svg>
                `}
              </div>
              <div class="v-box ${isUp ? 'hi' : 'ok'}">
                <span class="v-k">${isUp ? 'O que Roll-up faz / não faz' : 'O que Drill-down faz / não faz'}</span>
                <span class="v-p">${isUp
                  ? '<b>Faz:</b> consolida Carta -> Raridade (menos células, visão macro).<br><b>Não faz:</b> não isola 1 coleção nem gira linhas/colunas.'
                  : '<b>Faz:</b> abre Special Illustration Rare nas cartas que puxam o preço.<br><b>Não faz:</b> não desce abaixo do {{grao|grão}} da tabela fato.'}</span>
              </div>
            </div>
            <div class="v-tbl-wrap" style="margin-top:6px">
              <table class="v-tbl">
                ${isUp ? `
                  <thead><tr><th>Raridade (Consolidado)</th><th class="num">Média</th><th class="num">Máximo</th></tr></thead>
                  <tbody>
                    <tr class="hi"><td><b>RGB Rare</b></td><td class="num">US$ 3.973,48</td><td class="num">US$ 4.395,00</td></tr>
                    <tr><td><b>Special Illustration Rare</b></td><td class="num">US$ 76,32</td><td class="num">US$ 614,27</td></tr>
                    <tr><td><b>Common</b></td><td class="num">US$ 0,20</td><td class="num">US$ 1,45</td></tr>
                  </tbody>
                ` : `
                  <thead><tr><th>Carta (dentro de SIR)</th><th>Variante</th><th class="num">Preço (07/11)</th></tr></thead>
                  <tbody>
                    <tr class="ok"><td><b>Mega Gengar ex</b></td><td>Holofoil</td><td class="num">US$ 614,27</td></tr>
                    <tr class="ok"><td><b>Pikachu ex 276/217</b></td><td>Holofoil</td><td class="num">US$ 571,17</td></tr>
                    <tr><td><b>Mega Dragonite ex</b></td><td>Holofoil</td><td class="num">US$ 402,35</td></tr>
                  </tbody>
                `}
              </table>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            op = b.dataset.o;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a2-slice-dice-pivot',
      kind: 'split',
      arc: 'Arco 2 · Cubo OLAP & As 5 Operações Clássicas',
      title: 'Cortando e girando o cubo: Slice vs. Dice vs. Pivot',
      prose: [
        'O segundo grupo de operações {{olap|OLAP}} não sobe nem desce hierarquias: ele <b>corta</b> ou <b>gira</b> o cubo. É justamente a fronteira entre {{slice|Slice}}, {{dice|Dice}} e {{pivot|Pivot}} que costuma gerar confusão quando analisamos uma tabela de negócios.',
        'O {{slice|Slice}} passa uma lâmina reta no cubo fixando <b>exatamente 1 único valor de 1 única dimensão</b> (por exemplo, <code>Coleção = Ascended Heroes</code> ou <code>Ano = 2025</code>). Como aquela dimensão ficou constante em um único membro, ela sai da cena e a dimensionalidade cai em um (um cubo 3D vira uma fatia plana 2D). Já o {{dice|Dice}} aplica filtros em <b>múltiplos valores de 2 ou mais dimensões simultaneamente</b> (como 4 raridades cruzadas com 3 variantes, ou <code>Região IN (SP, RJ) AND Categoria IN (Eletrônicos, Casa)</code>), recortando um <b>subcubo menor</b> que <b>mantém todas as dimensões</b>.',
        'Por último, o {{pivot|Pivot}} apenas <b>rotaciona os eixos</b>, trocando linhas por colunas para facilitar comparações lado a lado (por exemplo, colocar Coleções nas linhas e Meses nas colunas). Guarde bem o que o {{pivot|Pivot}} <b>NÃO</b> faz: ele nunca filtra registros e nunca altera a granularidade. E um alerta analítico valioso ao girar séries temporais no Pivot: na aba 5 ao lado, note que <i>ME: 30th Celebration</i> saltou 9x de setembro para novembro não por valorização real, mas por <b>aumento de cobertura</b> (as 3 cartas raras da pré-venda só entraram depois). Valorização real sempre compara a mesma carta e variante entre datas.',
      ],
      caderno: '<b>{{slice|Slice}}:</b> fixa <b>1 valor de 1 dimensão</b> (3D -> 2D). <b>{{dice|Dice}}:</b> filtra <b>múltiplos valores em 2+ dimensões</b> (mantém as dimensões num subcubo). <b>{{pivot|Pivot}}:</b> só gira linhas e colunas, <b>NUNCA</b> filtra nem altera granularidade.',
      visualTitle: 'Slice vs. Dice vs. Pivot no cubo TCGplayer',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let tab = 'slice';
        function paint() {
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${tab === 'slice' ? 'on' : ''}" data-t="slice">3. {{slice|Slice}} (Fatiar)</button>
              <button type="button" class="v-tab ${tab === 'dice' ? 'on' : ''}" data-t="dice">4. {{dice|Dice}} (Subcubo)</button>
              <button type="button" class="v-tab ${tab === 'pivot' ? 'on' : ''}" data-t="pivot">5. {{pivot|Pivot}} (Girar)</button>
            </div>
            ${tab === 'slice' ? `
              <div class="v-grid2" style="margin-top:8px;align-items:center">
                <svg viewBox="0 0 250 104" width="100%" role="img" aria-label="Movimento Slice">
                  <rect x="18" y="20" width="80" height="66" fill="var(--surface)" stroke="var(--hair-2)"/>
                  <rect x="44" y="20" width="22" height="66" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="2"/>
                  <path d="M108 53 L142 53" stroke="var(--mat)" stroke-width="2.2" fill="none"/>
                  <polygon points="146,53 137,48 137,58" fill="var(--mat)"/>
                  <rect x="156" y="20" width="76" height="66" rx="6" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.8"/>
                  <text x="194" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--mat)">Fatia 2D</text>
                  <text x="194" y="65" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">Set = ASC</text>
                </svg>
                <div class="v-box hi">
                  <span class="v-k">3D -> 2D · 1 valor em 1 dimensão</span>
                  <span class="v-p"><b>Faz:</b> fixa <code>Set = Ascended Heroes</code>, removendo 1 dimensão.<br><b>Não faz:</b> não seleciona múltiplos valores em 2+ dimensões.</span>
                </div>
              </div>
              <div class="v-tbl-wrap" style="margin-top:6px">
                <table class="v-tbl">
                  <thead><tr><th>Top Cartas (Set = ASC fixo)</th><th>Raridade</th><th class="num">Preço</th></tr></thead>
                  <tbody>
                    <tr class="hi"><td><b>Mega Gengar ex</b></td><td>SIR</td><td class="num">US$ 614,27</td></tr>
                    <tr><td><b>Pikachu ex 276/217</b></td><td>SIR</td><td class="num">US$ 571,17</td></tr>
                    <tr><td><b>Mega Dragonite ex</b></td><td>SIR</td><td class="num">US$ 402,35</td></tr>
                  </tbody>
                </table>
              </div>
            ` : tab === 'dice' ? `
              <div class="v-grid2" style="margin-top:8px;align-items:center">
                <svg viewBox="0 0 250 104" width="100%" role="img" aria-label="Movimento Dice">
                  <rect x="18" y="18" width="80" height="70" fill="var(--surface)" stroke="var(--hair-2)"/>
                  <rect x="18" y="48" width="46" height="40" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>
                  <path d="M108 53 L142 53" stroke="var(--warn)" stroke-width="2.2" fill="none"/>
                  <polygon points="146,53 137,48 137,58" fill="var(--warn)"/>
                  <rect x="158" y="30" width="68" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>
                  <text x="192" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warn)">Subcubo</text>
                  <text x="192" y="65" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">4 rar. x 3 var.</text>
                </svg>
                <div class="v-box warn">
                  <span class="v-k">Subcubo · 2+ dimensões filtradas</span>
                  <span class="v-p"><b>Faz:</b> filtra 4 raridades E 3 variantes mantendo todas as dimensões.<br><b>Não faz:</b> não colapsa a dimensionalidade como o Slice.</span>
                </div>
              </div>
              <div class="v-tbl-wrap" style="margin-top:6px">
                <table class="v-tbl">
                  <thead><tr><th>Raridade (4 filtros)</th><th class="num">Normal</th><th class="num">Rev. Holo</th><th class="num">Holofoil</th></tr></thead>
                  <tbody>
                    <tr><td><b>Common</b></td><td class="num">US$ 0,14</td><td class="num">US$ 0,25</td><td class="num">-</td></tr>
                    <tr><td><b>Uncommon</b></td><td class="num">US$ 0,19</td><td class="num">US$ 0,32</td><td class="num">-</td></tr>
                    <tr class="hi"><td><b>Rare</b></td><td class="num">US$ 0,41</td><td class="num">US$ 0,68</td><td class="num">US$ 0,55</td></tr>
                    <tr><td><b>Double Rare</b></td><td class="num">-</td><td class="num">-</td><td class="num">US$ 1,82</td></tr>
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="v-grid2" style="margin-top:8px;align-items:center">
                <svg viewBox="0 0 250 104" width="100%" role="img" aria-label="Movimento Pivot">
                  <rect x="14" y="24" width="80" height="56" rx="6" fill="var(--surface)" stroke="var(--hair-2)"/>
                  <text x="54" y="47" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">Linhas: Mês</text>
                  <text x="54" y="63" text-anchor="middle" font-size="9.5" fill="var(--muted)">Cols: Set</text>
                  <path d="M104 44 Q124 24 144 44" stroke="var(--mat)" stroke-width="2" fill="none"/>
                  <polygon points="146,47 145,38 138,43" fill="var(--mat)"/>
                  <rect x="154" y="24" width="80" height="56" rx="6" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.8"/>
                  <text x="194" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--mat)">Linhas: Set</text>
                  <text x="194" y="63" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">Cols: Mês</text>
                </svg>
                <div class="v-box hi">
                  <span class="v-k">Rotação visual · Zero filtro</span>
                  <span class="v-p"><b>Faz:</b> troca linhas por colunas para comparação imediata.<br><b>Não faz:</b> não remove dados nem muda a granularidade.</span>
                </div>
              </div>
              <div class="v-tbl-wrap" style="margin-top:6px">
                <table class="v-tbl">
                  <thead><tr><th>Coleção x Mês (Pivot)</th><th class="num">2026-09</th><th class="num">2026-11</th></tr></thead>
                  <tbody>
                    <tr><td><b>Ascended Heroes</b></td><td class="num">US$ 5.120,40</td><td class="num">US$ 4.890,15</td></tr>
                    <tr class="bad"><td><b>30th Celebration *</b></td><td class="num">US$ 1.349,93</td><td class="num">US$ 12.403,41</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="v-box warn" style="margin-top:6px">
                <span class="v-p"><b>Cobertura ≠ valorização (*):</b> 30th Celebration não subiu 9x; entraram 3 cartas raras depois da pré-venda. Valorização real compara a <b>mesma carta e variante</b> (Pikachu ex 276/217: +18,9%, de US$ 480,58 para US$ 571,17).</span>
              </div>
            `}
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            tab = b.dataset.t;
            paint();
          }));
        }
        paint();
      },
    },

    {
      id: 'a2-cube-rollup',
      kind: 'split',
      arc: 'Arco 2 · Cubo OLAP & As 5 Operações Clássicas',
      title: 'GROUP BY CUBE vs. ROLLUP e o papel do grouping_id',
      prose: [
        'Como um banco {{rolap|ROLAP}} calcula todas essas bordas e subtotais de uma vez sem precisar escrever oito consultas SQL e colá-las com <code>UNION ALL</code>? O SQL analítico oferece duas extensões de agrupamento feitas para casos bem diferentes: <b><code>GROUP BY CUBE</code></b> e <b><code>GROUP BY ROLLUP</code></b>.',
        '<b><code>CUBE(a, b, c)</code></b> serve para dimensões <b>independentes</b> entre si (como <code>coleção</code>, <code>raridade</code> e <code>variante</code>), gerando todas as $2^n$ combinações possíveis (para 3 colunas, 8 níveis). Já <b><code>ROLLUP(a, b, c)</code></b> serve para uma {{hierarquia|hierarquia}} aninhada como calendário (<code>ano, trimestre, mês</code>) ou geografia (<code>região, estado, cidade</code>), gerando apenas os $n+1$ degraus da esquerda para a direita. O que <code>ROLLUP</code> <b>não</b> faz é gerar cruzamentos absurdos como “todos os meses de março de 2016 a 2026 somados sem separar o ano”, erro que <code>CUBE</code> cometeria se aplicado sobre calendário.',
        'Nas linhas de subtotal, a coluna agregada vira <code>NULL</code>. Como saber se um <code>NULL</code> em <code>rarity</code> significa “subtotal de todas as raridades” ou uma carta cadastrada sem raridade na origem? O {{grouping_id|grouping_id}} resolve isso usando 1 bit por dimensão: <code>0</code> significa coluna detalhada e <code>1</code> significa coluna agregada em subtotal.',
      ],
      caderno: '<b><code>CUBE(a,b,c)</code>:</b> gera $2^n$ níveis para dimensões <b>independentes</b>. <b><code>ROLLUP(a,b,c)</code>:</b> gera $n+1$ degraus da esquerda para a direita para <b>{{hierarquia|hierarquias}}</b> (evita misturar meses de anos distintos). <b>{{grouping_id|grouping_id}}</b> distingue <code>NULL</code> de subtotal (bit 1) de <code>NULL</code> real da fonte (bit 0).',
      visualTitle: 'CUBE vs. ROLLUP e a máscara grouping_id',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'compare';
        function paint() {
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${mode === 'compare' ? 'on' : ''}" data-m="compare">CUBE vs. ROLLUP</button>
              <button type="button" class="v-tab ${mode === 'gid' ? 'on' : ''}" data-m="gid">Máscara {{grouping_id|grouping_id}}</button>
            </div>
            ${mode === 'compare' ? `
              <div class="v-grid2" style="margin-top:8px">
                <div class="v-box hi">
                  <span class="v-k">GROUP BY CUBE(set, rar, var)</span>
                  <span class="v-t">$2^3 = 8$ combinações</span>
                  <span class="v-p"><b>Faz:</b> gera todas as combinações de dimensões independentes.<br><b>Não use em:</b> calendário, pois cria “mês sem ano” misturando anos distintos.</span>
                </div>
                <div class="v-box ok">
                  <span class="v-k">GROUP BY ROLLUP(ano, tri, mês)</span>
                  <span class="v-t">$3 + 1 = 4$ degraus</span>
                  <span class="v-p"><b>Faz:</b> segue a {{hierarquia|hierarquia}} da esquerda para a direita: <code>(a,t,m) -> (a,t) -> (a) -> ()</code>.<br><b>Não faz:</b> não gera combinações órfãs como <code>(mês)</code> isolado.</span>
                </div>
              </div>
              <div class="v-box" style="margin-top:8px">
                <span class="v-k">Alternativa enxuta · GROUPING SETS</span>
                <span class="v-p">Se o negócio só precisa de 2 ou 3 agrupamentos específicos, <code>GROUPING SETS</code> calcula somente os níveis listados, economizando disco e CPU.</span>
              </div>
            ` : `
              <div class="v-tbl-wrap" style="margin-top:8px">
                <table class="v-tbl">
                  <thead><tr><th>set</th><th>rarity</th><th>var</th><th class="num">Bits / ID</th><th>Significado</th></tr></thead>
                  <tbody>
                    <tr><td>ASC</td><td>SIR</td><td>Holo</td><td class="num"><code>000</code> (0)</td><td>Detalhe mais fino</td></tr>
                    <tr class="hi"><td><code>NULL</code></td><td>SIR</td><td><code>NULL</code></td><td class="num"><code>101</code> (5)</td><td>Subtotal por Raridade</td></tr>
                    <tr class="warn"><td>ASC</td><td><code>NULL</code></td><td>Holo</td><td class="num"><code>000</code> (0)</td><td><b>NULL real</b> na fonte</td></tr>
                    <tr class="ok"><td><code>NULL</code></td><td><code>NULL</code></td><td><code>NULL</code></td><td class="num"><code>111</code> (7)</td><td>Total Geral na data</td></tr>
                  </tbody>
                </table>
              </div>
            `}
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            mode = b.dataset.m;
            paint();
          }));
        }
        paint();
      },
    },

    /* ── SIMULADO ARCO 2 (Q6) ── */
    {
      id: 'dr-4-olap-ops-mc',
      kind: 'mc',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · Interpretando Transformações no Cubo OLAP',
      examTag: 'Q6 · Operações OLAP (Difícil)',
      stem: 'Um {{cubo|Cubo OLAP}} de vendas possui três dimensões com {{hierarquia|hierarquias}} documentadas: <b>Geografia</b> (<code>Região -> Estado -> Cidade</code>), <b>Produto</b> (<code>Categoria -> Subcategoria -> Produto</code>) e <b>Tempo</b> (<code>Ano -> Trimestre -> Mês</code>). Na visão inicial, a tela exibe faturamento por <b>Categoria</b> (linhas: Eletrônicos, Casa, Moda, Esporte) x <b>Ano</b> (colunas: 2025, 2026), com Geografia consolidada em <i>Todas as Regiões</i>. Para investigar uma queda no 2º semestre de 2026, a gerente chegou à tabela abaixo. Qual sequência de operações OLAP descreve exatamente essa transformação?',
      contextHtml: `
        <div class="v-tbl-wrap">
          <table class="v-tbl">
            <thead>
              <tr><th>Subcategoria (Eletrônicos · 2026)</th><th class="num">SE (T3)</th><th class="num">SE (T4)</th><th class="num">Sul (T3)</th><th class="num">Sul (T4)</th></tr>
            </thead>
            <tbody>
              <tr><td><b>Smartphones</b></td><td class="num">R$ 4,2 mi</td><td class="num">R$ 3,1 mi</td><td class="num">R$ 1,5 mi</td><td class="num">R$ 1,4 mi</td></tr>
              <tr><td><b>Notebooks</b></td><td class="num">R$ 2,8 mi</td><td class="num">R$ 2,9 mi</td><td class="num">R$ 1,1 mi</td><td class="num">R$ 1,2 mi</td></tr>
              <tr><td><b>Acessórios</b></td><td class="num">R$ 0,9 mi</td><td class="num">R$ 1,0 mi</td><td class="num">R$ 0,4 mi</td><td class="num">R$ 0,5 mi</td></tr>
            </tbody>
          </table>
        </div>
      `,
      opts: [
        '{{rollup_op|Roll-up}} em Produto (para Subcategoria), {{rollup_op|Roll-up}} em Tempo (para Trimestre) e {{slice|Slice}} selecionando simultaneamente Sudeste e Sul.',
        'Exclusivamente {{pivot|Pivot}}, pois a tabela final apenas trocou a posição de linhas e colunas dos mesmos dados iniciais sem filtrar membros nem alterar a granularidade.',
        '{{slice|Slice}} fixando Categoria em <code>Eletrônicos</code>, {{drilldown|Drill-down}} em Produto (<code>Categoria -> Subcategoria</code>) e em Tempo (<code>Ano -> Trimestre</code>), {{dice|Dice}} filtrando simultaneamente <code>{Sudeste, Sul}</code> em Geografia e <code>{T3/2026, T4/2026}</code> em Tempo, e {{pivot|Pivot}} dispondo Regiões e Trimestres nas colunas.',
        '{{dice|Dice}} apenas sobre o membro único <code>Eletrônicos</code>, seguido de {{rollup_op|Roll-up}} de Trimestre para Ano e remoção completa da dimensão Geografia.',
        '{{drilldown|Drill-down}} em Geografia até o nível de <code>Cidade</code>, seguido de {{slice|Slice}} selecionando simultaneamente T3 e T4 de 2026.',
      ],
      ans: 2,
      exp: `
        <p><b>C está correta.</b> Cada transformação da visão inicial para a tabela final corresponde a uma operação exata:</p>
        <ul>
          <li><b>{{slice|Slice}}:</b> fixou 1 único membro em Categoria (<code>Eletrônicos</code>).</li>
          <li><b>{{drilldown|Drill-down}}:</b> desceu na hierarquia de <code>Categoria -> Subcategoria</code> e de <code>Ano -> Trimestre</code> (mais detalhe, nunca Roll-up).</li>
          <li><b>{{dice|Dice}}:</b> filtrou múltiplos membros em múltiplas dimensões simultaneamente (<code>{Sudeste, Sul}</code> e <code>{T3, T4}</code>).</li>
          <li><b>{{pivot|Pivot}}:</b> organizou <code>Subcategoria</code> nas linhas e cruzou <code>Região x Trimestre</code> nas colunas.</li>
          <li><b>Por que as outras falham:</b> A inverte Drill-down por Roll-up e chama seleção de 2 regiões de Slice; B ignora que houve filtros e mudança de granularidade (Pivot nunca filtra); D inverte a hierarquia e diz que Geografia sumiu; E menciona nível de Cidade, que não aparece na tabela.</li>
        </ul>
      `,
    },

    {
      id: 'dr-5-cube-rollup-multi',
      kind: 'multi',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · CUBE vs. ROLLUP, grouping_id e Não-Aditividade',
      examTag: 'Q6 · Cubo ROLAP & Agregações',
      stem: 'A respeito da construção de cubos {{rolap|ROLAP}}, operações multidimensionais e regras de agregação, avalie as afirmações a seguir:',
      statements: [
        'Ao gerar subtotais sobre uma {{hierarquia|hierarquia}} de calendário (<code>ano, trimestre, mês</code>), <code>GROUP BY ROLLUP</code> é mais adequado do que <code>GROUP BY CUBE</code>, pois evita produzir combinações sem sentido como agrupar o mês de janeiro de anos diferentes sem distinguir o ano.',
        'Para obter o preço médio de uma categoria inteira em um cubo pré-agregado por loja, basta calcular a média aritmética simples das médias de preço de cada loja, garantindo resultado matematicamente exato independentemente do volume vendido em cada filial.',
        'Na tabela sumarizada gerada por <code>CUBE</code>, a função {{grouping_id|grouping_id}} permite distinguir com segurança um <code>NULL</code> gerado por subtotal de um <code>NULL</code> real proveniente de um registro sem atributo preenchido na origem.',
      ],
      opts: [
        'I, apenas.',
        'II, apenas.',
        'I e II, apenas.',
        'I e III, apenas.',
        'I, II e III.',
      ],
      ans: 3,
      exp: `
        <p><b>D está correta (I e III, apenas).</b></p>
        <ul>
          <li><b>I (Verdadeira):</b> <code>ROLLUP(ano, trimestre, mes)</code> gera apenas os 4 degraus hierárquicos coerentes da esquerda para a direita; <code>CUBE</code> geraria $2^3 = 8$ combinações, misturando meses de anos diferentes.</li>
          <li><b>II (Falsa):</b> preço médio é uma métrica {{nao_aditivo|não-aditiva}}. A “média das médias” só coincide com o valor real se todas as lojas tiverem exatamente o mesmo número de itens vendidos; caso contrário, distorce o resultado. O correto é somar os numeradores (<code>SUM(valor)</code>) e dividir pela soma dos denominadores (<code>SUM(qtd)</code>).</li>
          <li><b>III (Verdadeira):</b> o {{grouping_id|grouping_id}} marca bit <code>1</code> na posição da coluna agregada e bit <code>0</code> quando a coluna está detalhada, separando subtotais de valores ausentes reais.</li>
        </ul>
      `,
      caderno: 'Nunca calcule <b>média de médias</b> (métrica {{nao_aditivo|não-aditiva}}). Em hierarquias de calendário ou geografia, prefira <b><code>ROLLUP</code></b> a <code>CUBE</code> e use <b>{{grouping_id|grouping_id}}</b> para diferenciar subtotais de <code>NULL</code>s reais.',
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 3 · VIEWS VS. MATERIALIZED VIEWS (SNAPSHOT VS. INCREMENTAL)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a3-abertura-views',
      kind: 'editorial',
      arc: 'Arco 3 · Views vs. Materialized Views',
      arcBanner: 'Arco 3 · Views vs. Materialized Views',
      title: 'Relatório vivo vs. relatório congelado no tempo',
      heading: 'Quando o relatório deve atualizar na hora e quando ele nunca pode mudar?',
      prose: [
        'Imagine que no dia 1º de outubro você publicou o relatório oficial de fechamento de setembro mostrando o <i>Pikachu ex 276/217</i> avaliado em <b>US$ 1.049,08</b>. Com base nesse documento, a empresa comprou estoque e aprovou metas. Dois meses depois, entram novas capturas e uma correção tardia na tabela de origem, derrubando o preço atual para <b>US$ 571,17</b>.',
        'Agora observe duas pessoas abrindo o sistema hoje. Quando o <b>auditor</b> reabre o fechamento de setembro, aquele número <b>não pode mudar</b>: ele precisa continuar exibindo exatamente os <b>US$ 1.049,08</b> sobre os quais a decisão foi tomada. Já quando o <b>comprador</b> abre o painel de preço atual, o valor <b>precisa atualizar automaticamente</b> assim que uma nova captura entra no banco.',
        'Além do comportamento no tempo, há o custo de leitura. No benchmark real da Olist para a mesma pergunta (<i>1.796 vendas no Norte vs. 66.193 no Sudeste</i>), ler os arquivos Parquet direto do Data Lake levou <b>0,47 s</b>; consultar a tabela fato com {{join|JOIN}}s levou <b>0,06 s</b>; ler um agregado pré-calculado em disco levou <b>0,002 s</b> (30 vezes mais rápido). É essa combinação de tempo, auditabilidade e velocidade que define quando escolher uma {{view|View comum}} ou uma {{mv|Materialized View}}.',
      ],
      visualTitle: 'Mesma pergunta de negócio, 3 tempos de resposta na Olist',
      visualBadge: '1.796 Norte vs. 66.193 Sudeste',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box">
            <span class="v-k">Parquet direto (DuckDB)</span>
            <span class="v-t">0,47 s</span>
            <span class="v-p">Varre os arquivos direto no Data Lake. Ótimo para validação independente, lento para painéis com muitos usuários.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Fato + JOINs (112.642 linhas)</span>
            <span class="v-t">0,06 s</span>
            <span class="v-p">Consulta o {{star|Star Schema}} na hora. Flexível para cortes exploratórios, mas repete agregações a cada acesso.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{mv|Materialized View}} (107 linhas)</span>
            <span class="v-t">0,002 s (30x mais rápido)</span>
            <span class="v-p">Resultado já gravado fisicamente em disco por mês e região. Resposta instantânea no painel executivo.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-view-vs-mv',
      kind: 'split',
      arc: 'Arco 3 · Views vs. Materialized Views',
      title: 'View comum vs. Materialized View (Snapshot vs. Incremental)',
      prose: [
        'Uma {{view|View comum}} guarda <b>apenas o texto da consulta SQL</b>, sem gravar cópia física de linhas em disco. Toda vez que alguém consulta a view, o banco roda a query na hora sobre a origem: o dado está sempre em tempo real, mas você paga o custo computacional em cada leitura e <b>não</b> consegue congelar fechamentos históricos para auditoria.',
        'Uma {{mv|Materialized View (MV)}} grava <b>o resultado fisicamente em disco</b>, entregando leitura instantânea (ou congelando um mês fechado). Porém, quando a origem recebe dados novos, a MV precisa de uma política de atualização. A <b>MV Snapshot (Refreshable)</b> recalcula a query inteira periodicamente em uma tabela temporária e faz uma {{atomic_swap|troca atômica}} sem expor dados pela metade. Já a <b>MV Incremental</b> age como um gatilho que processa apenas cada <code>INSERT</code> novo na origem.',
        'Veja no simulador ao lado a diferença física nos dois eventos. A <b>MV Incremental</b> brilha em tabelas <i>append-only</i> (que só recebem linhas novas), mas esconde uma armadilha famosa: se o pipeline fizer <b><code>TRUNCATE</code> + recarga completa</b> na tabela de origem, o <code>TRUNCATE</code> <b>não limpa</b> o destino da MV incremental, e o novo <code>INSERT</code> dispara o gatilho de novo, <b>dobrando todas as contagens</b> a cada execução!',
      ],
      caderno: '<b>{{view|View}}:</b> salva só a SQL (tempo real, recalcula sempre, não congela). <b>{{mv|MV Snapshot/Refreshable}}:</b> grava em disco + recalcula tudo com {{atomic_swap|troca atômica}} (segura em <code>JOIN</code> e <code>TRUNCATE</code>). <b>{{mv|MV Incremental}}:</b> gatilho de <code>INSERT</code>; em <code>TRUNCATE</code> + recarga, <b>dobra as contagens</b>!',
      visualTitle: 'Mesmo banco (100 pedidos): View vs. Snapshot MV vs. Incremental MV',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let ev = 'insert';
        function paint() {
          const isIns = ev === 'insert';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${isIns ? 'on' : ''}" data-e="insert">Evento 1: Novo INSERT (+1 linha)</button>
              <button type="button" class="v-tab ${!isIns ? 'on' : ''}" data-e="trunc">Evento 2: TRUNCATE + Recarga (100 linhas)</button>
            </div>
            <div class="v-flow" style="margin-top:8px">
              <div class="v-box hi">
                <span class="v-k">{{view|View Comum}} · Salva só a query SQL</span>
                <span class="v-t">${isIns ? '101 linhas na hora (sem disco extra)' : '100 linhas exatas (recalcula na leitura)'}</span>
                <span class="v-p"><b>Faz:</b> reflete qualquer mudança imediata. <b>Não faz:</b> não acelera leitura pré-calculada nem congela fechamento passado.</span>
              </div>
              <div class="v-box ok">
                <span class="v-k">{{mv|MV Snapshot / Refreshable}} · Recarga + {{atomic_swap|Atomic Swap}}</span>
                <span class="v-t">${isIns ? 'Fica em 100 até o próximo refresh (ou congelada)' : 'Após refresh: 100 linhas exatas (troca limpa)'}</span>
                <span class="v-p"><b>Faz:</b> leitura instantânea, suporta <code>JOIN</code> e recargas completas. <b>Não faz:</b> não atualiza a cada milissegundo sem rodar refresh.</span>
              </div>
              <div class="v-box ${isIns ? 'ok' : 'bad'}">
                <span class="v-k">{{mv|MV Incremental}} · Gatilho de INSERT</span>
                <span class="v-t">${isIns ? '101 linhas em ms (só processou +1)' : 'ERRO SILENCIOSO: 200 linhas (dobrou!)'}</span>
                <span class="v-p">${isIns
                  ? '<b>Faz:</b> atualiza em tempo real fluxos append-only de 1 tabela. <b>Não faz:</b> não reage a TRUNCATE nem a updates na tabela direita de um JOIN.'
                  : 'O <code>TRUNCATE</code> apagou a origem, mas <b>não limpou</b> o destino da MV incremental. O novo <code>INSERT</code> somou 100 em cima dos 100 antigos!'}</span>
              </div>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => {
            ev = b.dataset.e;
            paint();
          }));
        }
        paint();
      },
    },

    /* ── SIMULADO ARCO 3 ── */
    {
      id: 'dr-6-views-mv-mc',
      kind: 'mc',
      arc: 'Arco 3 · Checagem',
      title: 'Simulado · Views, Materialized Views e a armadilha do TRUNCATE',
      examTag: 'Q5 / Q6 · Views vs. Materialized Views',
      stem: 'Uma equipe de engenharia de dados opera dois requisitos em seu {{dw|Data Warehouse}} colunar: (1) um painel diário de faturamento alimentado por um pipeline noturno que executa <code>TRUNCATE</code> seguido de recarga completa da tabela de pedidos, atualmente implementado com uma <b>{{mv|Materialized View}} Incremental</b> cujas contagens estão dobrando a cada madrugada; e (2) um relatório oficial de fechamento mensal que precisa manter seus valores imutáveis para auditoria externa mesmo após correções futuras na base. Qual par de decisões arquiteturais resolve corretamente os dois requisitos?',
      opts: [
        'Manter a {{mv|Materialized View}} Incremental no requisito (1) adicionando um índice secundário, e usar uma {{view|View comum}} no requisito (2) para garantir imutabilidade histórica.',
        'Trocar o requisito (1) por uma {{mv|Materialized View}} Incremental com <code>JOIN</code> entre quatro tabelas, e usar <code>GROUP BY CUBE</code> no requisito (2).',
        'No requisito (1), usar uma {{view|View comum}} sem disco para garantir resposta instantânea de 0,002 s; no requisito (2), executar <code>TRUNCATE</code> mensal na tabela-fonte.',
        'Substituir a {{mv|MV}} Incremental do requisito (1) por uma <b>{{mv|Materialized View}} Snapshot/Refreshable</b> (recalculando com {{atomic_swap|troca atômica}} após a recarga completa), e gravar o relatório fechado do requisito (2) em uma <b>tabela/{{mv|MV}} materializada congelada</b> (sem reprocessamento retroativo).',
        'Manter ambos os requisitos como {{view|Views comuns}}, pois views armazenam fisicamente uma cópia congelada dos dados e impedem qualquer alteração após o fechamento do mês.',
      ],
      ans: 3,
      exp: `
        <p><b>D está correta.</b> Ela resolve a causa-raiz dos dois problemas:</p>
        <ul>
          <li><b>Requisito (1):</b> uma {{mv|MV}} Incremental age como gatilho de <code>INSERT</code> e não limpa o destino quando a origem sofre <code>TRUNCATE</code>, duplicando as métricas a cada recarga. Trocar para uma <b>MV Snapshot/Refreshable</b> (que recalcula e aplica {{atomic_swap|troca atômica}}) elimina a duplicação mantendo leitura instantânea.</li>
          <li><b>Requisito (2):</b> relatórios de fechamento para auditoria não podem mudar se correções entrarem depois; portanto devem ser <b>materializados e congelados</b> no fechamento, e não mantidos como {{view|View comum}} (que recalcularia o passado com dados novos).</li>
          <li><b>Por que A, B, C e E falham:</b> A e E invertem o papel da View comum (que não congela nada e não grava dados em disco); B piora a MV incremental (que nem dispara corretamente em JOINs na tabela da direita); C atribui velocidade pré-calculada a uma View comum.</li>
        </ul>
      `,
      caderno: 'Pipeline com <code>TRUNCATE</code> + recarga completa exige <b>MV Snapshot/Refreshable</b> (nunca Incremental). Fechamento auditável exige <b>relatório materializado congelado</b> (nunca {{view|View comum}}).',
    },

    /* ════════════════════════════════════════════════════════════════
       FECHAMENTO · DISSERTATIVA Q21(b) COM RUBRICA (M8AI.grade)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'dr-7-dissertativa-q21b',
      kind: 'essay',
      arc: 'Fechamento · Síntese Q21(b)',
      title: 'Oficina Dissertativa · Data Mart + Operações OLAP',
      badge: 'Simulado · Dissertativa com Rubrica',
      examTag: 'Q21(b) · Data Mart + OLAP + Inteligência de Mercado',
      prompt: 'Com base no cenário abaixo, projete o <b>{{mart|Data Mart}} em {{star|Esquema Estrela}}</b> (especificando tabela fato, {{grao|grão}}, tipo de fato, métricas com classificação de aditividade e {{conf|dimensões conformadas}} com {{hierarquia|hierarquias}}) e descreva a <b>sequência exata de operações OLAP</b> sobre o cubo que responde à pergunta de Inteligência de Mercado.',
      contextHtml: `
        <div style="display:flex;flex-direction:column;gap:8px">
          <div><b>Cenário · Rede de Farmácias Omnichannel:</b></div>
          <div>Uma rede com 6 lojas físicas no interior de SP e um canal de e-commerce concluiu a {{silver|camada Silver}} com dados limpos de vendas por item, estoque diário por loja/produto e cadastro de produtos (indicando se o medicamento é de <b>uso contínuo</b> ou <b>sazonal</b>).</div>
          <div><b>Pergunta de Inteligência de Mercado:</b> <i>“Em quais cidades e em quais trimestres do último ano a demanda por medicamentos de uso contínuo cresceu mais no canal digital em comparação às lojas físicas, e quais subcategorias puxaram essa migração, para decidirmos onde ampliar nosso centro de distribuição e o estoque prioritário?”</i></div>
        </div>
      `,
      rubric: [
        {
          id: 'fato-grao',
          label: 'Define a tabela fato (<code>fact_venda_item</code>, {{fato_trans|fato transacional}}) e declara o {{grao|grão}} atômico em uma frase clara (1 linha por item vendido em um pedido/cupom), justificando que preço e subcategoria existem no nível do item.',
        },
        {
          id: 'metricas-aditividade',
          label: 'Classifica corretamente a aditividade das métricas: {{aditivo|aditivas}} (<code>receita_item</code>, <code>qtd_vendida</code>), {{cont_distinta|contagem distinta}} (<code>pedido_id</code>) e {{nao_aditivo|não-aditivas}} (taxa de crescimento % ou participação % digital, recalculadas no nível final sem somar percentuais), diferenciando também de uma fato de estoque {{semi_aditivo|semi-aditiva}}.',
        },
        {
          id: 'dimensoes-hierarquias',
          label: 'Propõe {{star|Star Schema}} desnormalizado com {{conf|dimensões conformadas}} e {{hierarquia|hierarquias}} explícitas: <code>dim_tempo</code> (<code>ano › trimestre › mês › dia</code>), <code>dim_produto</code> (<code>tipo_uso › categoria › subcategoria › produto</code>), <code>dim_geografia</code> (<code>região › estado › cidade</code>) e <code>dim_canal</code> (<code>físico / digital</code>).',
        },
        {
          id: 'olap-mercado',
          label: 'Aplica corretamente a sequência de operações OLAP ao caso: {{slice|Slice}} (<code>tipo_uso = Uso Contínuo</code>), {{dice|Dice}} (4 trimestres do último ano x ambos os canais), {{rollup_op|Roll-up}} (dia -> trimestre e loja -> cidade), {{pivot|Pivot}} (cidades nas linhas x trimestre e canal nas colunas) e {{drilldown|Drill-down}} (abrir cidades destaque até <code>Subcategoria</code>), conectando à decisão de expansão logística e estoque.',
        },
      ],
      modelAnswer: '1. {{mart|Data Mart}} em {{star|Esquema Estrela}} (<code>mart_demanda_omnichannel</code>): a tabela central é <code>fact_venda_item</code> ({{fato_trans|fato transacional}}), com {{grao|grão}} atômico de 1 linha por item vendido em um pedido ou cupom fiscal, validado pelo {{teste_grao|Teste do Grão}} (<code>COUNT(*) = COUNT(DISTINCT chave_item)</code>), pois subcategoria, preço e quantidade só existem no nível do item. As métricas incluem <code>receita_item</code> e <code>quantidade_vendida</code> ({{aditivo|aditivas}} em todas as dimensões, inclusive tempo), {{cont_distinta|contagem distinta}} de <code>pedido_id</code> (não aditiva entre subcategorias) e taxa de crescimento trimestral e participação percentual do canal digital ({{nao_aditivo|não-aditivas}}, sempre recalculadas a partir das somas de receita e volume no nível final, nunca por média de percentuais). As {{conf|dimensões conformadas}} (desnormalizadas, com 1 {{join|JOIN}} cada e {{chave_sub|chaves substitutas}}) são: <code>dim_tempo</code> (<code>ano › trimestre › mês › dia</code>), <code>dim_produto</code> (<code>tipo_uso [contínuo/sazonal] › categoria › subcategoria › produto</code>), <code>dim_geografia</code> (<code>região › estado › cidade</code>, documentando cidade de entrega no digital e cidade da loja no físico) e <code>dim_canal</code> (<code>físico / digital</code>). Por serem conformadas, permitem cruzar depois com um Data Mart de Estoque (<code>fact_estoque_diario</code>, {{fato_periodica|foto periódica}} com saldo {{semi_aditivo|semi-aditivo}} que nunca pode ser somado no tempo) para verificar se a migração decorreu de ruptura nas prateleiras físicas. 2. Operações OLAP para Inteligência de Mercado: aplica-se {{slice|Slice}} fixando <code>dim_produto.tipo_uso = "Uso Contínuo"</code>; {{dice|Dice}} filtrando os 4 trimestres do último ano em <code>dim_tempo</code> e os dois canais <code>{Digital, Físico}</code> em <code>dim_canal</code>; {{rollup_op|Roll-up}} consolidando de dia para Trimestre e até Cidade; {{pivot|Pivot}} colocando Cidades nas linhas e Trimestre x Canal nas colunas para comparar lado a lado o avanço do digital; e {{drilldown|Drill-down}} nas cidades de maior crescimento descendo em <code>dim_produto</code> até Subcategoria para identificar exatamente quais linhas de medicamentos puxaram a migração, embasando onde ampliar o centro de distribuição e o estoque prioritário.',
      caderno: '<b>Receita em 4 blocos para Data Mart + OLAP:</b> (1) <b>Fato + {{grao|Grão}} atômico + Tipo de fato</b>; (2) <b>Métricas classificadas por aditividade</b> ({{aditivo|aditiva}}, {{semi_aditivo|semi-aditiva}}, {{nao_aditivo|não-aditiva}}); (3) <b>{{conf|Dimensões Conformadas}} com {{hierarquia|hierarquias}}</b>; (4) <b>Sequência OLAP nomeada</b> ({{slice|Slice}}, {{dice|Dice}}, {{rollup_op|Roll-up}}, {{pivot|Pivot}}, {{drilldown|Drill-down}}) ligada à decisão de negócio.',
    },
  ],
};
