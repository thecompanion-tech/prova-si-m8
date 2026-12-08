/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.3
   Modelagem Dimensional (Fato, Dimensões, Grão, Star Schema) & Cubos OLAP
   Cobertura: Q5 · Q6 · Q21(b) — Prof. Afonso Brandão (Aulas 5 e 6)

   Registra:
     M8.LESSONS['comp-1-3']
     M8.STAGES['comp-1-3-star-explorer']  (kimball · grain · fact-dim ·
                                            star-vs-snowflake · lab-star · additivity)
     M8.STAGES['comp-1-3-olap-cube']      (cube-intro · ops-overview · lab-cube ·
                                            views-vs-mv · traps-q21b · q21b-recipe)

   Notas de implementação
   - Classic script (file:// friendly), zero dependências.
   - CSS próprio injetado uma única vez em <style id="m8-comp34-stages-css">
     (bloco .c13-*, idempotente; compartilhado com comp-1-4.js).
   - Valores em dólar sempre isolados em <span class="c13-usd"> para que o
     auto-render do KaTeX nunca pareie dois "$" de moeda como fórmula.
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';

  var M8 = window.M8;

  /* ── tiny authoring helpers ─────────────────────────────────────────── */
  var USD = function (v) { return '<span class="c13-usd">US$&nbsp;' + v + '</span>'; };
  var T = function (key, label) { return '<span class="term" data-term="' + key + '">' + label + '</span>'; };
  var C = function (s) { return '<code>' + s + '</code>'; };

  /* ══════════════════════════════════════════════════════════════════
     LESSON DATA
     ══════════════════════════════════════════════════════════════════ */
  M8.LESSONS['comp-1-3'] = {
    id: 'comp-1-3',
    axis: 'comp',
    code: '1.3',
    title: 'Modelagem Dimensional: Fatos, Dimensões, Esquema Estrela & Cubos OLAP',
    subtitle: 'Do grão à estrela, da estrela ao cubo: como transformar uma Silver limpa em respostas de negócio rápidas, consistentes e à prova de pegadinha.',
    examRefs: ['Q5', 'Q6', 'Q21b'],
    professor: 'Prof. Afonso Brandão',
    estimatedMin: 18,

    glossary: {
      'dimensional-modeling': { pt: 'Modelagem dimensional', en: 'Dimensional Modeling', def: 'Técnica de Kimball que organiza dados analíticos em fatos e dimensões ao redor de um processo de negócio, para simplificar consultas e padronizar métricas.' },
      'grain': { pt: 'Grão / Granularidade', en: 'Grain / Granularity', def: 'Frase exata que define o que uma única linha da tabela fato representa (ex.: um item de pedido; um produto por variante e data).' },
      'grain-test': { pt: 'Teste do grão', en: 'Grain Test', def: 'Verificação de que o total de linhas da fato é igual ao número de combinações distintas da chave do grão, garantindo ausência de duplicatas.' },
      'fact-table': { pt: 'Tabela fato', en: 'Fact Table', def: 'Tabela longa e estreita com chaves estrangeiras para as dimensões e as métricas numéricas do processo medido.' },
      'transaction-fact': { pt: 'Fato transacional', en: 'Transaction Fact', def: 'Fato com 1 linha por evento discreto, inserida uma vez e nunca atualizada (ex.: item vendido).' },
      'periodic-snapshot': { pt: 'Fato de foto periódica', en: 'Periodic Snapshot Fact', def: 'Fato com 1 linha por entidade por período fixo, registrando o estado naquele instante (ex.: preço diário de uma carta, saldo diário de estoque).' },
      'accumulating-snapshot': { pt: 'Fato de foto acumulativa', en: 'Accumulating Snapshot Fact', def: 'Fato com 1 linha por processo completo, atualizada à medida que marcos são atingidos (ex.: datas de compra, envio e entrega).' },
      'dimension-table': { pt: 'Tabela dimensão', en: 'Dimension Table', def: 'Tabela curta e larga com atributos descritivos usados para filtrar, agrupar e rotular os fatos.' },
      'hierarchy': { pt: 'Hierarquia', en: 'Hierarchy', def: 'Sequência ordenada do geral para o específico dentro de uma dimensão (ex.: ano › trimestre › mês › dia); é a base do roll-up e do drill-down.' },
      'natural-key': { pt: 'Chave natural', en: 'Natural Key', def: 'Código que já vem do sistema de origem (sigla da coleção, UF, CPF). Pode se repetir ou mudar, por isso não deve ser a identidade da dimensão.' },
      'surrogate-key': { pt: 'Chave substituta', en: 'Surrogate Key', def: 'Identificador único controlado pelo Data Warehouse, usado como identidade da dimensão no lugar da chave natural.' },
      'degenerate-dimension': { pt: 'Dimensão degenerada', en: 'Degenerate Dimension', def: 'Identificador guardado direto na fato, sem tabela dimensão própria (ex.: order_id em fact_order_item).' },
      'star-schema': { pt: 'Esquema estrela', en: 'Star Schema', def: 'Modelo com a fato no centro ligada diretamente a dimensões desnormalizadas: 1 JOIN por dimensão.' },
      'snowflake-schema': { pt: 'Esquema floco de neve', en: 'Snowflake Schema', def: 'Variação que normaliza dimensões em subtabelas hierárquicas; reduz texto repetido, mas exige JOINs em cadeia.' },
      'data-mart': { pt: 'Data Mart', en: 'Data Mart', def: 'Fatia do Data Warehouse focada nas perguntas, na nomenclatura e na granularidade de uma área de negócio específica.' },
      'conformed-dimension': { pt: 'Dimensão conformada', en: 'Conformed Dimension', def: 'Dimensão com as mesmas chaves, atributos e significado compartilhada entre vários Data Marts, garantindo comparações consistentes.' },
      'bus-matrix': { pt: 'Matriz barramento', en: 'Bus Matrix', def: 'Grade de planejamento (Kimball) que mapeia quais processos de negócio / Data Marts compartilham quais dimensões conformadas.' },
      'additive': { pt: 'Métrica aditiva', en: 'Additive Measure', def: 'Medida que pode ser somada com sentido em todas as dimensões, inclusive no tempo (ex.: valor vendido, frete).' },
      'semi-additive': { pt: 'Métrica semi-aditiva', en: 'Semi-Additive Measure', def: 'Medida que soma entre entidades na mesma data, mas nunca ao longo do tempo (ex.: estoque, preço de catálogo, saldo bancário).' },
      'non-additive': { pt: 'Métrica não-aditiva', en: 'Non-Additive Measure', def: 'Medida que não pode ser somada em nenhuma dimensão (médias, percentuais, razões); deve ser recalculada da base em cada nível.' },
      'distinct-count': { pt: 'Contagem distinta', en: 'Distinct Count', def: 'Contagem de identificadores únicos (ex.: pedidos distintos numa fato de itens). Em geral não é aditiva entre grupos que podem compartilhar a mesma entidade.' },
      'olap-cube': { pt: 'Cubo OLAP', en: 'OLAP Cube / Data Cube', def: 'Estrutura multidimensional que organiza métricas por várias dimensões e pré-calcula os subtotais de todas as combinações de níveis.' },
      'rolap': { pt: 'OLAP relacional', en: 'ROLAP', def: 'Cubo guardado dentro de um DW relacional/colunar como tabela fato sumarizada (ex.: DuckDB, ClickHouse). Alternativas: MOLAP (motor multidimensional) e HOLAP (híbrido).' },
      'grouping-id': { pt: 'Identificador de agrupamento', en: 'grouping_id', def: 'Número com 1 bit por dimensão (0 = detalhada, 1 = agregada) que identifica o nível de cada linha do cubo e separa NULL de subtotal de NULL real.' },
      'roll-up': { pt: 'Roll-up (Consolidar)', en: 'Roll-up', def: 'Sobe na hierarquia ou remove uma dimensão, reduzindo a granularidade para uma visão mais macro.' },
      'drill-down': { pt: 'Drill-down (Detalhar)', en: 'Drill-down', def: 'Inverso do roll-up: desce na hierarquia ou adiciona uma dimensão, revelando mais detalhe.' },
      'slice': { pt: 'Slice (Fatiar)', en: 'Slice', def: 'Fixa exatamente 1 membro de 1 dimensão, cortando uma fatia com uma dimensão a menos.' },
      'dice': { pt: 'Dice (Recortar subcubo)', en: 'Dice', def: 'Seleciona vários valores em duas ou mais dimensões (ou faixas), produzindo um subcubo menor.' },
      'pivot': { pt: 'Pivot (Rotacionar)', en: 'Pivot / Rotate', def: 'Gira os eixos (linhas ↔ colunas) sem filtrar dados nem alterar a granularidade.' },
      'frozen-report': { pt: 'Relatório congelado', en: 'Frozen / Materialized Report', def: 'Cópia física de um período fechado que permanece imutável mesmo após novas cargas ou correções, garantindo auditabilidade.' },
      'materialized-view': { pt: 'View materializada', en: 'Materialized View', def: 'Resultado de consulta guardado fisicamente. Incremental: gatilho de INSERT sobre uma fonte que só cresce. Refreshable: recalcula tudo e troca atomicamente.' }
    },

    beats: [
      /* ── ARCO 1 · Modelagem dimensional (Q5) ───────────────────────── */
      {
        id: 'b1',
        eyebrow: 'Arco 1 · Modelagem Dimensional',
        title: 'Por que uma Silver limpa ainda não responde à diretoria',
        kind: 'narrative',
        bodyHtml:
          '<p>Na Lição 1.2 você deixou a camada <strong>Silver</strong> impecável: sem duplicatas, sem CPF vazando, datas padronizadas, tudo auditado. Imagine a Silver da <strong>Olist</strong> — o marketplace brasileiro da Aula 5 do Prof. Afonso — guardando pedidos, itens, clientes, vendedores e produtos numa grande tabela enriquecida (' + C('silver.enriched') + ').</p>' +
          '<p>Segunda-feira, 9h. A diretora comercial pergunta: <em>“Quantas vendas fizemos por mês na região Norte, comparadas com o Sudeste?”</em> Responder direto sobre a Silver esbarra em três dores:</p>' +
          '<ol>' +
            '<li><strong>Caminhos escondidos.</strong> É preciso saber quais etiquetas cruzar, quais campos JSON abrir e em qual fuso converter cada data.</li>' +
            '<li><strong>Definição solta.</strong> “Uma venda” conta pedido cancelado? Conta item ou pedido? Usa a região do <em>cliente</em> ou do <em>vendedor</em>? Dois analistas, dois critérios — e a diretoria recebe <strong>dois números contraditórios para a mesma frase</strong>.</li>' +
            '<li><strong>Lentidão repetida.</strong> Cada painel refaz os mesmos cruzamentos pesados.</li>' +
          '</ol>' +
          '<p>A resposta é a ' + T('dimensional-modeling', 'Modelagem Dimensional') + ', sistematizada por Ralph Kimball e Margy Ross (<em>The Data Warehouse Toolkit</em>) e aplicada na camada <strong>Gold</strong>. Em vez de copiar a estrutura dos sistemas de origem, ela organiza os dados ao redor da <strong>medição de um processo de negócio</strong>: a regra de cada métrica é escrita <strong>uma única vez</strong>, e a pergunta da diretora vira uma consulta simples, rápida e confiável.</p>' +
          '<p>O método tem <strong>4 passos, sempre nesta ordem</strong>: processo de negócio → ' + T('grain', 'grão') + ' → dimensões → fatos. A ordem é inegociável porque <strong>cada decisão restringe a próxima</strong>: você não escolhe dimensões sem saber o que <em>uma única linha</em> representa, nem escolhe métricas sem saber em que nível de detalhe elas existem.</p>',
        deepDiveHtml:
          '<p><strong>Definição de negócio vem antes do SQL.</strong> “Vendas por região” pode ser a região do <strong>cliente</strong> (onde está a demanda) ou a do <strong>vendedor</strong> (onde está a oferta). As duas respostas são legítimas e completamente diferentes — por isso a escolha fica <strong>documentada na especificação do modelo</strong>, e não na cabeça de quem escreveu a consulta.</p>' +
          '<p>É o mesmo princípio da Lição 1.1: relevância nasce da decisão, não do dataset. O modelo dimensional é o lugar onde essa decisão vira contrato.</p>',
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'kimball',
          figLabel: 'FIG. 01 · OS 4 PASSOS DE KIMBALL',
          caption: 'Cada degrau só acende quando o anterior foi decidido. Alterne entre os dois casos reais do Prof. Afonso.',
          keyHint: 'Clique em Olist / TCGplayer'
        },
        inlineCheck: null
      },
      {
        id: 'b2',
        eyebrow: 'Arco 1 · O grão',
        title: 'O grão é a lente do microscópio — e o Teste do Grão',
        kind: 'analogy',
        bodyHtml:
          '<p>Pense nas notas fiscais de um supermercado. Você pode montar a tabela analítica em dois níveis:</p>' +
          '<ul>' +
            '<li><strong>1 linha por nota fiscal.</strong> Ótimo para “quantas pessoas passaram no caixa hoje?”. Mas “quanto faturamos em Laticínios?” fica impossível: a mesma nota tem arroz, leite e sabão, de fornecedores diferentes.</li>' +
            '<li><strong>1 linha por item da nota.</strong> Agora você responde por categoria, produto e fornecedor — <em>e ainda</em> consegue subir para o total por nota ou por dia.</li>' +
          '</ul>' +
          '<p>A frase exata que define <strong>o que uma única linha da tabela fato representa</strong> é o ' + T('grain', 'grão (<em>grain</em>)') + '. Ele é a lente do microscópio: decide o nível de detalhe de tudo o que vem depois.</p>' +
          '<p>Na <strong>Olist</strong>, preço, frete, produto e vendedor só existem no nível do item — grão <strong>“1 item de pedido”</strong> (' + C('112.642') + ' linhas). Declarar “1 pedido” (' + C('99.433') + ' linhas) mataria a análise por produto e vendedor. No <strong>TCGplayer Pokémon</strong>, a pergunta é “quais cartas mais valorizaram em 2026?” — por isso o grão é <strong>“1 produto × 1 variante de impressão × 1 data de captura”</strong>, que responde tanto pelo <em>Pikachu ex 276/217</em> quanto pela coleção inteira.</p>' +
          '<p><strong>Regra de ouro:</strong> escolha o grão <strong>mais fino (atômico)</strong> do processo. Do fino você sempre sobe; do grosso você nunca desce de volta.</p>' +
          '<p>E declarar no papel não basta. O ' + T('grain-test', 'Teste do Grão') + ' exige que o <strong>total de linhas da fato seja igual ao número de combinações distintas da chave do grão</strong>. No TCGplayer: ' + C('5.951 = 5.951') + '. Se fossem ' + C('5.980') + ' linhas para ' + C('5.951') + ' chaves, 29 combinações estariam duplicadas — e toda soma de preços sairia inflada em silêncio.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'grain',
          figLabel: 'FIG. 02 · A LENTE DO GRÃO',
          caption: 'O mesmo pedido visto em dois grãos. Embaixo, o Teste do Grão: passa quando linhas = chaves distintas.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b3',
        eyebrow: 'Arco 1 · Anatomia',
        title: 'Fato vs. dimensão, os 3 tipos de fato e as hierarquias',
        kind: 'diagram',
        bodyHtml:
          '<p>Num modelo dimensional existem duas espécies de tabela, com anatomias opostas:</p>' +
          '<ul>' +
            '<li>A ' + T('fact-table', 'tabela fato') + ' é <strong>longa e estreita</strong>: milhões de linhas, poucas colunas — só <strong>chaves estrangeiras</strong> para as dimensões e <strong>métricas numéricas</strong> do processo. Cresce continuamente com a operação.</li>' +
            '<li>A ' + T('dimension-table', 'tabela dimensão') + ' é <strong>curta e larga</strong>: poucas linhas, muitas colunas descritivas usadas para <strong>filtrar</strong>, <strong>agrupar</strong> e <strong>rotular</strong> gráficos.</li>' +
          '</ul>' +
          '<p>Kimball distingue <strong>três tipos de fato</strong>: a ' + T('transaction-fact', 'transacional') + ' (1 linha por evento, inserida uma vez — ' + C('fact_order_item') + ' na Olist); a de ' + T('periodic-snapshot', 'foto periódica') + ' (1 linha por entidade por período, registrando o <em>estado</em> — ' + C('fact_price') + ' no TCGplayer, mesmo que o preço não mude); e a de ' + T('accumulating-snapshot', 'foto acumulativa') + ' (1 linha por ciclo de vida, <em>atualizada</em> a cada marco: aprovação, pagamento, envio, entrega).</p>' +
          '<p>Dois conceitos escondidos nas dimensões caem direto na prova. Primeiro, as ' + T('hierarchy', 'hierarquias') + ': caminhos do geral para o específico — ' + C('ano › trimestre › mês › dia') + ', ' + C('tipo › raridade › produto') + ', ' + C('região › estado › cidade') + '. São elas que permitem <strong>subir e descer</strong> no cubo OLAP mais adiante.</p>' +
          '<p>Segundo, a armadilha da ' + T('natural-key', 'chave natural') + ' que se repete. Na Aula 6, o TCGplayer atribuiu a mesma sigla ' + C('30C') + ' a <strong>duas coleções diferentes</strong> lançadas no mesmo dia (<em>ME: 30th Celebration</em> e <em>ME: 30th Celebration Classic Collection</em>). Agrupar por ' + C('set_code') + ' <strong>funde as duas sem emitir erro</strong>. Identidade vem de uma chave garantidamente única — ' + C('set_id') + ' ou uma ' + T('surrogate-key', 'chave substituta') + '; o código natural fica só como atributo de exibição.</p>',
        deepDiveHtml:
          '<p><strong>Bônus: dimensão degenerada.</strong> Na Olist, ' + C('order_id') + ' vive dentro de ' + C('fact_order_item') + ' como ' + T('degenerate-dimension', 'dimensão degenerada') + ' — um identificador sem tabela própria, útil para contar pedidos distintos. O mesmo vale para ' + C('order_status') + ', repetido em cada item para permitir o filtro ' + C("order_status = 'delivered'") + ' sem criar uma dimensão extra só para guardar um código.</p>',
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'fact-dim',
          figLabel: 'FIG. 03 · FATO × DIMENSÃO',
          caption: 'Fato: fita longa e estreita. Dimensão: bloco curto e largo, organizado em hierarquias. Embaixo, os 3 tipos de fato.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b4',
        eyebrow: 'Arco 1 · Topologia',
        title: 'Estrela vs. Floco de Neve, dimensões conformadas e Data Marts',
        kind: 'diagram',
        bodyHtml:
          '<p>No banco operacional (OLTP), a <strong>Terceira Forma Normal</strong> elimina redundância para evitar anomalias quando alguém edita o nome de uma cidade. No ambiente analítico (OLAP), ninguém edita endereço dez mil vezes por segundo — o dia inteiro é <strong>ler, filtrar e agrupar milhões de linhas</strong>.</p>' +
          '<p>Por isso o ' + T('star-schema', 'Esquema Estrela') + ' <strong>desnormaliza as dimensões de propósito</strong>: ' + C('city') + ', ' + C('state') + ' e ' + C('region') + ' moram juntos em ' + C('dim_customer') + '. Repetir “Southeast” para cada cliente paulista custa quase nada (o armazenamento colunar comprime texto repetido) e entrega três vitórias:</p>' +
          '<ol>' +
            '<li><strong>Simplicidade:</strong> a fato alcança qualquer atributo em <strong>exatamente 1 JOIN</strong>.</li>' +
            '<li><strong>Desempenho previsível:</strong> otimizadores analíticos são feitos para <em>star joins</em>.</li>' +
            '<li><strong>Autonomia:</strong> o analista de negócio entende a estrela em dois minutos.</li>' +
          '</ol>' +
          '<p>No ' + T('snowflake-schema', 'Floco de Neve') + ', ' + C('dim_customer') + ' se fragmenta em ' + C('dim_city → dim_state → dim_region') + ': menos texto repetido, mas “vendas por região” vira <strong>JOIN sobre JOIN em cadeia</strong>.</p>' +
          '<p>Um ' + T('data-mart', 'Data Mart') + ' é a fatia do DW desenhada para uma área de negócio (' + C('mart_collectors') + ', ' + C('mart_commercial') + '). Para que vários marts não virem ilhas incompatíveis, eles compartilham ' + T('conformed-dimension', 'dimensões conformadas') + ' — mesmas chaves, mesmos atributos, <strong>mesmo significado</strong>. Se Vendas e Avaliações usam a mesma ' + C('dim_customer') + ' e a mesma ' + C('dim_date') + ', cruzar faturamento com nota média por região e mês compara exatamente as mesmas regiões e os mesmos meses. O mapa desse compartilhamento é a ' + T('bus-matrix', 'Matriz Barramento') + '.</p>',
        deepDiveHtml:
          '<p><strong>Snowflake, 3FN e Data Vault estão errados?</strong> Não. Como observa o Prof. Afonso na Aula 5, 3FN e <em>Data Vault</em> — que separa identidade, relações e histórico em <em>hubs</em>, <em>links</em> e <em>satellites</em> — são ótimas na camada de integração <strong>Silver</strong>, sobretudo com muitas fontes mutáveis. Para o <strong>consumo na Gold</strong>, a estrela vence pela simplicidade e pela velocidade.</p>' +
          '<p>Na visão de Kimball, o Data Warehouse corporativo nasce como a <strong>união de Data Marts construídos um de cada vez</strong> — e as dimensões conformadas são a cola que impede cada departamento de inventar sua própria “região”.</p>',
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'star-vs-snowflake',
          figLabel: 'FIG. 04 · ESTRELA × FLOCO DE NEVE',
          caption: 'Conte os saltos até “região”. Embaixo, a Matriz Barramento: dois marts, quatro dimensões conformadas.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b5',
        eyebrow: 'Arco 1 · Laboratório 1',
        title: 'Construtor & Explorador de Star Schema',
        kind: 'interactive',
        bodyHtml:
          '<p>Hora de pôr a mão na estrela. O palco reúne tudo o que a <strong>Q5</strong> cobra — grão, fato, dimensões, hierarquias, topologia e as duas armadilhas reais do Prof. Afonso.</p>' +
          '<p><strong>Três missões rápidas:</strong></p>' +
          '<ol>' +
            '<li><strong>Leia o grão.</strong> Clique na tabela fato da Olist e depois na do TCGplayer. Compare o tipo de fato, o Teste do Grão e a aditividade das métricas.</li>' +
            '<li><strong>Conte os saltos.</strong> Alterne <em>Estrela</em> ↔ <em>Floco de Neve</em> e veja quantos JOINs a pergunta por região (ou por tipo de carta) passa a exigir. Clique numa dimensão e percorra sua hierarquia.</li>' +
            '<li><strong>Quebre o modelo.</strong> Ligue ' + C('COUNT(*)') + ' na Olist e veja ' + C('99.433') + ' pedidos virarem ' + C('112.642') + ' “vendas” (+13,3%). Depois ligue ' + C("set_code = '30C'") + ' no TCGplayer e assista duas coleções se fundirem sem nenhum erro.</li>' +
          '</ol>' +
          '<p>Repare no padrão: <strong>nenhum dos dois defeitos dispara mensagem de erro</strong>. A consulta roda, o número sai bonito — e está errado. É exatamente o tipo de falha silenciosa que a prova adora.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'lab-star',
          figLabel: 'LAB 01 · EXPLORADOR DE STAR SCHEMA',
          caption: 'Troque o caso, a topologia e ligue os defeitos. Clique na fato e nas dimensões para inspecionar.',
          keyHint: 'Clique nos nós e nos botões'
        },
        inlineCheck: null
      },
      {
        id: 'b6',
        eyebrow: 'Arco 1 · Aditividade',
        title: 'O que pode — e o que jamais pode — ser somado',
        kind: 'diagram',
        bodyHtml:
          '<p>Nem todo número numa tabela fato aceita um ' + C('SUM()') + '. Kimball classifica as métricas pela aditividade — e essa classificação governa o desenho do cubo e dos relatórios:</p>' +
          '<ul>' +
            '<li><strong>' + T('additive', 'Aditiva') + ':</strong> soma válida em todas as dimensões, inclusive no tempo — ' + C('price') + ' e ' + C('freight_value') + ' na Olist.</li>' +
            '<li><strong>' + T('semi-additive', 'Semi-aditiva') + ':</strong> soma entre entidades <strong>na mesma data</strong>, mas <strong>nunca ao longo do tempo</strong> — ' + C('market_price') + ' no TCGplayer, saldo de estoque, saldo bancário.</li>' +
            '<li><strong>' + T('non-additive', 'Não-aditiva') + ':</strong> não soma em dimensão nenhuma — médias, percentuais, margens. Recalcule da fato em cada nível.</li>' +
            '<li><strong>' + T('distinct-count', 'Contagem distinta') + ':</strong> em geral <strong>não</strong> soma entre grupos (um pedido com itens de Beleza e de Casa contaria duas vezes). Só soma quando cada entidade pertence a exatamente um grupo — na Olist, cada pedido tem um único cliente e uma única data, então somar pedidos distintos entre regiões e meses é seguro.</li>' +
          '</ul>' +
          '<p>O número que fixa a ideia é da Aula 6: somar todas as cartas em <strong>07/11/2026</strong> dá ' + USD('18.989,68') + ' — o custo de comprar uma cópia de cada carta naquele dia. Somar ao longo das <strong>5 datas de captura</strong> dá ' + USD('51.967,84') + ': as mesmas cartas contadas até cinco vezes, um valor que não existe no mundo real.</p>' +
          '<p>Duas regras práticas: agregações semi-aditivas <strong>mantêm o tempo</strong> no agrupamento ou fixam um instante (a última captura do mês — nunca a soma de duas capturas). E <strong>média de médias</strong> é proibida: coleções grandes e pequenas passariam a pesar igual.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-star-explorer',
          state: 'additivity',
          figLabel: 'FIG. 05 · SEMÁFORO DA ADITIVIDADE',
          caption: 'Cada coluna testa a soma entre entidades (mesma data) e ao longo do tempo.',
          keyHint: null
        },
        inlineCheck: {
          type: 'mc',
          prompt: 'Um analista recebeu fact_price (grão: carta × variante × data de captura) com capturas de 01/03, 01/05, 01/07, 01/09 e 07/11. Para mostrar “quanto custa hoje comprar uma cópia de cada carta da coleção Ascended Heroes”, ele rodou SUM(market_price) filtrando apenas set_name = \'ME: Ascended Heroes\', sem filtrar nem agrupar por data. O que há de errado no slide?',
          options: [
            'Nada: market_price é aditiva e pode ser somada livremente em todas as dimensões.',
            'Ele somou uma métrica semi-aditiva ao longo do tempo, contando as mesmas cartas nas 5 datas e inflando o valor da coleção.',
            'Ele deveria ter aplicado AVG() sobre a média de cada raridade para obter o valor total da coleção.'
          ],
          correctIndex: 1,
          feedbackCorrect: 'Isso. market_price numa foto periódica é semi-aditiva: soma entre cartas na mesma data, nunca entre datas. O certo é fixar uma única captura — a mais recente, 07/11/2026.',
          feedbackWrong: 'Ainda não. Preço numa foto periódica é semi-aditivo: somar ao longo das 5 datas conta as mesmas cartas várias vezes. E média de médias também distorce. Fixe uma única data.'
        }
      },

      /* ── ARCO 2 · Cubos OLAP (Q6 & Q21b) ───────────────────────────── */
      {
        id: 'b7',
        eyebrow: 'Arco 2 · Cubos OLAP',
        title: 'O cubo mágico dos dados — e como o ROLAP o calcula',
        kind: 'analogy',
        bodyHtml:
          '<p>Imagine um <strong>cubo mágico transparente</strong> sobre a mesa. Cada <strong>eixo</strong> é uma dimensão — <em>Coleção</em> na largura, <em>Raridade</em> na altura, <em>Variante</em> na profundidade. Cada <strong>cubinho</strong> guarda as métricas daquela combinação exata: “Ascended Heroes × Special Illustration Rare × Holofoil → 14 cartas, preço médio ' + USD('145,20') + '”.</p>' +
          '<p>A mágica extra do ' + T('olap-cube', 'Cubo OLAP') + ': ele guarda também <strong>as bordas, as faces e o cubo inteiro como células prontas</strong>. “Ascended Heroes × todas as raridades × todas as variantes” já é o total da coleção; “tudo × tudo × tudo” já é o total geral da data.</p>' +
          '<p>Com $n$ dimensões independentes, cada uma pode estar detalhada ou agregada: são $2^n$ níveis. No TCGplayer, $2^3 = 8$ níveis somam <strong>524 células</strong> resumindo <strong>5.951 linhas</strong> da fato — e a data fica presente nos 8 níveis, porque o preço é semi-aditivo.</p>' +
          '<p>Fisicamente, o cubo pode viver num motor multidimensional (<strong>MOLAP</strong>), dentro de um DW relacional/colunar como tabela fato sumarizada (' + T('rolap', 'ROLAP') + ' — o modelo do curso, em DuckDB ou ClickHouse) ou nos dois (<strong>HOLAP</strong>).</p>' +
          '<p>No ROLAP, três extensões de agrupamento evitam escrever oito consultas coladas. ' + C('CUBE') + ' gera todas as combinações — ideal para dimensões independentes como set, raridade e variante. ' + C('ROLLUP') + ' gera só os degraus de uma hierarquia, da esquerda para a direita: 4 níveis para ' + C('ano › trimestre › mês') + ', sem o absurdo de “todos os marços de 2016 a 2026 somados”. ' + C('GROUPING SETS') + ' gera só o que você listar. E o ' + T('grouping-id', 'grouping_id') + ' usa 1 bit por dimensão (0 = detalhada, 1 = agregada) para separar o NULL de subtotal do NULL real: ' + C('0') + ' é o nível mais fino; ' + C('7') + ' (binário ' + C('111') + ') é o total geral.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'cube-intro',
          figLabel: 'FIG. 06 · O CUBO E SEUS 8 NÍVEIS',
          caption: 'Set × Raridade × Variante em 07/11/2026. À direita, os 8 níveis do CUBE e os 4 do ROLLUP.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b8',
        eyebrow: 'Arco 2 · As 5 operações',
        title: 'A gramática de toda pergunta multidimensional',
        kind: 'diagram',
        bodyHtml:
          '<p>Toda pergunta sobre um cubo — no Power BI, no Tableau, numa tabela dinâmica ou em SQL — é uma combinação de <strong>cinco movimentos</strong>. Dominar a diferença exata entre eles garante a <strong>Q6</strong> e metade da <strong>Q21(b)</strong>:</p>' +
          '<ul>' +
            '<li><strong>' + T('roll-up', 'Roll-up') + '</strong> sobe na hierarquia (ou remove uma dimensão): o cubo encolhe. Preço médio por raridade em 07/11: RGB Rare ' + USD('3.973,48') + '; Special Illustration Rare ' + USD('76,32') + '; Common ' + USD('0,20') + '.</li>' +
            '<li><strong>' + T('drill-down', 'Drill-down') + '</strong> desce na hierarquia: o cubo se expande. De Special Illustration Rare para cartas: <em>Mega Gengar ex</em> ' + USD('614,27') + ', <em>Pikachu ex 276/217</em> ' + USD('571,17') + ', <em>Mega Dragonite ex</em> ' + USD('402,35') + '.</li>' +
            '<li><strong>' + T('slice', 'Slice') + '</strong> fixa <strong>1 membro de 1 dimensão</strong>: o cubo 3D vira uma fatia 2D. <em>Top 5 cartas apenas de ME: Ascended Heroes (ASC).</em></li>' +
            '<li><strong>' + T('dice', 'Dice') + '</strong> restringe <strong>vários membros em duas ou mais dimensões</strong>: sobra um subcubo. <em>As 4 raridades mais baixas × as 3 variantes.</em></li>' +
            '<li><strong>' + T('pivot', 'Pivot') + '</strong> gira os eixos: mesmos dados, mesma granularidade, outro layout. <em>Coleções nas linhas × meses nas colunas.</em></li>' +
          '</ul>' +
          '<p>O teste mental que resolve a maioria das pegadinhas tem três perguntas: <strong>a granularidade mudou?</strong> (roll-up / drill-down) — <strong>algum membro foi filtrado?</strong> (slice / dice) — <strong>ou só a orientação mudou?</strong> (pivot).</p>',
        deepDiveHtml:
          '<p><strong>Pivot revela — e engana.</strong> Na tabela coleção × mês, <em>ME: 30th Celebration</em> parece saltar <strong>9 vezes</strong> entre setembro (' + USD('1.349,93') + ') e novembro (' + USD('12.403,41') + '). Não foi valorização: em setembro a coleção estava em pré-venda e suas 3 cartas RGB Rare (cerca de ' + USD('4.000') + ' cada) ainda não tinham preço publicado. Comparar o total de uma coleção em duas datas <strong>mistura valorização com cobertura</strong>.</p>' +
          '<p>A comparação válida mede <strong>a mesma carta, na mesma variante, entre a primeira e a última captura</strong>, com piso de ' + USD('5') + ' para eliminar distorções percentuais de cartas de centavos. Resultado da Aula 6: entre 137 cartas elegíveis, <strong>apenas o <em>Pikachu ex 276/217 (Holofoil)</em> valorizou</strong> — +18,9%, de ' + USD('480,58') + ' para ' + USD('571,17') + '.</p>',
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'ops-overview',
          figLabel: 'FIG. 07 · AS 5 OPERAÇÕES OLAP',
          caption: 'Cada cartão mostra o que a operação faz com a forma do cubo — e se mexe em granularidade, filtro ou só em layout.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b9',
        eyebrow: 'Arco 2 · Laboratório 2',
        title: 'Cubo OLAP vivo (TCGplayer Pokémon)',
        kind: 'interactive',
        bodyHtml:
          '<p>Agora sinta as cinco operações na ponta dos dedos. O palco mostra o cubo ' + C('Set × Raridade × Variante') + ' na data <strong>07/11/2026</strong>, com os números reais da Aula 6.</p>' +
          '<p>Clique em cada operação e observe <strong>três coisas ao mesmo tempo</strong>: o que acontece com a <strong>forma</strong> do cubo, o que muda no <strong>nível</strong> (' + C('grouping_id') + ') e qual <strong>pergunta de negócio</strong> passa a ser respondida.</p>' +
          '<ul>' +
            '<li><strong>Roll-up</strong> e <strong>Drill-down</strong> mexem na granularidade — o número de células cai ou sobe.</li>' +
            '<li><strong>Slice</strong> e <strong>Dice</strong> filtram membros — um tira uma dimensão inteira; o outro recorta um subcubo.</li>' +
            '<li><strong>Pivot</strong> não filtra nada: as mesmas células, só que giradas.</li>' +
          '</ul>' +
          '<p>Por fim, ligue o alerta vermelho <strong>Somar datas</strong> e veja o erro semi-aditivo em pessoa: ' + USD('18.989,68') + ' viram ' + USD('51.967,84') + '.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'lab-cube',
          figLabel: 'LAB 02 · CUBO OLAP VIVO',
          caption: 'Escolha uma operação: o cubo, o nível do cubo e a tabela de resultado mudam juntos.',
          keyHint: 'Clique nas 5 operações'
        },
        inlineCheck: null
      },
      {
        id: 'b10',
        eyebrow: 'Arco 2 · O tempo do relatório',
        title: 'Views vs. views materializadas: congelado ou sempre atual?',
        kind: 'diagram',
        bodyHtml:
          '<p>Em 1º de outubro você enviou à diretoria o fechamento de setembro: <em>Pikachu ex 276/217</em> avaliado em ' + USD('1.049,08') + ', o pico do mês. Com base nisso a empresa comprou estoque e aprovou bônus. Em novembro entram novas capturas e uma correção tardia — o preço atual cai para ' + USD('571,17') + '.</p>' +
          '<p>O que cada leitor deve ver?</p>' +
          '<ul>' +
            '<li>O <strong>relatório de período fechado não pode mudar</strong>: o auditor precisa dos mesmos ' + USD('1.049,08') + ' sobre os quais a decisão foi tomada. É um ' + T('frozen-report', 'relatório congelado') + ' — linhas físicas copiadas naquele momento (' + C('mv_card_price_2026_09') + ', 1.226 linhas).</li>' +
            '<li>O <strong>painel do estado atual deve mudar sozinho</strong>: uma <em>view</em> comum (' + C('v_card_price_latest') + ') guarda só a consulta e recalcula na leitura. Entrou uma captura de ' + USD('600,00') + ' em 10/11? O painel mostra esse valor na hora.</li>' +
          '</ul>' +
          '<p>Materializar também é questão de velocidade. No benchmark real da Olist (Aula 5), a mesma pergunta — 1.796 pedidos no Norte vs. 66.193 no Sudeste — saiu em <strong>0,002 s</strong> no agregado materializado (107 linhas), <strong>0,06 s</strong> na fato com JOINs (112.642 linhas) e <strong>0,47 s</strong> no DuckDB lendo Parquet direto do lake. Os três bateram no dígito.</p>' +
          '<p>Mas atenção ao tipo de ' + T('materialized-view', 'view materializada') + '. A <strong>incremental</strong> funciona como gatilho de ' + C('INSERT') + ' sobre uma única tabela que só cresce: se a consulta faz JOIN (só o INSERT da tabela da esquerda dispara) ou se a carga faz ' + C('TRUNCATE') + ' + recarga (o TRUNCATE não limpa o destino), <strong>todas as contagens dobram a cada execução</strong>. A <strong>refreshable</strong> recalcula tudo numa tabela nova e faz troca atômica — nenhum leitor vê resultado pela metade.</p>',
        deepDiveHtml:
          '<p><strong>Detalhe operacional da Aula 5 (ClickHouse).</strong> Declarar ' + C('DEPENDS ON') + ' numa refreshable MV ordena apenas os agendamentos automáticos. Em atualizações manuais pós-carga, o pipeline precisa atualizar e <strong>aguardar a fato antes</strong> de atualizar o agregado — senão o agregado é recalculado sobre a fato antiga.</p>',
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'views-vs-mv',
          figLabel: 'FIG. 08 · VIEW × MATERIALIZADA',
          caption: 'Uma nova captura entra em 10/11. Veja quem muda, quem fica congelado e quem dobra por engano.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b11',
        eyebrow: 'Arco 2 · Armadilhas',
        title: 'Os 6 erros silenciosos que derrubam Q5, Q6 e Q21(b)',
        kind: 'trap',
        bodyHtml:
          '<p>Quase todo erro de modelagem dimensional é <strong>silencioso</strong>: a consulta roda, devolve um número bonito — e ele está errado. Os seis clássicos do Prof. Afonso:</p>' +
          '<ol>' +
            '<li><strong>Confundir Slice, Dice e Pivot.</strong> Slice = 1 valor de 1 dimensão (some uma dimensão). Dice = vários valores em várias dimensões (subcubo). Pivot = só gira; nunca filtra nem muda granularidade.</li>' +
            '<li><strong>Somar semi-aditiva no tempo — ou tirar média de médias.</strong> ' + USD('51.967,84') + ' em vez de ' + USD('18.989,68') + '. Fixe uma data; recalcule médias da fato.</li>' +
            '<li><strong>COUNT(*) com grão mais fino que a pergunta.</strong> Olist: 112.642 itens ≠ 99.433 pedidos (96.470 entregues). Use contagem distinta de ' + C('order_id') + '.</li>' +
            '<li><strong>Chave natural como identidade.</strong> ' + C("set_code = '30C'") + ' funde duas coleções. Identidade = ' + C('set_id') + ' ou chave substituta.</li>' +
            '<li><strong>Cobertura confundida com valorização.</strong> O salto de 9× da <em>30th Celebration</em> era pré-venda. Compare a mesma carta e variante nos dois pontos.</li>' +
            '<li><strong>Modelar antes de definir o negócio.</strong> Região do cliente (demanda) ou do vendedor (oferta)? Documente — e, na Q21(b), não esqueça o fechamento de Inteligência de Mercado.</li>' +
          '</ol>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'traps-q21b',
          figLabel: 'FIG. 09 · ERROS SILENCIOSOS',
          caption: 'Cada armadilha: o que parece certo, o que está errado e a correção.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b12',
        eyebrow: 'Arco 2 · Ponte para a Q21(b)',
        title: 'Data Mart + OLAP a serviço da Inteligência de Mercado',
        kind: 'check',
        bodyHtml:
          '<p>Na prova, a <strong>Questão 21</strong> une a engenharia Medalhão (comando <strong>a</strong>, Lição 1.2) com a entrega analítica (comando <strong>b</strong>, esta lição): <em>“Desenhe o Data Mart (fato, grão, dimensões) e indique a operação OLAP que responde a uma questão de Inteligência de Mercado do caso.”</em></p>' +
          '<p>Use sempre a <strong>receita em 4 blocos</strong>:</p>' +
          '<ol>' +
            '<li><strong>Grão e fato.</strong> A frase do grão (o mais fino que a pergunta exige), o tipo de fato e cada métrica com sua aditividade.</li>' +
            '<li><strong>Dimensões conformadas e hierarquias.</strong> Cada dimensão da estrela com a hierarquia que importa (' + C('ano › trimestre › mês') + ', ' + C('região › estado › cidade') + ') e por que ser conformada permite cruzar com outros marts.</li>' +
            '<li><strong>Operações OLAP passo a passo.</strong> Nomeie cada movimento e a dimensão que ele afeta — ex.: Dice no período e no segmento, Roll-up de cidade para região, Pivot com regiões nas linhas e trimestres nas colunas.</li>' +
            '<li><strong>Fechamento de Inteligência de Mercado.</strong> Em duas frases, qual decisão o cruzamento subsidia — e um cuidado analítico (cliente vs. vendedor, cobertura vs. crescimento).</li>' +
          '</ol>' +
          '<p>A oficina completa, com rubrica de 5 critérios e resposta-modelo, está no Quiz de Fechamento.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-3-olap-cube',
          state: 'q21b-recipe',
          figLabel: 'FIG. 10 · RECEITA Q21(b) EM 4 BLOCOS',
          caption: 'Do grão à decisão de mercado: cada bloco responde a um critério da banca.',
          keyHint: null
        },
        inlineCheck: {
          type: 'mc',
          prompt: 'Um cubo de vendas tem Tempo (Ano › Trimestre › Mês), Geografia (Região › Estado › Cidade) e Produto (Categoria › Subcategoria › SKU). A equipe vê o faturamento por Categoria × Região em 2026 e quer (1) focar apenas na região Nordeste e (2) abrir a categoria Eletrônicos em cada Subcategoria. Qual par de operações descreve essas ações, nesta ordem?',
          options: [
            'Roll-up e Pivot.',
            'Slice e Drill-down.',
            'Dice e Roll-up.'
          ],
          correctIndex: 1,
          feedbackCorrect: 'Exato. Fixar 1 membro de 1 dimensão (Região = Nordeste) é Slice; descer de Categoria para Subcategoria é Drill-down.',
          feedbackWrong: 'Revise: fixar um único membro de uma única dimensão é Slice; descer na hierarquia (Categoria → Subcategoria) é Drill-down. Roll-up sobe, e Pivot nunca filtra.'
        }
      }
    ],

    quiz: {
      title: 'Quiz de Fechamento · Lição 1.3',
      subtitle: 'Q5, Q6 e Q21(b) no padrão Enade: interpretação de modelo, aditividade, leitura de cubo e dissertativa com rubrica.',
      questions: [
        {
          id: 'q1',
          type: 'mc',
          badge: 'Enade · Q5 · Média',
          promptHtml:
            '<p>Uma rede de varejo online construiu um <strong>Data Mart Comercial</strong> em Esquema Estrela. O modelo tem a fato <code>fact_venda_item</code> e as dimensões <code>dim_tempo</code> (ano › trimestre › mês › dia), <code>dim_cliente</code> (região › estado › cidade), <code>dim_produto</code> (categoria › subcategoria › produto) e <code>dim_vendedor</code>.</p>' +
            '<ul><li><strong>Grão de <code>fact_venda_item</code>:</strong> uma linha por item vendido dentro de um pedido (148.500 linhas, correspondendo a 120.000 pedidos distintos).</li>' +
            '<li><strong>Colunas da fato:</strong> <code>order_id</code>, <code>item_seq</code>, <code>date_key</code>, <code>customer_key</code>, <code>product_key</code>, <code>seller_key</code>, <code>order_status</code>, <code>valor_item</code>, <code>valor_frete</code>.</li></ul>' +
            '<p>Um analista recebeu a demanda: <em>“Calcular a quantidade de pedidos entregues por região do cliente em cada mês de 2026”</em>. Com base na modelagem apresentada, assinale a alternativa correta.</p>',
          options: [
            { key: 'A', label: 'O analista pode executar <code>COUNT(*)</code> diretamente sobre <code>fact_venda_item</code>, agrupando por mês e região, pois cada linha da fato já representa um pedido único.', feedback: 'Armadilha da Aula 5: COUNT(*) conta itens (148.500), não pedidos (120.000).' },
            { key: 'B', label: 'Como o grão da fato é um item de pedido, <code>COUNT(*)</code> superestimaria as vendas; o analista deve filtrar <code>order_status = \'delivered\'</code> e usar contagem distinta de <code>order_id</code>, sendo segura a soma desses totais entre regiões e meses apenas porque cada pedido pertence a um único cliente e a uma única data de compra.', feedback: 'Correta: grão (item ≠ pedido), contagem distinta e a condição estrutural que permite somar entre regiões e meses.' },
            { key: 'C', label: 'O modelo está mal projetado porque <code>dim_cliente</code> mantém cidade, estado e região na mesma tabela, violando o Esquema Estrela e exigindo três JOINs adicionais.', feedback: 'É o oposto: manter a hierarquia junta (desnormalizada) é a essência da estrela — 1 JOIN. Fragmentar seria Snowflake.' },
            { key: 'D', label: 'Para calcular o faturamento (<code>SUM(valor_item)</code>) por mês, o analista deve evitar a soma ao longo do tempo, pois o valor de um item numa fato transacional é semi-aditivo.', feedback: 'Numa fato transacional, o valor vendido é aditivo, inclusive no tempo. Semi-aditivo é preço/estoque em foto periódica.' },
            { key: 'E', label: 'Se a empresa criar um Data Mart de Logística e Devoluções, deverá duplicar <code>dim_cliente</code> com chaves e nomes de regiões próprios para evitar acoplamento entre áreas.', feedback: 'Viola as dimensões conformadas: regiões e chaves diferentes impedem cruzar vendas e devoluções com consistência.' }
          ],
          correctKey: 'B',
          explanationHtml:
            '<p><strong>Alternativa B.</strong> Ela amarra os três conceitos da Q5: o <strong>grão</strong> (1 item ≠ 1 pedido), a <strong>contagem distinta</strong> de <code>order_id</code> e a <strong>condição estrutural</strong> que permite somar essa contagem entre regiões e meses sem dupla contagem — cada pedido tem um único cliente e uma única data.</p>'
        },
        {
          id: 'q2',
          type: 'tf',
          badge: 'V ou F · Aditividade',
          promptHtml: '<p>Avalie a afirmação como <strong>Verdadeira (V)</strong> ou <strong>Falsa (F)</strong>.</p>',
          statementHtml:
            '<p>“Em uma tabela fato de foto periódica que registra diariamente o estoque disponível (<code>qtd_estoque</code>) de cada produto em cada filial, somar <code>qtd_estoque</code> entre todas as filiais no dia 30/11 gera um total válido do estoque da rede, e <mark>somar <code>qtd_estoque</code> da filial Centro ao longo dos 30 dias de novembro gera o estoque total disponível daquela filial no mês</mark>.”</p>',
          falseHighlight: 'somar qtd_estoque da filial Centro ao longo dos 30 dias de novembro gera o estoque total disponível daquela filial no mês',
          correctBool: false,
          explanationHtml:
            '<p><strong>Falsa.</strong> <code>qtd_estoque</code> numa foto periódica é <strong>semi-aditiva</strong>: soma entre filiais ou produtos <em>na mesma data</em> (a primeira metade está certa), mas <strong>nunca ao longo do tempo</strong>. Uma caixa parada na prateleira por 30 dias viraria “30 caixas”. Para resumir o mês, use o saldo do último dia ou a média diária — nunca a soma.</p>'
        },
        {
          id: 'q3',
          type: 'mc',
          badge: 'Enade · Q6 · Difícil',
          promptHtml:
            '<p>Um e-commerce mantém um <strong>Cubo OLAP</strong> de pedidos entregues com três dimensões hierárquicas: <strong>Geografia</strong> (Região › Estado › Cidade), <strong>Produto</strong> (Categoria › Subcategoria › Produto) e <strong>Tempo</strong> (Ano › Trimestre › Mês).</p>' +
            '<p>Visão inicial: <strong>linhas</strong> = Categoria (Eletrônicos, Casa, Moda, Esporte); <strong>colunas</strong> = Ano (2025, 2026); <strong>filtro</strong> = todas as regiões (consolidado). Para investigar uma queda no 2º semestre de 2026, a gerente transformou a visão até obter:</p>' +
            '<table><thead><tr><th>Subcategoria (só Eletrônicos) · 2026</th><th>Sudeste T3</th><th>Sudeste T4</th><th>Sul T3</th><th>Sul T4</th></tr></thead><tbody>' +
            '<tr><td>Smartphones</td><td>R$ 4,2 mi</td><td>R$ 3,1 mi</td><td>R$ 1,5 mi</td><td>R$ 1,4 mi</td></tr>' +
            '<tr><td>Notebooks</td><td>R$ 2,8 mi</td><td>R$ 2,9 mi</td><td>R$ 1,1 mi</td><td>R$ 1,2 mi</td></tr>' +
            '<tr><td>Acessórios</td><td>R$ 0,9 mi</td><td>R$ 1,0 mi</td><td>R$ 0,4 mi</td><td>R$ 0,5 mi</td></tr>' +
            '</tbody></table>' +
            '<p>Assinale a alternativa que identifica corretamente o conjunto de operações OLAP que leva da visão inicial à tabela final.</p>',
          options: [
            { key: 'A', label: '<strong>Roll-up</strong> em Produto (para Subcategoria), <strong>Roll-up</strong> em Tempo (para Trimestre) e <strong>Slice</strong> selecionando Sudeste e Sul.', feedback: 'Inverte o sentido: ir de Categoria para Subcategoria e de Ano para Trimestre é descer (drill-down). E escolher 2 regiões não é slice.' },
            { key: 'B', label: '<strong>Slice</strong> em Categoria (Eletrônicos), <strong>Drill-down</strong> em Produto (Categoria → Subcategoria) e em Tempo (Ano → Trimestre), <strong>Dice</strong> selecionando {Sudeste, Sul} e {T3/2026, T4/2026}, e <strong>Pivot</strong> expondo Regiões e Trimestres nas colunas.', feedback: 'Correta: cada movimento aparece na tabela final, na dimensão certa.' },
            { key: 'C', label: 'Exclusivamente <strong>Pivot</strong>, pois a tabela final apenas reorganizou linhas e colunas dos mesmos dados, sem alterar o nível de detalhe nem restringir membros.', feedback: 'Pivot nunca filtra nem muda granularidade — e aqui houve as duas coisas.' },
            { key: 'D', label: '<strong>Dice</strong> apenas em Categoria (Eletrônicos), seguido de <strong>Roll-up</strong> de Trimestre para Ano e remoção da dimensão Geografia.', feedback: 'Inverte a hierarquia do tempo e remove Geografia, que está visível nas colunas.' },
            { key: 'E', label: '<strong>Drill-down</strong> em Geografia até Cidade, seguido de <strong>Slice</strong> em T3 e T4 simultaneamente.', feedback: 'O nível Cidade não aparece na tabela, e selecionar dois trimestres não é slice.' }
          ],
          correctKey: 'B',
          explanationHtml:
            '<p><strong>Alternativa B.</strong> Resolva a Q6 movimento por movimento:</p>' +
            '<ol><li>Categoria fixada em <strong>1 membro</strong> (Eletrônicos) → <strong>Slice</strong>.</li>' +
            '<li>Categoria → Subcategoria e Ano → Trimestre <strong>descem</strong> na hierarquia → <strong>Drill-down</strong> (nunca roll-up, que sobe).</li>' +
            '<li><strong>Vários membros em várias dimensões</strong> (Região ∈ {Sudeste, Sul} e Trimestre ∈ {T3, T4}) → <strong>Dice</strong>.</li>' +
            '<li>Subcategoria nas linhas × Região/Trimestre nas colunas → <strong>Pivot</strong>.</li></ol>'
        },
        {
          id: 'q4',
          type: 'enade-multi',
          badge: 'Enade · Q6 · Difícil · I, II, III',
          promptHtml:
            '<p>A respeito de cubos ROLAP, relatórios materializados e análise multidimensional de séries temporais, avalie as afirmações.</p>' +
            '<p><strong>I.</strong> Ao agregar uma hierarquia de calendário (ano, trimestre, mês), <code>ROLLUP</code> é mais adequado do que <code>CUBE</code>, pois gera apenas os níveis hierárquicos da esquerda para a direita — evitando combinações sem sentido como agrupar janeiro de anos diferentes sem distinguir o ano.</p>' +
            '<p><strong>II.</strong> Um relatório de fechamento mensal já publicado e usado em auditorias ou decisões passadas deve ser <strong>materializado (congelado no tempo)</strong>, e não mantido como <em>view</em> comum, para que correções ou novas capturas futuras não alterem retroativamente os números publicados.</p>' +
            '<p><strong>III.</strong> Para calcular a média de preço de uma categoria num cubo pré-agregado por loja, basta tirar a média aritmética simples das médias de cada loja, o que garante exatidão independentemente do número de produtos vendidos por loja.</p>' +
            '<p>É correto o que se afirma em:</p>',
          options: [
            { key: 'A', label: 'I, apenas.', feedback: 'II também está correta: período fechado exige estabilidade histórica.' },
            { key: 'B', label: 'III, apenas.', feedback: 'III é a armadilha da média de médias (métrica não-aditiva).' },
            { key: 'C', label: 'I e II, apenas.', feedback: 'Correta: ROLLUP para hierarquias e relatório congelado para períodos fechados.' },
            { key: 'D', label: 'II e III, apenas.', feedback: 'III está errada: média de médias distorce quando as lojas têm volumes diferentes.' },
            { key: 'E', label: 'I, II e III.', feedback: 'III está errada: média é não-aditiva; recalcule SUM/COUNT da base.' }
          ],
          correctKey: 'C',
          explanationHtml:
            '<ul><li><strong>I — correta.</strong> <code>ROLLUP(ano, trimestre, mes)</code> produz 4 níveis coerentes; <code>CUBE</code> geraria 8, incluindo mês sem ano.</li>' +
            '<li><strong>II — correta.</strong> Relatório congelado para período fechado; <em>view</em> viva para o estado atual.</li>' +
            '<li><strong>III — incorreta.</strong> Média é <strong>não-aditiva</strong>: a média das médias só bate se todas as lojas tiverem o mesmo número de itens. Recalcule <code>SUM(valor) / COUNT(itens)</code> a partir da base.</li></ul>'
        },
        {
          id: 'q5',
          type: 'essay-rubric',
          badge: 'Oficina · Q21(b) · Peso 1,5',
          promptHtml:
            '<p><strong>Caso.</strong> Uma rede brasileira de farmácias omnichannel (6 lojas físicas no interior de SP + e-commerce) concluiu sua camada Silver com vendas por item, estoque diário por loja/produto e cadastro de produtos (incluindo se o medicamento é de uso contínuo ou sazonal).</p>' +
            '<p>A diretoria de <strong>Inteligência de Mercado</strong> pergunta: <em>“Em quais cidades e em quais trimestres do último ano a demanda por medicamentos de uso contínuo cresceu mais no canal digital em comparação às lojas físicas — e quais subcategorias puxaram essa migração — para decidirmos onde ampliar nosso centro de distribuição e estoque prioritário?”</em></p>' +
            '<p><strong>Comando (b).</strong> Projete o <strong>Data Mart</strong> em Esquema Estrela — tabela fato, grão, tipo de fato, métricas com sua aditividade e dimensões conformadas com hierarquias — e descreva a <strong>sequência de operações OLAP</strong> que responde exatamente à pergunta.</p>',
          placeholder: 'Bloco 1 · Grão e fato…\nBloco 2 · Dimensões conformadas e hierarquias…\nBloco 3 · Operações OLAP passo a passo…\nBloco 4 · Decisão de Inteligência de Mercado e cuidado analítico…',
          criteria: [
            { id: 'c1', label: 'Grão e tabela fato claros', detail: 'Declara o grão fino numa frase (1 item vendido numa transação), identifica a fato como transacional e justifica por que não pode ser mais grosso (subcategoria e preço existem no item).' },
            { id: 'c2', label: 'Métricas com aditividade correta', detail: 'Separa aditivas (receita_item, quantidade_vendida), contagem distinta (pedidos) e não-aditivas (crescimento %, participação do digital %), recalculadas no nível final — nunca somando percentuais.' },
            { id: 'c3', label: 'Dimensões conformadas com hierarquias', detail: 'Estrela desnormalizada com dim_tempo (ano › trimestre › mês › dia), dim_produto (tipo de uso › categoria › subcategoria › produto), dim_geografia/loja (região › estado › cidade) e dim_canal; explica que ser conformada permite cruzar com o mart de Estoque.' },
            { id: 'c4', label: 'Operações OLAP coerentes com o caso', detail: 'Aplica ao menos 3–4 operações na dimensão certa: Slice (uso contínuo), Dice (4 trimestres × {Físico, Digital}), Roll-up (dia → trimestre, loja → cidade), Drill-down (cidades destaque → subcategoria), Pivot (cidades × trimestre/canal).' },
            { id: 'c5', label: 'Fechamento de Inteligência de Mercado', detail: 'Explica como o resultado apoia a decisão de CD/estoque prioritário e aponta um cuidado analítico (cidade do cliente no digital vs. cidade da loja; ruptura de estoque distorcendo a venda física).' }
          ],
          modelAnswerHtml:
            '<p><strong>1. Data Mart <code>mart_demanda_omnichannel</code> (Esquema Estrela).</strong></p>' +
            '<ul><li><strong>Fato:</strong> <code>fact_venda_item</code>, <strong>transacional</strong> (cada venda concluída é um evento).</li>' +
            '<li><strong>Grão:</strong> 1 linha por item vendido em um pedido/cupom fiscal — atômico porque preço, quantidade e subcategoria só existem no item, permitindo consolidar por cidade/trimestre e abrir até o produto. Validado pelo Teste do Grão.</li>' +
            '<li><strong>Métricas:</strong> <code>receita_item</code> e <code>quantidade_vendida</code> são <strong>aditivas</strong>; pedidos via <strong>contagem distinta</strong> (recalculada no cubo, não somada de células finas, pois um pedido pode ter várias subcategorias); <code>crescimento_trimestral_pct</code> e <code>participacao_digital_pct</code> são <strong>não-aditivas</strong>, sempre derivadas das somas no nível desejado.</li>' +
            '<li><strong>Dimensões conformadas (1 JOIN cada):</strong> <code>dim_tempo</code> (ano › trimestre › mês › dia); <code>dim_produto</code> (tipo de uso › categoria › subcategoria › produto); <code>dim_geografia</code> (região › estado › cidade — cidade do cliente/entrega no digital e da loja no físico, documentado); <code>dim_canal</code> (loja física / e-commerce). Por serem conformadas, cruzam com um mart de Estoque (<code>fact_estoque_diario</code>, foto periódica semi-aditiva).</li></ul>' +
            '<p><strong>2. Sequência OLAP.</strong></p>' +
            '<ol><li><strong>Slice:</strong> <code>tipo_uso = \'Uso Contínuo\'</code>.</li>' +
            '<li><strong>Dice:</strong> 4 trimestres do último ano × canais {Digital, Físico}.</li>' +
            '<li><strong>Roll-up:</strong> tempo de dia para trimestre; geografia de loja para cidade.</li>' +
            '<li><strong>Pivot:</strong> cidades nas linhas × trimestre e canal nas colunas, para ler o crescimento do digital frente ao físico em cada praça.</li>' +
            '<li><strong>Drill-down:</strong> nas cidades com maior aceleração digital, descer em produto até subcategoria para ver o que puxou a migração.</li></ol>' +
            '<p><strong>3. Decisão.</strong> As cidades com maior migração para o digital indicam onde ampliar o centro de distribuição e o estoque de segurança das subcategorias líderes. Cuidado: cruzar com o mart de Estoque para descartar que a migração tenha sido causada por ruptura nas prateleiras físicas.</p>'
        }
      ]
    },

    revisionSummary: {
      traps: [
        { title: 'COUNT(*) numa fato de itens', body: 'Se o grão é item, COUNT(*) conta itens (112.642), não pedidos (99.433). Use contagem distinta de order_id.' },
        { title: 'Somar semi-aditiva no tempo', body: 'Preço ou estoque em foto periódica soma entre entidades na mesma data, nunca entre datas. Somar as 5 capturas do TCGplayer dá 51.967,84; o valor real de uma cópia de cada carta em 07/11/2026 é US$ 18.989,68.' },
        { title: 'Média de médias', body: 'Médias e percentuais são não-aditivos: recalcule a partir dos totais da fato no nível desejado.' },
        { title: 'Slice × Dice × Pivot', body: 'Slice = 1 valor de 1 dimensão (some uma dimensão). Dice = vários valores em várias dimensões (subcubo). Pivot = só gira linhas e colunas, sem filtrar nem mudar granularidade.' },
        { title: 'Chave natural repetida', body: 'O código 30C do TCGplayer pertence a duas coleções. Agrupar por set_code funde as duas sem erro; a identidade é set_id ou chave substituta.' },
        { title: 'Cobertura ≠ valorização', body: 'O salto de 9× da 30th Celebration era pré-venda sem preço publicado. Valorização compara a mesma carta e variante em dois pontos do tempo.' }
      ],
      takeaways: [
        '4 passos de Kimball, nesta ordem: processo de negócio → grão → dimensões → fatos.',
        'Teste do grão: total de linhas da fato = total de chaves distintas do grão.',
        '3 tipos de fato: transacional (evento), foto periódica (estado por período), foto acumulativa (marcos de um ciclo).',
        'Star Schema: fato longa e estreita no centro, dimensões curtas, largas e desnormalizadas ao redor — 1 JOIN por dimensão.',
        'Dimensões conformadas + Matriz Barramento fazem Data Marts independentes se comportarem como um único DW coerente.',
        'Cubo ROLAP: CUBE gera 2^n combinações (dimensões independentes); ROLLUP gera os degraus de uma hierarquia; grouping_id separa NULL de subtotal de NULL real.',
        'Período fechado pede relatório materializado/congelado; estado atual pede view viva. MV incremental + TRUNCATE dobra contagens.',
        'Q21(b): grão e fato → dimensões e hierarquias → operações OLAP nomeadas → decisão de Inteligência de Mercado.'
      ]
    }
  };

  /* ══════════════════════════════════════════════════════════════════
     STAGE CSS (idempotent, namespaced .c13-*, Companion tokens only)
     ══════════════════════════════════════════════════════════════════ */
  var CSS_C13 = `
.c13-root{--solid:var(--ok-tx,#047857);--shaky:var(--warn-tx,#92400e);--danger-tx:var(--bad-tx,#b84438);container-type:inline-size;font-family:var(--font);color:var(--text);width:100%;max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:14px;padding:2px 2px 10px;box-sizing:border-box;font-size:13px;line-height:1.5}
.c13-root *,.c13-root *::before,.c13-root *::after{box-sizing:border-box}
.c13-ic{display:inline-block;vertical-align:-3px;flex:none}
.c13-usd{white-space:nowrap;font-variant-numeric:tabular-nums}
.c13-eyebrow{font:700 10.5px/1.2 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--mat)}
.c13-h{font-family:var(--font-display);font-size:19px;line-height:1.22;letter-spacing:-.01em;margin:3px 0 0;color:var(--text);font-weight:600}
.c13-sub{font-family:var(--font-reading);font-size:13.5px;line-height:1.55;color:var(--text-secondary);margin:4px 0 0}
.c13-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
.c13-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px 16px;min-width:0}
.c13-card--soft{background:var(--surface-soft)}
.c13-card--mat{background:var(--mat-soft);border-color:color-mix(in srgb,var(--mat) 35%,var(--border))}
.c13-card--bad{border-color:var(--danger-tx);background:color-mix(in srgb,var(--danger-tx) 7%,var(--surface))}
.c13-card--ok{border-color:color-mix(in srgb,var(--solid) 60%,var(--border));background:color-mix(in srgb,var(--solid) 7%,var(--surface))}
.c13-kicker{font:700 10px/1.2 var(--font);letter-spacing:.13em;text-transform:uppercase;color:var(--text-muted);margin:0 0 6px;display:flex;align-items:center;gap:6px}
.c13-mono{font-family:var(--font-mono);font-size:12px}
.c13-code{font-family:var(--font-mono);font-size:11.5px;background:var(--surface-soft);border:1px solid var(--border);border-radius:6px;padding:1px 6px;white-space:nowrap;color:var(--text)}
.c13-muted{color:var(--text-muted)}
.c13-sec{color:var(--text-secondary)}
.c13-grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.c13-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.c13-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.c13-split{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:12px;align-items:start}
@container (max-width:600px){.c13-grid2,.c13-split{grid-template-columns:1fr}.c13-grid3{grid-template-columns:1fr}.c13-grid4{grid-template-columns:repeat(2,minmax(0,1fr))}}
.c13-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.c13-seg{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border:1px solid var(--border);border-radius:10px;background:var(--surface-soft)}
.c13-seg button,.c13-btn{appearance:none;font:600 12px/1.2 var(--font);color:var(--text-secondary);background:transparent;border:1px solid transparent;border-radius:8px;padding:7px 11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .18s cubic-bezier(.4,0,.2,1),color .18s cubic-bezier(.4,0,.2,1),border-color .18s cubic-bezier(.4,0,.2,1),transform .18s cubic-bezier(.4,0,.2,1)}
.c13-seg button:hover{color:var(--text);background:var(--surface)}
.c13-seg button[aria-pressed="true"]{background:var(--mat);color:var(--surface);border-color:var(--mat)}
.c13-btn{border-color:var(--border-strong);background:var(--surface);color:var(--text)}
.c13-btn:hover{border-color:var(--mat);color:var(--mat);transform:translateY(-1px)}
.c13-btn[aria-pressed="true"]{background:var(--mat);border-color:var(--mat);color:var(--surface)}
.c13-btn--danger{border-color:color-mix(in srgb,var(--danger-tx) 55%,var(--border));color:var(--danger-tx)}
.c13-btn--danger:hover{border-color:var(--danger-tx);color:var(--danger-tx)}
.c13-btn--danger[aria-pressed="true"]{background:var(--danger-tx);border-color:var(--danger-tx);color:var(--surface)}
.c13-btn:focus-visible,.c13-seg button:focus-visible,.c13-hit:focus-visible{outline:2px solid var(--mat);outline-offset:2px}
.c13-chip{display:inline-flex;align-items:center;gap:5px;font:600 11px/1.2 var(--font);padding:4px 9px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text-secondary);white-space:nowrap}
.c13-chip--mat{background:var(--mat-soft);color:var(--mat);border-color:color-mix(in srgb,var(--mat) 40%,var(--border))}
.c13-chip--ok{color:var(--solid);border-color:color-mix(in srgb,var(--solid) 55%,var(--border));background:color-mix(in srgb,var(--solid) 9%,var(--surface))}
.c13-chip--warn{color:var(--shaky);border-color:color-mix(in srgb,var(--shaky) 55%,var(--border));background:color-mix(in srgb,var(--shaky) 10%,var(--surface))}
.c13-chip--bad{color:var(--danger-tx);border-color:color-mix(in srgb,var(--danger-tx) 55%,var(--border));background:color-mix(in srgb,var(--danger-tx) 8%,var(--surface))}
.c13-big{font-family:var(--font-display);font-size:26px;line-height:1.1;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.c13-big--bad{color:var(--danger-tx)}
.c13-big--ok{color:var(--solid)}
.c13-big--mat{color:var(--mat)}
.c13-note{font-family:var(--font-reading);font-size:12.5px;line-height:1.55;color:var(--text-secondary);margin:6px 0 0}
.c13-svg{width:100%;height:auto;display:block;overflow:visible}
.c13-svg text{font-family:var(--font)}
.c13-svg .t{fill:var(--text)}
.c13-svg .t2{fill:var(--text-secondary)}
.c13-svg .tm{fill:var(--text-muted)}
.c13-svg .tmat{fill:var(--mat)}
.c13-svg .tbad{fill:var(--danger-tx)}
.c13-svg .tok{fill:var(--solid)}
.c13-svg .mono{font-family:var(--font-mono)}
.c13-svg .n{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.5}
.c13-svg .n-soft{fill:var(--surface-soft);stroke:var(--border);stroke-width:1.5}
.c13-svg .n-fact{fill:var(--mat-soft);stroke:var(--mat);stroke-width:2}
.c13-svg .n-sel{stroke:var(--mat);stroke-width:2.5}
.c13-svg .n-bad{fill:color-mix(in srgb,var(--danger-tx) 10%,var(--surface));stroke:var(--danger-tx);stroke-width:2}
.c13-svg .n-ghost{fill:transparent;stroke:var(--border);stroke-width:1.5;stroke-dasharray:4 4}
.c13-svg .e{stroke:var(--border-strong);stroke-width:2;fill:none}
.c13-svg .e-hot{stroke:var(--mat);stroke-width:2.5;fill:none}
.c13-svg .e-bad{stroke:var(--danger-tx);stroke-width:2;fill:none;stroke-dasharray:5 4}
.c13-svg .lbl-pill{fill:var(--surface);stroke:var(--mat);stroke-width:1.5}
.c13-hit{cursor:pointer}
.c13-hit:hover .n,.c13-hit:hover .n-fact{stroke:var(--mat)}
/* staircase */
.c13-stairs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:end}
.c13-step{position:relative;background:var(--surface);border:1px solid var(--border);border-top:3px solid var(--mat);border-radius:10px;padding:12px 12px 14px;min-height:150px;animation:c13-rise .55s cubic-bezier(.16,1,.3,1) both}
.c13-step:nth-child(1){margin-top:66px}.c13-step:nth-child(2){margin-top:44px;animation-delay:.06s}.c13-step:nth-child(3){margin-top:22px;animation-delay:.12s}.c13-step:nth-child(4){animation-delay:.18s}
.c13-step-n{font-family:var(--font-display);font-size:28px;line-height:1;color:var(--mat)}
.c13-step-t{font:700 10.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);margin:6px 0 6px}
.c13-step-v{font-family:var(--font-reading);font-size:13px;line-height:1.45;color:var(--text)}
.c13-step-lock{position:absolute;top:10px;right:10px;color:var(--text-muted)}
@container (max-width:600px){.c13-stairs{grid-template-columns:1fr 1fr}.c13-step{margin-top:0!important;min-height:0}}
/* tables */
.c13-tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:12px;font-variant-numeric:tabular-nums}
.c13-tbl th{font:700 10px/1.2 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);text-align:left;padding:7px 8px;border-bottom:1px solid var(--border-strong)}
.c13-tbl td{padding:7px 8px;border-bottom:1px solid var(--border);color:var(--text);vertical-align:top}
.c13-tbl td.num,.c13-tbl th.num{text-align:right}
.c13-tbl tr.is-on td{background:var(--mat-soft);color:var(--text)}
.c13-tbl tr.is-on td:first-child{box-shadow:inset 3px 0 0 var(--mat)}
.c13-tbl tr.is-bad td{background:color-mix(in srgb,var(--danger-tx) 8%,var(--surface))}
.c13-tbl .ok{color:var(--solid)} .c13-tbl .no{color:var(--text-muted)} .c13-tbl .bad{color:var(--danger-tx)}
.c13-tablewrap{overflow-x:auto;max-width:100%}
/* bars */
.c13-bar{height:12px;border-radius:999px;background:var(--surface-soft);border:1px solid var(--border);overflow:hidden}
.c13-bar > i{display:block;height:100%;border-radius:999px;background:var(--mat);transition:width .7s cubic-bezier(.16,1,.3,1)}
.c13-bar--bad > i{background:var(--danger-tx)}
.c13-bar--ok > i{background:var(--solid)}
/* lights */
.c13-light{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:var(--surface);font-size:12px;margin-top:6px}
.c13-dot{width:12px;height:12px;border-radius:50%;flex:none;border:2px solid currentColor}
.c13-dot--ok{color:var(--solid);background:var(--solid)}
.c13-dot--bad{color:var(--danger-tx);background:var(--danger-tx)}
.c13-dot--warn{color:var(--shaky);background:var(--shaky)}
.c13-col-h{font-family:var(--font-display);font-size:15px;margin:0 0 2px}
/* hierarchy */
.c13-hier{display:flex;flex-wrap:wrap;align-items:center;gap:4px}
.c13-hier .sep{color:var(--text-muted);font-size:12px}
.c13-hier button{appearance:none;font:600 11.5px/1.2 var(--font);padding:5px 9px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text-secondary);cursor:pointer}
.c13-hier button[aria-pressed="true"]{background:var(--mat);border-color:var(--mat);color:var(--surface)}
/* receipt */
.c13-receipt{font-family:var(--font-mono);font-size:11.5px;border:1px dashed var(--border-strong);border-radius:10px;padding:10px 12px;background:var(--surface)}
.c13-receipt .r{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px dotted var(--border)}
.c13-receipt .r:last-child{border-bottom:0}
.c13-lens{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--surface)}
.c13-lens--on{border-color:var(--mat);background:var(--mat-soft)}
.c13-lens-ic{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:1.5px solid currentColor;flex:none}
/* fact ribbon & dim block */
.c13-ribbon{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;font-family:var(--font-mono);font-size:10.5px}
.c13-ribbon span{background:var(--mat-soft);color:var(--text);padding:3px 4px;border-radius:3px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c13-ribbon span.h{background:var(--mat);color:var(--surface);font-weight:600}
.c13-ribbon span.m{background:color-mix(in srgb,var(--mat) 22%,var(--surface))}
.c13-wide{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;font-family:var(--font-mono);font-size:10.5px}
.c13-wide span{background:var(--surface-soft);padding:3px 4px;border-radius:3px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text)}
.c13-wide span.h{background:var(--text-secondary);color:var(--surface);font-weight:600}
/* trap merge */
.c13-merge{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.c13-setbox{border:1.5px solid var(--border-strong);border-radius:10px;padding:8px 10px;background:var(--surface);font-size:12px;min-width:0;flex:1 1 160px}
.c13-setbox--bad{border-color:var(--danger-tx);background:color-mix(in srgb,var(--danger-tx) 8%,var(--surface))}
/* ops cards */
.c13-op{display:flex;flex-direction:column;gap:6px}
.c13-op-h{display:flex;align-items:center;gap:7px;font-weight:700;font-size:13px;color:var(--mat)}
.c13-tag{font:700 9.5px/1 var(--font);letter-spacing:.08em;text-transform:uppercase;padding:4px 7px;border-radius:999px;border:1px solid var(--border);color:var(--text-muted)}
.c13-tag--on{color:var(--mat);border-color:var(--mat);background:var(--mat-soft)}
/* cube */
.c13-cube .f{stroke:var(--surface);stroke-width:1.5;stroke-linejoin:round;transition:fill .45s cubic-bezier(.4,0,.2,1),opacity .45s cubic-bezier(.4,0,.2,1)}
.c13-cube .top{fill:color-mix(in srgb,var(--mat) 34%,var(--surface))}
.c13-cube .lft{fill:color-mix(in srgb,var(--mat) 58%,var(--surface))}
.c13-cube .rgt{fill:color-mix(in srgb,var(--mat) 78%,var(--surface))}
.c13-cube .dim{opacity:.18}
.c13-cube .on.top{fill:color-mix(in srgb,var(--mat) 55%,var(--surface))}
.c13-cube .on.lft{fill:var(--mat)}
.c13-cube .on.rgt{fill:var(--mat-strong,var(--mat))}
.c13-cube .bad.top{fill:color-mix(in srgb,var(--danger-tx) 40%,var(--surface))}
.c13-cube .bad.lft{fill:color-mix(in srgb,var(--danger-tx) 65%,var(--surface))}
.c13-cube .bad.rgt{fill:var(--danger-tx)}
.c13-cube .ghost{fill:none;stroke:var(--danger-tx);stroke-width:1.5;stroke-dasharray:4 3;opacity:.75}
.c13-cube .slab{animation:c13-slab .7s cubic-bezier(.16,1,.3,1) both}
.c13-cube .axis{stroke:var(--text-muted);stroke-width:1.5;fill:none}
.c13-cube .tick{font:600 10px var(--font);fill:var(--text-secondary)}
.c13-cube .ax{font:700 10px var(--font);letter-spacing:.1em;text-transform:uppercase;fill:var(--mat)}
.c13-cube .side{fill:var(--mat-soft);stroke:var(--mat);stroke-width:1.5}
.c13-cube .arrow{stroke:var(--mat);stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.c13-opbar{display:flex;flex-wrap:wrap;gap:6px}
.c13-badges{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.c13-badge{border:1px solid var(--border);border-radius:10px;padding:8px 10px;background:var(--surface-soft);min-width:0}
.c13-badge b{display:block;font:700 9.5px/1.2 var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--text-muted);margin-bottom:3px}
.c13-badge span{font-family:var(--font-mono);font-size:12px;color:var(--text)}
@container (max-width:600px){.c13-badges{grid-template-columns:1fr}}
.c13-q{font-family:var(--font-reading);font-size:13px;line-height:1.5;color:var(--text);border-left:3px solid var(--mat);padding:4px 0 4px 10px;margin:0}
.c13-mini-grid{display:grid;gap:3px}
.c13-mini-grid span{font-size:10.5px;padding:6px 4px;border-radius:5px;text-align:center;background:var(--mat-soft);color:var(--text);border:1px solid color-mix(in srgb,var(--mat) 30%,var(--border))}
.c13-mini-grid span.h{background:transparent;border-color:transparent;color:var(--text-muted);font-weight:700;letter-spacing:.04em}
.c13-mini-grid span.x{background:transparent;border-style:dashed;color:var(--text-muted)}
.c13-mini-grid span.hot{background:var(--mat);color:var(--surface);border-color:var(--mat)}
/* recipe ladder */
.c13-ladder{display:flex;flex-direction:column;gap:0}
.c13-rung{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;position:relative;padding-bottom:12px;animation:c13-rise .55s cubic-bezier(.16,1,.3,1) both}
.c13-rung:nth-child(2){animation-delay:.06s}.c13-rung:nth-child(3){animation-delay:.12s}.c13-rung:nth-child(4){animation-delay:.18s}
.c13-rung::before{content:"";position:absolute;left:18px;top:38px;bottom:0;width:2px;background:var(--border-strong)}
.c13-rung:last-child::before{display:none}
.c13-rung-n{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--mat);color:var(--mat);font-family:var(--font-display);font-size:17px;background:var(--surface)}
@keyframes c13-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes c13-slab{from{transform:translate(var(--dx,0),var(--dy,0))}}
@keyframes c13-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.c13-pulse{animation:c13-pulse 1.4s cubic-bezier(.4,0,.2,1) infinite}
.c13-fade{animation:c13-rise .45s cubic-bezier(.16,1,.3,1) both}
@media (prefers-reduced-motion:reduce){.c13-root *{animation:none!important;transition:none!important}}
`;

  function ensureCss() {
    if (typeof document === 'undefined' || !document.head) return;
    var el = document.getElementById('m8-comp34-stages-css');
    if (!el) {
      el = document.createElement('style');
      el.id = 'm8-comp34-stages-css';
      document.head.appendChild(el);
    }
    if (el.getAttribute('data-c13') === '1') return;
    el.appendChild(document.createTextNode(CSS_C13));
    el.setAttribute('data-c13', '1');
  }
  ensureCss();

  /* ── icons: stroke-width 2, currentColor, zero emoji ──────────────── */
  var ICONS = {
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.01"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    slice: '<path d="M4 20L20 4"/><path d="M9 20H4v-5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',
    pivot: '<path d="M19.5 10A8 8 0 0 0 5 7"/><path d="M4.5 3.5V7.5h4"/><path d="M4.5 14a8 8 0 0 0 14.5 3"/><path d="M19.5 20.5v-4h-4"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4v4h4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L19 4M15.5 7.5l2.5 2.5"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    table: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M9.5 10v9"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/>',
    merge: '<path d="M6 4v5a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6"/><path d="M18 4v5a6 6 0 0 1-6 6"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20M10.5 7.5v6M7.5 10.5h6"/>',
    layers: '<path d="M12 4l9 4.5-9 4.5-9-4.5z"/><path d="M3 13l9 4.5 9-4.5"/>',
    sum: '<path d="M18 5H6l6 7-6 7h12"/>',
    snapshot: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    map: '<path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>'
  };
  function ic(name, size) {
    var s = size || 16;
    return '<svg class="c13-ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function head(eyebrow, title, sub) {
    return '<div><div class="c13-eyebrow">' + eyebrow + '</div><h3 class="c13-h">' + title + '</h3>' + (sub ? '<p class="c13-sub">' + sub + '</p>' : '') + '</div>';
  }
  function seg(act, items, current, label) {
    return '<div class="c13-seg" role="group" aria-label="' + esc(label || '') + '">' + items.map(function (it) {
      return '<button type="button" data-act="' + act + '" data-v="' + it[0] + '" aria-pressed="' + (it[0] === current) + '">' + (it[2] ? ic(it[2], 14) : '') + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function safeApi(ctx, fn, arg) {
    try { if (ctx && ctx.api && typeof ctx.api[fn] === 'function') ctx.api[fn](arg); } catch (e) { /* noop */ }
  }
  function mountRoot(container) {
    container.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'c13-root';
    container.appendChild(root);
    return root;
  }

  /* ══════════════════════════════════════════════════════════════════
     STAGE 1 · comp-1-3-star-explorer
     ══════════════════════════════════════════════════════════════════ */
  var CASES = {
    olist: {
      id: 'olist', label: 'Olist', tag: 'Fato transacional', fact: 'fact_order_item',
      process: 'Venda de produtos no marketplace',
      grain: '1 item de pedido', rows: '112.642',
      keys: ['order_id (degenerada)', 'customer_key', 'seller_key', 'product_key', 'date_key'],
      measures: [['price', 'Aditiva', 'ok'], ['freight_value', 'Aditiva', 'ok'], ['pedidos = COUNT(DISTINCT order_id)', 'Contagem distinta', 'warn']],
      dims: [
        { id: 'dim_date', role: 'Quando', hier: ['Ano', 'Trimestre', 'Mês', 'Dia'] },
        { id: 'dim_seller', role: 'Quem vende', hier: ['Região', 'Estado', 'Cidade', 'Vendedor'] },
        { id: 'dim_customer', role: 'Quem compra', hier: ['Região', 'Estado', 'Cidade', 'Cliente'], inline: 'region · state · city' },
        { id: 'dim_product', role: 'O quê', hier: ['Categoria', 'Produto'] }
      ],
      chainDim: 'dim_customer', chain: ['dim_city', 'dim_state', 'dim_region'],
      question: 'Vendas por região do cliente', target: 'região',
      kimball: ['Venda de produtos no marketplace', '1 item de pedido — 112.642 linhas', 'dim_customer · dim_seller · dim_product · dim_date', 'price · freight_value · contagem distinta de order_id']
    },
    tcg: {
      id: 'tcg', label: 'TCGplayer', tag: 'Foto periódica', fact: 'fact_price',
      process: 'Precificação diária de cartas e selados',
      grain: '1 produto × 1 variante × 1 data de captura', rows: '5.951',
      keys: ['set_key', 'product_key', 'variant_key', 'date_key'],
      measures: [['market_price', 'Semi-aditiva', 'warn'], ['low · mid · high_price', 'Semi-aditivas', 'warn'], ['days_since_release', 'Não-aditiva', 'bad']],
      dims: [
        { id: 'dim_date', role: 'Quando (captura)', hier: ['Ano', 'Mês', 'Data de captura'] },
        { id: 'dim_set', role: 'Coleção', hier: ['Coleção'], attrs: 'set_id (identidade) · set_code (exibição) · nome' },
        { id: 'dim_product', role: 'O quê', hier: ['Tipo (carta/selado)', 'Raridade', 'Produto'], inline: 'type · rarity · product' },
        { id: 'dim_variant', role: 'Impressão', hier: ['Variante (Normal · Holofoil · Reverse Holofoil)'] }
      ],
      chainDim: 'dim_product', chain: ['dim_rarity', 'dim_type'],
      question: 'Preço por tipo de produto', target: 'tipo',
      kimball: ['Precificação diária de cartas e produtos selados', '1 produto × 1 variante × 1 data de captura — 5.951 linhas', 'dim_set · dim_product · dim_variant · dim_date', 'market_price · low/mid/high_price · days_since_release']
    }
  };
  var STAR_POS = [[95, 52], [465, 52], [95, 248], [465, 248]];

  function starSvg(cs, o) {
    // o: { topo, sel, trap, interactive, compact }
    var snow = o.topo === 'snow';
    var W = 560, H = snow ? 372 : 300;
    var fx = 280, fy = 150;
    var out = '<svg class="c13-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc((snow ? 'Floco de neve' : 'Esquema estrela') + ' do caso ' + cs.label) + '">';
    // edges
    cs.dims.forEach(function (d, i) {
      var p = STAR_POS[i];
      var hot = d.id === cs.chainDim;
      out += '<line class="' + (hot ? 'e-hot' : 'e') + '" x1="' + fx + '" y1="' + fy + '" x2="' + p[0] + '" y2="' + p[1] + '"/>';
    });
    // chain (snowflake)
    var chainX = [130, 290, 450];
    if (snow) {
      var prev = STAR_POS[2];
      cs.chain.forEach(function (c, i) {
        var x = chainX[i], y = 336;
        if (i === 0) out += '<path class="e-hot" d="M' + prev[0] + ' ' + (prev[1] + 25) + ' C ' + prev[0] + ' 300, ' + x + ' 300, ' + x + ' ' + (y - 17) + '"/>';
        else out += '<line class="e-hot" x1="' + (chainX[i - 1] + 56) + '" y1="' + y + '" x2="' + (x - 56) + '" y2="' + y + '"/>';
      });
    }
    // JOIN labels
    function pill(x, y, txt) {
      return '<g><rect class="lbl-pill" x="' + (x - 30) + '" y="' + (y - 10) + '" width="60" height="20" rx="10"/><text class="tmat" x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="10" font-weight="700">' + txt + '</text></g>';
    }
    var cp = STAR_POS[2];
    out += pill(fx + 0.6 * (cp[0] - fx), fy + 0.6 * (cp[1] - fy), 'JOIN 1');
    if (snow) {
      cs.chain.forEach(function (c, i) {
        if (i === 0) out += pill((cp[0] + chainX[0]) / 2 - 18, 298, 'JOIN 2');
        else out += pill((chainX[i - 1] + chainX[i]) / 2, 303, 'JOIN ' + (i + 2));
      });
    }
    // dims
    cs.dims.forEach(function (d, i) {
      var p = STAR_POS[i], w = 168, h = 52;
      var cls = 'n';
      if (o.sel === d.id) cls += ' n-sel';
      if (o.trap === 'setcode' && d.id === 'dim_set') cls = 'n-bad';
      var sub = d.role;
      if (!snow && d.inline) sub = d.inline;
      if (snow && d.id === cs.chainDim) sub = d.role + ' (só a chave)';
      out += '<g class="' + (o.interactive ? 'c13-hit' : '') + '"' + (o.interactive ? ' data-act="sel" data-v="' + d.id + '" tabindex="0" role="button" aria-label="Inspecionar ' + d.id + '"' : '') + '>' +
        '<rect class="' + cls + '" x="' + (p[0] - w / 2) + '" y="' + (p[1] - h / 2) + '" width="' + w + '" height="' + h + '" rx="10"/>' +
        '<text class="t mono" x="' + p[0] + '" y="' + (p[1] - 4) + '" text-anchor="middle" font-size="12" font-weight="600">' + d.id + '</text>' +
        '<text class="t2" x="' + p[0] + '" y="' + (p[1] + 13) + '" text-anchor="middle" font-size="10.5">' + esc(sub) + '</text></g>';
    });
    // chain nodes
    if (snow) {
      cs.chain.forEach(function (c, i) {
        var x = chainX[i], y = 336;
        out += '<g class="c13-fade" style="animation-delay:' + (i * 0.08) + 's"><rect class="n-soft" x="' + (x - 56) + '" y="' + (y - 17) + '" width="112" height="34" rx="9"/>' +
          '<text class="t mono" x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + c + '</text></g>';
      });
    }
    // fact
    var fcls = 'n-fact' + (o.sel === 'fact' ? ' n-sel' : '');
    if (o.trap === 'count') fcls = 'n-bad';
    out += '<g class="' + (o.interactive ? 'c13-hit' : '') + '"' + (o.interactive ? ' data-act="sel" data-v="fact" tabindex="0" role="button" aria-label="Inspecionar ' + cs.fact + '"' : '') + '>' +
      '<rect class="' + fcls + '" x="' + (fx - 95) + '" y="' + (fy - 42) + '" width="190" height="84" rx="12"/>' +
      '<text class="tmat" x="' + fx + '" y="' + (fy - 22) + '" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.2">' + cs.tag.toUpperCase() + '</text>' +
      '<text class="t mono" x="' + fx + '" y="' + (fy - 3) + '" text-anchor="middle" font-size="13.5" font-weight="700">' + cs.fact + '</text>' +
      '<text class="t2" x="' + fx + '" y="' + (fy + 15) + '" text-anchor="middle" font-size="10.5">' + esc(cs.grain) + '</text>' +
      '<text class="tm mono" x="' + fx + '" y="' + (fy + 31) + '" text-anchor="middle" font-size="10">' + cs.rows + ' linhas</text></g>';
    if (!snow) {
      out += '<text class="tm" x="' + fx + '" y="' + (H - 4) + '" text-anchor="middle" font-size="10.5">' + esc(cs.question) + ': fato → ' + cs.chainDim + ' = 1 JOIN</text>';
    }
    out += '</svg>';
    return out;
  }

  function hierHtml(d, lvl, interactive) {
    return '<div class="c13-hier">' + d.hier.map(function (h, i) {
      var b = interactive
        ? '<button type="button" data-act="lvl" data-v="' + i + '" aria-pressed="' + (i === lvl) + '">' + esc(h) + '</button>'
        : '<span class="c13-chip' + (i === lvl ? ' c13-chip--mat' : '') + '">' + esc(h) + '</span>';
      return (i ? '<span class="sep">›</span>' : '') + b;
    }).join('') + '</div>';
  }

  function inspectorHtml(cs, st) {
    if (st.sel === 'fact') {
      return '<div class="c13-card c13-fade">' +
        '<div class="c13-kicker">' + ic('table', 13) + 'Tabela fato · ' + cs.tag + '</div>' +
        '<div class="c13-mono" style="font-size:14px;font-weight:600">' + cs.fact + '</div>' +
        '<p class="c13-note"><strong>Grão:</strong> ' + esc(cs.grain) + '.</p>' +
        '<div class="c13-light"><span style="color:var(--solid);display:inline-flex">' + ic('check', 15) + '</span><span><strong>Teste do Grão:</strong> <span class="c13-mono">COUNT(*) ' + cs.rows + ' = chaves distintas ' + cs.rows + '</span></span></div>' +
        '<div class="c13-kicker" style="margin-top:12px">Chaves estrangeiras</div><div class="c13-row">' + cs.keys.map(function (k) { return '<span class="c13-code">' + k + '</span>'; }).join('') + '</div>' +
        '<div class="c13-kicker" style="margin-top:12px">Métricas &amp; aditividade</div>' +
        cs.measures.map(function (m) { return '<div class="c13-row" style="justify-content:space-between;margin-top:5px"><span class="c13-code">' + esc(m[0]) + '</span><span class="c13-chip c13-chip--' + m[2] + '">' + m[1] + '</span></div>'; }).join('') +
        '</div>';
    }
    var d = cs.dims.filter(function (x) { return x.id === st.sel; })[0] || cs.dims[0];
    var lvl = Math.min(st.lvl, d.hier.length - 1);
    var up = lvl > 0 ? d.hier[lvl - 1] : null, dn = lvl < d.hier.length - 1 ? d.hier[lvl + 1] : null;
    var nav = d.hier.length > 1
      ? '<p class="c13-note">Agrupando por <strong>' + esc(d.hier[lvl]) + '</strong>: ' +
        (up ? ic('up', 13) + ' <strong>roll-up</strong> sobe para ' + esc(up) : 'já é o topo da hierarquia') + ' · ' +
        (dn ? ic('down', 13) + ' <strong>drill-down</strong> desce para ' + esc(dn) : 'já é o nível mais fino') + '.</p>'
      : '<p class="c13-note">Dimensão de um único nível: serve para filtrar e agrupar, sem roll-up interno.</p>';
    var hop = '';
    if (d.id === cs.chainDim) {
      hop = st.topo === 'snow'
        ? '<div class="c13-light">' + ic('snow', 15) + '<span>No floco de neve, <strong>' + cs.target + '</strong> está a <strong>' + (cs.chain.length + 1) + ' JOINs</strong> da fato: ' + cs.fact + ' → ' + d.id + ' → ' + cs.chain.join(' → ') + '.</span></div>'
        : '<div class="c13-light">' + ic('star', 15) + '<span>Na estrela, a hierarquia inteira mora em ' + d.id + ': <strong>1 JOIN</strong> até ' + cs.target + '.</span></div>';
    }
    return '<div class="c13-card c13-fade">' +
      '<div class="c13-kicker">' + ic('layers', 13) + 'Tabela dimensão · ' + esc(d.role) + '</div>' +
      '<div class="c13-mono" style="font-size:14px;font-weight:600;margin-bottom:8px">' + d.id + '</div>' +
      (d.attrs ? '<p class="c13-note" style="margin:0 0 8px">' + esc(d.attrs) + '</p>' : '') +
      '<div class="c13-kicker">Hierarquia (geral → específico)</div>' + hierHtml(d, lvl, true) + nav + hop +
      '</div>';
  }

  function trapHtml(st) {
    if (st.trap === 'count') {
      return '<div class="c13-card c13-card--bad c13-fade">' +
        '<div class="c13-kicker" style="color:var(--danger-tx)">' + ic('alert', 13) + 'Defeito simulado · consulta executada sem erro</div>' +
        '<div class="c13-grid2">' +
          '<div><div class="c13-muted" style="font-size:11.5px">COUNT(*) sobre fact_order_item</div><div class="c13-big c13-big--bad">112.642</div><div class="c13-sec" style="font-size:12px">“vendas” — na verdade, itens</div></div>' +
          '<div><div class="c13-muted" style="font-size:11.5px">COUNT(DISTINCT order_id)</div><div class="c13-big c13-big--ok">99.433</div><div class="c13-sec" style="font-size:12px">pedidos (96.470 entregues)</div></div>' +
        '</div>' +
        '<div style="margin-top:10px"><div class="c13-bar c13-bar--ok"><i style="width:88.3%"></i></div><div class="c13-bar c13-bar--bad" style="margin-top:5px"><i style="width:100%"></i></div></div>' +
        '<p class="c13-note"><strong>+13,3% de inflação artificial</strong> em todos os meses. O grão é item; “uma venda” é pedido. Use contagem distinta.</p></div>';
    }
    if (st.trap === 'setcode') {
      return '<div class="c13-card c13-card--bad c13-fade">' +
        '<div class="c13-kicker" style="color:var(--danger-tx)">' + ic('alert', 13) + 'Defeito simulado · 0 erros, 0 avisos</div>' +
        '<div class="c13-merge">' +
          '<div class="c13-setbox"><div class="c13-mono">set_id A · set_code 30C</div><div>ME: 30th Celebration</div></div>' +
          '<div class="c13-setbox"><div class="c13-mono">set_id B · set_code 30C</div><div>ME: 30th Celebration Classic Collection</div></div>' +
        '</div>' +
        '<div style="text-align:center;margin:6px 0;color:var(--danger-tx)">' + ic('merge', 18) + '</div>' +
        '<div class="c13-setbox c13-setbox--bad"><div class="c13-mono" style="color:var(--danger-tx)">GROUP BY set_code → 30C</div><div>1 linha com o total das duas coleções — um valor que não pertence a nenhuma delas.</div></div>' +
        '<p class="c13-note">Identidade vem de <strong>set_id</strong> (ou chave substituta). <strong>set_code</strong> fica só como atributo de exibição.</p></div>';
    }
    return '<div class="c13-card c13-card--soft"><div class="c13-kicker">' + ic('alert', 13) + 'Simular defeito</div><p class="c13-note" style="margin:0">Ligue um dos botões vermelhos acima para ver um erro silencioso real das Aulas 5 e 6.</p></div>';
  }

  function renderKimball(st) {
    var cs = CASES[st.caseId];
    var titles = ['Processo de negócio', 'Grão', 'Dimensões', 'Fatos / métricas'];
    return '<div class="c13-head">' + head('Kimball &amp; Ross · 4 passos', 'Cada degrau restringe o próximo', 'Sem o grão, não há como escolher dimensões; sem as dimensões, não há onde pendurar as métricas.') +
      seg('case', [['olist', 'Olist · Vendas'], ['tcg', 'TCGplayer · Preços']], st.caseId, 'Caso') + '</div>' +
      '<div class="c13-stairs">' + titles.map(function (t, i) {
        return '<div class="c13-step"><span class="c13-step-lock">' + ic(i ? 'lock' : 'target', 15) + '</span><div class="c13-step-n">' + (i + 1) + '</div><div class="c13-step-t">' + t + '</div><div class="c13-step-v">' + esc(cs.kimball[i]) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="c13-card c13-card--soft"><div class="c13-row">' + ic('alert', 15) +
      '<span class="c13-sec" style="font-size:12.5px"><strong style="color:var(--text)">Por que a ordem é inegociável?</strong> Grão declarado errado contamina tudo: dimensões no nível errado e métricas que não existem naquele nível.</span></div></div>';
  }

  function renderGrain() {
    return head('O grão · a lente do microscópio', 'Um pedido, dois grãos possíveis', 'Preço, frete, produto e vendedor só existem no nível do item.') +
      '<div class="c13-split">' +
        '<div class="c13-receipt"><div class="c13-kicker">' + ic('table', 13) + 'Pedido #A · 1 nota fiscal</div>' +
          '<div class="r"><span>item 1 · Beleza</span><span>vendedor SP</span></div>' +
          '<div class="r"><span>item 2 · Casa</span><span>vendedor MG</span></div>' +
          '<div class="r"><span>item 3 · Casa</span><span>vendedor SP</span></div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<div class="c13-lens"><span class="c13-lens-ic" style="color:var(--danger-tx)">' + ic('x', 14) + '</span><div><strong>Grão = 1 pedido</strong> · 1 linha<div class="c13-sec" style="font-size:12px">Qual categoria? Qual vendedor? Teria que “escolher um” para o carrinho inteiro.</div></div></div>' +
          '<div class="c13-lens c13-lens--on"><span class="c13-lens-ic" style="color:var(--solid)">' + ic('check', 14) + '</span><div><strong>Grão = 1 item de pedido</strong> · 3 linhas<div class="c13-sec" style="font-size:12px">Responde por categoria e vendedor — e ainda sobe para o total do pedido.</div></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="c13-card"><div class="c13-kicker">' + ic('zoom', 13) + 'Olist · o mesmo dataset em dois grãos</div>' +
        '<div class="c13-row" style="justify-content:space-between"><span>1 linha por pedido</span><span class="c13-mono">99.433</span></div><div class="c13-bar"><i style="width:88.3%;background:var(--text-muted)"></i></div>' +
        '<div class="c13-row" style="justify-content:space-between;margin-top:8px"><span><strong>1 linha por item</strong> (grão declarado)</span><span class="c13-mono">112.642</span></div><div class="c13-bar"><i style="width:100%"></i></div>' +
      '</div>' +
      '<div class="c13-grid2">' +
        '<div class="c13-card c13-card--ok"><div class="c13-kicker" style="color:var(--solid)">' + ic('check', 13) + 'Teste do Grão · TCGplayer</div><div class="c13-mono" style="font-size:12px">COUNT(*) = COUNT(DISTINCT date, product_id, variant)</div><div class="c13-big c13-big--ok" style="margin-top:6px">5.951 = 5.951</div><p class="c13-note">Passou: nenhuma combinação duplicada.</p></div>' +
        '<div class="c13-card c13-card--bad"><div class="c13-kicker" style="color:var(--danger-tx)">' + ic('copy', 13) + 'Contraexemplo hipotético</div><div class="c13-mono" style="font-size:12px">linhas vs. chaves distintas</div><div class="c13-big c13-big--bad" style="margin-top:6px">5.980 ≠ 5.951</div><p class="c13-note">29 combinações duplicadas: toda soma de preços sairia inflada em silêncio.</p></div>' +
      '</div>';
  }

  function renderFactDim() {
    var fact = '<div class="c13-ribbon"><span class="h">date_k</span><span class="h">prod_k</span><span class="h">price</span><span class="h">freight</span>';
    for (var i = 0; i < 9; i++) fact += '<span>' + (20 + i) + '</span><span>p' + (31 + i * 7 % 40) + '</span><span class="m">' + (49 + i * 13 % 90) + ',90</span><span class="m">' + (12 + i * 3 % 9) + ',40</span>';
    fact += '</div>';
    var dim = '<div class="c13-wide"><span class="h">cust_k</span><span class="h">city</span><span class="h">state</span><span class="h">region</span><span class="h">segment</span><span class="h">since</span>' +
      '<span>c01</span><span>Campinas</span><span>SP</span><span>Southeast</span><span>B2C</span><span>2017</span>' +
      '<span>c02</span><span>Recife</span><span>PE</span><span>Northeast</span><span>B2C</span><span>2018</span>' +
      '<span>c03</span><span>Manaus</span><span>AM</span><span>North</span><span>B2C</span><span>2018</span></div>';
    return head('Anatomia', 'Fato longa e estreita · dimensão curta e larga', null) +
      '<div class="c13-split">' +
        '<div class="c13-card c13-card--mat"><div class="c13-kicker" style="color:var(--mat)">' + ic('table', 13) + 'Tabela fato · fact_order_item</div>' + fact +
          '<p class="c13-note">Só <strong>chaves</strong> e <strong>métricas</strong>. Milhões de linhas; cresce com a operação. <span class="c13-mono">… 112.642 linhas</span></p></div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          '<div class="c13-card"><div class="c13-kicker">' + ic('layers', 13) + 'Tabela dimensão · dim_customer</div>' + dim +
            '<p class="c13-note">Poucas linhas, muitas colunas de texto para <strong>filtrar</strong>, <strong>agrupar</strong> e <strong>rotular</strong>.</p></div>' +
          '<div class="c13-card c13-card--soft"><div class="c13-kicker">' + ic('up', 13) + 'Hierarquias (base do roll-up / drill-down)</div>' +
            '<div style="display:flex;flex-direction:column;gap:6px">' +
              hierHtml({ hier: ['Ano', 'Trimestre', 'Mês', 'Dia'] }, -1, false) +
              hierHtml({ hier: ['Tipo', 'Raridade', 'Carta'] }, -1, false) +
              hierHtml({ hier: ['Região', 'Estado', 'Cidade'] }, -1, false) +
            '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="c13-grid3">' +
        '<div class="c13-card"><div class="c13-op-h">' + ic('bolt', 15) + 'Transacional</div><p class="c13-note">1 linha por evento; inserida uma vez, nunca atualizada.</p><span class="c13-code">fact_order_item</span></div>' +
        '<div class="c13-card"><div class="c13-op-h">' + ic('camera', 15) + 'Foto periódica</div><p class="c13-note">1 linha por entidade por período — o <em>estado</em>, mesmo sem mudança.</p><span class="c13-code">fact_price</span></div>' +
        '<div class="c13-card"><div class="c13-op-h">' + ic('flag', 15) + 'Foto acumulativa</div><p class="c13-note">1 linha por ciclo de vida, atualizada a cada marco.</p><span class="c13-code">aprovado › pago › enviado › entregue</span></div>' +
      '</div>' +
      '<div class="c13-card c13-card--bad"><div class="c13-row">' + ic('key', 16) +
        '<span style="font-size:12.5px"><strong>Chave natural repetida:</strong> <span class="c13-code">30C</span> = <em>30th Celebration</em> <strong>e</strong> <em>Classic Collection</em>. Identidade é <span class="c13-code">set_id</span>; o código fica só para exibição.</span></div></div>';
  }

  function miniTopo(kind) {
    // compact star / snowflake for side-by-side comparison
    var o = '<svg class="c13-svg" viewBox="0 0 300 230" role="img" aria-label="' + (kind === 'star' ? 'Estrela: 1 JOIN até região' : 'Floco de neve: JOIN em cadeia até região') + '">';
    var F = [150, 70];
    var dims = kind === 'star'
      ? [[45, 22, 'dim_date'], [255, 22, 'dim_seller'], [255, 118, 'dim_product'], [45, 118, 'dim_customer']]
      : [[45, 22, 'dim_date'], [255, 22, 'dim_seller'], [255, 118, 'dim_product'], [45, 118, 'dim_customer']];
    dims.forEach(function (d) { o += '<line class="' + (d[2] === 'dim_customer' ? 'e-hot' : 'e') + '" x1="' + F[0] + '" y1="' + F[1] + '" x2="' + d[0] + '" y2="' + d[1] + '"/>'; });
    if (kind === 'snow') {
      o += '<path class="e-hot" d="M45 136 C45 160, 45 160, 45 178"/><line class="e-hot" x1="88" y1="196" x2="112" y2="196"/><line class="e-hot" x1="188" y1="196" x2="212" y2="196"/>';
    }
    dims.forEach(function (d) {
      o += '<rect class="n" x="' + (d[0] - 43) + '" y="' + (d[1] - 14) + '" width="86" height="28" rx="7"/><text class="t mono" x="' + d[0] + '" y="' + (d[1] + 4) + '" text-anchor="middle" font-size="9.5" font-weight="600">' + d[2] + '</text>';
    });
    if (kind === 'star') {
      o += '<text class="t2" x="45" y="146" text-anchor="middle" font-size="9">city · state · region</text>';
    } else {
      [[45, 'dim_city'], [150, 'dim_state'], [255, 'dim_region']].forEach(function (c) {
        o += '<rect class="n-soft" x="' + (c[0] - 38) + '" y="182" width="76" height="28" rx="7"/><text class="t mono" x="' + c[0] + '" y="200" text-anchor="middle" font-size="9.5" font-weight="600">' + c[1] + '</text>';
      });
    }
    o += '<rect class="n-fact" x="' + (F[0] - 52) + '" y="' + (F[1] - 18) + '" width="104" height="36" rx="9"/><text class="t mono" x="' + F[0] + '" y="' + (F[1] + 4) + '" text-anchor="middle" font-size="10" font-weight="700">fact_order_item</text>';
    o += '</svg>';
    return o;
  }

  function renderStarVsSnow() {
    var check = '<span class="ok">' + ic('check', 15) + '</span>';
    return head('Topologia', 'Quantos saltos até “região”?', 'Mesma pergunta — vendas por região do cliente — em duas topologias.') +
      '<div class="c13-grid2">' +
        '<div class="c13-card c13-card--ok"><div class="c13-row" style="justify-content:space-between"><div class="c13-op-h">' + ic('star', 15) + 'Esquema Estrela</div><span class="c13-chip c13-chip--ok">1 JOIN</span></div>' + miniTopo('star') +
          '<p class="c13-note">Dimensões desnormalizadas: a hierarquia inteira mora numa tabela só.</p></div>' +
        '<div class="c13-card"><div class="c13-row" style="justify-content:space-between"><div class="c13-op-h" style="color:var(--text-secondary)">' + ic('snow', 15) + 'Floco de Neve</div><span class="c13-chip c13-chip--warn">4 JOINs em cadeia</span></div>' + miniTopo('snow') +
          '<p class="c13-note">Menos texto repetido, mas JOIN sobre JOIN. Ótimo na Silver; caro no consumo.</p></div>' +
      '</div>' +
      '<div class="c13-card"><div class="c13-kicker">' + ic('dice', 13) + 'Matriz Barramento (Bus Matrix) · dimensões conformadas</div>' +
        '<div class="c13-tablewrap"><table class="c13-tbl"><thead><tr><th>Data Mart / processo</th><th>dim_set</th><th>dim_product</th><th>dim_variant</th><th>dim_date</th></tr></thead><tbody>' +
        '<tr><td><span class="c13-mono">mart_collectors</span> · Preços TCGplayer</td><td>' + check + '</td><td>' + check + '</td><td>' + check + '</td><td>' + check + '</td></tr>' +
        '<tr><td><span class="c13-mono">mart_stores</span> · Vendas de lojas</td><td>' + check + '</td><td>' + check + '</td><td>' + check + '</td><td>' + check + '</td></tr>' +
        '</tbody></table></div>' +
        '<p class="c13-note">Mesmas chaves, mesmos atributos, mesmo significado: cruzar preço de mercado com vendas compara exatamente os mesmos produtos e as mesmas datas.</p></div>';
  }

  function renderLabStar(st) {
    var cs = CASES[st.caseId];
    return '<div class="c13-head">' + head('Laboratório 1', 'Explorador de Star Schema', null) + '</div>' +
      '<div class="c13-row" style="justify-content:space-between">' +
        seg('case', [['olist', 'Olist · Fato transacional'], ['tcg', 'TCGplayer · Foto periódica']], st.caseId, 'Caso') +
        seg('topo', [['star', 'Estrela · 1 JOIN', 'star'], ['snow', 'Floco de neve · cadeia', 'snow']], st.topo, 'Topologia') +
      '</div>' +
      '<div class="c13-split">' +
        '<div class="c13-card" style="padding:10px">' + starSvg(cs, { topo: st.topo, sel: st.sel, trap: st.trap, interactive: true }) + '</div>' +
        '<div>' + inspectorHtml(cs, st) + '</div>' +
      '</div>' +
      '<div class="c13-row">' +
        '<span class="c13-kicker" style="margin:0">' + ic('alert', 13) + 'Simular defeito</span>' +
        '<button type="button" class="c13-btn c13-btn--danger" data-act="trap" data-v="count" aria-pressed="' + (st.trap === 'count') + '">Olist · COUNT(*) em vez de pedidos distintos</button>' +
        '<button type="button" class="c13-btn c13-btn--danger" data-act="trap" data-v="setcode" aria-pressed="' + (st.trap === 'setcode') + '">TCGplayer · set_code 30C como chave</button>' +
      '</div>' + trapHtml(st);
  }

  function renderAdditivity() {
    function col(name, ic1, a, b, ex, cls) {
      var dot = function (k) { return '<span class="c13-dot c13-dot--' + k + '"></span>'; };
      var lab = { ok: 'pode somar', bad: 'proibido', warn: 'só com garantia' };
      return '<div class="c13-card"><div class="c13-op-h" style="color:' + cls + '">' + ic(ic1, 15) + name + '</div>' +
        '<div class="c13-light">' + dot(a) + '<span><strong>Entre entidades</strong> (mesma data) · ' + lab[a] + '</span></div>' +
        '<div class="c13-light">' + dot(b) + '<span><strong>Ao longo do tempo</strong> · ' + lab[b] + '</span></div>' +
        '<p class="c13-note">' + ex + '</p></div>';
    }
    var u1 = 18989.68, u2 = 51967.84;
    return head('Aditividade', 'O semáforo do SUM()', 'Antes de somar, pergunte: somar ao longo de quê?') +
      '<div class="c13-grid4">' +
        col('Aditiva', 'sum', 'ok', 'ok', '<span class="c13-code">price</span> <span class="c13-code">freight_value</span>', 'var(--solid)') +
        col('Semi-aditiva', 'snapshot', 'ok', 'bad', '<span class="c13-code">market_price</span>, estoque, saldo', 'var(--shaky)') +
        col('Não-aditiva', 'x', 'bad', 'bad', 'média, %, margem — recalcule da fato', 'var(--danger-tx)') +
        col('Contagem distinta', 'target', 'warn', 'warn', 'soma só se cada entidade cai em 1 grupo', 'var(--shaky)') +
      '</div>' +
      '<div class="c13-card"><div class="c13-kicker">' + ic('alert', 13) + 'Aula 6 · TCGplayer · uma cópia de cada carta</div>' +
        '<div class="c13-row" style="justify-content:space-between"><span><strong>Fixando 07/11/2026</strong> (correto)</span><span class="c13-mono c13-usd" style="color:var(--solid)">US$ 18.989,68</span></div>' +
        '<div class="c13-bar c13-bar--ok"><i style="width:' + (u1 / u2 * 100).toFixed(1) + '%"></i></div>' +
        '<div class="c13-row" style="justify-content:space-between;margin-top:8px"><span><strong>Somando as 5 datas</strong> (sem sentido)</span><span class="c13-mono c13-usd" style="color:var(--danger-tx)">US$ 51.967,84</span></div>' +
        '<div class="c13-bar c13-bar--bad"><i style="width:100%"></i></div>' +
        '<p class="c13-note">Mês com duas capturas? O relatório mensal usa <strong>a última captura</strong>, nunca a soma das duas.</p></div>';
  }

  M8.STAGES['comp-1-3-star-explorer'] = function render(container, ctx) {
    ensureCss();
    var state = (ctx && ctx.state) || 'kimball';
    var st = { caseId: 'olist', topo: 'star', sel: 'fact', lvl: 0, trap: null, touched: {} };
    var root = mountRoot(container);

    function draw() {
      var html;
      switch (state) {
        case 'grain': html = renderGrain(); break;
        case 'fact-dim': html = renderFactDim(); break;
        case 'star-vs-snowflake': html = renderStarVsSnow(); break;
        case 'lab-star': html = renderLabStar(st); break;
        case 'additivity': html = renderAdditivity(); break;
        default: html = renderKimball(st);
      }
      root.innerHTML = html;
    }
    function onClick(ev) {
      var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!t || !root.contains(t)) return;
      var act = t.getAttribute('data-act'), v = t.getAttribute('data-v');
      if (act === 'case') { st.caseId = v; st.sel = 'fact'; st.lvl = 0; if (st.trap === 'count' && v !== 'olist') st.trap = null; if (st.trap === 'setcode' && v !== 'tcg') st.trap = null; }
      else if (act === 'topo') { st.topo = v; st.sel = CASES[st.caseId].chainDim; st.lvl = 0; }
      else if (act === 'sel') { st.sel = v; st.lvl = 0; }
      else if (act === 'lvl') { st.lvl = parseInt(v, 10) || 0; }
      else if (act === 'trap') {
        if (st.trap === v) st.trap = null;
        else {
          st.trap = v;
          st.caseId = v === 'count' ? 'olist' : 'tcg';
          st.sel = v === 'count' ? 'fact' : 'dim_set';
          st.lvl = 0;
          st.touched[v] = true;
          if (!st.done && st.touched.count && st.touched.setcode) { st.done = true; safeApi(ctx, 'notifyInteractionComplete'); }
        }
      }
      draw();
      var again = root.querySelector('[data-act="' + act + '"][data-v="' + v + '"]');
      if (again && again.focus) { try { again.focus({ preventScroll: true }); } catch (e) { again.focus(); } }
    }
    function onKey(ev) {
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.getAttribute && ev.target.getAttribute('role') === 'button' && ev.target.hasAttribute('data-act')) {
        ev.preventDefault(); ev.stopPropagation(); onClick(ev);
      }
    }
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    draw();
    return function cleanup() {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKey);
    };
  };

  /* ══════════════════════════════════════════════════════════════════
     STAGE 2 · comp-1-3-olap-cube
     ══════════════════════════════════════════════════════════════════ */
  var CS = 30, COS = 0.8660254, SIN = 0.5;
  function isoPt(O, x, y, z, s) {
    s = s || CS;
    return [O[0] + (x - z) * COS * s, O[1] + (x + z) * SIN * s - y * s];
  }
  function poly(pts, cls, extra) {
    return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"' + (extra || '') + '/>';
  }
  /* cubeFaces: draws the three visible faces of a 3×3×3 cube.
     clsFn(i,j,k) → '' | 'on' | 'dim' | 'bad' for the 3D cell (i=set, j=rarity, k=variant). */
  function cubeFaces(O, clsFn, s, skipFn) {
    var out = '';
    var i, j, k;
    for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) {
      if (skipFn && skipFn(i, 2, k)) continue;
      out += poly([isoPt(O, i, 3, k, s), isoPt(O, i + 1, 3, k, s), isoPt(O, i + 1, 3, k + 1, s), isoPt(O, i, 3, k + 1, s)], 'f top ' + clsFn(i, 2, k));
    }
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      if (skipFn && skipFn(i, j, 2)) continue;
      out += poly([isoPt(O, i, j, 3, s), isoPt(O, i + 1, j, 3, s), isoPt(O, i + 1, j + 1, 3, s), isoPt(O, i, j + 1, 3, s)], 'f lft ' + clsFn(i, j, 2));
    }
    for (k = 0; k < 3; k++) for (j = 0; j < 3; j++) {
      if (skipFn && skipFn(2, j, k)) continue;
      out += poly([isoPt(O, 3, j, k, s), isoPt(O, 3, j, k + 1, s), isoPt(O, 3, j + 1, k + 1, s), isoPt(O, 3, j + 1, k, s)], 'f rgt ' + clsFn(2, j, k));
    }
    return out;
  }
  function cubeSvg(mode, opt) {
    opt = opt || {};
    var compact = !!opt.compact;
    var s = compact ? 17 : CS;
    var W = compact ? 150 : 400, H = compact ? 132 : 290;
    var O = compact ? [72, 68] : [165, 150];
    var out = '<svg class="c13-svg c13-cube" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cubo OLAP · ' + esc(mode) + '">';
    var none = function () { return ''; };
    var all = function (c) { return function () { return c; }; };

    if (mode === 'trap') {
      for (var g = 4; g >= 1; g--) {
        var Og = [O[0] + g * (compact ? 6 : 12), O[1] - g * (compact ? 5 : 10)];
        out += poly([isoPt(Og, 0, 3, 0, s), isoPt(Og, 3, 3, 0, s), isoPt(Og, 3, 3, 3, s), isoPt(Og, 3, 0, 3, s), isoPt(Og, 0, 0, 3, s), isoPt(Og, 0, 3, 3, s)], 'ghost');
      }
      out += cubeFaces(O, all('bad'), s);
    } else if (mode === 'slice') {
      out += cubeFaces(O, function (i) { return i === 0 ? 'dim' : 'dim'; }, s, function (i) { return i === 0; });
      var d = compact ? 14 : 34;
      var Os = [O[0] - d * COS, O[1] - d * SIN - (compact ? 4 : 10)];
      var slab = '';
      for (var k = 0; k < 3; k++) slab += poly([isoPt(Os, 0, 3, k, s), isoPt(Os, 1, 3, k, s), isoPt(Os, 1, 3, k + 1, s), isoPt(Os, 0, 3, k + 1, s)], 'f top on');
      for (var j = 0; j < 3; j++) slab += poly([isoPt(Os, 0, j, 3, s), isoPt(Os, 1, j, 3, s), isoPt(Os, 1, j + 1, 3, s), isoPt(Os, 0, j + 1, 3, s)], 'f lft on');
      for (k = 0; k < 3; k++) for (j = 0; j < 3; j++) slab += poly([isoPt(Os, 1, j, k, s), isoPt(Os, 1, j, k + 1, s), isoPt(Os, 1, j + 1, k + 1, s), isoPt(Os, 1, j + 1, k, s)], 'f rgt on');
      out += '<g class="slab" style="--dx:' + (d * COS).toFixed(1) + 'px;--dy:' + (d * SIN + (compact ? 4 : 10)).toFixed(1) + 'px">' + slab + '</g>';
    } else if (mode === 'rollup') {
      out += cubeFaces(O, all('dim'), s);
    } else if (mode === 'dice') {
      out += cubeFaces(O, function (i, j) { return j <= 1 ? 'on' : 'dim'; }, s);
    } else if (mode === 'drill') {
      out += cubeFaces(O, function (i, j, k) { return (i === 1 && j === 2 && k === 1) ? 'on' : 'dim'; }, s);
    } else {
      out += cubeFaces(O, none, s);
    }

    if (compact) {
      var glyph = { rollup: 'up', drill: 'down', slice: 'slice', dice: 'dice', pivot: 'pivot', trap: 'alert' }[mode];
      if (glyph) out += '<g transform="translate(124 4) scale(0.9)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--mat)">' + ICONS[glyph] + '</g>';
    }
    if (!compact) {
      // axis labels
      var xa = isoPt(O, 1.5, 0, 3), za = isoPt(O, 3, 0, 1.5), ya = isoPt(O, 0, 1.5, 3);
      var lx = mode === 'pivot' ? 'Variante' : 'Set', lz = mode === 'pivot' ? 'Set' : 'Variante';
      out += '<text class="ax" x="' + (xa[0] - 26) + '" y="' + (xa[1] + 26) + '" text-anchor="middle">' + lx + '</text>';
      out += '<text class="ax" x="' + (za[0] + 30) + '" y="' + (za[1] + 26) + '" text-anchor="middle">' + lz + '</text>';
      out += '<text class="ax" x="' + (ya[0] - 14) + '" y="' + (ya[1]) + '" text-anchor="end">Raridade</text>';
      var stamp = isoPt(O, 0, 3, 0);
      out += '<text class="tick" x="' + stamp[0] + '" y="' + (stamp[1] - 12) + '" text-anchor="middle">data fixada · 07/11/2026</text>';

      if (mode === 'rollup') {
        out += '<g class="c13-fade">';
        var bx = 318;
        ['RGB Rare', '… 11', 'Common'].forEach(function (t, n) {
          out += '<rect class="side" x="' + (bx - 34) + '" y="' + (92 + n * 40) + '" width="68" height="34" rx="6"/><text class="t" x="' + bx + '" y="' + (113 + n * 40) + '" text-anchor="middle" font-size="10" font-weight="600">' + t + '</text>';
        });
        out += '<path class="arrow" d="M240 150 C 262 150, 266 150, 280 150"/><path class="arrow" d="M273 144l7 6-7 6"/>';
        out += '<text class="tick" x="' + bx + '" y="222" text-anchor="middle">13 raridades</text></g>';
      }
      if (mode === 'drill') {
        var c = isoPt(O, 1.5, 3, 1.5);
        out += '<path class="arrow c13-fade" d="M' + c[0] + ' ' + c[1] + ' C ' + (c[0] + 60) + ' ' + (c[1] - 30) + ', 270 70, 290 70"/>';
        out += '<g class="c13-fade">';
        for (var r = 0; r < 2; r++) for (var q = 0; q < 3; q++) out += '<rect class="side" x="' + (292 + q * 32) + '" y="' + (52 + r * 32) + '" width="28" height="28" rx="5"/>';
        out += '<text class="tick" x="340" y="130" text-anchor="middle">1 célula por carta</text></g>';
      }
      if (mode === 'pivot') {
        out += '<g class="c13-fade"><path class="arrow" d="M300 92 A 46 46 0 1 1 262 168"/><path class="arrow" d="M256 160l6 9 9-5"/><text class="tick" x="320" y="214" text-anchor="middle">mesmas células, eixos trocados</text></g>';
      }
      if (mode === 'trap') {
        out += '<text class="tbad" x="330" y="58" text-anchor="middle" font-size="10.5" font-weight="700">5 datas empilhadas</text><text class="tbad" x="330" y="74" text-anchor="middle" font-size="10">somadas por engano</text>';
      }
      if (mode === 'slice') {
        out += '<text class="tmat" x="64" y="40" text-anchor="middle" font-size="10.5" font-weight="700">set = ASC</text><text class="tick" x="64" y="54" text-anchor="middle">fatia 2D</text>';
      }
      if (mode === 'dice') {
        out += '<text class="tmat" x="330" y="210" text-anchor="middle" font-size="10.5" font-weight="700">subcubo</text><text class="tick" x="330" y="224" text-anchor="middle">4 raridades × 3 variantes</text>';
      }
    }
    out += '</svg>';
    return out;
  }

  var LEVELS = [
    ['0', '000', 'set · raridade · variante', true, true],
    ['1', '001', 'set · raridade', true, true],
    ['2', '010', 'set · variante', true, false],
    ['3', '011', 'set', true, true],
    ['4', '100', 'raridade · variante', true, false],
    ['5', '101', 'raridade', true, false],
    ['6', '110', 'variante', true, false],
    ['7', '111', 'total geral', true, true]
  ];
  function levelsTable(onGid) {
    var ok = '<span class="ok">' + ic('check', 14) + '</span>', no = '<span class="no">·</span>';
    return '<div class="c13-tablewrap"><table class="c13-tbl"><thead><tr><th>grouping_id</th><th>bits</th><th>nível (sempre com a data)</th><th>CUBE</th><th>ROLLUP</th></tr></thead><tbody>' +
      LEVELS.map(function (l) {
        return '<tr class="' + (l[0] === onGid ? 'is-on' : '') + '"><td class="c13-mono">' + l[0] + '</td><td class="c13-mono">' + l[1] + '</td><td>' + l[2] + '</td><td>' + (l[3] ? ok : no) + '</td><td>' + (l[4] ? ok : no) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  var OPS = {
    base: {
      label: 'Cubo base', icon: 'cube', gid: '0 · 000', cells: '524 células', change: 'nível mais fino do cubo',
      q: 'Visão geral: Set × Raridade × Variante em 07/11/2026, resumindo 5.951 linhas da fato.',
      body: function () { return levelsTable('0'); }
    },
    rollup: {
      label: 'Roll-up', icon: 'up', gid: '5 · 101', cells: '13 células', change: 'granularidade ↓ (sobe para Raridade)',
      q: 'Q1 · Qual o preço médio de uma carta por raridade em 07/11, ignorando coleção e variante?',
      body: function () {
        return '<table class="c13-tbl"><thead><tr><th>Raridade</th><th class="num">Preço médio</th></tr></thead><tbody>' +
          '<tr><td>RGB Rare</td><td class="num">' + USD('3.973,48') + '</td></tr>' +
          '<tr class="is-on"><td>Special Illustration Rare</td><td class="num">' + USD('76,32') + '</td></tr>' +
          '<tr><td class="c13-muted">… 10 raridades intermediárias</td><td class="num c13-muted">…</td></tr>' +
          '<tr><td>Common</td><td class="num">' + USD('0,20') + '</td></tr></tbody></table>';
      }
    },
    drill: {
      label: 'Drill-down', icon: 'down', gid: 'abaixo do cubo · fato', cells: '1 linha por carta', change: 'granularidade ↑ (desce para Carta)',
      q: 'De Special Illustration Rare (média US$ 76,32) para as cartas individuais.',
      body: function () {
        return '<table class="c13-tbl"><thead><tr><th>Carta (SIR)</th><th class="num">Preço</th></tr></thead><tbody>' +
          '<tr><td>Mega Gengar ex</td><td class="num">' + USD('614,27') + '</td></tr>' +
          '<tr><td>Pikachu ex 276/217</td><td class="num">' + USD('571,17') + '</td></tr>' +
          '<tr><td>Mega Dragonite ex</td><td class="num">' + USD('402,35') + '</td></tr>' +
          '<tr><td class="c13-muted">… demais cartas SIR</td><td class="num c13-muted">…</td></tr></tbody></table>';
      }
    },
    slice: {
      label: 'Slice', icon: 'slice', gid: 'filtro em set', cells: '1 coleção · fatia 2D', change: 'dimensões 3 → 2',
      q: 'Q2 · Quais as 5 cartas mais caras apenas da coleção ME: Ascended Heroes (ASC) em 07/11?',
      body: function () {
        return '<div class="c13-light">' + ic('slice', 15) + '<span><strong>Filtro:</strong> <span class="c13-code">set = \'ME: Ascended Heroes\'</span> — 1 membro de 1 dimensão.</span></div>' +
          '<div class="c13-light">' + ic('dice', 15) + '<span><strong>Restam:</strong> Raridade × Variante — a fatia plana do cubo.</span></div>' +
          '<div class="c13-light">' + ic('target', 15) + '<span><strong>Célula exemplo:</strong> SIR × Holofoil → 14 cartas, média ' + USD('145,20') + '.</span></div>';
      }
    },
    dice: {
      label: 'Dice', icon: 'dice', gid: '4 · 100', cells: 'até 4 × 3 = 12 células', change: 'subcubo (vários membros, várias dimensões)',
      q: 'Q4 · Preço médio das 4 raridades mais baixas × as 3 variantes.',
      body: function () {
        var rows = [['Common', 1, 0, 1], ['Uncommon', 1, 0, 1], ['Rare', 0, 1, 1], ['Double Rare', 0, 1, 0]];
        var g = '<div class="c13-mini-grid" style="grid-template-columns:1.3fr repeat(3,1fr)"><span class="h"></span><span class="h">Normal</span><span class="h">Holofoil</span><span class="h">Reverse</span>';
        rows.forEach(function (r) { g += '<span class="h" style="text-align:left">' + r[0] + '</span>' + [1, 2, 3].map(function (n) { return r[n] ? '<span>célula</span>' : '<span class="x">vazia</span>'; }).join(''); });
        g += '</div>';
        return g + '<p class="c13-note">Leitura da aula: <strong>Reverse Holofoil ≈ 1,7× mais cara que Normal</strong>. Células vazias onde a variante não existe para a raridade (padrão ilustrativo).</p>';
      }
    },
    pivot: {
      label: 'Pivot', icon: 'pivot', gid: 'inalterado', cells: 'mesmas células', change: 'só o layout (linhas ↔ colunas)',
      q: 'Q3 · Valor de mercado de cada coleção (linhas) em cada mês (colunas).',
      body: function () {
        return '<div class="c13-grid2">' +
          '<div><div class="c13-kicker">Antes · lista longa</div><table class="c13-tbl"><tbody>' +
            '<tr><td>30th Celebration</td><td class="c13-mono">2026-09</td><td class="num">' + USD('1.349,93') + '</td></tr>' +
            '<tr><td>30th Celebration</td><td class="c13-mono">2026-11</td><td class="num">' + USD('12.403,41') + '</td></tr></tbody></table></div>' +
          '<div><div class="c13-kicker">Depois · tabela cruzada</div><table class="c13-tbl"><thead><tr><th>Coleção</th><th class="num">2026-09</th><th class="num">2026-11</th></tr></thead><tbody>' +
            '<tr class="is-bad"><td>30th Celebration</td><td class="num">' + USD('1.349,93') + '</td><td class="num">' + USD('12.403,41') + '</td></tr></tbody></table></div>' +
          '</div><div class="c13-light" style="border-color:var(--shaky)">' + ic('alert', 15) + '<span><strong>Alerta de cobertura:</strong> o salto de 9× não é valorização — em setembro as 3 cartas RGB Rare ainda não tinham preço (pré-venda).</span></div>';
      }
    },
    trap: {
      label: 'Somar datas', icon: 'alert', gid: 'data agregada (proibido)', cells: '5 capturas somadas', change: 'semi-aditiva somada no tempo',
      q: 'Quanto custa comprar uma cópia de cada carta?',
      body: function () {
        return '<div class="c13-grid2">' +
          '<div class="c13-card c13-card--ok" style="padding:10px 12px"><div class="c13-muted" style="font-size:11.5px">Fixando 07/11/2026</div><div class="c13-big c13-big--ok">' + USD('18.989,68') + '</div><div class="c13-sec" style="font-size:12px">real</div></div>' +
          '<div class="c13-card c13-card--bad c13-pulse" style="padding:10px 12px"><div class="c13-muted" style="font-size:11.5px">Somando 5 datas</div><div class="c13-big c13-big--bad">' + USD('51.967,84') + '</div><div class="c13-sec" style="font-size:12px">inflado ≈ 2,7×</div></div>' +
          '</div><p class="c13-note">market_price é <strong>semi-aditiva</strong>: soma entre cartas na mesma data, nunca entre datas. Por isso a data fica presente nos 8 níveis do cubo.</p>';
      }
    }
  };
  var OP_ORDER = ['rollup', 'drill', 'slice', 'dice', 'pivot'];

  function renderCubeIntro() {
    return head('Cubo OLAP · TCGplayer', 'Células internas, faces e bordas — tudo pré-calculado', null) +
      '<div class="c13-split">' +
        '<div class="c13-card" style="padding:8px">' + cubeSvg('base') + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          '<div class="c13-badges" style="grid-template-columns:1fr 1fr"><div class="c13-badge"><b>Níveis</b><span>2³ = 8</span></div><div class="c13-badge"><b>Células</b><span>524 ← 5.951 linhas</span></div></div>' +
          '<div class="c13-card c13-card--soft" style="padding:10px 12px"><div class="c13-kicker">Onde o cubo mora</div>' +
            '<div class="c13-row"><span class="c13-chip">MOLAP · motor dedicado</span><span class="c13-chip c13-chip--mat">ROLAP · tabela sumarizada</span><span class="c13-chip">HOLAP · híbrido</span></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="c13-card"><div class="c13-kicker">' + ic('layers', 13) + 'CUBE (8 níveis) × ROLLUP (4 degraus da esquerda para a direita)</div>' + levelsTable('-') +
        '<p class="c13-note">Bit 1 = dimensão agregada. <span class="c13-code">7 = 111</span> é o total geral; o NULL desse subtotal não se confunde com um NULL real.</p></div>';
  }

  function renderOpsOverview() {
    var meta = {
      rollup: ['Sobe na hierarquia; o cubo encolhe.', ['granularidade']],
      drill: ['Desce na hierarquia; o cubo se expande.', ['granularidade']],
      slice: ['1 membro de 1 dimensão; sobra uma fatia 2D.', ['filtro', 'dimensões']],
      dice: ['Vários membros em 2+ dimensões; sobra um subcubo.', ['filtro']],
      pivot: ['Gira os eixos; mesmos dados.', ['layout']]
    };
    var tags = ['granularidade', 'filtro', 'dimensões', 'layout'];
    return head('As 5 operações', 'O que cada movimento faz com o cubo', 'Pergunte: mudou a granularidade? filtrou membros? ou só girou?') +
      '<div class="c13-grid3">' + OP_ORDER.map(function (k) {
        var op = OPS[k];
        return '<div class="c13-card c13-op"><div class="c13-op-h">' + ic(op.icon, 15) + op.label + '</div>' +
          '<div style="max-width:170px;margin:0 auto">' + cubeSvg(k, { compact: true }) + '</div>' +
          '<p class="c13-note" style="margin:0">' + meta[k][0] + '</p>' +
          '<div class="c13-row">' + tags.map(function (t) { return '<span class="c13-tag' + (meta[k][1].indexOf(t) >= 0 ? ' c13-tag--on' : '') + '">' + t + '</span>'; }).join('') + '</div></div>';
      }).join('') +
      '<div class="c13-card c13-card--mat c13-op"><div class="c13-op-h">' + ic('target', 15) + 'Regra de bolso</div>' +
        '<p class="c13-note" style="margin:0"><strong>Slice</strong> = 1 valor de 1 dimensão.<br><strong>Dice</strong> = vários valores, várias dimensões.<br><strong>Pivot</strong> nunca filtra nem muda granularidade.</p></div>' +
      '</div>';
  }

  function renderLabCube(st) {
    var op = OPS[st.op];
    return '<div class="c13-head">' + head('Laboratório 2', 'Cubo OLAP vivo', null) +
      '<button type="button" class="c13-btn" data-act="op" data-v="base" aria-pressed="' + (st.op === 'base') + '">' + ic('reset', 14) + 'Cubo base</button></div>' +
      '<div class="c13-opbar">' + OP_ORDER.map(function (k) {
        return '<button type="button" class="c13-btn" data-act="op" data-v="' + k + '" aria-pressed="' + (st.op === k) + '">' + ic(OPS[k].icon, 14) + OPS[k].label + '</button>';
      }).join('') +
      '<button type="button" class="c13-btn c13-btn--danger" data-act="op" data-v="trap" aria-pressed="' + (st.op === 'trap') + '">' + ic('alert', 14) + 'Somar datas (semi-aditiva)</button></div>' +
      '<div class="c13-split">' +
        '<div class="c13-card" style="padding:8px">' + cubeSvg(st.op === 'base' ? 'base' : st.op) + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px" class="c13-fade">' +
          '<div class="c13-badges"><div class="c13-badge"><b>grouping_id</b><span>' + op.gid + '</span></div><div class="c13-badge"><b>Células</b><span>' + op.cells + '</span></div><div class="c13-badge"><b>Efeito</b><span>' + op.change + '</span></div></div>' +
          '<p class="c13-q">' + op.q.replace('US$ 76,32', USD('76,32')) + '</p>' +
          '<div class="c13-card" style="padding:10px 12px">' + op.body() + '</div>' +
        '</div>' +
      '</div>';
  }

  function renderViewsVsMv() {
    function col(title, ic1, name, stores, before, after, verdict, cls) {
      return '<div class="c13-card ' + cls + '"><div class="c13-op-h">' + ic(ic1, 15) + title + '</div>' +
        '<div class="c13-code" style="display:inline-block;margin:6px 0">' + name + '</div>' +
        '<p class="c13-note" style="margin:0 0 8px">' + stores + '</p>' +
        '<div class="c13-row" style="justify-content:space-between"><span class="c13-muted" style="font-size:11.5px">antes</span><span class="c13-mono">' + before + '</span></div>' +
        '<div class="c13-row" style="justify-content:space-between"><span class="c13-muted" style="font-size:11.5px">depois da carga</span><span class="c13-mono" style="font-weight:700">' + after + '</span></div>' +
        '<div style="margin-top:8px">' + verdict + '</div></div>';
    }
    function bench(label, v, w, hot) {
      return '<div class="c13-row" style="justify-content:space-between;margin-top:7px"><span style="font-size:12px">' + label + '</span><span class="c13-mono">' + v + '</span></div><div class="c13-bar' + (hot ? ' c13-bar--ok' : '') + '"><i style="width:' + w + '%"></i></div>';
    }
    return head('O tempo de um relatório', 'Quem muda quando chega um dado novo?', null) +
      '<div class="c13-card c13-card--soft c13-row" style="padding:10px 12px">' + ic('clock', 15) + '<span style="font-size:12.5px"><strong>10/11</strong> · nova captura do <em>Pikachu ex 276/217</em> aterrissa em <span class="c13-code">db_ingestion</span>: ' + USD('600,00') + '</span></div>' +
      '<div class="c13-grid3">' +
        col('View virtual', 'eye', 'v_card_price_latest', 'Guarda só a consulta; recalcula max(date) na leitura.', USD('571,17'), USD('600,00'), '<span class="c13-chip c13-chip--ok">' + ic('check', 12) + 'atualizou sozinha</span>', '') +
        col('Snapshot congelado', 'snapshot', 'mv_card_price_2026_09', 'Guarda 1.226 linhas físicas copiadas no fechamento.', USD('1.049,08'), USD('1.049,08'), '<span class="c13-chip c13-chip--mat">' + ic('lock', 12) + 'intacto para auditoria</span>', 'c13-card--mat') +
        col('MV incremental', 'bolt', 'agg_sales_month_region', 'Gatilho de INSERT. Carga com TRUNCATE + recarga não limpa o destino.', 'Norte 1.796', 'Norte 3.592', '<span class="c13-chip c13-chip--bad">' + ic('alert', 12) + 'contagem dobrou</span>', 'c13-card--bad') +
      '</div>' +
      '<div class="c13-grid2">' +
        '<div class="c13-card"><div class="c13-kicker">' + ic('clock', 13) + 'Olist · mesma pergunta, 3 caminhos (escala log)</div>' +
          bench('Agregado materializado · 107 linhas', '0,002 s', 10, true) +
          bench('Fato + JOINs · 112.642 linhas', '0,06 s', 59) +
          bench('DuckDB lendo Parquet no lake', '0,47 s', 89) +
          '<p class="c13-note">30× mais rápido que a fato — e os três bateram no dígito (Norte 1.796 · Sudeste 66.193).</p></div>' +
        '<div class="c13-card c13-card--soft"><div class="c13-kicker">' + ic('reset', 13) + 'Refreshable MV</div>' +
          '<p class="c13-note" style="margin:0">Recalcula a consulta inteira numa tabela nova e faz <strong>troca atômica</strong>: nenhum leitor vê resultado pela metade. Serve para JOINs e cargas com TRUNCATE.</p>' +
          '<div class="c13-light">' + ic('alert', 15) + '<span><span class="c13-code">DEPENDS ON</span> só ordena agendamentos automáticos: em atualização manual, espere a fato antes do agregado.</span></div></div>' +
      '</div>';
  }

  function renderTraps() {
    var traps = [
      ['pivot', 'Slice × Dice × Pivot', 'Chamar 2 regiões de “slice” ou achar que pivot filtra.', 'Slice = 1 valor de 1 dimensão. Dice = vários. Pivot só gira.'],
      ['sum', 'Somar no tempo', USD('51.967,84') + ' somando 5 datas.', 'Fixe uma data: ' + USD('18.989,68') + '. Nada de média de médias.'],
      ['copy', 'COUNT(*) no grão errado', '112.642 “vendas”.', '99.433 pedidos: contagem distinta de order_id.'],
      ['key', 'Chave natural repetida', 'GROUP BY set_code funde 30C.', 'Identidade = set_id ou chave substituta.'],
      ['eye', 'Cobertura ≠ valorização', 'Salto de 9× na 30th Celebration.', 'Compare a mesma carta e variante nos dois pontos.'],
      ['map', 'Negócio indefinido', 'Região do cliente ou do vendedor?', 'Documente a definição — e feche a Q21(b) com a decisão de mercado.']
    ];
    return head('Armadilhas · Q5, Q6, Q21(b)', 'Seis erros que rodam sem mensagem de erro', null) +
      '<div class="c13-grid3">' + traps.map(function (t, n) {
        return '<div class="c13-card c13-fade" style="animation-delay:' + (n * 0.05) + 's"><div class="c13-op-h" style="color:var(--danger-tx)">' + ic(t[0], 15) + (n + 1) + '. ' + t[1] + '</div>' +
          '<div class="c13-light" style="border-color:color-mix(in srgb,var(--danger-tx) 40%,var(--border))">' + ic('x', 14) + '<span>' + t[2] + '</span></div>' +
          '<div class="c13-light" style="border-color:color-mix(in srgb,var(--solid) 45%,var(--border))">' + ic('check', 14) + '<span>' + t[3] + '</span></div></div>';
      }).join('') + '</div>';
  }

  function renderRecipe() {
    var rungs = [
      ['Grão e fato', 'Critérios 1–2', '<span class="c13-code">fact_venda_item</span> · transacional · 1 item vendido por cupom. Receita e quantidade <strong>aditivas</strong>; pedidos por <strong>contagem distinta</strong>; crescimento % <strong>não-aditivo</strong>.'],
      ['Dimensões conformadas', 'Critério 3', '<span class="c13-code">dim_tempo</span> ano › trimestre › mês · <span class="c13-code">dim_produto</span> uso › categoria › subcategoria · <span class="c13-code">dim_geografia</span> região › estado › cidade · <span class="c13-code">dim_canal</span>'],
      ['Operações OLAP nomeadas', 'Critério 4', '<span class="c13-chip">Slice · uso contínuo</span> <span class="c13-chip">Dice · 4 trimestres × canais</span> <span class="c13-chip">Roll-up · dia → trimestre</span> <span class="c13-chip">Pivot · cidades × trimestre/canal</span> <span class="c13-chip">Drill-down · → subcategoria</span>'],
      ['Decisão de mercado', 'Critério 5', 'Onde ampliar CD e estoque prioritário — com um cuidado analítico: ruptura no físico ou cidade do cliente vs. da loja.']
    ];
    return head('Ponte para a Q21(b)', 'Receita em 4 blocos', 'Exemplo: rede de farmácias omnichannel (oficina do Quiz).') +
      '<div class="c13-card"><div class="c13-ladder">' + rungs.map(function (r, n) {
        return '<div class="c13-rung"><div class="c13-rung-n">' + (n + 1) + '</div><div><div class="c13-row" style="justify-content:space-between"><strong style="font-size:13.5px">' + r[0] + '</strong><span class="c13-chip c13-chip--mat">' + r[1] + '</span></div><p class="c13-note" style="margin-top:4px">' + r[2] + '</p></div></div>';
      }).join('') + '</div></div>';
  }

  M8.STAGES['comp-1-3-olap-cube'] = function render(container, ctx) {
    ensureCss();
    var state = (ctx && ctx.state) || 'cube-intro';
    var st = { op: 'base', seen: {} };
    var root = mountRoot(container);

    function draw() {
      var html;
      switch (state) {
        case 'ops-overview': html = renderOpsOverview(); break;
        case 'lab-cube': html = renderLabCube(st); break;
        case 'views-vs-mv': html = renderViewsVsMv(); break;
        case 'traps-q21b': html = renderTraps(); break;
        case 'q21b-recipe': html = renderRecipe(); break;
        default: html = renderCubeIntro();
      }
      root.innerHTML = html;
    }
    function onClick(ev) {
      var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!t || !root.contains(t)) return;
      if (t.getAttribute('data-act') === 'op') {
        var v = t.getAttribute('data-v');
        st.op = OPS[v] ? v : 'base';
        st.seen[st.op] = true;
        if (!st.done && Object.keys(st.seen).length >= 4) { st.done = true; safeApi(ctx, 'notifyInteractionComplete'); }
        safeApi(ctx, 'setStageCaption', st.op === 'base' ? 'Escolha uma operação: o cubo, o nível do cubo e a tabela de resultado mudam juntos.' : OPS[st.op].label + ' · ' + OPS[st.op].change + '.');
        draw();
        var again = root.querySelector('[data-act="op"][data-v="' + st.op + '"]');
        if (again && again.focus) { try { again.focus({ preventScroll: true }); } catch (e) { again.focus(); } }
      }
    }
    root.addEventListener('click', onClick);
    draw();
    return function cleanup() { root.removeEventListener('click', onClick); };
  };
})();
