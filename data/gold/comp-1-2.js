/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.2 (Gold Standard)
   Do Object Storage ao Lakehouse: ETL vs. ELT e Arquitetura Medalhão
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['comp-1-2'] = {
  id: 'comp-1-2',
  axis: 'comp',
  axisLabel: 'Computação',
  code: '1.2',
  title: 'Do Object Storage ao Lakehouse: ETL vs. ELT e Arquitetura Medalhão',
  nextUrl: 'study.html?id=comp-1-3',
  nextLabel: 'Lição 1.3 · Star Schema & Cubos OLAP',

  terms: {
    objstorage: {
      pt: 'Armazenamento de Objetos',
      en: 'Object Storage',
      def: 'Repositório em nuvem ou local (Amazon S3, MinIO, RustFS) que guarda arquivos imutáveis como objetos identificados por chaves únicas dentro de buckets via HTTP, separando armazenamento de computação.',
    },
    flatns: {
      pt: 'Namespace Plano',
      en: 'Flat Namespace',
      def: 'Estrutura em que o caminho completo de um objeto é uma única string de texto; as barras simulam pastas apenas por convenção visual e de busca por prefixo.',
    },
    smallfiles: {
      pt: 'Problema de Muitos Arquivos Pequenos',
      en: 'Many Small Files Problem',
      def: 'Degradação de desempenho e aumento de custo em Object Storage causados por milhares de arquivos minúsculos que exigem excesso de chamadas HTTP (LIST, HEAD e GET).',
    },
    compaction: {
      pt: 'Compactação de Arquivos',
      en: 'Compaction',
      def: 'Processo de reunir centenas de arquivos pequenos de uma partição em poucos arquivos maiores fora da camada bruta original, reduzindo latência e custo de requisições HTTP.',
    },
    hivepart: {
      pt: 'Particionamento Hive',
      en: 'Hive Partitioning',
      def: 'Convenção de gravar pares chave=valor no caminho dos objetos (como year=2025/month=11 ou ingestion_date=2026-10-26), interpretados automaticamente pelos motores como colunas de partição.',
    },
    pruning: {
      pt: 'Poda de Partições',
      en: 'Partition Pruning',
      def: 'Otimização pela qual o motor ignora prefixos inteiros que não atendem ao filtro da consulta, evitando abrir e trafegar arquivos irrelevantes.',
    },
    parquet: {
      pt: 'Apache Parquet',
      en: 'Apache Parquet',
      def: 'Formato binário aberto e orientado a colunas que embute esquema, tipos exatos, compressão por coluna, grupos de linhas e estatísticas min/max no rodapé (footer).',
    },
    rowgroup: {
      pt: 'Grupo de Linhas',
      en: 'Row Group',
      def: 'Bloco horizontal de registros dentro de um arquivo Parquet no qual cada coluna é armazenada contiguamente com metadados próprios de mínimo, máximo e contagem.',
    },
    pushdown: {
      pt: 'Filtro no Bloco',
      en: 'Predicate Pushdown',
      def: 'Uso das estatísticas min/max guardadas no rodapé do Parquet para descartar blocos inteiros (row groups) que não podem satisfazer uma cláusula WHERE antes mesmo de lê-los.',
    },
    jsonl: {
      pt: 'JSON Lines (NDJSON)',
      en: 'JSON Lines / Newline-Delimited JSON',
      def: 'Formato textual semiestruturado com um objeto JSON completo por linha; flexível para eventos aninhados, mas verboso por repetir os nomes das chaves em todos os registros.',
    },
    bom: {
      pt: 'Marca de Ordem de Bytes (BOM)',
      en: 'Byte Order Mark',
      def: 'Caractere invisível (\\ufeff) gravado no início de certos arquivos UTF-8; quando não tratado na leitura (ex.: utf-8-sig), fica colado ao nome da primeira coluna e quebra junções silenciosamente.',
    },
    trycast: {
      pt: 'Conversão Segura de Tipos',
      en: 'Safe Casting (try_cast / try_strptime)',
      def: 'Funções de conversão explícita que retornam NULL diante de um texto malformado em vez de derrubar o pipeline inteiro, permitindo encaminhar o registro defeituoso à quarentena.',
    },
    etl: {
      pt: 'ETL (Extrair, Transformar, Carregar)',
      en: 'Extract, Transform, Load',
      def: 'Padrão de pipeline em que os dados são limpos, padronizados e têm campos sensíveis removidos ou mascarados em um motor externo antes de serem gravados no Data Warehouse.',
    },
    elt: {
      pt: 'ELT (Extrair, Carregar, Transformar)',
      en: 'Extract, Load, Transform',
      def: 'Padrão em que os dados brutos são carregados primeiro na plataforma analítica (Lake ou DW em nuvem) e transformados lá dentro, geralmente em SQL ou Spark.',
    },
    pii: {
      pt: 'Dados Pessoais Identificáveis (PII)',
      en: 'Personally Identifiable Information',
      def: 'Qualquer dado que identifica direta ou indiretamente uma pessoa natural, como CPF, nome completo, e-mail, telefone ou endereço residencial.',
    },
    lgpd: {
      pt: 'LGPD',
      en: 'Lei Geral de Proteção de Dados',
      def: 'Lei brasileira (13.709/2018) que regula coleta, tratamento, retenção e eliminação de dados pessoais, impondo minimização, finalidade explícita e segurança.',
    },
    grao: {
      pt: 'Grão (Granularidade)',
      en: 'Grain / Granularity',
      def: 'Definição exata do que uma única linha de uma tabela representa (por exemplo, um item de venda por sale_id ou uma posição diária por loja e produto).',
    },
    linhagem: {
      pt: 'Linhagem de Dados',
      en: 'Data Lineage',
      def: 'Rastro verificável que conecta cada registro analítico de volta à sua origem exata por meio de metadados como source_file, ingestion_date, run_id e loaded_at.',
    },
    quarentena: {
      pt: 'Quarentena',
      en: 'Quarantine',
      def: 'Tabela ou área dedicada a isolar registros que violam regras de qualidade da camada Silver, acompanhados do código de motivo e da linhagem, sempre sem vazar PII.',
    },
    contabilidade: {
      pt: 'Contabilidade de Linhas',
      en: 'Accounting of Rows',
      def: 'Invariante de integridade segundo a qual toda linha lida, após deduplicação, precisa terminar na Silver ou na Quarentena; nenhum registro pode desaparecer em silêncio.',
    },
    idempotencia: {
      pt: 'Idempotência',
      en: 'Idempotency',
      def: 'Propriedade de um pipeline ou carga que produz exatamente o mesmo estado final ao ser executado uma ou várias vezes com a mesma entrada, sem duplicar linhas.',
    },
    atomicidade: {
      pt: 'Atomicidade',
      en: 'Atomicity',
      def: 'Garantia de execução tudo ou nada (via transação BEGIN/COMMIT ou troca atômica de tabelas), impedindo que analistas vejam dados parciais se a carga falhar no meio.',
    },
    watermark: {
      pt: 'Marca d’Água',
      en: 'Watermark',
      def: 'Marcador persistido em tabela de controle (como a maior ingestion_date processada) que indica de onde a próxima carga incremental deve partir sem reler todo o histórico.',
    },
    backfill: {
      pt: 'Reprocessamento Histórico',
      en: 'Backfill',
      def: 'Reexecução controlada de uma janela de partições do passado (por exemplo, após corrigir uma regra de negócio) sem corromper o watermark atual nem duplicar registros.',
    },
    merge: {
      pt: 'MERGE / Upsert',
      en: 'SQL MERGE / Upsert',
      def: 'Operação que atualiza registros cuja chave do grão já existe no destino e insere os que ainda não existem, formando a base da carga incremental idempotente.',
    },
    datalake: {
      pt: 'Lago de Dados',
      en: 'Data Lake',
      def: 'Repositório econômico baseado em Object Storage que armazena dados estruturados, semiestruturados e não estruturados no formato original com esquema na leitura.',
    },
    dw: {
      pt: 'Data Warehouse (DW)',
      en: 'Enterprise Data Warehouse',
      def: 'Repositório analítico corporativo estruturado com esquema na escrita, integrado, variante no tempo e não volátil, otimizado para consultas SQL e BI.',
    },
    dataswamp: {
      pt: 'Pântano de Dados',
      en: 'Data Swamp',
      def: 'Data Lake degradado pela ausência de catálogo, convenção de nomes, contratos de camada, testes de qualidade e governança, onde ninguém confia nos arquivos.',
    },
    lakehouse: {
      pt: 'Data Lakehouse',
      en: 'Data Lakehouse',
      def: 'Arquitetura que combina armazenamento aberto e barato em Object Storage (como Parquet) com uma camada de metadados transacionais (Delta Lake ou Apache Iceberg) trazendo ACID, versionamento e governança.',
    },
    schemaonread: {
      pt: 'Esquema na Leitura',
      en: 'Schema-on-Read',
      def: 'Abordagem típica de Data Lakes e da camada Bronze em que o arquivo é gravado bruto e sua estrutura só é interpretada no momento em que um motor o consulta.',
    },
    schemaonwrite: {
      pt: 'Esquema na Escrita',
      en: 'Schema-on-Write',
      def: 'Abordagem típica de Data Warehouses e das camadas Silver/Gold em que tipos, colunas e regras são validados rigidamente antes de os dados serem aceitos na tabela.',
    },
    acid: {
      pt: 'Propriedades ACID',
      en: 'Atomicity, Consistency, Isolation, Durability',
      def: 'Conjunto de garantias transacionais que assegura operações completas, consistentes, isoladas entre leitores e escritores simultâneos e duráveis mesmo diante de falhas.',
    },
    timetravel: {
      pt: 'Viagem no Tempo',
      en: 'Time Travel',
      def: 'Capacidade de formatos de tabela transacionais (Delta Lake, Apache Iceberg) de consultar ou restaurar versões anteriores exatas de uma tabela a partir de seu log de versões.',
    },
    medalhao: {
      pt: 'Arquitetura Medalhão',
      en: 'Medallion Architecture',
      def: 'Organização de um Lakehouse em três camadas progressivas de qualidade (Bronze, Silver e Gold), definidas pelos contratos de garantia e portões de validação entre elas.',
    },
    qualitygate: {
      pt: 'Portão de Qualidade',
      en: 'Quality Gate',
      def: 'Conjunto automatizado de verificações de contrato posicionado na saída de cada camada, com ação clara em caso de falha (segurar carga, quarentenar linhas ou marcar painel como desatualizado).',
    },
    custodian: {
      pt: 'Custodiante do Dado',
      en: 'Data Custodian',
      def: 'Papel técnico responsável pela infraestrutura, ingestão, disponibilidade de arquivos, pipelines e aplicação prática de controles de acesso.',
    },
    owner: {
      pt: 'Dono do Dado',
      en: 'Data Owner',
      def: 'Gestor de negócio responsável pelas definições, finalidade, conformidade e qualidade percebida dos indicadores de um domínio.',
    },
    manifesto: {
      pt: 'Manifesto e Reconciliação',
      en: 'Manifest & Reconciliation',
      def: 'Registro de controle com contagens por partição e hash criptográfico (como SHA-256) que prova que os arquivos carregados no DW correspondem exatamente aos do Lake.',
    },
    oltp: {
      pt: 'OLTP',
      en: 'Online Transaction Processing',
      def: 'Banco operacional voltado ao dia a dia (checkout, caixas, ERP), otimizado para transações curtas, concorrentes e normalizadas.',
    },
    olap: {
      pt: 'OLAP',
      en: 'Online Analytical Processing',
      def: 'Ambiente analítico voltado à tomada de decisão, otimizado para varreduras históricas, agregações e leitura colunar.',
    },
    kpi: {
      pt: 'Indicador-Chave de Desempenho (KPI)',
      en: 'Key Performance Indicator',
      def: 'Métrica verificável ligada a um objetivo de negócio, com fórmula explícita, unidade, periodicidade e limites lógicos claros.',
    },
    bi: {
      pt: 'Inteligência de Negócios (BI)',
      en: 'Business Intelligence',
      def: 'Camada de painéis, relatórios e consultas analíticas consumida por gestores e equipes para acompanhar resultados e decidir.',
    },
    erp: {
      pt: 'Sistema de Gestão Integrada (ERP)',
      en: 'Enterprise Resource Planning',
      def: 'Sistema operacional corporativo que controla estoque, compras, faturamento e rotinas administrativas.',
    },
    invariante: {
      pt: 'Invariante',
      en: 'Invariant',
      def: 'Condição lógica que todo registro válido precisa satisfazer (como quantity > 0 ou on_hand >= 0), usada para detectar dados corrompidos.',
    },
  },

  steps: [
    /* ════════════════════════════════════════════════════════════════
       ARCO 1 · OBJECT STORAGE, PARTICIONAMENTO & FORMATOS
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a1-abertura',
      kind: 'editorial',
      arc: 'Arco 1 · Object Storage, Particionamento & Formatos',
      arcBanner: 'Arco 1 · Object Storage, Particionamento & Formatos',
      title: 'A madrugada das três fontes no Velo',
      heading: 'Onde pousar arquivos tortos antes que derrubem o banco?',
      prose: [
        'Na lição anterior, você separou o ambiente analítico ({{olap|OLAP}}) do checkout operacional ({{oltp|OLTP}}) para o <b>Velo</b> parar de travar às segundas-feiras. Agora chega a manhã seguinte: o Velo passou a consolidar seis lojas parceiras, o {{erp|ERP}} de estoque e um fornecedor externo, e <b>três entregas completamente diferentes</b> aterrissam na sua porta toda madrugada.',
        'Os caixas das 6 lojas enviam arquivos {{jsonl|JSON Lines}} (uma venda por linha), mas Bauru (<code>BAU-05</code>) grava datas em <code>dd/mm/aaaa</code> local, Sorocaba (<code>SOR-03</code>) envia preços com vírgula (<code>"12,90"</code>), 10% dos códigos vêm com espaços (<code>" cmp-01 "</code>), 1% das linhas vem duplicado, Jundiaí (<code>JUN-04</code>) reenviou o dia inteiro após uma queda de rede e há uma coluna <code>customer_cpf</code> no meio. Ao mesmo tempo, o {{erp|ERP}} entrega um {{parquet|Parquet}} com auditorias retroativas de dois dias atrás (D-2) e contagens ausentes (<code>NULL</code>), enquanto o fornecedor ACME manda um CSV separado por <code>;</code> em codificação <b>Latin-1</b>.',
        'Se você tentar enfiar essa mistura direto em tabelas relacionais rígidas, a carga trava às 3h da manhã e metade dos arquivos é rejeitada na entrada. Arquiteturas analíticas modernas começam guardando cada arquivo intacto em um repositório feito para absorver qualquer formato com baixo custo e alta durabilidade: o {{objstorage|Object Storage}}.',
      ],
      visualTitle: 'As 3 entregas da madrugada no Velo',
      visualBadge: 'Fontes reais heterogêneas',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box bad">
            <span class="v-k">PDV · 6 lojas ({{jsonl|JSON Lines}})</span>
            <span class="v-t">Vírgula, espaços e CPF</span>
            <span class="v-p"><code>"12,90"</code>, <code>" cmp-01 "</code>, 1% de duplicatas, reenvio total de <code>JUN-04</code> e coluna sensível <code>customer_cpf</code>.</span>
          </div>
          <div class="v-box warn">
            <span class="v-k">{{erp|ERP}} Estoque ({{parquet|Parquet}})</span>
            <span class="v-t">Auditorias D-2 e nulos</span>
            <span class="v-p">Correções alteram saldos de <b>dois dias atrás</b> em arquivos novos; lojas que não contaram gravam <code>NULL</code>.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Fornecedor ACME (CSV)</span>
            <span class="v-t">Latin-1 e separador <code>;</code></span>
            <span class="v-p">Cabeçalhos em português, acentos fora de UTF-8 (<code>DistribuiÃ§Ã£o</code> se lido errado) e data <code>dd/mm/aaaa</code>.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-object-storage',
      kind: 'split',
      arc: 'Arco 1 · Object Storage, Particionamento & Formatos',
      title: 'Object Storage sob o capô: HTTP, imutabilidade e arquivos pequenos',
      prose: [
        'No seu computador, o sistema de arquivos POSIX abre um arquivo em microssegundos, altera apenas a linha 12 no disco e salva. Um {{objstorage|Object Storage}} (como Amazon S3, MinIO ou RustFS) funciona fisicamente de outro modo: você guarda um bloco de bytes lacrado dentro de um <b>bucket</b> identificado por uma etiqueta única chamada <b>chave (key)</b>, e conversa com ele por requisições HTTP (<code>PUT</code> grava, <code>GET</code> lê, <code>HEAD</code> consulta metadados, <code>LIST</code> lista chaves por prefixo).',
        'Três consequências físicas governam tudo o que vem depois. Primeiro, o {{flatns|namespace é plano}}: a chave <code>bronze/orders/year=2025/month=11/part-001.parquet</code> é uma única string de texto, e não pastas reais em disco. Segundo, objetos são <b>imutáveis</b>: você não edita uma linha no meio do objeto, mas o cabeçalho HTTP <code>Range: bytes=A-B</code> permite baixar só os últimos 14 KB de um arquivo de 25 MiB sem trafegar o resto. Terceiro, armazenamento e computação ficam <b>separados</b>, permitindo que DuckDB, Spark e um {{dw|DW}} leiam o mesmo arquivo sem cópias.',
        'Como cada chamada HTTP custa dezenas de milissegundos e dinheiro na nuvem, surge o {{smallfiles|problema de muitos arquivos pequenos}}: se um fornecedor gravar 300 CSVs de 400 bytes por dia, em um ano serão mais de 100.000 objetos, fazendo o motor gastar mais tempo em chamadas <code>LIST</code> e <code>GET</code> do que lendo dados. A saída é a {{compaction|compactação}}, juntando arquivos pequenos em poucos blocos maiores fora da camada bruta original.',
      ],
      caderno: '<b>{{objstorage|Object Storage}} (S3/MinIO) != filesystem POSIX:</b> <code>bucket + key</code> em {{flatns|namespace plano}}, objetos <b>imutáveis</b> com leitura parcial via HTTP <code>Range: bytes=A-B</code> e <b>armazenamento separado da computação</b>. Resolva {{smallfiles|muitos arquivos pequenos}} com {{compaction|compactação}} fora da camada bruta.',
      visualTitle: 'Sob o capô: disco POSIX vs. Object Storage',
      visualBadge: 'HTTP PUT · GET · Range',
      visualHtml: `
        <div class="v-grid2" style="margin-bottom:10px">
          <div class="v-box">
            <span class="v-k">Filesystem POSIX (disco local)</span>
            <span class="v-t">Pastas reais + edição in-place</span>
            <span class="v-p">Abre em microssegundos e altera a linha 12 direto no disco. Caro para escalar terabytes e ruim para múltiplos motores simultâneos.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{objstorage|Object Storage}} (S3 / MinIO)</span>
            <span class="v-t">String key + HTTP <code>Range</code></span>
            <span class="v-p">{{flatns|Namespace plano}} imutável. Um motor pode pedir <code>GET Range: bytes=26200000-26214400</code> e baixar só o rodapé sem baixar o resto.</span>
          </div>
        </div>
        <div class="v-box warn">
          <span class="v-k">Consequência física · {{smallfiles|Many Small Files}}</span>
          <span class="v-t">300 CSVs/dia x 400 B = 109.500 objetos/ano</span>
          <span class="v-p">A latência das chamadas HTTP <code>LIST/HEAD/GET</code> domina o tempo total. Solução: <b>{{compaction|compactação}}</b> em arquivos maiores nas camadas seguintes (sem tocar no bruto original).</span>
        </div>
      `,
    },

    {
      id: 'a1-particionamento-pruning',
      kind: 'split',
      arc: 'Arco 1 · Object Storage, Particionamento & Formatos',
      title: 'Particionamento Hive e Poda de Partições',
      prose: [
        'Como o {{flatns|namespace é plano}}, batizar arquivos sem critério (<code>vendas_final_v2.csv</code>) obriga qualquer consulta a listar e abrir o bucket inteiro. A convenção que transforma o caminho da chave em um índice físico chama-se {{hivepart|Particionamento Hive}}: embutir pares <code>chave=valor</code> no prefixo, como <code>bronze/orders/year=2025/month=11/part-001.parquet</code> ou <code>bronze/source=pos/entity=sale_line/ingestion_date=2026-10-26/batch_2300.json</code>.',
        'Quando uma consulta pede apenas os dados de um dia específico, o motor usa esses prefixos para aplicar {{pruning|Poda de Partições}} (Partition Pruning): ignora os 14 dias anteriores antes mesmo de emitir requisições <code>GET</code>, derrubando a leitura de <b>48 GETs (14,15 MiB)</b> para apenas <b>2 GETs</b>.',
        'Alterne os três cenários no simulador ao lado para observar um detalhe importante medido em produção: com {{parquet|Parquet}}, o pruning funciona direto no filtro <code>WHERE</code>; já em {{jsonl|JSON Lines}} com busca por padrão (<code>glob</code>), certos motores ainda abrem trechos de todos os 16 arquivos antes de filtrar (18 GETs e 5,35 MiB). Por isso, em cargas incrementais sobre arquivos texto, o pipeline calcula primeiro a lista explícita das chaves da partição nova e entrega só esses endereços ao leitor.',
      ],
      caderno: '<b>{{hivepart|Particionamento Hive}}</b> (<code>bronze/orders/year=2025/month=11/part-001.parquet</code>) carrega {{linhagem|linhagem}} na chave e habilita <b>{{pruning|Poda de Partições}}</b> (de <b>48 GETs</b> para <b>2 GETs</b>). Em arquivos texto, passar a lista explícita de chaves da partição garante a poda em qualquer motor.',
      visualTitle: 'Anatomia da chave & Poda de Partições (15 dias)',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const modes = [
          {
            id: 'full',
            label: 'Varredura total (48 GETs)',
            gets: '48 GETs',
            bytes: '14,15 MiB',
            time: '0,228 s',
            cls: 'bad',
            barPct: 100,
            note: 'Sem filtro de prefixo, o motor lista e baixa os 15 dias acumulados. O custo cresce todo dia conforme o histórico aumenta.',
            parts: ['ingestion_date=2026-10-12', 'ingestion_date=2026-10-19', 'ingestion_date=2026-10-25', 'ingestion_date=2026-10-26'],
            read: [true, true, true, true],
          },
          {
            id: 'json-where',
            label: 'JSON glob + WHERE (18 GETs)',
            gets: '18 GETs',
            bytes: '5,35 MiB',
            time: '0,160 s',
            cls: 'warn',
            barPct: 38,
            note: 'Atenção prática: com glob em {{jsonl|JSON Lines}} + <code>WHERE</code>, o leitor ainda abriu todos os 16 arquivos antes de descartar os dias antigos (8x mais bytes que o necessário).',
            parts: ['ingestion_date=2026-10-12', 'ingestion_date=2026-10-19', 'ingestion_date=2026-10-25', 'ingestion_date=2026-10-26'],
            read: ['partial', 'partial', 'partial', true],
          },
          {
            id: 'pruned',
            label: 'Podada (2 GETs)',
            gets: '2 GETs',
            bytes: '0,63 MiB JSON / 0,01 MiB Parquet',
            time: '0,044 s / <0,01 s',
            cls: 'ok',
            barPct: 5,
            note: '{{pruning|Partition Pruning}} efetivo (lista explícita ou {{parquet|Parquet}}): os 14 dias anteriores nem são abertos na rede.',
            parts: ['ingestion_date=2026-10-12', 'ingestion_date=2026-10-19', 'ingestion_date=2026-10-25', 'ingestion_date=2026-10-26'],
            read: [false, false, false, true],
          },
        ];
        let active = 2;

        function paint() {
          const m = modes[active];
          vb.innerHTML = rich(`
            <div class="v-box hi" style="padding:10px 12px">
              <span class="v-k">Chave {{hivepart|Hive}} (Bucket + Prefixos)</span>
              <div style="font-family:var(--mono);font-size:12px;line-height:1.55;color:var(--ink);overflow-wrap:anywhere">
                <code>s3://velo-lake/</code><b>bronze/orders/year=2025/month=11/</b><code>part-001.parquet</code>
              </div>
            </div>
            <div class="v-tabs">
              ${modes.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-grid3">
              <div class="v-box ${m.cls}">
                <span class="v-k">Chamadas HTTP</span>
                <span class="v-t" style="font-family:var(--mono)">${m.gets}</span>
              </div>
              <div class="v-box ${m.cls}">
                <span class="v-k">Volume lido</span>
                <span class="v-t" style="font-family:var(--mono);font-size:12px">${m.bytes}</span>
              </div>
              <div class="v-box ${m.cls}">
                <span class="v-k">Tempo</span>
                <span class="v-t" style="font-family:var(--mono)">${m.time}</span>
              </div>
            </div>
            <div class="v-grid2">
              ${m.parts.map((p, idx) => {
                const st = m.read[idx];
                const boxCls = st === true ? (m.cls === 'ok' ? 'ok' : 'bad') : st === 'partial' ? 'warn' : '';
                const tag = st === true ? 'Lida integralmente' : st === 'partial' ? 'Aberta via glob' : 'Podada (0 GETs)';
                return `<div class="v-box ${boxCls}" style="padding:7px 9px;opacity:${st === false ? .48 : 1}">
                  <span class="v-k">${tag}</span>
                  <span class="v-t" style="font-family:var(--mono);font-size:11.5px">${p}</span>
                </div>`;
              }).join('')}
            </div>
            <div class="v-box">
              <div style="height:8px;border-radius:99px;background:var(--hair);overflow:hidden">
                <div style="height:100%;width:${m.barPct}%;background:var(--${m.cls === 'ok' ? 'ok' : m.cls === 'warn' ? 'warn' : 'bad'});transition:width .25s"></div>
              </div>
              <span class="v-p" style="margin-top:4px">${m.note}</span>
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
      id: 'a1-formatos-benchmark',
      kind: 'split',
      arc: 'Arco 1 · Object Storage, Particionamento & Formatos',
      title: 'CSV vs. JSON Lines vs. Apache Parquet sob o capô',
      prose: [
        'Agora olhe para dentro do arquivo que chegou à partição de hoje no Velo, contendo exatamente <b>1.046.514 vendas</b>. A forma como os bytes são empacotados dentro de cada formato explica por que a mesma consulta leva 0,38 s em um e 0,006 s no outro.',
        'Um arquivo <b>CSV</b> (90 MiB) empilha texto linha por linha sem declarar tipos nem encoding; ele <b>faz</b> troca simples e universal com qualquer sistema, mas <b>não faz</b> leitura seletiva nem compressão colunar (baixa 120 MiB inteiros para qualquer consulta). Um {{jsonl|JSON Lines}} (200 MiB) <b>faz</b> suporte a eventos aninhados e campos variáveis por linha, mas <b>não faz</b> economia de espaço nem salto de blocos (repete os nomes <code>"store_code"</code> e <code>"unit_price"</code> um milhão de vezes, baixando 232 MiB).',
        'Já um {{parquet|Apache Parquet}} (25 MiB) organiza os bytes em {{rowgroup|Row Groups}} contendo blocos contíguos por coluna (<code>[store_code]</code> comprimida, <code>[quantity]</code> comprimida...) e grava no final do arquivo um <b>Footer</b> com o esquema, os deslocamentos em bytes, a contagem de linhas e os valores <code>min/max</code> de cada coluna por bloco. Ele <b>faz</b> leitura de apenas o Footer via HTTP Range em <code>COUNT(*)</code> (<b>0,03 MiB e 1 GET</b>) e aplica {{pushdown|Predicate Pushdown}} para pular blocos inteiros fora de <code>CMP-01</code> baixando só 2 colunas (<b>0,12 MiB</b>). Porém, ele <b>não faz</b> edição rápida de uma linha isolada e <b>não deve</b> substituir o arquivo bruto na chegada, pois converter CSV/JSON já exige parsing e pode destruir a evidência original se uma regra errar.',
      ],
      caderno: '<b>Mesmas 1.046.514 vendas do Velo:</b> <b>CSV</b> (90 MiB: universal, mas sem tipos/footer -> baixa tudo) · <b>{{jsonl|JSONL}}</b> (200 MiB: aninhado/flexível, mas repete chaves -> 2x maior) · <b>{{parquet|Parquet}}</b> (25 MiB: binário colunar + {{rowgroup|Row Groups}} + Footer com <code>min/max</code> -> <code>COUNT(*)</code> lê 0,03 MiB e filtro aplica {{pushdown|Predicate Pushdown}}; ruim para editar 1 linha e não substitui o bruto na chegada).',
      visualTitle: 'Raio-X de 1.046.514 vendas: o que cada formato faz e não faz',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const queries = [
          {
            id: 'count',
            label: 'SELECT COUNT(*)',
            rows: [
              { fmt: 'CSV (90 MiB)', gets: '62 GETs', read: '118 MiB', time: '0,220 s', how: 'Faz: texto simples. Não faz: tipos, compressão colunar nem pular linhas.', cls: 'bad' },
              { fmt: '{{jsonl|JSONL}} (200 MiB)', gets: '117 GETs', read: '232 MiB', time: '0,360 s', how: 'Faz: objetos aninhados. Não faz: compactar chaves repetidas nem pular blocos.', cls: 'bad' },
              { fmt: '{{parquet|Parquet}} (25 MiB)', gets: '1 GET', read: '0,03 MiB', time: '0,006 s', how: 'Faz: lê só o Footer via HTTP Range (~4.000x menos dados). Não faz: edição de 1 linha.', cls: 'ok' },
            ],
            layout: '<code>[RG1: col_store | col_qty | col_price] [RG2: ...] [Footer: schema + row_count + min/max]</code> -> <code>COUNT(*)</code> pede via HTTP Range apenas o <b>Footer</b>.',
          },
          {
            id: 'filter',
            label: "SUM(quantity) WHERE store = 'CMP-01'",
            rows: [
              { fmt: 'CSV (90 MiB)', gets: '63 GETs', read: '120 MiB', time: '0,225 s', how: 'Baixa todas as colunas e linhas do bucket para filtrar na memória.', cls: 'bad' },
              { fmt: '{{jsonl|JSONL}} (200 MiB)', gets: '117 GETs', read: '232 MiB', time: '0,380 s', how: 'Faz parsing completo de 1.046.514 objetos JSON.', cls: 'bad' },
              { fmt: '{{parquet|Parquet}} (25 MiB)', gets: '7 GETs', read: '0,12 MiB', time: '0,011 s', how: 'Footer -> {{pushdown|Predicate Pushdown}} pula blocos -> lê só 2 colunas.', cls: 'ok' },
            ],
            layout: 'Passo 1: lê o <b>Footer</b>. Passo 2: pula os {{rowgroup|Row Groups}} cujo <code>min..max</code> exclui <code>CMP-01</code>. Passo 3: baixa apenas os blocos de <code>store_code</code> e <code>quantity</code>.',
          },
        ];
        let active = 0;

        function paint() {
          const q = queries[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${queries.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-tbl-wrap">
              <table class="v-tbl">
                <thead><tr><th>Formato (Faz / Não faz)</th><th class="num">GETs</th><th class="num">Lido</th><th class="num">Tempo</th></tr></thead>
                <tbody>
                  ${q.rows.map(r => `<tr class="${r.cls}">
                    <td><b>${r.fmt}</b><div style="font-size:11.5px;color:var(--muted)">${r.how}</div></td>
                    <td class="num">${r.gets}</td>
                    <td class="num">${r.read}</td>
                    <td class="num">${r.time}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="v-box ok">
              <span class="v-k">Sob o capô do {{parquet|Parquet}}</span>
              <span class="v-p">${q.layout}</span>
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
      id: 'a1-leitura-ingenua',
      kind: 'split',
      arc: 'Arco 1 · Object Storage, Particionamento & Formatos',
      title: 'Os erros silenciosos da leitura ingênua',
      prose: [
        'Antes de transformar os arquivos do Velo, vale enxergar o que acontece quando você confia na leitura automática de CSV e {{jsonl|JSON Lines}}: os piores defeitos <b>não disparam exceção</b>, eles corrompem a base em silêncio.',
        'Ao chamar <code>read_csv</code> ou <code>read_json_auto</code> sem parâmetros, o leitor inspeciona apenas uma amostra inicial para adivinhar o tipo de cada coluna. Se a loja <code>SOR-03</code> envia <code>"12,90"</code> na linha 8.000 depois de o leitor já ter decidido que preço é <code>DOUBLE</code>, o job quebra. Mais perigoso ainda: códigos numéricos com zero à esquerda, como o CEP <code>"02728"</code> ou um CPF <code>"041..."</code>, são convertidos em inteiros, <b>arrancando o zero à esquerda</b> de 25 mil CEPs sem qualquer aviso. Datas como <code>05/11/2026</code> também podem ser invertidas entre dia e mês silenciosamente.',
        'Os outros dois defeitos físicos vêm da codificação de bytes: abrir o CSV Latin-1 da ACME como UTF-8 transforma “Distribuição” em <code>DistribuiÃ§Ã£o</code> sem erro, e abrir um arquivo UTF-8 com {{bom|BOM}} sem usar <code>utf-8-sig</code> gruda o caractere invisível <code>\\ufeff</code> no nome da primeira coluna, fazendo o <code>JOIN</code> retornar tudo <code>NULL</code>. A saída robusta é sempre a mesma: leia texto bruto com <b>todas as colunas como <code>VARCHAR</code> (<code>all_varchar=true</code>)</b>, declare o encoding exato e faça conversões explícitas depois com {{trycast|try_cast}} e <code>try_strptime</code>.',
      ],
      caderno: '<b>Extração segura de CSV/JSON:</b> desative inferência automática. Leia todas as colunas como texto (<code>all_varchar=true</code>), declare encoding (<code>latin-1</code> ou <code>utf-8-sig</code> contra {{bom|BOM}}) e converta na transformação com <b>{{trycast|try_cast}} / <code>try_strptime</code></b>, preservando zeros à esquerda de CEP e CPF.',
      visualTitle: 'Quatro defeitos silenciosos vs. correção segura',
      visualBadge: 'all_varchar + try_cast',
      visualHtml: `
        <div class="v-tbl-wrap">
          <table class="v-tbl">
            <thead><tr><th>Byte na fonte</th><th>Leitura ingênua</th><th>Leitura segura</th></tr></thead>
            <tbody>
              <tr>
                <td><b>CEP / CPF</b><br><code>"02728"</code></td>
                <td style="color:var(--bad)">Vira inteiro <code>2728</code> (arranca zero à esquerda sem erro)</td>
                <td>Ler como <code>VARCHAR</code> + <code>lpad(cep, 5, '0')</code></td>
              </tr>
              <tr>
                <td><b>Preço BR</b><br><code>"12,90"</code></td>
                <td style="color:var(--bad)">Quebra após inferir <code>DOUBLE</code> nas primeiras linhas</td>
                <td><code>replace(p, ',', '.')</code> + {{trycast|try_cast}}<code>(..., DECIMAL)</code></td>
              </tr>
              <tr>
                <td><b>CSV Latin-1</b><br><code>Distribuição</code></td>
                <td style="color:var(--bad)">Vira <code>DistribuiÃ§Ã£o</code> em silêncio</td>
                <td>Declarar <code>encoding='latin-1'</code> na extração</td>
              </tr>
              <tr>
                <td><b>UTF-8 {{bom|BOM}}</b><br><code>\\ufeffcategory</code></td>
                <td style="color:var(--bad)">1ª coluna não casa no <code>JOIN</code> (sem exceção)</td>
                <td>Ler com <code>utf-8-sig</code> ou remover <code>\\ufeff</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },

    {
      id: 'dr-1-formatos-pruning',
      kind: 'mc',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Object Storage, Pruning e Parquet',
      examTag: 'Q3 · Object Storage, Pruning & Formatos',
      stem: 'Uma plataforma analítica armazena 15 meses de vendas em {{objstorage|Object Storage}} usando {{hivepart|particionamento Hive}} no padrão <code>orders/year=AAAA/month=MM/</code>. A equipe avalia adotar {{parquet|Apache Parquet}} (25 MiB/mês) nas camadas curadas em vez de {{jsonl|JSON Lines}} (200 MiB/mês) e discute se deve sobrescrever os arquivos brutos recebidos das lojas já convertidos em Parquet na entrada. Qual análise está tecnicamente correta?',
      opts: [
        'A conversão para {{parquet|Parquet}} reduz espaço em disco, mas não reduz o volume trafegado em consultas filtradas por loja porque o Object Storage só permite baixar objetos inteiros via HTTP.',
        'Nas camadas curadas, o {{parquet|Parquet}} combina {{pruning|poda de partições}} no prefixo com leitura parcial via HTTP Range do Footer, {{pushdown|predicate pushdown}} via estatísticas min/max dos {{rowgroup|row groups}} e leitura seletiva de colunas; já na entrada bruta preserva-se o formato original da fonte para não destruir evidências nem impedir reprocessamentos caso uma regra de parsing mude.',
        'Como o {{objstorage|Object Storage}} usa uma árvore hierárquica POSIX real, renomear um diretório inteiro de <code>month=10</code> para <code>month=11</code> é uma operação instantânea de metadados que dispensa reescrever objetos.',
        'Deve-se substituir imediatamente os arquivos brutos CSV e JSON por {{parquet|Parquet}} no mesmo caminho de entrada para eliminar o {{smallfiles|problema de muitos arquivos pequenos}} sem manter cópia bruta.',
        'Em consultas como <code>SELECT COUNT(*)</code>, {{jsonl|JSON Lines}} e {{parquet|Parquet}} transferem praticamente o mesmo número de bytes, pois ambos precisam ler fisicamente cada registro para contá-lo.',
      ],
      ans: 1,
      exp: `
        <p><b>B está correta.</b> Ela combina os mecanismos físicos do {{parquet|Parquet}} sobre {{objstorage|Object Storage}} (leitura do Footer via HTTP <code>Range</code>, {{pushdown|predicate pushdown}} por <code>min/max</code> dos {{rowgroup|row groups}}, projeção seletiva de colunas e {{pruning|poda de partições}}) com a preservação do arquivo original na chegada.</p>
        <ul>
          <li><b>Por que A falha:</b> o HTTP <code>GET</code> no Object Storage suporta <code>byte range</code>, permitindo baixar só o Footer ou blocos de colunas específicas do {{parquet|Parquet}}.</li>
          <li><b>Por que C falha:</b> Object Storage tem {{flatns|namespace plano}} e objetos imutáveis; não há pasta POSIX nem rename instantâneo sem reescrever chaves.</li>
          <li><b>Por que D falha:</b> converter CSV/JSON em Parquet já aplica parsing e decisão de tipos; sobrescrever o bruto destrói a evidência original da fonte.</li>
          <li><b>Por que E falha:</b> em <code>COUNT(*)</code>, o Parquet lê apenas o rodapé (0,03 MiB e 1 GET), enquanto JSONL precisa varrer todo o arquivo (232 MiB e 117 GETs).</li>
        </ul>
      `,
      caderno: '<b>{{parquet|Parquet}} + {{hivepart|Hive}} no {{objstorage|Object Storage}}:</b> poda partições no prefixo, lê o Footer via HTTP <code>Range</code>, aplica {{pushdown|predicate pushdown}} via <code>min/max</code> e lê só as colunas usadas. Mas <b>nunca</b> sobrescreva o bruto na chegada: converter já é transformar.',
    },

    {
      id: 'dr-2-extracao-ar',
      kind: 'ar',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Asserção-Razão sobre Extração Segura',
      examTag: 'Q3 · Extração Segura & Inferência',
      stem: 'Analise as duas asserções abaixo sobre a extração de arquivos CSV e {{jsonl|JSON Lines}} em pipelines analíticos e a relação proposta entre elas:',
      p1: 'Ao extrair arquivos CSV e {{jsonl|JSON Lines}} de fontes heterogêneas, recomenda-se ler inicialmente todas as colunas como texto (<code>VARCHAR</code>) com codificação explicitamente declarada, deixando a conversão de tipos para a transformação com funções seguras como {{trycast|try_cast}}.',
      p2: 'A inferência automática de tipos na leitura pode quebrar o pipeline diante de valores com vírgula decimal que aparecem após as primeiras linhas e corromper dados silenciosamente ao converter códigos com zero à esquerda (como CEPs e CPFs) em inteiros ou inverter dia e mês em datas ambíguas.',
      ans: 0,
      exp: `
        <p><b>A está correta: ambas as asserções são verdadeiras e a II justifica exatamente a I.</b></p>
        <ul>
          <li><b>Asserção I (Verdadeira):</b> ler tudo como texto (<code>all_varchar=true</code>) com encoding explícito (ex.: <code>latin-1</code> ou <code>utf-8-sig</code> contra {{bom|BOM}}) isola a extração e permite que {{trycast|try_cast}} transforme valores quebrados em <code>NULL</code> rastreável sem derrubar o job.</li>
          <li><b>Asserção II (Verdadeira e justificativa):</b> descreve exatamente as falhas silenciosas da inferência automática: quebra tardia com <code>"12,90"</code>, perda de zero à esquerda em <code>"02728"</code> e inversão silenciosa de datas.</li>
        </ul>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 2 · ETL VS. ELT, IDEMPOTÊNCIA & CONTRATOS DE TRANSFORMAÇÃO
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a2-etl-vs-elt',
      kind: 'editorial',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      arcBanner: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'Limpar antes ou depois de entrar no Data Warehouse?',
      heading: 'Por que carregar em 2,9 segundos pode ser uma ilusão perigosa?',
      prose: [
        'Com os arquivos das 6 lojas, do {{erp|ERP}} e da ACME guardados no {{objstorage|Object Storage}}, o próximo passo do Velo é levá-los ao {{dw|Data Warehouse}}. Todo pipeline executa três verbos: <b>Extrair</b> (Extract), <b>Transformar</b> (Transform) e <b>Carregar</b> (Load). A troca de ordem entre {{etl|ETL}} e {{elt|ELT}} muda quem gasta CPU, o que pousa no disco do banco analítico e como você protege a {{lgpd|LGPD}}.',
        'Veja o experimento real sobre <b>1.120.749 linhas de vendas</b> contendo <code>customer_cpf</code>. No caminho {{etl|ETL}}, um motor externo (como DuckDB, Spark ou Python) lê os arquivos, padroniza textos, deduplica, desvia inválidos e <b>remove o CPF antes de gravar</b> 1.096.943 linhas limpas no {{dw|DW}}; o ciclo todo levou cerca de <b>6 segundos</b> e nenhum CPF tocou o banco analítico.',
        'No caminho {{elt|ELT}}, os 1.120.749 registros brutos entram primeiro como texto puro em um esquema <code>raw</code> dentro do {{dw|DW}} em apenas <b>2,9 segundos</b> (33 MiB), para só depois serem limpos lá dentro com SQL. Os 2,9 segundos são enganosos porque a limpeza ainda nem rodou: o trabalho só mudou de lugar. Além disso, no {{elt|ELT}} o <code>customer_cpf</code> ({{pii|PII}}) entrou no {{dw|DW}} no segundo 1, obrigando a controlar permissões dentro de um segundo sistema.',
      ],
      visualTitle: 'Experimento real: 1.120.749 vendas com customer_cpf',
      visualBadge: 'ETL (~6 s) vs. ELT (2,9 s bruto)',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box ok">
            <span class="v-k">{{etl|ETL}} · Extract -> Transform -> Load</span>
            <span class="v-t">~6,0 s total · 0 CPFs no {{dw|DW}}</span>
            <span class="v-p">Motor externo limpa, deduplica e <b>remove <code>customer_cpf</code> antes do <code>LOAD</code></b>. Entram no {{dw|DW}} apenas 1.096.943 linhas conformadas.</span>
          </div>
          <div class="v-box warn">
            <span class="v-k">{{elt|ELT}} · Extract -> Load -> Transform</span>
            <span class="v-t">2,9 s carga bruta + SQL interno</span>
            <span class="v-p">Grava 1.120.749 linhas brutas (33 MiB) direto no esquema <code>raw</code> do {{dw|DW}} e limpa depois em SQL. <b>Alerta {{lgpd|LGPD}}:</b> CPF entra no {{dw|DW}} no segundo 1!</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a2-matriz-etl-elt',
      kind: 'split',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'Matriz de decisão: quando escolher ETL vs. ELT',
      prose: [
        'Não existe escolha certa fora de contexto: você decide entre {{etl|ETL}} e {{elt|ELT}} olhando para três restrições concretas do projeto (privacidade de {{pii|PII}}, capacidade/custo do motor analítico e perfil do time). Teste os quatro cenários ao lado para ver qual padrão resolve cada dor.',
        'Escolha {{etl|ETL}} quando <b>CPF ou dados sensíveis não podem tocar o {{dw|DW}}</b> antes de mascaramento ou remoção, quando o banco destino tem pouca CPU ou cobra caro por volume armazenado/escaneado, ou quando a regra exige bibliotecas de código que SQL não expressa bem. Escolha {{elt|ELT}} quando você opera um {{dw|DW}} ou {{lakehouse|Lakehouse}} elástico em nuvem, o time é forte em SQL/dbt e o bruto pode ficar governado na própria plataforma para reprocessamentos rápidos.',
        'E repare como a arquitetura em camadas combina os dois mundos sem contradição: <b>do ponto de vista do Data Lake</b>, o pipeline é {{elt|ELT}} (pousa os arquivos brutos primeiro na entrada e transforma depois); <b>do ponto de vista do Data Warehouse</b>, é {{etl|ETL}} (um motor transforma e remove o CPF antes de gravar a tabela limpa no banco analítico).',
      ],
      caderno: '<b>{{etl|ETL}}</b> vence com restrição forte de {{pii|PII}}/{{lgpd|LGPD}} antes do {{dw|DW}}, banco com pouca CPU ou lógica fora de SQL. <b>{{elt|ELT}}</b> vence em plataformas cloud elásticas com time forte em SQL e necessidade de reprocessar o bruto. Em arquitetura em camadas: <b>ELT no Lake + ETL para o DW</b>.',
      visualTitle: 'Decisão prática: ETL, ELT ou Híbrido?',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const cases = [
          {
            id: 'lgpd',
            label: 'CPF / LGPD rígida',
            pick: '{{etl|ETL}} obrigatório antes do {{dw|DW}}',
            cls: 'ok',
            why: 'O jurídico proíbe <code>customer_cpf</code> dentro do banco usado por analistas. Um motor externo remove ou mascara o {{pii|PII}} antes de gravar no destino.',
          },
          {
            id: 'cloud',
            label: 'DW cloud elástico + SQL',
            pick: '{{elt|ELT}} (SQL / dbt na plataforma)',
            cls: 'hi',
            why: 'Storage barato, CPU elástica e ACL rígida no esquema bruto permitem carregar rápido e reexecutar transformações em SQL sempre que uma regra evoluir.',
          },
          {
            id: 'legacy',
            label: 'DW caro / pouca CPU',
            pick: '{{etl|ETL}} em motor externo (Spark / DuckDB)',
            cls: 'ok',
            why: 'Tira parsing pesado, regex e deduplicação de dentro do banco analítico caro, carregando apenas as linhas já limpas e enxutas.',
          },
          {
            id: 'hybrid',
            label: 'Lake + DW juntos',
            pick: 'Híbrido: {{elt|ELT}} no Lake + {{etl|ETL}} pro DW',
            cls: 'hi',
            why: 'Grava o bruto imutável no {{objstorage|Object Storage}} (ELT no Lake), depois transforma e remove CPF antes de popular o {{dw|DW}} (ETL no DW).',
          },
        ];
        let active = 0;

        function paint() {
          const c = cases[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${cases.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-box ${c.cls}">
              <span class="v-k">Padrão recomendado</span>
              <span class="v-t">${c.pick}</span>
              <span class="v-p">${c.why}</span>
            </div>
            <div class="v-tbl-wrap">
              <table class="v-tbl">
                <thead><tr><th>Critério</th><th>{{etl|ETL}}</th><th>{{elt|ELT}}</th></tr></thead>
                <tbody>
                  <tr><td><b>Motor de limpeza</b></td><td>Externo (Python, Spark, DuckDB)</td><td>Dentro do {{dw|DW}}/Lakehouse (SQL)</td></tr>
                  <tr><td><b>{{pii|PII}} no destino</b></td><td>Removido <b>antes</b> da carga</td><td>Entra no bruto; exige ACL severa</td></tr>
                  <tr><td><b>Mudar uma regra</b></td><td>Reprocessa a partir do Lake bruto</td><td>Reexecuta SQL sobre o esquema bruto</td></tr>
                </tbody>
              </table>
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
      id: 'a2-ordem-limpeza',
      kind: 'split',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'A ordem exata da limpeza: formatar, converter, deduplicar e respeitar nulos',
      prose: [
        'Escolhido o motor de transformação, a <b>ordem</b> dos passos decide se o lote do Velo sai íntegro ou corrompido. Pegue a venda da loja de Campinas que chegou como <code>" cmp-01 "</code> com preço <code>"12,90"</code>: se você fizer o <code>LEFT JOIN</code> com a tabela de lojas <b>antes</b> de rodar <code>upper(trim(store_code))</code>, a chave não casa e <b>2.070 vendas válidas</b> são rejeitadas como loja inexistente. Por isso, <b>formatação sempre antecede qualquer <code>JOIN</code></b> (caixa, espaços, vírgula decimal, fuso <code>America/Sao_Paulo</code> e preenchimento de zeros à esquerda no CEP).',
        'Logo depois entram a conversão segura com {{trycast|try_cast}} e a <b>deduplicação</b>. Nunca tente remover duplicatas com <code>SELECT DISTINCT *</code> sobre a linha inteira: quando <code>JUN-04</code> reenviou o dia inteiro com um carimbo de hora atualizado, as duas cópias diferem em um campo e o <code>DISTINCT *</code> mantém ambas. Deduplica-se sempre pela <b>chave do {{grao|grão}}</b> (como <code>sale_id</code>) com regra determinística de desempate (<code>row_number() OVER (PARTITION BY sale_id ORDER BY ingestion_date DESC, source_file DESC) = 1</code>), ficando com o envio mais recente.',
        'Por fim, nunca impute zero em um nulo sem entender o processo físico que o gerou. No {{erp|ERP}} de estoque, <code>on_hand IS NULL</code> na loja <code>JUN-04</code> significa que a loja fechou sem contar prateleira; substituir esses 130 nulos por <code>0</code> faz o teste técnico passar, mas <b>inventa 130 falsas rupturas de estoque</b> no relatório executivo.',
      ],
      caderno: '<b>Ordem segura de limpeza:</b> (1) <b>Formatar antes do JOIN</b> (<code>upper(trim)</code>, `,` -> `.`, fuso <code>-03:00</code>, padding de CEP); (2) Converter tipos com {{trycast|try_cast}}; (3) Deduplicar pela <b>chave do {{grao|grão}}</b> com <code>row_number()</code> (nunca <code>DISTINCT *</code>); (4) <b>Preservar nulos semânticos</b> (não trocar <code>on_hand IS NULL</code> por 0).',
      visualTitle: 'Três linhas reais do Velo atravessando a limpeza',
      visualBadge: 'Ordem segura',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step">
            <span class="v-n">1</span>
            <div>
              <div class="v-k">Formatar ANTES do JOIN</div>
              <div class="v-t"><code>" cmp-01 "</code> + <code>"12,90"</code> -> <code>"CMP-01"</code> + <code>12.90</code></div>
              <div class="v-p">Se o <code>JOIN</code> rodar antes de <code>upper(trim())</code>, <b>2.070 vendas válidas</b> viram órfãs sem motivo.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">2</span>
            <div>
              <div class="v-k">Deduplicar pela chave do {{grao|grão}}</div>
              <div class="v-t"><code>row_number() OVER (PARTITION BY sale_id ORDER BY ingestion_date DESC)</code></div>
              <div class="v-p">No reenvio de <code>JUN-04</code>, <code>DISTINCT *</code> falha porque o timestamp mudou; o desempate por <code>sale_id</code> mantém exatamente a versão mais nova.</div>
            </div>
          </div>
          <div class="v-step hi">
            <span class="v-n">3</span>
            <div>
              <div class="v-k">Tratar nulos pelo significado real</div>
              <div class="v-t"><code>on_hand IS NULL</code> != <code>on_hand = 0</code></div>
              <div class="v-p">Nulo significa “loja não contou estoque”. Imputar zero cria <b>130 falsas rupturas</b> no indicador da diretoria.</div>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'a2-quarentena-contabilidade',
      kind: 'split',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'Quarentena sem CPF e Contabilidade de Linhas',
      prose: [
        'Mesmo depois de formatar e deduplicar, parte das linhas continua genuinamente inválida: no lote do Velo, 68 vendas apontam para um <code>product_id</code> inexistente e 41 vieram com <code>quantity = 0</code>. O impulso mais comum é colocar um <code>INNER JOIN</code> ou um <code>WHERE quantity > 0</code> e jogar essas 109 linhas fora em silêncio.',
        'Descartar linhas em silêncio destrói a auditabilidade: se entraram <b>21.353 linhas</b>, removemos <b>353 duplicatas</b> e sobraram <b>21.000 vendas únicas</b>, toda linha tem que prestar contas no destino. Esse princípio chama-se {{contabilidade|Contabilidade de Linhas}}: as <b>20.891 válidas</b> seguem para a tabela limpa, e as <b>109 inválidas</b> são desviadas para a tabela de {{quarentena|Quarentena}} acompanhadas do código de motivo (<code>orphan_product</code> ou <code>invalid_quantity</code>) e da {{linhagem|linhagem}} completa (<code>source_file</code>, <code>ingestion_date</code>, <code>run_id</code>, <code>loaded_at</code>).',
        'Fique atento a um detalhe crítico de privacidade na hora dessa bifurcação: <b>remova ou mascare <code>customer_cpf</code> antes de dividir as linhas entre Silver e Quarentena</b>. Se você copiar o registro bruto intacto para a tabela de quarentena dentro do {{dw|DW}}, o CPF que você bloqueou na tabela principal entra no banco analítico pela porta dos fundos.',
      ],
      caderno: '<b>{{contabilidade|Contabilidade de Linhas}}:</b> $\\text{Únicas} = \\text{Silver} + \\text{Quarentena}$. Nunca apague registros inválidos em silêncio: desvie-os para a <b>{{quarentena|Quarentena}}</b> com motivo e {{linhagem|linhagem}}, e <b>remova {{pii|CPF}} antes da bifurcação</b> para não vazar dados sensíveis no DW.',
      visualTitle: 'Bifurcação auditável & Proteção da Quarentena',
      visualBadge: '21.000 = 20.891 + 109',
      visualHtml: `
        <div class="v-formula">
          $$\\begin{gathered}\\text{Linhas após deduplicação} = \\text{Silver} + \\text{Quarentena} \\\\ 21.000 = 20.891 + 109\\end{gathered}$$
          <div class="f-cap">Se a soma não fechar exatamente, o pipeline perdeu ou multiplicou registros em silêncio.</div>
        </div>
        <div class="v-box warn">
          <span class="v-k">Passo obrigatório ANTES da bifurcação ({{lgpd|LGPD}})</span>
          <span class="v-t">DROP / mascarar <code>customer_cpf</code> + anexar {{linhagem|linhagem}}</span>
          <span class="v-p">Garante que nem a tabela principal nem a {{quarentena|Quarentena}} recebam CPF bruto dentro do {{dw|DW}}.</span>
        </div>
        <div class="v-grid2">
          <div class="v-box ok">
            <span class="v-k"><code>reason IS NULL</code> -> Silver</span>
            <span class="v-t">20.891 vendas válidas</span>
            <span class="v-p">Tipadas, deduplicadas, com <code>source_file</code>, <code>run_id</code> e zero CPF.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k"><code>reason IS NOT NULL</code> -> {{quarentena|Quarentena}}</span>
            <span class="v-t">109 linhas isoladas</span>
            <span class="v-p">68 <code>orphan_product</code> + 41 <code>invalid_quantity</code>, rastreáveis e sem CPF.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a2-idempotencia-merge',
      kind: 'split',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'Idempotência na carga: Append vs. Partição vs. MERGE',
      prose: [
        'Com as 20.891 linhas limpas na mão, imagine que a carga terminou às 03h00, mas uma queda rápida de rede impediu o aviso de sucesso e o orquestrador disparou uma <b>segunda execução idêntica</b> às 03h05. Se o seu script grava usando um <code>INSERT</code> simples (<b>Append</b>), a receita do Velo dobra na mesma madrugada.',
        'Um pipeline confiável precisa de {{idempotencia|Idempotência}}: rodar o mesmo lote 1 vez, 2 vezes ou 5 vezes tem que produzir exatamente o mesmo estado final na tabela, sem duplicar uma única linha. Além da recarga completa (<i>Full Rebuild</i>, inviável quando o histórico cresce), existem duas técnicas idempotentes de carga incremental.',
        'A primeira é a <b>sobrescrita de partição</b> (<code>DELETE + INSERT</code> da partição inteira do dia), que funciona bem quando cada lote afeta apenas a data de hoje, mas tropeça se chegar hoje uma auditoria corrigindo o estoque de dois dias atrás (D-2). A segunda é o <b>{{merge|MERGE / Upsert}}</b> pela chave do {{grao|grão}}: atualiza registros cuja chave já existe (inclusive D-2!) e insere os novos. Teste os três comportamentos no simulador ao lado.',
      ],
      caderno: '<b>{{idempotencia|Idempotência}}:</b> rodar 2x com a mesma entrada produz o mesmo estado final. <b>Append</b> quebra idempotência e dobra faturamento. Use <b><code>DELETE + INSERT</code> por partição</b> (quando tudo é da data do lote) ou <b>{{merge|MERGE / Upsert}}</b> pela chave do {{grao|grão}} (quando há reenvios e correções retroativas D-2).',
      visualTitle: 'Simulador de Reexecução: o que ocorre na 2ª rodada?',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const strats = [
          {
            id: 'append',
            label: 'Append (INSERT)',
            run1Rows: '1.000 linhas · R$ 100.000',
            run2Rows: '2.000 linhas · R$ 200.000',
            d2: 'Cria linha duplicada para o estoque de D-2 em vez de atualizar.',
            cls: 'bad',
            verdict: 'FALHA DE IDEMPOTÊNCIA: um retry de rede ou reenvio de JUN-04 dobra o faturamento.',
          },
          {
            id: 'overwrite',
            label: 'DELETE + INSERT (Partição D)',
            run1Rows: '1.000 linhas · R$ 100.000',
            run2Rows: '1.000 linhas · R$ 100.000',
            d2: 'Apagar apenas a partição de hoje não atualiza a partição antiga de D-2.',
            cls: 'warn',
            verdict: 'IDEMPOTENTE para a partição de hoje, mas exige reescrever também D-2 em correções retroativas.',
          },
          {
            id: 'merge',
            label: '{{merge|MERGE / Upsert}} (Chave do grão)',
            run1Rows: '1.000 linhas · R$ 100.000',
            run2Rows: '1.000 linhas · R$ 100.000',
            d2: 'Localiza a chave (store_id, product_id, date) de D-2 e atualiza o saldo exato.',
            cls: 'ok',
            verdict: 'IDEMPOTENTE em retries e seguro para auditorias retroativas D-2.',
          },
        ];
        let active = 0;

        function paint() {
          const s = strats[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${strats.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-grid2">
              <div class="v-box">
                <span class="v-k">Rodada 1 (03h00 · carga normal)</span>
                <span class="v-t" style="font-family:var(--mono);font-size:13px">${s.run1Rows}</span>
                <span class="v-p">Carrega o lote diário de vendas do Velo.</span>
              </div>
              <div class="v-box ${s.cls}">
                <span class="v-k">Rodada 2 (03h05 · mesmo lote)</span>
                <span class="v-t" style="font-family:var(--mono);font-size:13px">${s.run2Rows}</span>
                <span class="v-p">Reexecução automática após oscilação de rede.</span>
              </div>
            </div>
            <div class="v-box ${s.cls}">
              <span class="v-k">Veredito de {{idempotencia|Idempotência}} & Auditoria D-2</span>
              <span class="v-t">${s.verdict}</span>
              <span class="v-p"><b>Efeito na auditoria D-2:</b> ${s.d2}</span>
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
      id: 'a2-watermark-backfill',
      kind: 'split',
      arc: 'Arco 2 · ETL vs. ELT, Idempotência & Contratos',
      title: 'Watermark, arquivos atrasados, Backfill e Atomicidade',
      prose: [
        'Com a carga protegida contra duplicações, falta evitar desperdício de computação: ler 14 dias inteiros todo dia levou <b>5,36 s</b> no Velo, enquanto processar apenas 1 dia novo levou <b>0,67 s</b>. Para saber onde parou, o pipeline guarda em uma tabela de controle (<code>load_log</code>) a maior <code>ingestion_date</code> já concluída: essa fronteira é a {{watermark|marca d’água}} (watermark).',
        'Duas situações reais testam esse desenho. Primeiro, <b>arquivos atrasados</b> gravados em uma data anterior à {{watermark|watermark}}: resolve-se particionando pela <b>data de chegada</b> (<code>ingestion_date</code>), usando uma janela de <i>lookback</i> (reler os últimos N dias) ou comparando as chaves do bucket com os arquivos já registrados no <code>load_log</code>. Segundo, descobrir um bug de regra de dez dias atrás: você executa um {{backfill|Backfill}} controlado apenas naquela janela histórica, sem retroceder nem quebrar a {{watermark|watermark}} operacional, e recalcula a camada final em seguida.',
        'Por fim, toda escrita precisa de {{atomicidade|Atomicidade}} (transação <code>BEGIN...COMMIT</code> ou troca atômica de tabelas como <code>EXCHANGE TABLES</code>): se falhar na terceira tabela, nada é publicado pela metade. E um detalhe físico importante de bancos colunares analíticos: eles costumam <b>não</b> impor chave primária indexada (em teste prático, adicionar índice de PK inflou a tabela de <b>23 MiB para 142 MiB</b> e deixou <code>DELETE + MERGE</code> 10 vezes mais lento); por isso, a unicidade do {{grao|grão}} é garantida pelo pipeline e validada em consulta logo após a carga.',
      ],
      caderno: '<b>{{watermark|Watermark}}</b> no <code>load_log</code> permite carga incremental (<b>0,67 s</b> vs. <b>5,36 s</b> full). Trate dados atrasados via <code>ingestion_date</code> / janela de lookback, corrija o passado com <b>{{backfill|Backfill}}</b> controlado e proteja a publicação com <b>{{atomicidade|Atomicidade}}</b> (tudo ou nada).',
      visualTitle: 'Controle operacional: load_log, Backfill e Atomicidade',
      visualBadge: '5,36 s -> 0,67 s',
      visualHtml: `
        <div class="v-grid2" style="margin-bottom:8px">
          <div class="v-box hi">
            <span class="v-k">{{watermark|Watermark}} + <code>load_log</code></span>
            <span class="v-t">Full 14d: 5,36 s -> Inc 1d: 0,67 s</span>
            <span class="v-p">Registra <code>run_id</code>, <code>max_ingestion_date</code>, linhas lidas, carregadas e quarentenadas.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{atomicidade|Atomicidade}} (Tudo ou nada)</span>
            <span class="v-t"><code>BEGIN ... COMMIT</code> / Troca atômica</span>
            <span class="v-p">Se o estoque falhar após carregar vendas, o banco faz <code>ROLLBACK</code>; analistas nunca veem metade do dia.</span>
          </div>
        </div>
        <div class="v-box warn">
          <span class="v-k">Dados atrasados & {{backfill|Backfill}} seguro</span>
          <span class="v-p">Particione pela data de chegada (<code>ingestion_date</code>) ou use <i>lookback</i> para capturar atrasos atrás da {{watermark|watermark}}. Em bugs passados, rode {{backfill|Backfill}} idempotente na janela afetada sem perder o ponteiro atual.</span>
        </div>
        <div class="v-box">
          <span class="v-k">Sob o capô de bancos colunares</span>
          <span class="v-p">Manter índice de PK único inchou a tabela de <b>23 MiB -> 142 MiB</b> e deixou <code>DELETE + MERGE</code> <b>10x mais lento</b> que recriar a tabela. Por isso, o pipeline garante o {{grao|grão}} e checa <code>HAVING COUNT(*) &gt; 1</code> pós-carga.</span>
        </div>
      `,
    },

    {
      id: 'dr-3-pipeline-fluxo',
      kind: 'mc',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · Diagnóstico de Fluxo de Pipeline',
      examTag: 'Q3 · Diagnóstico de Pipeline & Ordem',
      stem: 'Analise o fluxo de pipeline proposto abaixo para consolidar vendas e estoque de uma rede varejista no {{dw|Data Warehouse}} e assinale a alternativa que identifica corretamente as falhas críticas e suas correções.',
      contextHtml: `
        <div class="v-flow" style="gap:6px">
          <div style="font-family:var(--mono);font-size:12px"><b>(1) Ingestão:</b> PDV JSON (com CPF), ERP Parquet e CSV Latin-1 gravados no {{objstorage|Object Storage}} particionado por <code>ingestion_date</code>.</div>
          <div style="font-family:var(--mono);font-size:12px"><b>(2) Extração:</b> leitura via <code>read_json_auto</code> / <code>read_csv</code> padrão com inferência automática.</div>
          <div style="font-family:var(--mono);font-size:12px"><b>(3) Junção:</b> <code>LEFT JOIN</code> com tabela de lojas usando <code>store_code</code> bruto.</div>
          <div style="font-family:var(--mono);font-size:12px"><b>(4) Formatação:</b> <code>upper(trim(store_code))</code> e troca de vírgula decimal por ponto.</div>
          <div style="font-family:var(--mono);font-size:12px"><b>(5) Filtragem:</b> descarte silencioso (<code>WHERE</code>) de linhas com <code>quantity &lt;= 0</code> ou produto órfão.</div>
          <div style="font-family:var(--mono);font-size:12px"><b>(6) Carga:</b> remoção de CPF e gravação via <code>INSERT (Append)</code> no {{dw|Data Warehouse}}.</div>
        </div>
      `,
      opts: [
        'As etapas (2), (3) e (4) estão bem ordenadas, pois inferir tipos automaticamente e executar o JOIN antes de padronizar economiza CPU no motor de transformação.',
        'A etapa (6) garante {{idempotencia|idempotência}} automática porque o <code>INSERT (Append)</code> ignora registros repetidos caso uma loja reenvie o arquivo do dia anterior.',
        'Há quatro falhas graves: (2) inferência automática falha com vírgula decimal e Latin-1 (ler como texto + {{trycast|try_cast}}); (4) a formatação deve ocorrer antes do JOIN em (3); (5) descartar linhas em silêncio viola a {{contabilidade|contabilidade de linhas}} (usar {{quarentena|quarentena}} com motivo e sem CPF); e (6) <code>Append</code> viola a {{idempotencia|idempotência}} (usar {{merge|MERGE}}/upsert pela chave do grão).',
        'A correção ideal é eliminar o {{objstorage|Object Storage}} na etapa (1) e carregar os arquivos brutos com CPF diretamente nas tabelas finais do {{dw|DW}} via {{elt|ELT}} puro.',
        'A única falha do fluxo está na etapa (1), pois os arquivos recebidos deveriam ser imediatamente sobrescritos e convertidos em {{parquet|Parquet}} no local original.',
      ],
      ans: 2,
      exp: `
        <p><b>C está correta.</b> Ela aponta exatamente os quatro erros estruturais do fluxo: inferência ingênua na etapa (2), inversão entre formatação e <code>JOIN</code> nas etapas (3) e (4), descarte silencioso quebrando a {{contabilidade|contabilidade de linhas}} na etapa (5) e quebra de {{idempotencia|idempotência}} pelo <code>Append</code> na etapa (6).</p>
        <ul>
          <li><b>Por que A falha:</b> fazer o <code>JOIN</code> antes de <code>upper(trim())</code> rejeita registros válidos como <code>" cmp-01 "</code>, e inferência automática quebra em <code>"12,90"</code> e Latin-1.</li>
          <li><b>Por que B falha:</b> <code>INSERT (Append)</code> é o exemplo clássico de carga <b>não idempotente</b>: qualquer retry ou reenvio duplica linhas.</li>
          <li><b>Por que D falha:</b> jogar CPF nas tabelas finais do DW viola a {{lgpd|LGPD}}, e eliminar o Object Storage destrói a camada bruta reprocessável.</li>
          <li><b>Por que E falha:</b> sobrescrever a camada bruta na entrada destrói a evidência original e impede reprocessar se uma regra de parsing precisar mudar.</li>
        </ul>
      `,
      caderno: '<b>Checklist de auditoria de pipeline:</b> (1) Extração como texto + {{trycast|try_cast}}; (2) Formatação <b>antes</b> do <code>JOIN</code>; (3) Deduplicação pela chave do {{grao|grão}}; (4) Remoção de {{pii|PII}} antes de bifurcar para {{quarentena|Quarentena}}; (5) Carga <b>idempotente</b> ({{merge|MERGE}} ou sobrescrita de partição) e <b>atômica</b>.',
    },

    {
      id: 'dr-4-etl-idempotencia-tf',
      kind: 'tf',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · Verdadeiro ou Falso (ELT, LGPD e Idempotência)',
      examTag: 'Q3 · ELT, LGPD & Idempotência',
      stem: 'Julgue a afirmação a seguir como Verdadeira ou Falsa: <i>“Como o padrão {{elt|ELT}} carrega um lote bruto de 1,12 milhão de linhas no {{dw|Data Warehouse}} em 2,9 segundos (contra cerca de 6 segundos do {{etl|ETL}}), ele elimina o custo total de transformação, impede que colunas sensíveis como <code>customer_cpf</code> entrem no banco analítico e, quando combinado com <code>INSERT (Append)</code> a partir da {{watermark|watermark}}, garante {{idempotencia|idempotência}} mesmo diante de reenvios de lojas.”</i>',
      ans: 1,
      exp: `
        <p><b>Falso.</b> A frase reúne três equívocos clássicos sobre {{elt|ELT}}, privacidade e carga incremental:</p>
        <ul>
          <li><b>Custo de transformação:</b> o carregamento bruto de 2,9 s no {{elt|ELT}} só é mais rápido porque ainda não limpou nem deduplicou nada; o trabalho apenas foi deslocado para consultas SQL dentro do {{dw|DW}}.</li>
          <li><b>Privacidade ({{lgpd|LGPD}}):</b> no {{elt|ELT}}, o dado bruto (incluindo <code>customer_cpf</code>) <b>entra no DW no primeiro segundo</b>, exigindo políticas rígidas de acesso no esquema bruto; quem impede o CPF de tocar o DW é o {{etl|ETL}} (transformação externa antes da carga).</li>
          <li><b>{{idempotencia|Idempotência}}:</b> <code>INSERT (Append)</code> após a {{watermark|watermark}} <b>não</b> protege contra retries do mesmo dia nem contra reenvios da loja <code>JUN-04</code>, duplicando vendas; é preciso usar {{merge|MERGE}} pela chave do {{grao|grão}} ou sobrescrita determinística de partição.</li>
        </ul>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 3 · ARQUITETURA MEDALHÃO, QUALITY GATES & LAKEHOUSE
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a3-lake-dw-lakehouse',
      kind: 'editorial',
      arc: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      arcBanner: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      title: 'Data Warehouse vs. Data Lake vs. Data Lakehouse',
      heading: 'Como unir o baixo custo do Lago à confiança de um Warehouse?',
      prose: [
        'Agora olhe para a plataforma inteira do Velo: a diretoria precisa de painéis de {{bi|BI}} confiáveis todas as manhãs, enquanto o time de ciência de dados precisa ler históricos grandes e JSONs brutos para treinar modelos de previsão de demanda. Três arquiteturas disputam esse papel, e a melhor forma de diferenciá-las é ver exatamente o que cada uma <b>faz</b> e <b>não faz</b> no mesmo cenário do Velo.',
        'O {{dw|Data Warehouse}} <b>faz</b> {{schemaonwrite|esquema na escrita}}, transações {{acid|ACID}} e consultas SQL velocíssimas para {{bi|BI}}; porém, <b>não faz</b> armazenamento econômico de arquivos brutos semiestruturados ou não estruturados nem entrega formatos abertos diretamente para pipelines de ML. O {{datalake|Data Lake}} <b>faz</b> guarda barata de qualquer formato no {{objstorage|Object Storage}} com {{schemaonread|esquema na leitura}}; porém, <b>não faz</b> transações {{acid|ACID}} nem garante consistência entre escritas simultâneas, e sem catálogo nem governança vira rapidamente um {{dataswamp|Data Swamp}}.',
        'O {{lakehouse|Data Lakehouse}} <b>faz</b> a união direta dos dois mundos: mantém arquivos abertos ({{parquet|Parquet}}) no {{objstorage|Object Storage}} barato e adiciona por cima uma camada transacional aberta (<b>Delta Lake</b> ou <b>Apache Iceberg</b>) trazendo {{acid|ACID}}, imposição de esquema na escrita nas tabelas curadas e {{timetravel|time travel}}, atendendo {{bi|BI}} e ML no mesmo repositório. E o que o Lakehouse <b>não faz</b>? Ele não substitui um banco {{oltp|OLTP}} de checkout em milissegundos e não elimina a necessidade de governança.',
      ],
      visualTitle: 'No mesmo Velo: o que cada arquitetura faz e não faz',
      visualBadge: 'Warehouse · Lake · Lakehouse',
      visualHtml: `
        <div class="v-tbl-wrap">
          <table class="v-tbl">
            <thead><tr><th>Arquitetura</th><th>O que FAZ no Velo</th><th>O que NÃO FAZ</th></tr></thead>
            <tbody>
              <tr>
                <td><b>{{dw|Data Warehouse}}</b><br><span style="font-size:11.5px;color:var(--muted)">{{schemaonwrite|Schema-on-Write}}</span></td>
                <td>Garante tipos rígidos, {{acid|ACID}} e painéis de {{bi|BI}} rápidos e concorrentes.</td>
                <td>Não guarda barato JSONs/logs/imagens brutos nem expõe arquivos abertos direto ao ML.</td>
              </tr>
              <tr>
                <td><b>{{datalake|Data Lake}}</b><br><span style="font-size:11.5px;color:var(--muted)">{{schemaonread|Schema-on-Read}}</span></td>
                <td>Absorve CSV, JSON, Parquet e mídia barato no {{objstorage|Object Storage}}.</td>
                <td>Não tem {{acid|ACID}} nativo (risco de leitura parcial) e sem governança vira <b>{{dataswamp|Data Swamp}}</b>.</td>
              </tr>
              <tr class="ok">
                <td><b>{{lakehouse|Data Lakehouse}}</b><br><span style="font-size:11.5px;color:var(--muted)">Parquet + Delta/Iceberg</span></td>
                <td>Une {{objstorage|Object Storage}} barato + {{acid|ACID}} + {{timetravel|time travel}} para {{bi|BI}} e ML juntos.</td>
                <td>Não substitui banco {{oltp|OLTP}} de checkout (ms) nem funciona sem contratos de camada.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },

    {
      id: 'a3-lakehouse-sob-capo',
      kind: 'split',
      arc: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      title: 'Sob o capô do Lakehouse: como Delta Lake e Iceberg entregam ACID',
      prose: [
        'Parece mágica dizer que um {{lakehouse|Data Lakehouse}} traz transações {{acid|ACID}} em cima de arquivos {{parquet|Parquet}} imutáveis no {{objstorage|Object Storage}}, mas o mecanismo físico por baixo dos panos é surpreendentemente simples: um <b>log transacional em arquivos JSON</b> guardado no mesmo bucket, ao lado dos dados.',
        'Veja o que acontece no Velo quando o pipeline atualiza a tabela <code>silver_sales</code> usando <b>Delta Lake</b> ou <b>Apache Iceberg</b>. Na versão <code>v1</code>, o arquivo de log <code>_delta_log/000001.json</code> declara que a tabela oficial é formada por <code>part-001.parquet</code>. Quando a carga da madrugada começa a gravar <code>part-002.parquet</code>, se o servidor cair na metade, o novo arquivo simplesmente <b>nunca é registrado no log</b>: qualquer painel de {{bi|BI}} continua lendo o log <code>000001.json</code> e jamais enxerga um arquivo corrompido ou parcial.',
        'Só quando todos os arquivos novos terminam de ser gravados e passam na validação de esquema (<i>schema enforcement</i>) é que o motor publica atomicamente <code>000002.json</code>. E como os arquivos antigos permanecem no bucket por uma janela configurada, consultar a tabela exatamente como ela estava ontem antes de um bug (o chamado {{timetravel|Time Travel}}) significa literalmente instruir o motor a ler o log <code>000001.json</code> em vez do <code>000002.json</code>.',
      ],
      caderno: '<b>Sob o capô do {{lakehouse|Lakehouse}} (Delta Lake / Apache Iceberg):</b> os dados continuam em arquivos {{parquet|Parquet}} imutáveis, mas um <b>log transacional</b> (<code>_delta_log/000001.json -> 000002.json</code>) controla atomicamente quais arquivos pertencem a cada versão -> garante <b>{{acid|ACID}}</b> (zero leituras sujas), <b>schema enforcement</b> e <b>{{timetravel|Time Travel}}</b>.',
      visualTitle: 'Como um log JSON dá ACID a arquivos Parquet imutáveis',
      visualBadge: 'Delta Lake · Iceberg',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step">
            <span class="v-n">v1</span>
            <div>
              <div class="v-k">Estado estável · <code>_delta_log/000001.json</code></div>
              <div class="v-t">Aponta para: <code>[part-001.parquet]</code></div>
              <div class="v-p">Painéis de {{bi|BI}} leem a versão 1 de forma isolada e consistente.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">!</span>
            <div>
              <div class="v-k">Escrita em andamento (e se travar no meio?)</div>
              <div class="v-t">Grava <code>part-002.parquet</code> no bucket sem atualizar o log</div>
              <div class="v-p">Se o job cair antes do commit, <code>000002.json</code> não é criado: leitores <b>nunca</b> veem arquivos parciais ({{acid|ACID}}).</div>
            </div>
          </div>
          <div class="v-step hi">
            <span class="v-n">v2</span>
            <div>
              <div class="v-k">Commit atômico · <code>_delta_log/000002.json</code></div>
              <div class="v-t">Aponta para: <code>[part-001.parquet, part-002.parquet]</code></div>
              <div class="v-p">Passou no <i>schema enforcement</i> -> publicado de uma vez. Quer auditar ontem? <code>VERSION AS OF 1</code> lê <code>000001.json</code> ({{timetravel|Time Travel}}).</div>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-medalhao-contratos',
      kind: 'split',
      arc: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      title: 'Arquitetura Medalhão: camadas são contratos, não pastas',
      prose: [
        'Com a fundação transacional pronta, organizamos o {{lakehouse|Lakehouse}} do Velo pela {{medalhao|Arquitetura Medalhão}}: <b>Bronze</b>, <b>Silver</b> e <b>Gold</b>. A regra central é simples: <b>camadas não são três pastas no bucket, e sim três contratos de garantia</b>. Cada uma existe isolada porque fontes, regras de limpeza e perguntas de negócio mudam em ritmos diferentes.',
        'Acompanhe a mesma venda do Velo (<code>" cmp-01 "</code>, preço <code>"12,90"</code>, com <code>customer_cpf</code>) passando pelas três camadas para enxergar o que cada uma <b>faz</b> e <b>não faz</b>. A <b>Bronze</b> <b>faz</b> guarda imutável (somente leitura) dos arquivos originais com metadados <code>ingested_at</code> e <code>source_file</code> para auditoria e reprocessamento; ela <b>não faz</b> limpeza de texto, remoção de CPF no bruto nem cálculo de indicadores.',
        'A <b>Silver</b> <b>faz</b> limpeza, padronização (<code>"CMP-01"</code>), conversão segura via {{trycast|try_cast}}, deduplicação no {{grao|grão}} único, remoção de CPF e isolamento de inválidos na {{quarentena|Quarentena}} (podendo gravar em {{parquet|Parquet}} com {{manifesto|manifesto SHA-256}} antes de abastecer o {{dw|DW}} para auditabilidade total); ela <b>não faz</b> agregações finais por diretoria nem edita a Bronze. A <b>Gold</b> <b>faz</b> modelagem dimensional (Star Schema / Data Marts) e agregações oficiais de receita líquida e ruptura prontas para {{bi|BI}} e ML; ela <b>não faz</b> o papel de substituir a coleta bruta da Bronze nem a quarentena da Silver.',
      ],
      caderno: '<b>{{medalhao|Medalhão}} = Contratos na mesma venda do Velo:</b> <b>Bronze</b> (faz: bruto imutável + <code>ingested_at</code>/<code>source_file</code>; não faz: limpar/alterar) -> <b>Silver</b> (faz: limpa, deduplica pelo {{grao|grão}}, {{trycast|try_cast}}, remove CPF, quarentena; não faz: agregar KPIs finais) -> <b>Gold</b> (faz: Star Schema e {{kpi|KPIs}} oficiais; não faz: substituir validações anteriores).',
      visualTitle: 'A mesma venda do Velo atravessando Bronze -> Silver -> Gold',
      visualBadge: 'Contratos · Faz / Não faz',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step">
            <span class="v-n" style="background:var(--warn-soft);color:var(--warn)">B</span>
            <div>
              <div class="v-k" style="color:var(--warn)">Bronze · Raw Imutável ({{schemaonread|Schema-on-Read}})</div>
              <div class="v-p"><b>Faz:</b> grava <code>" cmp-01 "</code>, <code>"12,90"</code> e CPF no formato original + <code>source_file</code> e <code>ingested_at</code> (reprocessável).</div>
              <div class="v-p"><b>Não faz:</b> não edita linhas no local, não converte tipos arriscados nem aplica regras de negócio.</div>
            </div>
          </div>
          <div class="v-step hi">
            <span class="v-n">S</span>
            <div>
              <div class="v-k">Silver · Conformed ({{schemaonwrite|Schema-on-Write}} · {{parquet|Parquet}})</div>
              <div class="v-p"><b>Faz:</b> vira <code>CMP-01</code>, <code>12.90</code> via {{trycast|try_cast}}, {{grao|grão}} único, <b>remove CPF</b>, quarentena inválidos e pode gerar {{manifesto|manifesto SHA-256}}.</div>
              <div class="v-p"><b>Não faz:</b> não modifica a Bronze nem pré-agrega painéis departamentais.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n" style="background:var(--ok-soft);color:var(--ok)">G</span>
            <div>
              <div class="v-k" style="color:var(--ok)">Gold · Curated / Consumo ({{bi|BI}} & ML)</div>
              <div class="v-p"><b>Faz:</b> modela fatos/dimensões e entrega receita líquida e taxa de ruptura reconciliadas com a Silver.</div>
              <div class="v-p"><b>Não faz:</b> não recebe {{pii|PII}} nem substitui as checagens de chegada e limpeza das camadas anteriores.</div>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-quality-gates',
      kind: 'split',
      arc: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      title: 'Portões de Qualidade (Quality Gates) entre camadas',
      prose: [
        'Um contrato escrito na documentação não impede um painel errado de ir ao ar na segunda-feira às 07h. Quem faz cada contrato valer automaticamente são os {{qualitygate|Portões de Qualidade}} (Quality Gates): suítes de testes na saída de <b>cada</b> camada, com uma ação clara em caso de falha.',
        'O portão da <b>Bronze</b> verifica <i>“chegou tudo e no prazo?”</i> (completude das 6 lojas, pontualidade, formato básico legível); se faltar o arquivo de <code>JUN-04</code>, ele <b>alerta o {{custodian|data custodian}} e segura as cargas dependentes</b>. O portão da <b>Silver</b> verifica <i>“os dados obedecem ao modelo?”</i> (unicidade do {{grao|grão}}, not-null, {{invariante|invariantes}} como <code>on_hand >= 0</code>, integridade referencial sem órfãos, {{contabilidade|contabilidade de linhas}} e ausência de CPF); linhas inválidas vão para a {{quarentena|Quarentena}} com código de motivo.',
        'Por fim, o portão da <b>Gold</b> verifica <i>“o indicador faz sentido e bate com a Silver?”</i> (reconciliação de totais, faixa válida do {{kpi|KPI}} como taxa de ruptura entre 0 e 1, e atualidade antes da reunião). Se falhar, <b>marca o dashboard como desatualizado (<i>stale</i>) e notifica o {{owner|data owner}}</b>. Clique nos quatro incidentes reais ao lado para ver qual portão barra cada problema.',
      ],
      caderno: '<b>{{qualitygate|Quality Gates}} por camada:</b> <b>Bronze</b> (completude/pontualidade/formato -> alertar {{custodian|custodian}} e segurar carga) · <b>Silver</b> (unicidade, not-null, {{invariante|invariantes}}, integridade referencial, zero PII -> {{quarentena|quarentena}} com motivo) · <b>Gold</b> (reconciliação com Silver, faixa válida, <i>freshness</i> -> marcar painel como <i>stale</i> e avisar {{owner|owner}}).',
      visualTitle: 'Simulador de Portões de Qualidade no Velo',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const incidents = [
          {
            id: 'missing',
            label: 'Arquivo faltando',
            event: 'Às 02h00, o arquivo JSON diário da loja <code>JUN-04</code> não foi entregue no bucket.',
            gate: 'Portão da BRONZE',
            dim: 'Completude e Pontualidade',
            action: 'Alertar o {{custodian|data custodian}} e <b>segurar cargas dependentes</b>.',
            wrong: 'Se deixar passar até a Gold, o painel de segunda às 07h publica uma queda artificial de 17% nas vendas da rede.',
            cls: 'warn',
          },
          {
            id: 'orphan',
            label: 'Produto órfão',
            event: '68 vendas chegam apontando para <code>product_id = 41</code> e <code>42</code>, que não existem no cadastro de produtos.',
            gate: 'Portão da SILVER',
            dim: 'Integridade Referencial',
            action: 'Desviar as 68 linhas para {{quarentena|Quarentena}} com motivo <code>orphan_product</code> (sem apagar silenciosamente e sem CPF).',
            wrong: 'Usar <code>INNER JOIN</code> silencioso faria 68 vendas sumirem do faturamento sem deixar rastro.',
            cls: 'hi',
          },
          {
            id: 'neg',
            label: 'Estoque negativo',
            event: 'Uma posição do {{erp|ERP}} chegou com <code>on_hand = -7</code> ou chave duplicada no {{grao|grão}}.',
            gate: 'Portão da SILVER',
            dim: 'Validade de {{invariante|Invariante}} e Unicidade',
            action: 'Garantir <code>COUNT(*) &gt; 1 = 0</code> e quarentenar <code>on_hand &lt; 0</code> com motivo <code>negative_on_hand</code>.',
            wrong: 'Aceitar saldos negativos corrompe médias de estoque e algoritmos de reposição.',
            cls: 'hi',
          },
          {
            id: 'kpi',
            label: 'KPI fora da faixa',
            event: 'O indicador <code>stockout_rate</code> amanheceu em <code>1,42</code> (142%) e a receita da Gold ficou 15% abaixo da Silver.',
            gate: 'Portão da GOLD',
            dim: 'Acurácia, Reconciliação e Atualidade',
            action: '<b>Marcar o dashboard como desatualizado (<i>stale</i>)</b> e notificar o {{owner|data owner}}.',
            wrong: 'Publicar sem reconciliar contra a Silver faz a diretoria agir sobre números quebrados.',
            cls: 'ok',
          },
        ];
        let active = 0;

        function paint() {
          const inc = incidents[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${incidents.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-box">
              <span class="v-k">Incidente no Velo</span>
              <span class="v-p" style="color:var(--ink)">${inc.event}</span>
            </div>
            <div class="v-grid2">
              <div class="v-box ${inc.cls}">
                <span class="v-k">Portão responsável</span>
                <span class="v-t">${inc.gate}</span>
                <span class="v-p"><b>Dimensão:</b> ${inc.dim}</span>
              </div>
              <div class="v-box ok">
                <span class="v-k">Ação na falha</span>
                <span class="v-p" style="color:var(--ink)">${inc.action}</span>
              </div>
            </div>
            <div class="v-box bad">
              <span class="v-k">Risco de validar na camada errada</span>
              <span class="v-p">${inc.wrong}</span>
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
      id: 'a3-antipadroes-swamp',
      kind: 'split',
      arc: 'Arco 3 · Arquitetura Medalhão, Quality Gates & Lakehouse',
      title: 'Os 4 erros que transformam um Lakehouse em Data Swamp',
      prose: [
        'Mesmo usando {{parquet|Parquet}}, Delta Lake e três diretórios chamados Bronze, Silver e Gold, uma plataforma ainda pode se degradar em {{dataswamp|Data Swamp}} se cair em quatro antipadrões recorrentes.',
        'O primeiro erro é tratar Bronze, Silver e Gold como simples pastas sem declarar contratos de {{grao|grão}}, tipagem, {{pii|PII}} e reconstrução. O segundo é adiar todas as checagens para a Gold na tentativa de simplificar o pipeline, descobrindo arquivos ausentes só depois que o indicador já foi calculado com rombo (e o inverso também falha: impor regras de negócio complexas na Bronze destrói o isolamento da entrada).',
        'O terceiro erro é editar ou limpar arquivos diretamente na Bronze (<i>in-place</i>): apagar duplicatas ou alterar colunas no bruto original impede qualquer {{backfill|reprocessamento}} futuro quando uma regra mudar. O quarto erro é criar uma tabela de {{quarentena|Quarentena}} e nunca monitorar sua taxa no <code>load_log</code>: se o percentual de registros quarentenados saltar de 0,5% para 18% após uma atualização de PDV e ninguém receber alerta, a quarentena vira um tapete onde a sujeira desaparece.',
      ],
      caderno: '<b>4 antipadrões do {{dataswamp|Data Swamp}}:</b> (1) Pastas sem contrato; (2) Empurrar todas as validações para a Gold; (3) Editar a Bronze <i>in-place</i> (impedindo reprocessar); (4) Abandonar a {{quarentena|Quarentena}} sem monitorar sua taxa no <code>load_log</code>.',
      visualTitle: 'Como blindar o Lakehouse contra o Data Swamp',
      visualBadge: '4 antipadrões vs. prática segura',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box bad">
            <span class="v-k">Erro 1 · Pastas sem contrato</span>
            <span class="v-p">Criar <code>/bronze</code>, <code>/silver</code> e <code>/gold</code> sem definir {{grao|grão}}, schema, dono nem garantias.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Erro 2 · Validar só na Gold</span>
            <span class="v-p">Deixar arquivo ausente ou tipo quebrado atravessar o pipeline inteiro até contaminar o painel executivo.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Erro 3 · Editar Bronze in-place</span>
            <span class="v-p">Sobrescrever o bruto original destrói a evidência da fonte e impede reconstruir a Silver.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Erro 4 · Quarentena esquecida</span>
            <span class="v-p">Desviar linhas ruins sem alertar quando a taxa dispara esconde mudanças silenciosas nas fontes.</span>
          </div>
        </div>
        <div class="v-box ok" style="margin-top:2px">
          <span class="v-k">Regra de sobrevivência do {{lakehouse|Lakehouse}}</span>
          <span class="v-p">Catálogo ativo + {{hivepart|particionamento}} padrão + Bronze <i>read-only</i> + {{qualitygate|Quality Gates}} em todas as fronteiras + alerta na taxa de {{quarentena|quarentena}}.</span>
        </div>
      `,
    },

    {
      id: 'dr-5-medalhao-multi',
      kind: 'multi',
      arc: 'Arco 3 · Checagem',
      title: 'Simulado · Contratos e Qualidade na Medalhão (I, II, III)',
      examTag: 'Q4 · Arquitetura Medalhão & Quality Gates',
      stem: 'Uma empresa de comércio eletrônico implantou um {{lakehouse|Data Lakehouse}} estruturado segundo a {{medalhao|Arquitetura Medalhão}} (Bronze, Silver e Gold) para atender análises exploratórias e painéis gerenciais. Avalie as afirmações a seguir:',
      statements: [
        'A camada <b>Bronze</b> preserva os dados fielmente como chegaram das fontes, em modo imutável, com metadados de origem e ingestão (como <code>source_file</code> e <code>ingested_at</code>); seus {{qualitygate|portões de qualidade}} verificam completude, pontualidade e conformidade estrutural básica, evitando aplicar regras de negócio que destruam a evidência original.',
        'A camada <b>Silver</b> entrega entidades conformadas com {{grao|grão}} único declarado, tipos convertidos de forma segura, padronização de códigos/fusos e remoção ou mascaramento de {{pii|dados pessoais}} (como CPF); registros que violam {{invariante|invariantes}} ou integridade referencial são isolados em {{quarentena|quarentena}} com código de motivo e {{linhagem|linhagem}}, mantendo a {{contabilidade|contabilidade de linhas}} sem vazar PII.',
        'Como a camada <b>Gold</b> consolida os {{kpi|KPIs}} oficiais para a diretoria, recomenda-se concentrar exclusivamente na Gold todas as verificações de completude de entrega, duplicidade de chaves e tipagem, reduzindo o custo operacional das camadas anteriores.',
      ],
      opts: [
        'I, apenas.',
        'III, apenas.',
        'I e II, apenas.',
        'II e III, apenas.',
        'I, II e III.',
      ],
      ans: 2,
      exp: `
        <p><b>C está correta (I e II, apenas).</b></p>
        <ul>
          <li><b>Item I (Verdadeiro):</b> define com precisão o contrato imutável da Bronze e seu {{qualitygate|portão de qualidade}} (<i>“chegou tudo e no prazo?”</i>), garantindo base fiel para reprocessamento.</li>
          <li><b>Item II (Verdadeiro):</b> captura o contrato da Silver (entidades limpas no {{grao|grão}} único, conformidade {{lgpd|LGPD}}, {{quarentena|quarentena}} rastreável sem CPF e {{contabilidade|contabilidade de linhas}}).</li>
          <li><b>Item III (Falso):</b> empurrar todas as validações para a Gold atrasa a detecção de falhas até depois do cálculo do indicador, contaminando decisões. Cada camada valida o que promete: na Gold ficam reconciliação com a Silver, limites lógicos do {{kpi|KPI}} e atualidade (<i>freshness</i>).</li>
        </ul>
      `,
      caderno: 'Cada camada da {{medalhao|Medalhão}} valida o que seu contrato promete: <b>nunca</b> concentre todas as checagens apenas na Gold, nem aplique regras de negócio que alterem a Bronze.',
    },

    {
      id: 'dr-6-lakehouse-swamp',
      kind: 'mc',
      arc: 'Arco 3 · Checagem',
      title: 'Simulado · Resgatando um Data Swamp para Lakehouse',
      examTag: 'Q4 · Data Lake vs. Lakehouse vs. Swamp',
      stem: 'Após dois anos gravando arquivos CSV e JSON de 12 sistemas em um {{datalake|Data Lake}} sem catálogo, sem convenção de partições e sem controle transacional, uma varejista enfrenta três sintomas: (1) consultas de {{bi|BI}} leem arquivos pela metade quando pipelines falham durante a escrita; (2) equipes não sabem qual versão dos dados é confiável ou se houve duplicação; e (3) cientistas de dados ainda precisam manter acesso econômico a grandes volumes históricos e formatos variados. Qual evolução arquitetural atende melhor a todos os requisitos?',
      opts: [
        'Migrar todos os arquivos históricos, logs e JSONs para um banco relacional {{oltp|OLTP}} normalizado em terceira forma normal, eliminando o {{objstorage|Object Storage}} para obter garantias {{acid|ACID}}.',
        'Evoluir para um {{lakehouse|Data Lakehouse}} mantendo armazenamento aberto em {{objstorage|Object Storage}} ({{parquet|Parquet}} nas camadas curadas) sob uma camada de metadados transacionais (como Delta Lake ou Apache Iceberg) com {{acid|ACID}}, {{timetravel|time travel}}, catálogo e {{medalhao|Arquitetura Medalhão}} com {{qualitygate|quality gates}}.',
        'Manter o {{datalake|Data Lake}} puro em {{schemaonread|schema-on-read}} sem camada transacional, apenas criando três pastas vazias chamadas <code>bronze</code>, <code>silver</code> e <code>gold</code> para orientar os analistas.',
        'Apagar a zona bruta para economizar espaço e forçar todos os sistemas de origem a gravarem diretamente nos painéis de {{bi|BI}} via <code>INSERT (Append)</code> em tempo real.',
        'Substituir todo o repositório por planilhas CSV departamentais separadas para {{bi|BI}} e para ciência de dados, garantindo isolamento entre as duas equipes.',
      ],
      ans: 1,
      exp: `
        <p><b>B está correta.</b> O cenário descreve um {{datalake|Data Lake}} degradado em {{dataswamp|Data Swamp}}. Evoluir para um {{lakehouse|Data Lakehouse}} preserva o armazenamento barato em {{objstorage|Object Storage}} para ciência de dados e adiciona camada transacional aberta (Delta Lake / Apache Iceberg) trazendo {{acid|ACID}} (fim das leituras parciais), {{timetravel|time travel}}, imposição de esquema na escrita e contratos da {{medalhao|Medalhão}}.</p>
        <ul>
          <li><b>Por que A falha:</b> bancos {{oltp|OLTP}} são caros para terabytes históricos, inadequados para formatos variados e degradam sob varreduras analíticas pesadas.</li>
          <li><b>Por que C falha:</b> criar pastas sem camada transacional {{acid|ACID}}, catálogo nem {{qualitygate|quality gates}} mantém exatamente os mesmos sintomas do {{dataswamp|Data Swamp}}.</li>
          <li><b>Por que D falha:</b> apagar a zona bruta impede reprocessamento, e <code>Append</code> direto nos painéis viola {{idempotencia|idempotência}} e qualidade.</li>
          <li><b>Por que E falha:</b> cria silos desconectados, duplica dados e piora a governança.</li>
        </ul>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       SÍNTESE · DISSERTATIVA Q21(a) COM RUBRICA (M8AI.grade)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'dr-7-q21a-dissertativa',
      kind: 'essay',
      arc: 'Fechamento · Síntese Q21(a)',
      title: 'Projeto de Pipeline · Arquitetura Medalhão de Ponta a Ponta',
      badge: 'Simulado · Dissertativa com Rubrica',
      examTag: 'Q21(a) · Dissertativa Arquitetura Medalhão',
      prompt: 'Você é o engenheiro de dados responsável por projetar o pipeline analítico do caso abaixo. Escreva uma resposta estruturada (em 6 a 12 linhas) especificando: (1) o fluxo completo na <b>{{medalhao|Arquitetura Medalhão}} (Bronze, Silver e Gold)</b> com o contrato e as transformações de cada camada; (2) a justificativa de <b>{{etl|ETL}} vs. {{elt|ELT}}</b> considerando a {{lgpd|LGPD}}/CPF; (3) a escolha de <b>formato de arquivo e particionamento</b>; e (4) como garantir <b>{{idempotencia|idempotência}}</b> e <b>{{qualitygate|quality gates}}</b> (incluindo ação em caso de falha em cada camada).',
      contextHtml: `
        <div style="display:flex;flex-direction:column;gap:8px">
          <div><b>Caso · Integração das 3 fontes diárias de uma rede omnichannel:</b></div>
          <div>1. <b>Vendas de lojas parceiras (CSV):</b> separador <code>;</code>, encoding Latin-1, preço com vírgula decimal (<code>"12,90"</code>) e códigos de loja com espaços/minúsculas.</div>
          <div>2. <b>Eventos do aplicativo (JSON Lines):</b> campos aninhados, 1% de eventos duplicados e reenvios completos após instabilidade de rede.</div>
          <div>3. <b>Cadastro e pedidos do banco {{oltp|OLTP}}:</b> inclui coluna sensível <code>customer_cpf</code> ({{pii|PII}}) e atualizações retroativas de status em D-2.</div>
          <div><b>Objetivo:</b> alimentar painéis semanais de receita líquida e taxa de ruptura para a diretoria, mantendo histórico auditável para ciência de dados.</div>
        </div>
      `,
      rubric: [
        {
          id: 'medallion-contracts',
          label: 'Detalha <b>Bronze</b> (imutável, fiel às 3 fontes com metadados <code>source_file</code>/<code>ingested_at</code>), <b>Silver</b> (limpa, deduplicada pelo {{grao|grão}}, padronização antes do JOIN, {{trycast|try_cast}}, sem CPF, com {{quarentena|quarentena}} e {{contabilidade|contabilidade de linhas}}) e <b>Gold</b> (modelagem dimensional/agregada para receita líquida e taxa de ruptura).',
        },
        {
          id: 'etl-elt-lgpd',
          label: 'Justifica <b>{{etl|ETL}} vs. {{elt|ELT}}</b> com foco em {{lgpd|LGPD}}/{{pii|PII}}: adoção de {{elt|ELT}} para aterrissar o bruto reprocessável no Lake (Bronze com acesso restrito) combinada a {{etl|ETL}} removendo/mascarando <code>customer_cpf</code> <b>antes</b> de gravar na Silver, na {{quarentena|Quarentena}} e no {{dw|DW}}/Gold.',
        },
        {
          id: 'format-partition',
          label: 'Especifica <b>formatos e particionamento</b>: mantém CSV/JSONL/extração originais na Bronze em {{objstorage|Object Storage}} com {{hivepart|particionamento Hive}} (<code>source=.../entity=.../ingestion_date=...</code>) para {{pruning|partition pruning}}, e converte para <b>{{parquet|Apache Parquet}}</b> (idealmente em {{lakehouse|Lakehouse}} com Delta Lake/Iceberg para {{acid|ACID}}) a partir da Silver/Gold.',
        },
        {
          id: 'idempotency-gates',
          label: 'Define <b>{{idempotencia|idempotência}}</b> via {{merge|MERGE}}/upsert pela chave do {{grao|grão}} (absorvendo reenvios e atualizações D-2 com {{atomicidade|atomicidade}}) e os <b>{{qualitygate|Quality Gates}}</b> por camada com ação na falha: Bronze (completude/pontualidade/formato -> alertar {{custodian|custodian}} e segurar carga), Silver (unicidade, not-null, {{invariante|invariantes}}, integridade referencial -> {{quarentena|quarentena}} com motivo), Gold (reconciliação com Silver, faixa válida do KPI, freshness -> marcar painel como <i>stale</i> e avisar {{owner|owner}}).',
        },
      ],
      modelAnswer: 'A solução adota um {{lakehouse|Data Lakehouse}} sobre {{objstorage|Object Storage}} organizado na {{medalhao|Arquitetura Medalhão}} com {{hivepart|particionamento Hive}} (<code>camada/source=.../entity=.../ingestion_date=AAAA-MM-DD/</code>) para habilitar {{pruning|partition pruning}} e {{linhagem|linhagem}}. Em relação a {{etl|ETL}} vs. {{elt|ELT}}, aplicamos um desenho híbrido: os dados entram em estilo {{elt|ELT}} no Lake (camada Bronze de acesso restrito) para preservar o bruto reprocessável, mas passam por transformação estilo {{etl|ETL}} antes de popular o {{dw|DW}}/camadas analíticas, removendo ou pseudonimizando <code>customer_cpf</code> ({{pii|PII}}) em conformidade com a {{lgpd|LGPD}} antes de gravar tanto na Silver quanto na {{quarentena|Quarentena}}. Na <b>Bronze</b> (contrato imutável, {{schemaonread|schema-on-read}}), mantemos os formatos originais (CSV Latin-1, {{jsonl|JSON Lines}} e extração do {{oltp|OLTP}}) com metadados <code>source_file</code> e <code>ingested_at</code>; seu {{qualitygate|Quality Gate}} valida completude das 3 fontes, pontualidade e conformidade estrutural básica, alertando o {{custodian|data custodian}} e segurando cargas dependentes em caso de falha. Na <b>Silver</b> (contrato conformado em {{parquet|Apache Parquet}} com camada transacional {{acid|ACID}} tipo Delta Lake/Iceberg), lemos arquivos texto como <code>VARCHAR</code> declarando <code>latin-1</code>, padronizamos espaços/caixa/vírgula decimal antes de qualquer <code>JOIN</code>, convertemos tipos com {{trycast|try_cast}}, deduplicamos pela chave do {{grao|grão}} mantendo o reenvio mais recente, removemos <code>customer_cpf</code> e carregamos de forma <b>idempotente e atômica</b> via {{merge|MERGE}} (absorvendo reenvios do app e correções retroativas D-2 sem duplicar); seu Quality Gate testa unicidade do grão, not-null, {{invariante|invariantes}} e integridade referencial, desviando inválidos para a {{quarentena|Quarentena}} com código de motivo e preservando a {{contabilidade|contabilidade de linhas}}. Na <b>Gold</b> (também em {{parquet|Parquet}}/tabelas curadas), modelamos fatos e dimensões (Star Schema) e agregações oficiais de receita líquida e taxa de ruptura para {{bi|BI}}; seu Quality Gate valida reconciliação de totais contra a Silver, faixas lógicas do {{kpi|KPI}} (ex.: ruptura entre 0 e 1) e atualidade (<i>freshness</i>), marcando o painel como desatualizado (<i>stale</i>) e notificando o {{owner|data owner}} em caso de desvio.',
      caderno: '<b>Roteiro nota 10 para projetos Medalhão:</b> sempre amarre os 4 blocos ao caso concreto: (1) Contratos + transformações de <b>Bronze, Silver e Gold</b>; (2) <b>{{etl|ETL}} vs. {{elt|ELT}}</b> justificando proteção de {{pii|PII}}/{{lgpd|LGPD}}; (3) Formatos (bruto na Bronze -> <b>{{parquet|Parquet}} + {{acid|ACID}}</b> na Silver/Gold) + {{hivepart|particionamento Hive}}; (4) <b>{{idempotencia|Idempotência}}</b> ({{merge|MERGE}}/D-2) + <b>{{qualitygate|Quality Gates}}</b> com ação clara em cada camada.',
    },
  ],
};
