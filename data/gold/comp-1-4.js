/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.4 (Gold Standard)
   Orquestração com DAGs, DataApp em Camadas, ATAM & Testes Automatizados
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['comp-1-4'] = {
  id: 'comp-1-4',
  axis: 'comp',
  axisLabel: 'Computação',
  code: '1.4',
  title: 'Orquestração com DAGs, DataApp em Camadas, ATAM & Testes Automatizados',
  nextUrl: 'study.html?id=mat-2-1',
  nextLabel: 'Lição 2.1 · Pré-processamento & Z-score',

  terms: {
    cron: {
      pt: 'Agendamento Cron',
      en: 'Cron Schedule',
      def: 'Disparo baseado em relógio de 5 campos (minuto, hora, dia do mês, mês e dia da semana), normalmente interpretado em UTC nos orquestradores.',
    },
    dag: {
      pt: 'Grafo Acíclico Dirigido (DAG)',
      en: 'Directed Acyclic Graph',
      def: 'Grafo cujos nós são tarefas e cujas setas indicam dependências reais sem nenhum ciclo, permitindo ordenação topológica e execução paralela de ramos independentes.',
    },
    'topo-sort': {
      pt: 'Ordenação Topológica',
      en: 'Topological Sort',
      def: 'Sequência linear válida de execução de um DAG em que toda tarefa só aparece depois de todas as tarefas das quais depende.',
    },
    'aresta-falsa': {
      pt: 'Aresta Falsa',
      en: 'False Edge',
      def: 'Dependência declarada entre duas tarefas que não dependem dos dados uma da outra; bloqueia o paralelismo e aumenta o tempo total sem ganhar segurança.',
    },
    upstream: {
      pt: 'A Montante (Upstream)',
      en: 'Upstream Task',
      def: 'Tarefa anterior da qual outro nó depende: se existe a seta A -> B, então A é upstream de B.',
    },
    downstream: {
      pt: 'A Jusante (Downstream)',
      en: 'Downstream Task',
      def: 'Tarefa posterior que depende de um nó anterior: se existe a seta A -> B, então B é downstream de A.',
    },
    'not-ready': {
      pt: 'Não Pronto (NotReady)',
      en: 'NotReady State',
      def: 'Estado de uma tarefa downstream que nem chegou a iniciar porque alguma dependência upstream falhou; é consequência, nunca causa-raiz.',
    },
    orquestrador: {
      pt: 'Orquestrador de Pipelines',
      en: 'Workflow Orchestrator',
      def: 'Ferramenta (como Prefect ou Apache Airflow) que executa DAGs gerenciando dependências, paralelismo, retries, cache, gatilhos e observabilidade.',
    },
    backoff: {
      pt: 'Backoff Exponencial',
      en: 'Exponential Backoff',
      def: 'Estratégia de espera crescente entre novas tentativas de uma tarefa falha (como 2 s, 4 s, 8 s), dando tempo para falhas transitórias de rede se recuperarem.',
    },
    'retry-condition': {
      pt: 'Condição de Retry',
      en: 'Retry Condition',
      def: 'Função que inspeciona a exceção lançada por uma tarefa para decidir se vale repetir (timeout de rede) ou falhar imediatamente (erro determinístico como QualityError).',
    },
    'cache-policy': {
      pt: 'Política de Cache',
      en: 'Cache Policy',
      def: 'Regra que reutiliza o resultado salvo de uma tarefa somente leitura imutável; nunca deve ser usada em tarefas de escrita no banco (NO_CACHE).',
    },
    idempotencia: {
      pt: 'Idempotência',
      en: 'Idempotency',
      def: 'Propriedade de uma operação de escrita produzir exatamente o mesmo estado final no banco mesmo quando executada duas ou mais vezes com as mesmas entradas.',
    },
    'event-driven': {
      pt: 'Gatilho por Evento',
      en: 'Event-Driven Trigger',
      def: 'Disparo imediato de um pipeline quando um evento acontece (chegada de arquivo no bucket, mensagem em fila ou término de outro fluxo), reduzindo latência e execuções ociosas.',
    },
    deployment: {
      pt: 'Deployment',
      en: 'Orchestrator Deployment',
      def: 'Registro no servidor do orquestrador que define o que rodar, qual gatilho usar e quais parâmetros enviar, mantido desacoplado do código da lógica do fluxo.',
    },
    camadas: {
      pt: 'Arquitetura em Camadas',
      en: 'Layered Architecture',
      def: 'Organização do código por responsabilidade (views -> processors -> etls) com direção estrita de imports para baixo, garantindo isolamento de mudanças e testabilidade.',
    },
    medalhao: {
      pt: 'Arquitetura Medalhão',
      en: 'Medallion Architecture',
      def: 'Organização dos dados em estágios progressivos de qualidade (Bronze bruto, Silver limpo e Gold analítico); descreve o estado dos dados, não o layout do código.',
    },
    'src-layout': {
      pt: 'Layout src/',
      en: 'src/ Layout',
      def: 'Estrutura de projeto Python em que o pacote fica dentro de src/, obrigando o pytest a importar o pacote efetivamente instalado em vez de arquivos soltos na raiz.',
    },
    pyproject: {
      pt: 'pyproject.toml',
      en: 'PEP 621 Project Metadata',
      def: 'Arquivo declarativo padrão de empacotamento Python que especifica nome, versão, dependências de produção e desenvolvimento, entry points e package-data.',
    },
    'package-data': {
      pt: 'Dados Empacotados',
      en: 'Package Data',
      def: 'Arquivos não-Python (como consultas .sql) embutidos dentro do pacote distribuível e lidos via importlib.resources, evitando quebra de caminhos relativos.',
    },
    'entry-point': {
      pt: 'Ponto de Entrada CLI',
      en: 'Console Entry Point',
      def: 'Comando executável registrado no pyproject.toml e criado automaticamente quando o pacote é instalado, dispensando invocar caminhos manuais de scripts.',
    },
    pytest: {
      pt: 'pytest',
      en: 'Python Testing Framework',
      def: 'Framework de testes automatizados em Python que usa asserções simples, fixtures reutilizáveis, parametrização, monkeypatch e markers para validar código.',
    },
    aaa: {
      pt: 'Arrange, Act, Assert (AAA)',
      en: 'Arrange-Act-Assert Pattern',
      def: 'Estrutura em três tempos de um teste limpo: preparar dados e contexto (Arrange), executar uma única ação (Act) e conferir o resultado esperado (Assert).',
    },
    fixture: {
      pt: 'Fixture',
      en: 'Test Fixture',
      def: 'Função do pytest que cria e injeta um recurso limpo e isolado em cada teste (como uma pasta temporária tmp_path ou bloqueio de rede), evitando estado compartilhado.',
    },
    fake: {
      pt: 'Fonte Falsa (Fake)',
      en: 'Fake / Test Double',
      def: 'Implementação leve e controlada em memória (como FakeClient) que substitui uma API ou serviço externo durante testes, garantindo velocidade e determinismo sem rede.',
    },
    monkeypatch: {
      pt: 'Monkeypatch',
      en: 'pytest Monkeypatch',
      def: 'Fixture nativa do pytest usada para substituir temporariamente variáveis de ambiente, relógio do sistema ou funções externas durante um teste, revertendo tudo ao final.',
    },
    'piramide-testes': {
      pt: 'Pirâmide de Testes',
      en: 'Test Pyramid',
      def: 'Estratégia que combina uma base larga de testes unitários rápidos em memória, uma camada intermediária de integração e poucos testes E2E no topo.',
    },
    'quality-gate': {
      pt: 'Portão de Qualidade',
      en: 'Quality Gate',
      def: 'Verificação automática executada em produção sobre os dados reais a cada carga (grão, nulos, frescor) para bloquear publicação corrompida; não substitui testes de código.',
    },
    'ci-cd': {
      pt: 'CI/CD',
      en: 'Continuous Integration / Delivery',
      def: 'Esteira automatizada que executa a suíte de testes a cada commit ou merge request, impedindo que alterações defeituosas cheguem ao ramo principal ou à produção.',
    },
    atam: {
      pt: 'ATAM',
      en: 'Architecture Tradeoff Analysis Method',
      def: 'Método do SEI/CMU para avaliar uma arquitetura frente a atributos de qualidade derivados de direcionadores de negócio, identificando riscos, pontos de sensibilidade e tradeoffs.',
    },
    'utility-tree': {
      pt: 'Árvore de Utilidade',
      en: 'Utility Tree',
      def: 'Hierarquia do ATAM que refina atributos de qualidade em cenários concretos priorizados pelo par (Importância de negócio, Dificuldade/risco técnico), como (H,H).',
    },
    'cenario-atam': {
      pt: 'Cenário de Qualidade em 6 Partes',
      en: 'Six-Part Quality Attribute Scenario',
      def: 'Especificação verificável composta por Fonte do estímulo, Estímulo, Ambiente, Artefato, Resposta e Medida da resposta objetiva.',
    },
    'risco-atam': {
      pt: 'Risco Arquitetural',
      en: 'Architectural Risk',
      def: 'Decisão (ou ausência de decisão) na arquitetura que pode impedir o sistema de atingir a medida de resposta de um cenário relevante.',
    },
    'nao-risco': {
      pt: 'Não-Risco',
      en: 'Non-Risk',
      def: 'Decisão arquitetural cuja solidez foi comprovada frente a um cenário específico, geralmente corroborada por testes automatizados passando.',
    },
    sensibilidade: {
      pt: 'Ponto de Sensibilidade',
      en: 'Sensitivity Point',
      def: 'Parâmetro ou mecanismo crítico da arquitetura do qual um atributo de qualidade depende fortemente (como o limite máximo de nulos de um quality gate).',
    },
    tradeoff: {
      pt: 'Tradeoff',
      en: 'Architectural Tradeoff',
      def: 'Decisão arquitetural que melhora um atributo de qualidade ao mesmo tempo em que degrada outro (por exemplo, aumentar Corretude à custa de Disponibilidade).',
    },
    'schema-drift': {
      pt: 'Deriva de Esquema',
      en: 'Schema Drift',
      def: 'Mudança inesperada na estrutura dos dados de origem, como renomear, remover ou alterar o tipo de uma coluna sem aviso prévio.',
    },
  },

  steps: [
    /* ════════════════════════════════════════════════════════════════
       ARCO 1 · ORQUESTRAÇÃO COM DAGS
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a1-cron-quebra',
      kind: 'editorial',
      arc: 'Arco 1 · Orquestração com DAGs',
      arcBanner: 'Arco 1 · Orquestração com DAGs',
      title: 'Por que scripts no relógio falham em silêncio',
      heading: 'Quando o despertador dispara e a extração ainda não terminou',
      prose: [
        'Imagine que você mantém o <b>CartaBase</b>, um produto de dados que acompanha preços diários de cartas colecionáveis e pedidos de lojistas. Na primeira versão em produção, alguém agendou três scripts soltos no {{cron|Cron}} do servidor: às <b>03:00</b> roda <code>extrai.py</code> (baixando 4 arquivos diários), às <b>03:10</b> roda <code>carrega.py</code> e às <b>03:25</b> roda <code>relatorio.py</code>.',
        'Durante três semanas tudo parece perfeito, até uma terça-feira em que a API externa fica lenta e <code>extrai.py</code> só termina de gravar o quarto arquivo às <b>03:38</b>. O relógio do servidor não verifica se o passo anterior acabou. Às <b>03:10</b>, <code>carrega.py</code> encontra apenas 2 dos 4 arquivos na pasta e sobe metade dos dados; às <b>03:25</b>, <code>relatorio.py</code> calcula os indicadores sobre metade da base, publica o painel matinal e encerra com código <b>0 (sucesso)</b>.',
        'Esse é o defeito mais perigoso de coordenar pipelines por despertadores fixos: <b>falha silenciosa</b>. O {{cron|Cron}} apenas dispara comandos na hora marcada. Ele não enxerga dependências entre tarefas, não coordena paralelismo e não bloqueia o relatório quando a etapa anterior atrasou ou quebrou.',
      ],
      visualTitle: 'A colisão das 03:38 sob o capô do agendador Cron',
      visualBadge: 'Falha silenciosa',
      visualHtml: `
        <div class="v-tbl-wrap">
          <table class="v-tbl">
            <thead>
              <tr><th>Hora</th><th>Script</th><th>O que acontece na pasta / banco</th><th>Retorno</th></tr>
            </thead>
            <tbody>
              <tr><td><b>03:00</b></td><td><code>extrai.py</code></td><td>Começa a baixar 4 arquivos; API trava e só conclui às <b>03:38</b>.</td><td><span class="chip">Em curso</span></td></tr>
              <tr class="bad"><td><b>03:10</b></td><td><code>carrega.py</code></td><td>Encontra apenas <b>2 de 4</b> arquivos na pasta e carrega metade.</td><td><span class="chip ok">Exit 0</span></td></tr>
              <tr class="bad"><td><b>03:25</b></td><td><code>relatorio.py</code></td><td>Publica o painel matinal com 50% dos preços faltando, sem erro.</td><td><span class="chip ok">Exit 0</span></td></tr>
              <tr><td><b>03:38</b></td><td><code>extrai.py</code></td><td>Termina os 2 arquivos restantes tarde demais; o painel já saiu errado.</td><td><span class="chip ok">Exit 0</span></td></tr>
            </tbody>
          </table>
        </div>
      `,
      caderno: 'Scripts soltos no {{cron|Cron}} (03:00 extrai, 03:10 carrega, 03:25 relatório) geram <b>falha silenciosa</b>: quando a extração atrasa até 03:38, o relatório roda às 03:25 com metade dos dados e encerra sem erro porque o relógio desconhece dependências.',
    },

    {
      id: 'a1-dag-fundamentos',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'O que é um DAG: direção, ausência de ciclos e paralelismo',
      prose: [
        'Para parar de chutar horários no escuro, trocamos scripts soltos por um {{orquestrador|orquestrador de pipelines}} guiado por um {{dag|DAG}} (Grafo Acíclico Dirigido). Em vez de dizer "rode às 03:10", você declara exatamente de quais tarefas cada passo depende.',
        'Cada palavra da sigla define uma regra física de execução. Os nós são tarefas e as setas são <b>dirigidas</b> porque a dependência tem sentido único (<code>carregar</code> precisa de <code>extrair</code>, nunca o contrário). O grafo precisa ser <b>acíclico</b> porque um ciclo como <code>A -> B -> C -> A</code> trava a execução em impasse infinito: nenhuma tarefa tem todas as dependências satisfeitas para começar.',
        'Sem ciclos, o motor sempre calcula uma {{topo-sort|ordenação topológica}} válida (todas as setas apontam para a frente) e desbloqueia <b>paralelismo real</b>: quaisquer duas tarefas sem caminho dirigido entre si são independentes e podem rodar ao mesmo tempo. Alterne as três abas ao lado.',
      ],
      caderno: 'Um <b>{{dag|DAG}}</b> (Grafo Acíclico Dirigido) modela tarefas como nós e dependências reais como setas sem ciclos. Sem ciclos, existe <b>{{topo-sort|ordenação topológica}}</b>, e tarefas sem caminho dirigido entre si rodam em <b>paralelo</b>.',
      visualTitle: 'As 3 propriedades estruturais de um DAG',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const tabs = [
          {
            id: 'topo',
            label: '1. Ordenação Topológica',
            caption: 'Ao esticar o grafo da esquerda para a direita, toda seta aponta para a frente. Nenhuma tarefa inicia antes de todas as suas dependências.',
            cls: 'ok',
            svg: `
              <svg viewBox="0 0 520 135" style="width:100%;height:auto;display:block" aria-label="Ordenação topológica">
                <defs><marker id="ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--mat)"/></marker></defs>
                <line x1="110" y1="68" x2="158" y2="40" stroke="var(--mat)" stroke-width="2" marker-end="url(#ar1)"/>
                <line x1="110" y1="68" x2="158" y2="96" stroke="var(--mat)" stroke-width="2" marker-end="url(#ar1)"/>
                <line x1="258" y1="38" x2="306" y2="64" stroke="var(--mat)" stroke-width="2" marker-end="url(#ar1)"/>
                <line x1="258" y1="98" x2="306" y2="72" stroke="var(--mat)" stroke-width="2" marker-end="url(#ar1)"/>
                <line x1="406" y1="68" x2="432" y2="68" stroke="var(--mat)" stroke-width="2" marker-end="url(#ar1)"/>
                <rect x="14" y="48" width="96" height="40" rx="8" fill="var(--surface)" stroke="var(--mat)" stroke-width="1.5"/>
                <text x="62" y="72" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">1. extrair</text>
                <rect x="162" y="18" width="96" height="38" rx="8" fill="var(--surface)" stroke="var(--mat)" stroke-width="1.5"/>
                <text x="210" y="41" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">2a. produtos</text>
                <rect x="162" y="79" width="96" height="38" rx="8" fill="var(--surface)" stroke="var(--mat)" stroke-width="1.5"/>
                <text x="210" y="102" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">2b. precos</text>
                <rect x="310" y="48" width="96" height="40" rx="8" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.5"/>
                <text x="358" y="72" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">3. build_gold</text>
                <rect x="436" y="48" width="74" height="40" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
                <text x="473" y="72" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ok)">4. painel</text>
              </svg>
            `,
          },
          {
            id: 'cycle',
            label: '2. Rejeição de Ciclo',
            caption: 'Um ciclo (A -> B -> C -> A) é rejeitado antes de qualquer tarefa iniciar: se A espera C e C espera A, não existe primeira tarefa.',
            cls: 'bad',
            svg: `
              <svg viewBox="0 0 520 135" style="width:100%;height:auto;display:block" aria-label="Rejeição de ciclo">
                <defs><marker id="arB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--bad)"/></marker></defs>
                <path d="M 168 48 L 228 48" stroke="var(--bad)" stroke-width="2" marker-end="url(#arB)"/>
                <path d="M 326 48 L 386 48" stroke="var(--bad)" stroke-width="2" marker-end="url(#arB)"/>
                <path d="M 436 72 C 436 122, 118 122, 118 74" fill="none" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arB)"/>
                <rect x="74" y="28" width="94" height="40" rx="8" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>
                <text x="121" y="52" text-anchor="middle" font-size="12" font-weight="600" fill="var(--bad)">Tarefa A</text>
                <rect x="232" y="28" width="94" height="40" rx="8" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>
                <text x="279" y="52" text-anchor="middle" font-size="12" font-weight="600" fill="var(--bad)">Tarefa B</text>
                <rect x="390" y="28" width="94" height="40" rx="8" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>
                <text x="437" y="52" text-anchor="middle" font-size="12" font-weight="600" fill="var(--bad)">Tarefa C</text>
                <text x="277" y="106" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--bad)">Ciclo detectado: deadlock antes de rodar</text>
              </svg>
            `,
          },
          {
            id: 'par',
            label: '3. Paralelismo Real',
            caption: 'Ramos sem seta entre si (catálogo e datas de preços) rodam simultaneamente e só convergem em build_gold quando todos concluem.',
            cls: 'hi',
            svg: `
              <svg viewBox="0 0 520 135" style="width:100%;height:auto;display:block" aria-label="Paralelismo real">
                <defs><marker id="arP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--ok)"/></marker></defs>
                <line x1="156" y1="26" x2="210" y2="26" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <line x1="156" y1="68" x2="210" y2="68" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <line x1="156" y1="110" x2="210" y2="110" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <line x1="330" y1="26" x2="394" y2="62" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <line x1="330" y1="68" x2="394" y2="68" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <line x1="330" y1="110" x2="394" y2="74" stroke="var(--ok)" stroke-width="2" marker-end="url(#arP)"/>
                <rect x="24" y="10" width="132" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="90" y="30" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">extract_sets</text>
                <rect x="24" y="52" width="132" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="90" y="72" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">fetch_03_01</text>
                <rect x="24" y="94" width="132" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="90" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">fetch_05_01</text>
                <rect x="214" y="10" width="116" height="32" rx="7" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="272" y="30" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">extract_prods</text>
                <rect x="214" y="52" width="116" height="32" rx="7" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="272" y="72" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">load_03_01</text>
                <rect x="214" y="94" width="116" height="32" rx="7" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.4"/>
                <text x="272" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">load_05_01</text>
                <rect x="398" y="48" width="104" height="40" rx="8" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.6"/>
                <text x="450" y="72" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">build_gold</text>
              </svg>
            `,
          },
        ];
        let active = 0;
        function paint() {
          const t = tabs[active];
          vb.innerHTML = `
            <div class="v-tabs">
              ${tabs.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div style="padding:8px 4px">${t.svg}</div>
            <div class="v-box ${t.cls}">
              <span class="v-k">${t.label}</span>
              <span class="v-p">${rich(t.caption)}</span>
            </div>
          `;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a1-aresta-falsa',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'A armadilha da aresta falsa: 41 s em escada vs. 9 s em paralelo',
      prose: [
        'Usar um {{dag|DAG}} não garante rapidez se você declarar dependências que os dados não exigem. No CartaBase, precisamos baixar os preços de quatro datas distintas (<code>03-01</code>, <code>05-01</code>, <code>07-01</code> e <code>09-01</code>) além do catálogo de produtos.',
        'Um erro frequente é encadear essas quatro extrações em série, fazendo <code>fetch_05_01</code> esperar <code>fetch_03_01</code> terminar. Essa dependência artificial é uma {{aresta-falsa|aresta falsa}}: o download de maio não lê um único byte do arquivo de março.',
        'Alterne as abas ao lado para ver o efeito no cronômetro. Em escada, quatro extrações de ~9 s cada somam <b>~41 segundos</b>. Removendo as {{aresta-falsa|arestas falsas}} e deixando apenas a convergência real em <code>build_gold</code> (onde os dados realmente sofrem <code>JOIN</code>), as quatro rodam ao mesmo tempo e o tempo cai para <b>~9 segundos</b>, com a mesma segurança.',
      ],
      caderno: '<b>{{aresta-falsa|Aresta falsa}}</b> é uma dependência artificial entre tarefas independentes. Ligar em série 4 extrações por data transforma <b>~9 s</b> (paralelo) em <b>~41 s</b> (escada) sem acrescentar nenhuma proteção aos dados.',
      visualTitle: 'Cronômetro: escada serial vs. paralelo limpo',
      visualBadge: '~41 s -> ~9 s',
      renderVisual(vb, { rich }) {
        let mode = 'serial';
        function paint() {
          const isSer = mode === 'serial';
          const bars = isSer
            ? [
              { lbl: 'fetch_03_01', x: 108, w: 84, t: '0-9 s', c: 'var(--bad)' },
              { lbl: 'fetch_05_01', x: 194, w: 84, t: '9-18 s', c: 'var(--bad)' },
              { lbl: 'fetch_07_01', x: 280, w: 84, t: '18-27 s', c: 'var(--bad)' },
              { lbl: 'fetch_09_01', x: 366, w: 84, t: '27-36 s', c: 'var(--bad)' },
              { lbl: 'build_gold', x: 452, w: 50, t: '36-41 s', c: 'var(--mat)' },
            ]
            : [
              { lbl: 'fetch_03_01', x: 108, w: 84, t: '0-6 s', c: 'var(--ok)' },
              { lbl: 'fetch_05_01', x: 108, w: 96, t: '0-7 s', c: 'var(--ok)' },
              { lbl: 'fetch_07_01', x: 108, w: 78, t: '0-5 s', c: 'var(--ok)' },
              { lbl: 'fetch_09_01', x: 108, w: 88, t: '0-6 s', c: 'var(--ok)' },
              { lbl: 'build_gold', x: 208, w: 54, t: '7-9 s', c: 'var(--mat)' },
            ];
          const svg = `
            <svg viewBox="0 0 520 166" style="width:100%;height:auto;display:block" aria-label="Linha do tempo do DAG">
              ${bars.map((b, i) => {
                const y = 10 + i * 30;
                return `
                  <text x="100" y="${y + 16}" text-anchor="end" font-size="11.5" font-family="var(--mono)" fill="var(--ink-2)">${b.lbl}</text>
                  <rect x="108" y="${y + 3}" width="396" height="20" rx="5" fill="var(--surface)"/>
                  <rect x="${b.x}" y="${y + 3}" width="${b.w}" height="20" rx="5" fill="${b.c}" opacity="0.88"/>
                  <text x="${b.x + b.w / 2}" y="${y + 16.5}" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">${b.t}</text>
                `;
              }).join('')}
            </svg>
          `;
          vb.innerHTML = `
            <div class="v-tabs">
              <button type="button" class="v-tab ${isSer ? 'on' : ''}" data-m="serial">Com aresta falsa (em série: ~41 s)</button>
              <button type="button" class="v-tab ${!isSer ? 'on' : ''}" data-m="par">DAG limpo (em paralelo: ~9 s)</button>
            </div>
            <div style="padding:6px 0">${svg}</div>
            <div class="v-box ${isSer ? 'bad' : 'ok'}">
              <span class="v-k">${isSer ? 'Escada artificial (~41 s)' : 'Paralelismo real (~9 s)'}</span>
              <span class="v-p">${rich(isSer
                ? 'Cada data fica ociosa esperando a anterior terminar, mesmo sem nenhuma dependência de dados entre elas.'
                : 'Sem {{aresta-falsa|arestas falsas}}, as 4 datas baixam juntas e só esperam umas pelas outras no ponto real de junção (<code>build_gold</code>).')}</span>
            </div>
          `;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a1-estados-significado',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'Os 4 estados de tarefa: o que cada um faz e não faz',
      prose: [
        'Quando o {{dag|DAG}} roda em paralelo, cada tarefa atravessa um ciclo de estados bem definido. Se existe uma seta <code>A -> B</code>, chamamos <code>A</code> de {{upstream|upstream}} (anterior) e <code>B</code> de {{downstream|downstream}} (dependente). Uma tarefa só tem permissão para iniciar quando <b>todos</b> os seus {{upstream|upstreams}} terminam como <code>Completed</code> ou <code>Cached</code>.',
        'Na hora de olhar o painel do {{orquestrador|orquestrador}} depois de um incidente, saber o que cada estado <b>faz</b> e o que <b>não faz</b> evita diagnósticos errados. Muita gente abre os logs de um nó {{not-ready|NotReady}} procurando o bug, mas um nó <code>NotReady</code> nem chegou a executar uma linha de código.',
        'Veja o mapa dos quatro estados ao lado: <b><code>Completed</code></b> e <b><code>Cached</code></b> liberam os dependentes; <b><code>Failed</code></b> é sempre a causa-raiz que guarda a exceção real; e <b>{{not-ready|NotReady}}</b> é apenas a trava protetora nos nós {{downstream|downstream}}.',
      ],
      caderno: '<b>4 estados do DAG:</b> <code>Completed</code> (executou e deu certo), <code>Cached</code> (reutilizou saída sem reexecutar; conta como sucesso), <code>Failed</code> (<b>causa-raiz</b> com erro real) e <b>{{not-ready|NotReady}}</b> (nem rodou porque um {{upstream|upstream}} falhou; nunca é causa-raiz).',
      visualTitle: 'Anatomia dos 4 estados: o que FAZ vs. o que NÃO faz',
      visualBadge: 'Diagnóstico',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box ok">
            <span class="v-k">Completed (Verde)</span>
            <span class="v-p"><b>O que fez:</b> executou o código até o fim sem exceção e liberou seus dependentes {{downstream|downstream}}.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO fez:</b> não pulou o código usando cache anterior.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Cached (Azul-petróleo)</span>
            <span class="v-p"><b>O que fez:</b> devolveu o resultado salvo em 0 s e contou como sucesso para os {{downstream|downstream}}.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO fez:</b> não reexecutou o corpo da função (perigoso se a tarefa gravar em banco!).</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Failed (Vermelho · Causa-raiz)</span>
            <span class="v-p"><b>O que fez:</b> rodou, lançou exceção real (ex.: timeout ou <code>QualityError</code>) e travou seus {{downstream|downstream}}.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO fez:</b> não interrompe ramos independentes sem caminho dirigido a partir dele.</span>
          </div>
          <div class="v-box">
            <span class="v-k">{{not-ready|NotReady}} (Cinza · Vítima)</span>
            <span class="v-p"><b>O que fez:</b> ficou bloqueada porque algum {{upstream|upstream}} falhou, protegendo relatórios e tabelas finais.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO fez:</b> nunca chegou a iniciar; não tem erro próprio nos logs.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-estados-propagacao',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'Simulador de propagação de falhas no DAG',
      prose: [
        'Agora coloque esses quatro estados em movimento no {{dag|DAG}} real do CartaBase. O grafo tem um ramo superior de catálogo (<code>extract_sets -> extract_prods</code>) e três ramos paralelos de preços por data convergindo em <code>build_gold -> check_qual -> write_rep</code>.',
        'Clique no cenário <b>Falha em fetch_07_01</b> ao lado e observe o que acontece fisicamente. Quando <code>fetch_07_01</code> vira <b><code>Failed</code></b>, <b>somente</b> seus dependentes {{downstream|downstream}} (<code>load_07_01</code>, <code>build_gold</code>, <code>check_qual</code> e <code>write_rep</code>) ficam {{not-ready|NotReady}}. O relatório publicado ontem permanece salvo intacto.',
        'Ao mesmo tempo, os ramos independentes (catálogo, <code>03_01</code> e <code>09_01</code>) continuam normalmente até <b><code>Completed</code></b>, porque não há nenhuma seta ligando <code>fetch_07_01</code> a eles. E um detalhe importante sob o capô: como essas tarefas paralelas rodam em múltiplas threads simultâneas, cada tarefa precisa abrir e fechar sua própria conexão de banco, sem compartilhar a mesma conexão entre ramos.',
      ],
      caderno: 'Quando uma tarefa encerra como <b><code>Failed</code></b>, <b>somente seus {{downstream|downstream}}</b> viram <b>{{not-ready|NotReady}}</b> (preservando o relatório anterior); ramos independentes concluem em <b><code>Completed</code></b>. Em paralelo, cada tarefa abre sua própria conexão de banco.',
      visualTitle: 'Simulador interativo do DAG do CartaBase',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const scenarios = [
          {
            id: 'ok',
            label: '1ª Execução',
            states: { sets: 'ok', prods: 'ok', f1: 'ok', l1: 'ok', f2: 'ok', l2: 'ok', f3: 'ok', l3: 'ok', gold: 'ok', qual: 'ok', rep: 'ok' },
            boxCls: 'ok',
            title: 'Todos os ramos concluíram (~9 s)',
            desc: 'Catálogo e datas de preços rodaram em paralelo. Quando todos os {{upstream|upstreams}} atingiram <code>Completed</code>, <code>build_gold</code>, <code>check_qual</code> e <code>write_rep</code> rodaram em sequência.',
          },
          {
            id: 'fail-branch',
            label: 'Falha em fetch_07_01',
            states: { sets: 'ok', prods: 'ok', f1: 'ok', l1: 'ok', f2: 'bad', l2: 'nr', f3: 'ok', l3: 'ok', gold: 'nr', qual: 'nr', rep: 'nr' },
            boxCls: 'bad',
            title: '1 Failed (causa) · 4 NotReady (bloqueados) · ramos livres OK',
            desc: '<code>fetch_07_01</code> virou <b>Failed</b>. Apenas seus {{downstream|downstream}} ficaram <b>{{not-ready|NotReady}}</b>, preservando o relatório anterior. Catálogo, <code>03_01</code> e <code>09_01</code> seguiram até <b>Completed</b>.',
          },
          {
            id: 'cache',
            label: '2ª Execução (Cache)',
            states: { sets: 'ok', prods: 'ok', f1: 'ca', l1: 'ok', f2: 'ca', l2: 'ok', f3: 'ca', l3: 'ok', gold: 'ok', qual: 'ok', rep: 'ok' },
            boxCls: 'hi',
            title: 'Leituras em Cached (0 s) + escritas com NO_CACHE',
            desc: 'Os três <code>fetch</code> retornam <b>Cached</b> em 0 s sem baixar nada da rede. <code>Cached</code> conta como sucesso para liberar os <code>load</code>, que rodam com <code>NO_CACHE</code>.',
          },
          {
            id: 'qerr',
            label: 'QualityError no Gate',
            states: { sets: 'ok', prods: 'ok', f1: 'ok', l1: 'ok', f2: 'ok', l2: 'ok', f3: 'ok', l3: 'ok', gold: 'ok', qual: 'bad', rep: 'nr' },
            boxCls: 'warn',
            title: 'Erro determinístico trava apenas a publicação',
            desc: '<code>check_qual</code> detectou quebra de grão e lançou <code>QualityError</code> na 1ª tentativa (sem retry). <code>write_rep</code> virou <b>{{not-ready|NotReady}}</b> e nada corrompido foi publicado.',
          },
        ];

        const colors = {
          ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)', dash: '' },
          ca: { fill: 'var(--brand-soft)', stroke: 'var(--brand)', text: 'var(--brand)', dash: '' },
          bad: { fill: 'var(--bad-soft)', stroke: 'var(--bad)', text: 'var(--bad)', dash: '' },
          nr: { fill: 'var(--surface)', stroke: 'var(--hair-2)', text: 'var(--muted)', dash: '4 3' },
        };
        const badgeText = { ok: 'Completed', ca: 'Cached', bad: 'Failed', nr: 'NotReady' };

        let active = 1;
        function nodeBox(x, y, w, h, lbl, st) {
          const c = colors[st];
          return `
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5" ${c.dash ? `stroke-dasharray="${c.dash}"` : ''}/>
            <text x="${x + w / 2}" y="${y + 15}" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--ink)">${lbl}</text>
            <text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" font-size="9" font-family="var(--mono)" font-weight="600" fill="${c.text}">${badgeText[st]}</text>
          `;
        }
        function paint() {
          const sc = scenarios[active];
          const s = sc.states;
          const svg = `
            <svg viewBox="0 0 540 176" style="width:100%;height:auto;display:block" aria-label="Estados do DAG">
              <defs><marker id="arS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--hair-2)"/></marker></defs>
              <line x1="104" y1="24" x2="128" y2="24" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>
              <line x1="104" y1="68" x2="128" y2="68" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>
              <line x1="104" y1="112" x2="128" y2="112" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>
              <line x1="104" y1="156" x2="128" y2="156" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>
              <line x1="226" y1="24" x2="262" y2="82" stroke="var(--hair-2)" stroke-width="1.5" marker-end="url(#arS)"/>
              <line x1="226" y1="68" x2="262" y2="86" stroke="var(--hair-2)" stroke-width="1.5" marker-end="url(#arS)"/>
              <line x1="226" y1="112" x2="262" y2="92" stroke="var(--hair-2)" stroke-width="1.5" marker-end="url(#arS)"/>
              <line x1="226" y1="156" x2="262" y2="98" stroke="var(--hair-2)" stroke-width="1.5" marker-end="url(#arS)"/>
              <line x1="346" y1="90" x2="364" y2="90" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>
              <line x1="444" y1="90" x2="460" y2="90" stroke="var(--hair-2)" stroke-width="1.6" marker-end="url(#arS)"/>

              ${nodeBox(8, 7, 96, 34, 'extract_sets', s.sets)}
              ${nodeBox(132, 7, 94, 34, 'extract_prods', s.prods)}
              ${nodeBox(8, 51, 96, 34, 'fetch_03_01', s.f1)}
              ${nodeBox(132, 51, 94, 34, 'load_03_01', s.l1)}
              ${nodeBox(8, 95, 96, 34, 'fetch_07_01', s.f2)}
              ${nodeBox(132, 95, 94, 34, 'load_07_01', s.l2)}
              ${nodeBox(8, 139, 96, 34, 'fetch_09_01', s.f3)}
              ${nodeBox(132, 139, 94, 34, 'load_09_01', s.l3)}

              ${nodeBox(266, 73, 80, 34, 'build_gold', s.gold)}
              ${nodeBox(368, 73, 76, 34, 'check_qual', s.qual)}
              ${nodeBox(464, 73, 70, 34, 'write_rep', s.rep)}
            </svg>
          `;
          vb.innerHTML = `
            <div class="v-tabs">
              ${scenarios.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div style="padding:4px 0">${svg}</div>
            <div class="v-box ${sc.boxCls}">
              <span class="v-k">${sc.title}</span>
              <span class="v-p">${rich(sc.desc)}</span>
            </div>
          `;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a1-retry-backoff',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'Retry com backoff exponencial vs. erro determinístico',
      prose: [
        'Quando uma tarefa falha às 03:00, o {{orquestrador|orquestrador}} deve tentar de novo? A resposta nunca é "sempre" nem "nunca": ela depende da causa física da exceção. Se a API externa piscou com timeout ou respondeu <b>HTTP 503</b> durante um reinício de 3 segundos, repetir a chamada resolve o problema sem acordar ninguém.',
        'Para essas <b>falhas transitórias</b>, configuramos <b>retry com {{backoff|backoff exponencial}}</b>: o tempo de espera dobra a cada tentativa (<b>2 s -> 4 s -> 8 s</b>). Isso evita martelar um servidor que acabou de cair e dá margem para a rede voltar ao ar.',
        'No caso oposto, imagine que <code>check_qual</code> lançou <code>QualityError</code> porque o grão da tabela quebrou ou a fonte renomeou uma coluna ({{schema-drift|schema drift}}). Reexecutar a mesma validação três vezes sobre a mesma tabela quebrada produzirá o mesmo erro três vezes e só atrasará o alerta. Por isso definimos uma {{retry-condition|retry_condition}} que inspeciona a exceção e <b>recusa retry</b> em falhas determinísticas de qualidade ou esquema.',
      ],
      caderno: '<b>Retry com {{backoff|backoff exponencial}}</b> ($2\\text{ s} \\to 4\\text{ s} \\to 8\\text{ s}$) serve apenas para <b>falhas transitórias</b> (timeout, HTTP 503). Para <b>erros determinísticos</b> (<code>QualityError</code>, {{schema-drift|schema drift}}), use <b>{{retry-condition|retry_condition}}</b> para falhar na 1ª tentativa.',
      visualTitle: 'Quando repetir e quando falhar imediatamente',
      visualBadge: 'Backoff vs. QualityError',
      visualHtml: `
        <div class="v-formula" style="margin-bottom:10px">
          <div class="v-k">Espera no {{backoff|backoff exponencial}}</div>
          $$t_k = t_0 \\cdot 2^{k-1} \\quad \\Longrightarrow \\quad 2\\text{ s} \\to 4\\text{ s} \\to 8\\text{ s}$$
          <div class="f-cap">Pausa crescente na $k$-ésima tentativa ($t_0 = 2\\text{ s}$), dando tempo para uma fonte instável se recuperar.</div>
        </div>
        <div class="v-grid2">
          <div class="v-box ok">
            <span class="v-k">Falha transitória · Faz Retry</span>
            <span class="v-t">Timeout de rede / HTTP 503</span>
            <span class="v-p"><b>O que o retry faz:</b> aguarda em <code>AwaitingRetry</code> e recupera o pipeline sozinho quando a rede volta.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO faz:</b> não conserta bug de código nem dado corrompido.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Falha determinística · Sem Retry</span>
            <span class="v-t"><code>QualityError</code> / {{schema-drift|Schema Drift}}</span>
            <span class="v-p"><b>O que a {{retry-condition|retry_condition}} faz:</b> detecta o tipo do erro e falha na 1ª tentativa para alertar rápido.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO faz:</b> não desperdiça 3 rodadas repetindo a mesma validação quebrada.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-cache-idempotencia',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'A armadilha do cache em escritas: NO_CACHE + idempotência',
      prose: [
        'Se você rodar o pipeline do CartaBase duas vezes no mesmo dia, baixar de novo quatro arquivos históricos imutáveis desperdiça rede e tempo. Ativar uma {{cache-policy|política de cache}} em <code>fetch_prices</code> resolve isso: na segunda execução, o orquestrador reconhece as mesmas entradas e devolve o arquivo em <b><code>Cached</code> (0 s)</b>.',
        'O desastre silencioso acontece quando alguém ativa o mesmo cache em uma tarefa com <b>efeito colateral</b>, como <code>load_prices</code> (que faz <code>INSERT</code> no DuckDB). Veja sob o capô o que ocorre se o arquivo do banco for apagado e recriado: o orquestrador calcula o hash das entradas e do código de <code>load_prices</code>, encontra o registro salvo de ontem no cache local, marca a tarefa como <b><code>Cached</code> (verde!)</b> e <b>nem abre o banco</b>. O pipeline fecha verde, mas <code>SELECT COUNT(*)</code> devolve <b>0 linhas</b>.',
        'Por isso dividimos ingestão em duas peças com regras opostas: <code>fetch</code> (leitura imutável) usa cache; <code>load</code>, <code>build_gold</code> e <code>write_report</code> (escritas) usam sempre <b><code>NO_CACHE</code></b> combinada com <b>{{idempotencia|idempotência}}</b> (apagar e gravar o lote numa única transação). Cache evita repetir leituras; idempotência torna inofensivo repetir escritas.',
      ],
      caderno: '<b>Armadilha do cache em escritas:</b> num banco recriado, cachear <code>load</code> faz o orquestrador devolver <code>Cached</code> (verde) sem abrir o banco, deixando <b>0 linhas</b>. Regra: cache só em leituras imutáveis; escritas usam <b><code>NO_CACHE</code> + {{idempotencia|idempotência}}</b>.',
      visualTitle: 'Sob o capô: banco recriado do zero',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let safe = false;
        function paint() {
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${!safe ? 'on' : ''}" data-s="0">Armadilha: Cache em load_prices</button>
              <button type="button" class="v-tab ${safe ? 'on' : ''}" data-s="1">Correto: NO_CACHE + Idempotência</button>
            </div>
            <div class="v-flow" style="margin-top:10px">
              <div class="v-step hi">
                <span class="v-n">1</span>
                <div><div class="v-k"><code>fetch_prices_03_01</code> (leitura imutável)</div><div class="v-p">Usa {{cache-policy|cache}}: arquivo histórico não mudou -> retorna em <b><code>Cached</code> (0 s)</b>.</div></div>
              </div>
              <div class="v-step ${safe ? 'hi' : ''}">
                <span class="v-n">2</span>
                <div><div class="v-k"><code>load_prices_03_01</code> (efeito colateral no banco recriado)</div><div class="v-p">${safe
                  ? 'Com <b><code>NO_CACHE</code></b>: abre o DuckDB, remove o lote da data e grava os registros novamente em uma transação {{idempotencia|idempotente}}.'
                  : 'Com cache ativado: vê a chave hash de ontem no cache local, marca <b><code>Cached</code></b> e <b>nunca executa o <code>INSERT</code></b>.'}</div></div>
              </div>
            </div>
            <div class="v-box ${safe ? 'ok' : 'bad'}" style="margin-top:10px">
              <span class="v-k">${safe ? 'Consulta no banco recriado: SELECT COUNT(*)' : 'Consulta no banco recriado: SELECT COUNT(*)'}</span>
              <span class="v-t">${safe ? '5.951 linhas gravadas · 0 duplicatas' : '0 linhas gravadas (com pipeline VERDE!)'}</span>
              <span class="v-p">${safe
                ? 'Rodar 1 vez ou 5 vezes seguidas deixa exatamente as mesmas 5.951 linhas na tabela.'
                : 'O cache enganou o orquestrador: o efeito colateral no banco nunca rodou e a tabela ficou vazia.'}</span>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { safe = b.dataset.s === '1'; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a1-cron-vs-eventos',
      kind: 'split',
      arc: 'Arco 1 · Orquestração com DAGs',
      title: 'Gatilhos: Cron vs. Event-Driven e orquestradores',
      prose: [
        'Com o {{dag|DAG}} protegido por retries, <code>NO_CACHE</code> e {{idempotencia|idempotência}}, falta escolher <b>o que dispara</b> a execução dentro de um {{deployment|deployment}} (o registro que separa agendamento e parâmetros do código do fluxo).',
        'O agendamento {{cron|Cron}} usa cinco campos (<code>min hora dia mês dia-semana</code>), em geral interpretados em <b>UTC</b> (<code>0 6 * * *</code> UTC significa 03:00 em São Paulo). Ele atende bem fontes com fechamento previsível, mas cria espera quando o arquivo chega antes e roda à toa nos dias sem entrega.',
        'Já o {{event-driven|gatilho por evento}} dispara no segundo em que um arquivo cai no bucket ou uma mensagem entra na fila: entrega latência mínima e zero execuções ociosas. O ponto de atenção é que brokers de eventos costumam entregar notificações <i>pelo menos uma vez</i> (<i>at-least-once</i>), então tarefas {{idempotencia|idempotentes}} são obrigatórias para que um evento repetido não duplique linhas.',
      ],
      caderno: '<b>{{cron|Cron}}</b> (5 campos, atenção a <b>UTC</b>) dispara em hora fixa; <b>{{event-driven|Event-Driven}}</b> dispara na chegada do arquivo/evento (menor latência e zero runs ociosos, mas <b>exige {{idempotencia|idempotência}}</b> para eventos duplicados).',
      visualTitle: 'Cron vs. Event-Driven e comparação de orquestradores',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'event';
        function paint() {
          const isEv = mode === 'event';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${!isEv ? 'on' : ''}" data-m="cron">{{cron|Cron}} (0 6 * * * UTC)</button>
              <button type="button" class="v-tab ${isEv ? 'on' : ''}" data-m="event">{{event-driven|Event-Driven}} (S3 / Fila)</button>
            </div>
            <div class="v-box ${isEv ? 'ok' : 'warn'}" style="margin-top:8px">
              <span class="v-k">${isEv ? 'Arquivo chega às 02:17 · domingo sem entrega' : 'Relógio fixo às 06:00 UTC todos os dias'}</span>
              <span class="v-p"><b>O que faz:</b> ${isEv
                ? 'Processa às 02:17 com latência mínima e mantém o domingo sem execuções ociosas.'
                : 'Dispara pontualmente às 06:00 UTC com configuração simples para fontes de cadência fixa.'}</span>
              <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO garante sozinho:</b> ${isEv
                ? 'Não garante entrega única (broker pode reenviar evento -> exige carga {{idempotencia|idempotente}}).'
                : 'Não detecta chegada antecipada (espera quase 4 h) nem evita rodar vazio no domingo.'}</span>
            </div>
            <div class="v-tbl-wrap" style="margin-top:8px">
              <table class="v-tbl">
                <thead><tr><th>Critério</th><th>Prefect</th><th>Apache Airflow</th></tr></thead>
                <tbody>
                  <tr><td><b>DAG</b></td><td>Python dinâmico (futures)</td><td>Arquivo DAG estático</td></tr>
                  <tr><td><b>Infra</b></td><td>Leve (local ou servidor)</td><td>Scheduler + DB + executor</td></tr>
                  <tr><td><b>Gatilhos</b></td><td>{{deployment|Deployments}} (Cron/evento)</td><td>Schedules, Datasets, Sensors</td></tr>
                </tbody>
              </table>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; paint(); }));
        }
        paint();
      },
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 2 · ARQUITETURA DE DATAAPP EM 3 CAMADAS
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a2-caos-monolitico',
      kind: 'editorial',
      arc: 'Arco 2 · Arquitetura de DataApp em 3 Camadas',
      arcBanner: 'Arco 2 · Arquitetura de DataApp em 3 Camadas',
      title: 'Do script monolítico ao DataApp em 3 camadas',
      heading: 'Quando editar o título de um gráfico quebra a ingestão de dados',
      prose: [
        'Colocar o pipeline em um {{dag|DAG}} resolveu a coordenação das tarefas, mas agora abra os arquivos Python do CartaBase. Na primeira versão, chamadas HTTP à API, comandos SQL de criação de tabela, regras de negócio (como o <code>ticket_medio</code>) e formatação de gráficos viviam misturados, com imports cruzados apontando em todas as direções.',
        'Esse acoplamento vira um freio imediato para a equipe. Alterar o formato de uma tabela na tela dispara um import circular que quebra a extração; mudar o formato de um arquivo da API obriga a mexer nas telas do painel; e, para testar se <code>ticket_medio</code> faz a conta certa, você precisa conectar na internet e carregar o banco inteiro.',
        'A solução de engenharia de software para quebrar esse emaranhado é a <b>{{camadas|Arquitetura em 3 Camadas}}</b> com uma única regra inegociável: os imports <b>só descem</b>, nunca sobem e nunca pulam camadas.',
      ],
      visualTitle: 'Monólito acoplado vs. DataApp em 3 camadas',
      visualBadge: 'Desacoplamento',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box bad">
            <span class="v-k">Monólito · Imports cruzados</span>
            <span class="v-t">Tudo importa tudo</span>
            <span class="v-p"><code>etls</code> chama <code>views</code> para formatar log; <code>views</code> roda SQL direto na Bronze; <code>ticket_medio</code> mistura leitura de rede com cálculo. Impossível testar isolado.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">3 Camadas · Mão única</span>
            <span class="v-t"><code>views</code> -> <code>processors</code> -> <code>etls</code></span>
            <span class="v-p">Cada andar tem um limite claro: alterações ficam contidas na sua camada e cada módulo pode ser testado em milissegundos sem acesso à rede.</span>
          </div>
        </div>
      `,
      caderno: 'Scripts monolíticos com imports cruzados destroem manutenibilidade e testabilidade. Organizar o DataApp em <b>3 camadas unidirecionais</b> (<code>views -> processors -> etls</code>) isola mudanças e destrava testes independentes.',
    },

    {
      id: 'a2-tres-camadas',
      kind: 'split',
      arc: 'Arco 2 · Arquitetura de DataApp em 3 Camadas',
      title: 'A regra de mão única: views -> processors -> etls',
      prose: [
        'Na {{camadas|arquitetura em 3 camadas}}, cada pasta tem responsabilidades claras e limites proibidos bem definidos. Os imports só apontam para baixo (<code>views -> processors -> etls</code>), enquanto o módulo transversal <code>config.py</code> fornece variáveis de ambiente para qualquer camada sem importar nenhuma delas.',
        'Note também uma distinção que evita muita confusão: a {{medalhao|Arquitetura Medalhão}} descreve o <b>estado dos dados</b> (Bronze bruto -> Silver limpo -> Gold analítico), ao passo que a {{camadas|Arquitetura em Camadas}} descreve a <b>organização do código</b> que extrai, transforma e exibe esses dados.',
        'Clique nos quatro casos de import ao lado e confira exatamente o que cada camada <b>faz</b> e o que ela <b>não faz</b>.',
      ],
      caderno: '<b>Regra das 3 camadas (imports só descem):</b> <code>views</code> lê Gold e chama <code>processors</code> (nunca lê Bronze nem escreve SQL bruto); <code>processors</code> guarda regras puras em memória (sem rede/tela); <code>etls</code> extrai e carrega (nunca importa <code>views</code>); <code>config.py</code> é transversal. <b>Medalhão</b> = dados; <b>Camadas</b> = código.',
      visualTitle: 'Inspetor das 3 camadas: o que FAZ vs. o que NÃO faz',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const checks = [
          {
            id: 'v-p',
            label: 'views -> processors',
            ok: true,
            title: 'Permitido · Fluxo natural para baixo',
            msg: '<code>views/</code> consome a camada Gold e chama funções puras de <code>processors/</code> (como <code>ticket_medio</code>).',
            hi: 'v-p',
          },
          {
            id: 'v-b',
            label: 'views -> Bronze (SQL)',
            ok: false,
            title: 'Proibido · Pulo de camada',
            msg: '<code>views/</code> nunca lê Bronze (<code>db_ingestion</code>) diretamente nem escreve SQL de banco na interface; isso acoplaria o painel ao esquema instável da fonte.',
            hi: 'v-b',
          },
          {
            id: 'e-v',
            label: 'etls -> views',
            ok: false,
            title: 'Proibido · Import invertido',
            msg: '<code>etls/</code> jamais importa <code>views/</code>. Mudar um gráfico ou texto de relatório nunca pode quebrar a ingestão.',
            hi: 'e-v',
          },
          {
            id: 'any-cfg',
            label: 'camadas -> config.py',
            ok: true,
            title: 'Permitido · Módulo transversal',
            msg: '<code>config.py</code> entrega <code>Settings</code> imutáveis lidos do ambiente para qualquer andar, sem depender de nenhuma camada.',
            hi: 'cfg',
          },
        ];
        let active = 0;
        function paint() {
          const c = checks[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${checks.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-flow" style="margin-top:8px">
              <div class="v-box ${c.hi === 'v-p' ? 'ok' : (c.hi === 'v-b' || c.hi === 'e-v') ? 'bad' : ''}">
                <span class="v-k">1 · views/ (Interface · lê Gold)</span>
                <span class="v-p"><b>Faz:</b> renderiza dashboards, relatórios e marts chamando <code>processors</code>. <span style="color:var(--muted)"><b>NÃO faz:</b> nunca lê Bronze direto nem embute SQL de ingestão.</span></span>
              </div>
              <div class="v-box ${c.hi === 'v-p' ? 'ok' : ''}">
                <span class="v-k">2 · processors/ (Regras puras · Silver/Gold)</span>
                <span class="v-p"><b>Faz:</b> calcula regras em memória (<code>ticket_medio</code>) e roda {{quality-gate|quality gates}}. <span style="color:var(--muted)"><b>NÃO faz:</b> sem acoplamento com API externa ou tela.</span></span>
              </div>
              <div class="v-box ${c.hi === 'e-v' || c.hi === 'v-b' ? 'bad' : ''}">
                <span class="v-k">3 · etls/ (Extração e carga · Bronze/Silver/Gold)</span>
                <span class="v-p"><b>Faz:</b> baixa fontes, limpa e grava lotes {{idempotencia|idempotentes}}. <span style="color:var(--muted)"><b>NÃO faz:</b> nunca importa <code>views</code>.</span></span>
              </div>
              <div class="v-box ${c.hi === 'cfg' ? 'ok' : 'hi'}">
                <span class="v-k">Transversal · config.py</span>
                <span class="v-p"><b>Faz:</b> fornece <code>Settings</code> de variáveis de ambiente para todas as camadas.</span>
              </div>
            </div>
            <div class="v-box ${c.ok ? 'ok' : 'bad'}" style="margin-top:8px">
              <span class="v-k">${c.title}</span>
              <span class="v-p">${c.msg}</span>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a2-empacotamento',
      kind: 'split',
      arc: 'Arco 2 · Arquitetura de DataApp em 3 Camadas',
      title: 'Empacotamento limpo: pyproject.toml, layout src/ e tests/',
      prose: [
        'Organizar três pastas no seu computador ainda deixa o risco clássico de "na minha máquina funcionou". Para instalar e rodar o CartaBase de forma reproduzível no laptop, em produção e na esteira de {{ci-cd|CI/CD}}, empacotamos o projeto seguindo o padrão moderno de Python.',
        'O arquivo {{pyproject|pyproject.toml}} centraliza metadados, separa dependências de produção das de desenvolvimento (<code>dev = ["pytest"]</code>), cria o {{entry-point|ponto de entrada CLI}} e inclui arquivos <code>.sql</code> em {{package-data|package-data}} (lidos por <code>importlib.resources</code>, eliminando caminhos relativos quebradiços como <code>../sql/</code>).',
        'Mover o pacote para {{src-layout|src/cartabase/}} e manter <code>tests/</code> fora de <code>src/</code> evita um bug traiçoeiro: com o código solto na raiz, o {{pytest|pytest}} pode importar a pasta local por engano e deixar passar um pacote quebrado (como um <code>.sql</code> esquecido). Com <code>src/</code>, a suíte só passa se o pacote realmente instalado estiver completo.',
      ],
      caderno: 'Empacotamento limpo: <b>{{pyproject|pyproject.toml}}</b> (deps prod/dev, {{entry-point|entry point}} e <b>{{package-data|package-data}}</b> para <code>.sql</code>), <b>{{src-layout|layout src/}}</b> (testa o pacote instalado), <b><code>config.py</code></b> por variáveis de ambiente e <b><code>tests/</code></b> isolado.',
      visualTitle: 'Raio-X do pacote cartabase',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const parts = [
          {
            id: 'toml',
            label: 'pyproject.toml',
            role: 'Certidão de nascimento do pacote (PEP 621)',
            why: 'Registra versão, dependências de produção, grupo opcional <code>dev = ["pytest"]</code>, comando CLI ({{entry-point|entry point}}) e <code>package-data</code> para embutir os <code>.sql</code>.',
            code: `[project]\nname = "cartabase"\nversion = "0.3.0"\ndependencies = ["duckdb", "pandas"]\n\n[project.optional-dependencies]\ndev = ["pytest"]\n\n[project.scripts]\ncartabase = "cartabase.cli:main"\n\n[tool.setuptools.package-data]\ncartabase = ["sql/*.sql"]`,
          },
          {
            id: 'src',
            label: 'src/cartabase/',
            role: 'Código isolado no {{src-layout|layout src/}}',
            why: 'Impede o {{pytest|pytest}} de importar arquivos soltos da raiz: os testes validam exatamente o pacote instalado, acusando na hora qualquer <code>.sql</code> ou dependência faltante.',
            code: `src/cartabase/\n├── config.py        # Settings por env vars\n├── etls/            # Extração + carga Bronze\n├── processors/      # Regras puras + Gold + Gates\n├── views/           # Relatórios + marts Gold\n└── sql/             # Consultas em package-data`,
          },
          {
            id: 'cfg',
            label: 'config.py',
            role: 'Configuração por variáveis de ambiente',
            why: 'Zero caminhos fixos no código. O mesmo pacote instalado roda no laptop, no servidor de produção e numa pasta temporária <code>tmp_path</code> dentro de cada teste.',
            code: `CARTABASE_DB_PATH=/tmp/test.duckdb\nCARTABASE_OUT_DIR=/tmp/out\nCARTABASE_RETRIES=3\n# Nos testes: monkeypatch + tmp_path\n# Nunca encosta no banco real!`,
          },
          {
            id: 'tests',
            label: 'tests/',
            role: 'Suíte automatizada fora de src/',
            why: 'Testa o pacote instalado como um consumidor real na esteira de {{ci-cd|CI/CD}}, usando {{fixture|fixtures}} isoladas e zero chamadas à internet.',
            code: `tests/\n├── conftest.py          # FakeClient + no_network\n├── test_processors.py   # Unitários em RAM (4 ms)\n├── test_etls_int.py     # Integração em tmp_path\n└── test_pipeline_e2e.py # Fluxo completo c/ Fake`,
          },
        ];
        let active = 0;
        function paint() {
          const p = parts[active];
          vb.innerHTML = `
            <div class="v-tabs">
              ${parts.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <pre style="margin:0;padding:12px 14px;border-radius:10px;border:1px solid var(--hair);background:var(--surface);font:500 12px/1.55 var(--mono);color:var(--ink);overflow-x:auto;white-space:pre">${p.code}</pre>
            <div class="v-box hi">
              <span class="v-k">${rich(p.role)}</span>
              <span class="v-p">${rich(p.why)}</span>
            </div>
          `;
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 3 · TESTES AUTOMATIZADOS (PYTEST), PIRÂMIDE & ATAM
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a3-teste-unitario-memoria',
      kind: 'editorial',
      arc: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      arcBanner: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      title: 'Separar processors destrava testes unitários em 4 ms',
      heading: 'O retorno imediato das 3 camadas: testar regras puras em 4 milissegundos',
      prose: [
        'Agora veja na prática por que valeu tanto isolar as regras de negócio na camada <code>processors/</code>. Como a função <code>ticket_medio(df)</code> apenas recebe um DataFrame em memória e devolve um número, sem abrir conexão de rede nem tocar banco de dados, você consegue testá-la no {{pytest|pytest}} em <b>4 milissegundos</b> com apenas 3 pedidos criados na RAM.',
        'Repare na estrutura limpa em três tempos, chamada de <b>{{aaa|Arrange -> Act -> Assert}}</b>: primeiro você prepara o DataFrame mínimo (<i>Arrange</i>), chama a função pura uma única vez (<i>Act</i>) e confere o resultado exato com <code>assert</code> (<i>Assert</i>). Já para testar camadas que tocam arquivos ou APIs, o {{pytest|pytest}} oferece {{fixture|fixtures}} como <code>tmp_path</code> (pasta limpa exclusiva de cada teste), um {{fake|FakeClient}} em memória com bloqueio de rede (<code>no_network</code>), {{monkeypatch|monkeypatch}} para variáveis de ambiente, <code>parametrize</code> e <code>markers</code>.',
      ],
      visualTitle: 'Teste unitário em RAM (6 linhas, 4 ms, sem banco nem rede)',
      visualBadge: '1 passed in 0.004s',
      visualHtml: `
        <pre style="margin:0;padding:12px 14px;border-radius:10px;border:1px solid var(--hair);background:var(--surface);font:500 12.5px/1.6 var(--mono);color:var(--ink);overflow-x:auto;white-space:pre">import pandas as pd
from cartabase.processors import ticket_medio

def test_ticket_medio():
    # Arrange -> Act -> Assert (3 pedidos em RAM)
    df = pd.DataFrame({"valor": [100, 200, 300]})
    assert ticket_medio(df) == 200.0</pre>
        <div class="v-grid3" style="margin-top:4px">
          <div class="v-box ok"><span class="v-k">Velocidade</span><span class="v-t">4 ms em RAM</span><span class="v-p">Roda a cada salvamento sem subir banco nem baixar arquivos.</span></div>
          <div class="v-box hi"><span class="v-k">Isolamento</span><span class="v-t">Zero rede</span><span class="v-p">100% determinístico: nunca falha porque a API externa oscilou.</span></div>
          <div class="v-box"><span class="v-k">Ferramentas pytest</span><span class="v-t">Fixtures & Fake</span><span class="v-p"><code>tmp_path</code>, {{fake|FakeClient}}, {{monkeypatch|monkeypatch}} e <code>markers</code>.</span></div>
        </div>
      `,
      caderno: 'Separar lógica pura em <code>processors/</code> destrava <b>testes unitários em memória</b> (4 ms com 3 pedidos, sem rede nem banco) no padrão <b>{{aaa|Arrange -> Act -> Assert}}</b>. Para camadas com I/O, use <code>tmp_path</code>, {{fake|FakeClient}} e {{monkeypatch|monkeypatch}}.',
    },

    {
      id: 'a3-piramide-testes',
      kind: 'split',
      arc: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      title: 'Pirâmide de Testes: unitário, integração e E2E',
      prose: [
        'Testar uma função pura leva 4 ms, mas ainda precisamos saber se os módulos conversam bem com o banco e se o fluxo inteiro entrega os arquivos finais no formato certo. Por outro lado, se você só escrever testes ponta a ponta (E2E), a suíte fica lenta e, quando quebra, não mostra exatamente qual linha causou o bug.',
        'É para equilibrar velocidade, precisão e cobertura que existe a {{piramide-testes|Pirâmide de Testes}}. Na <b>base larga</b> ficam muitos <b>testes unitários</b> em memória (rápidos e cirúrgicos sobre <code>processors</code>). No <b>meio</b> ficam os <b>testes de integração</b> (validam contratos reais entre módulos usando DuckDB temporário em <code>tmp_path</code> e {{fake|FakeClient}}, além de testes de contrato de esquema). No <b>topo estreito</b> ficam poucos <b>testes E2E</b> rodando o pipeline inteiro (ainda sobre fonte falsa, nunca internet real), complementados por testes de desempenho sob volume sintético.',
        'Observe ao lado o que cada andar da pirâmide <b>testa</b> e o que ele <b>não substitui</b>.',
      ],
      caderno: '<b>{{piramide-testes|Pirâmide de Testes}}:</b> base larga de <b>Unitários</b> (ms, memória, lógica pura), meio de <b>Integração</b> (módulos + DuckDB temporário/{{fake|FakeClient}}) e topo estreito de <b>E2E</b> (fluxo completo com fonte falsa, sem rede real).',
      visualTitle: 'Pirâmide de Testes: o que cada camada FAZ e NÃO faz',
      visualBadge: 'Unit · Int · E2E',
      visualHtml: `
        <svg viewBox="0 0 520 142" style="width:100%;height:auto;display:block" aria-label="Pirâmide de Testes">
          <polygon points="260,8 190,48 330,48" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.5"/>
          <text x="260" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--warn)">E2E (Topo · poucos)</text>

          <polygon points="184,52 114,92 406,92 336,52" fill="var(--mat-soft)" stroke="var(--mat)" stroke-width="1.5"/>
          <text x="260" y="77" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--mat)">Integração &amp; Contrato (Meio)</text>

          <polygon points="108,96 38,136 482,136 412,96" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="260" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">Testes Unitários (Base larga · ms)</text>
        </svg>
        <div class="v-flow" style="margin-top:6px">
          <div class="v-box ok">
            <span class="v-k">Base · Unitários (4 ms)</span>
            <span class="v-p"><b>Faz:</b> isola 1 função pura em <code>processors</code> e aponta a causa exata na hora. <span style="color:var(--muted)"><b>NÃO faz:</b> não verifica SQL real nem integração entre módulos.</span></span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Meio · Integração &amp; Contrato (dezenas de ms)</span>
            <span class="v-p"><b>Faz:</b> valida contratos reais entre camadas usando DuckDB em <code>tmp_path</code> e {{fake|FakeClient}}. <span style="color:var(--muted)"><b>NÃO faz:</b> não usa rede real nem banco de produção.</span></span>
          </div>
          <div class="v-box warn">
            <span class="v-k">Topo · E2E (décimos de s)</span>
            <span class="v-p"><b>Faz:</b> confirma o encadeamento completo do pipeline sobre fonte falsa. <span style="color:var(--muted)"><b>NÃO faz:</b> não substitui a base unitária (lento e menos preciso para localizar bugs).</span></span>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-pytest-vs-quality-gate',
      kind: 'split',
      arc: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      title: 'Teste automatizado (pytest) não é Quality Gate',
      prose: [
        'Mesmo quando a {{piramide-testes|Pirâmide de Testes}} inteira está verde, ainda existe um erro conceitual que derruba equipes inteiras: achar que <b>testes automatizados</b> e <b>{{quality-gate|portões de qualidade}}</b> são a mesma coisa ou que um substitui o outro.',
        'Eles protegem o DataApp em momentos e alvos completamente diferentes. A suíte do {{pytest|pytest}} roda na esteira de {{ci-cd|CI/CD}} <b>antes do deploy</b> para validar o <b>código</b> usando dados sintéticos controlados (sem rede). Se falhar, o merge é bloqueado antes de chegar à produção.',
        'Já o {{quality-gate|Quality Gate}} (como <code>check_qual</code> dentro do DAG) roda <b>em produção</b> a cada execução sobre os <b>dados reais</b> que acabaram de chegar da API externa. Se a fonte mandar 40% de preços nulos amanhã, o código continua certo, mas o dado veio quebrado: o gate dispara <code>QualityError</code> e bloqueia a publicação. E o papel do {{pytest|pytest}} aqui é testar se o próprio gate dispara quando alimentado com dados defeituosos sintéticos.',
      ],
      caderno: '<b>{{pytest|pytest}} ≠ {{quality-gate|Quality Gate}}:</b> testes automatizados validam o <b>código</b> no {{ci-cd|CI/CD}} (dados sintéticos, antes do deploy); Quality Gates validam os <b>dados reais</b> em produção a cada execução. Um nunca substitui o outro.',
      visualTitle: 'Comparação direta: o que cada um FAZ e NÃO faz',
      visualBadge: 'Código vs. Dados',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box hi">
            <span class="v-k">Testes Automatizados ({{pytest|pytest}})</span>
            <span class="v-t">Valida o CÓDIGO antes do deploy</span>
            <span class="v-p"><b>O que faz:</b> roda no {{ci-cd|CI/CD}} com dados sintéticos e {{fake|FakeClient}}; bloqueia merge de código com regressão e verifica se os gates disparam.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO faz:</b> não inspeciona os dados reais da madrugada em produção.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{quality-gate|Quality Gate}} (<code>check_qual</code>)</span>
            <span class="v-t">Valida os DADOS em produção</span>
            <span class="v-p"><b>O que faz:</b> roda dentro do DAG sobre cada lote real (grão, nulos, frescor); dispara <code>QualityError</code> e trava a publicação se o dado vier ruim.</span>
            <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO faz:</b> não substitui a suíte {{pytest|pytest}} no {{ci-cd|CI/CD}}.</span>
          </div>
        </div>
        <div class="v-tbl-wrap" style="margin-top:8px">
          <table class="v-tbl">
            <thead><tr><th>Critério</th><th>{{pytest|pytest}} ({{ci-cd|CI/CD}})</th><th>{{quality-gate|Quality Gate}} (Produção)</th></tr></thead>
            <tbody>
              <tr><td><b>Alvo</b></td><td>Código-fonte e lógica</td><td>Tabelas e lotes reais do dia</td></tr>
              <tr><td><b>Entrada</b></td><td>Dados sintéticos / <code>FakeClient</code></td><td>Dados externos carregados no DAG</td></tr>
              <tr><td><b>Se falhar</b></td><td>Bloqueia o merge do código</td><td>Trava <code>write_rep</code> em <code>NotReady</code></td></tr>
            </tbody>
          </table>
        </div>
      `,
    },

    {
      id: 'a3-atam-arvore-cenarios',
      kind: 'split',
      arc: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      title: 'ATAM: dos direcionadores de negócio ao cenário em 6 partes',
      prose: [
        'Escrever testes apenas do que o programador lembrou na hora deixa pontos cegos sérios. Na primeira versão do CartaBase, todos os testes iniciais passavam e, ainda assim, o sistema descartava preços sem produto no catálogo e publicava relatório vazio quando a API renomeava a coluna de preço.',
        'Para decidir <b>quais cenários realmente importam</b>, usamos o {{atam|ATAM}} (<i>Architecture Tradeoff Analysis Method</i>). O ponto de partida são os <b>direcionadores de negócio</b> (por exemplo: "um número errado custa mais caro que um relatório atrasado" exige Corretude). Atributo sem direcionador não entra na análise.',
        'A partir deles montamos a {{utility-tree|Árvore de Utilidade}}, priorizando folhas concretas pelo par <b>(Importância de negócio, Risco/dificuldade técnica)</b> em <code>H / M / L</code>, começando pelos cenários <b><code>(H,H)</code></b> (nunca marque tudo como <code>(H,H)</code> nem escreva desejos vagos como "sistema rápido"). Cada folha vira um <b>{{cenario-atam|Cenário de Qualidade em 6 Partes}}</b> fechado por uma <b>Medida da Resposta objetiva</b>. Explore os 4 cenários ao lado.',
      ],
      caderno: '<b>{{atam|ATAM}}:</b> Direcionadores de negócio -> <b>{{utility-tree|Árvore de Utilidade}}</b> priorizada por <code>(Importância, Risco técnico)</code> (foco em <code>(H,H)</code>, sem tudo <code>(H,H)</code> nem folhas-desejo) -> <b>{{cenario-atam|Cenário em 6 Partes}}</b>: <i>Fonte, Estímulo, Ambiente, Artefato, Resposta e Medida objetiva</i>.',
      visualTitle: 'Árvore de Utilidade -> Cenário em 6 Partes',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const scens = [
          {
            id: 'S04',
            tab: 'S04 (H,H) · Schema drift',
            attr: 'Corretude · Prioridade (H, H)',
            parts: [
              ['1. Fonte', 'API externa de preços'],
              ['2. Estímulo', 'Coluna <code>marketPrice</code> é renomeada sem aviso ({{schema-drift|schema drift}})'],
              ['3. Ambiente', 'Carga diária automática sobre painel já publicado'],
              ['4. Artefato', '<code>etls/</code> e <code>processors/</code> (<code>check_qual</code>)'],
              ['5. Resposta', 'Detecta excesso de nulos, lança <code>QualityError</code> e preserva o painel'],
              ['6. Medida objetiva', '<b>Nulos &gt; 10% dispara erro; exit code 1; <code>report.md</code> idêntico byte a byte</b>'],
            ],
          },
          {
            id: 'S01',
            tab: 'S01 (H,M) · Idempotência',
            attr: 'Corretude · Prioridade (H, M)',
            parts: [
              ['1. Fonte', 'Evento duplicado ou reexecução manual no mesmo dia'],
              ['2. Estímulo', 'Mesmo lote diário é carregado duas vezes seguidas'],
              ['3. Ambiente', 'Execução normal após primeira carga concluída'],
              ['4. Artefato', '<code>etls/load.py</code> e tabelas Silver/Gold'],
              ['5. Resposta', 'Substitui o lote atomicamente sem duplicar registros'],
              ['6. Medida objetiva', '<b>Contagem de linhas e soma de valores 100% iguais nas duas cargas</b>'],
            ],
          },
          {
            id: 'S07',
            tab: 'S07 (H,M) · Fonte fora do ar',
            attr: 'Confiabilidade · Prioridade (H, M)',
            parts: [
              ['1. Fonte', 'Servidor HTTP externo'],
              ['2. Estímulo', 'Retorna timeout durante todas as tentativas de retry'],
              ['3. Ambiente', 'Execução da madrugada após publicação válida ontem'],
              ['4. Artefato', 'DAG do orquestrador e módulo de publicação'],
              ['5. Resposta', 'Marca tarefa <code>Failed</code>, bloqueia {{downstream|downstream}} (<code>NotReady</code>)'],
              ['6. Medida objetiva', '<b>0 linhas corrompidas gravadas; relatório publicado anterior intacto</b>'],
            ],
          },
          {
            id: 'S12',
            tab: 'S12 (M,M) · Desempenho',
            attr: 'Desempenho · Prioridade (M, M)',
            parts: [
              ['1. Fonte', 'Lote de alta volumetria'],
              ['2. Estímulo', 'Chegada de 100.000 preços em um único dia'],
              ['3. Ambiente', 'Execução em servidor padrão de produção'],
              ['4. Artefato', 'Camada <code>processors/</code> (construção Gold)'],
              ['5. Resposta', 'Conclui agregações dentro do orçamento de tempo'],
              ['6. Medida objetiva', '<b>Tempo de processamento &lt; 10 s para 100.000 linhas</b>'],
            ],
          },
        ];
        let active = 0;
        function paint() {
          const s = scens[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${scens.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.tab}</button>`).join('')}
            </div>
            <div class="v-box hi" style="margin-top:8px">
              <span class="v-k">${s.id} · ${s.attr}</span>
              <div class="v-tbl-wrap" style="margin-top:4px">
                <table class="v-tbl">
                  <tbody>
                    ${s.parts.map((p, idx) => `<tr class="${idx === 5 ? 'ok' : ''}"><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a3-atam-achados-regra-ouro',
      kind: 'split',
      arc: 'Arco 3 · Testes Automatizados, Pirâmide & ATAM',
      title: 'Achados do ATAM e a regra de ouro do assert no pytest',
      prose: [
        'A ponte definitiva entre arquitetura e teste está na sexta linha de cada cenário: a <b>Medida da Resposta</b> objetiva vira diretamente um <b><code>assert</code> no {{pytest|pytest}}</b>, rastreado por etiqueta (<code>@pytest.mark.scenario("S04")</code>).',
        'Ao rodar esses testes contra o código atual, o {{atam|ATAM}} classifica o resultado em quatro achados: <b>{{risco-atam|Risco}}</b> (decisão que ameaça o cenário, como um <code>INNER JOIN</code> descartando preços sem produto), <b>{{nao-risco|Não-risco}}</b> (decisão comprovada sólida pelos testes), <b>{{sensibilidade|Ponto de Sensibilidade}}</b> (parâmetro crítico, como o teto de 10% de nulos do gate) e <b>{{tradeoff|Tradeoff}}</b> (decisão que melhora um atributo e piora outro, como endurecer o gate elevando Corretude mas reduzindo Disponibilidade).',
        'Guarde a <b>regra de ouro</b> dessa integração: se um teste derivado de um cenário {{atam|ATAM}} falhar contra o código atual, essa falha é um <b>achado arquitetural real</b>. <b>Nunca edite ou enfraqueça o <code>assert</code> para o teste ficar verde.</b> Os únicos dois caminhos legítimos são corrigir a arquitetura/código até atender à medida, ou registrar formalmente o risco e o {{tradeoff|tradeoff}} assumido.',
      ],
      caderno: '<b>Regra de ouro ATAM + {{pytest|pytest}}:</b> a Medida da Resposta vira um <code>assert</code>. Se falhar contra o código atual, é um <b>achado arquitetural real</b> ({{risco-atam|Risco}}). <b>NUNCA enfraqueça o <code>assert</code> para ficar verde</b>: corrija o código/arquitetura ou registre formalmente o risco/tradeoff.',
      visualTitle: 'Os 4 achados do ATAM e a regra do assert',
      visualBadge: 'Regra de ouro',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box bad">
            <span class="v-k">{{risco-atam|Risco}}</span>
            <span class="v-p">Decisão que compromete o cenário (ex.: <code>INNER JOIN</code> descarta preços órfãos sem aviso).</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{nao-risco|Não-Risco}}</span>
            <span class="v-p">Decisão provada sólida pelos testes (ex.: ler JSON por chave torna campo extra inofensivo).</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">{{sensibilidade|Ponto de Sensibilidade}}</span>
            <span class="v-p">Parâmetro crítico de controle (ex.: limite de 10% de nulos no {{quality-gate|quality gate}}).</span>
          </div>
          <div class="v-box warn">
            <span class="v-k">{{tradeoff|Tradeoff}}</span>
            <span class="v-p">Melhora um atributo e piora outro (gate mais rígido aumenta <b>Corretude</b>, mas reduz <b>Disponibilidade</b>).</span>
          </div>
        </div>
        <div class="v-grid2" style="margin-top:8px">
          <div class="v-box ok">
            <span class="v-k">Teste ATAM falhou · Conduta certa</span>
            <span class="v-t">Tratar como achado real</span>
            <span class="v-p">Corrigir o código/arquitetura até passar na medida ou registrar formalmente o risco e o {{tradeoff|tradeoff}}.</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Teste ATAM falhou · Erro fatal</span>
            <span class="v-t">Enfraquecer o <code>assert</code></span>
            <span class="v-p">Alterar o critério apenas para ficar verde esconde o defeito e anula toda a avaliação {{atam|ATAM}}.</span>
          </div>
        </div>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       SIMULADO · QUESTÕES ESTILO Q7 E Q8 (6 QUESTÕES OBJETIVAS)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'q1-dag-estados-multi',
      kind: 'multi',
      arc: 'Simulado · Q7 (DAGs)',
      title: 'Simulado 1 · Propagação de Falhas e Aresta Falsa',
      examTag: 'Q7 · Enade I, II, III · DAG',
      stem: 'Considere um pipeline orquestrado por {{dag|DAG}} com três ramos de ingestão independentes (<code>T1 -> T2</code> para catálogo, <code>T3 -> T4</code> para vendas do dia 1 e <code>T5 -> T6</code> para vendas do dia 2) convergindo em <code>T7 (build_gold)</code>, seguida por <code>T8 (publish_marts)</code>. Suponha que a API usada por <code>T5</code> fique fora do ar e <code>T5</code> finalize como <code>Failed</code> após esgotar seus retries. Avalie as afirmações a seguir:',
      statements: [
        'Os ramos independentes <code>T1 -> T2</code> e <code>T3 -> T4</code> podem continuar e encerrar em <code>Completed</code>, enquanto <code>T6</code>, <code>T7</code> e <code>T8</code> não são executadas e recebem o estado {{not-ready|NotReady}}, preservando o painel publicado anteriormente e mantendo apenas <code>T5</code> como causa-raiz (<code>Failed</code>).',
        'Inserir dependências artificiais ligando <code>T2 -> T3 -> T5</code> em série introduz {{aresta-falsa|arestas falsas}} que impedem o paralelismo e aumentam o tempo total de execução sem acrescentar segurança de integridade, já que somente <code>T7</code> precisa dos três ramos juntos.',
        'Como <code>T7 (build_gold)</code> recebe três arestas de entrada (<code>T2</code>, <code>T4</code> e <code>T6</code>), o grafo possui um ciclo estrutural que impede a {{topo-sort|ordenação topológica}} e exige quebrar o pipeline em três execuções separadas no {{cron|Cron}}.',
      ],
      opts: [
        'Apenas I.',
        'Apenas II.',
        'Apenas I e II.',
        'Apenas II e III.',
        'I, II e III.',
      ],
      ans: 2,
      exp: `
        <p><b>C (Apenas I e II) está correta.</b></p>
        <ul>
          <li><b>I — Verdadeira:</b> apenas os nós {{downstream|downstream}} de <code>T5</code> (<code>T6</code>, <code>T7</code> e <code>T8</code>) viram {{not-ready|NotReady}}; ramos sem caminho dirigido a partir de <code>T5</code> seguem normalmente até <code>Completed</code>, e apenas <code>T5</code> é <code>Failed</code>.</li>
          <li><b>II — Verdadeira:</b> encadear ramos independentes cria {{aresta-falsa|arestas falsas}}, transformando paralelismo em execução serial mais lenta sem ganho real de integridade.</li>
          <li><b>III — Falsa:</b> múltiplas arestas chegando ao mesmo nó (convergência / <i>fan-in</i>) <b>não formam ciclo</b>. Ciclo exigiria um caminho fechado retornando a uma tarefa anterior.</li>
        </ul>
      `,
      caderno: 'Convergência de várias setas num mesmo nó (<i>fan-in</i>) <b>não é ciclo</b>. Quando um nó vira <code>Failed</code>, só seus {{downstream|downstream}} ficam {{not-ready|NotReady}}; ramos independentes seguem até <code>Completed</code>.',
    },

    {
      id: 'q2-retry-cache-event-multi',
      kind: 'multi',
      arc: 'Simulado · Q7 (DAGs)',
      title: 'Simulado 2 · Retry, NO_CACHE e Gatilhos por Evento',
      examTag: 'Q7 · Enade I, II, III · Resiliência',
      stem: 'A respeito de políticas de reexecução (retries), {{cache-policy|cache}}, {{idempotencia|idempotência}} e gatilhos de execução em pipelines de dados orquestrados por {{dag|DAG}}, avalie as afirmações a seguir:',
      statements: [
        'Uma validação que lança <code>QualityError</code> por quebra de grão na camada Gold deve ter novas tentativas bloqueadas por uma {{retry-condition|retry_condition}}, ao passo que erros transitórios de rede (como timeout ou HTTP 503) na extração justificam retries com {{backoff|backoff exponencial}}.',
        'Ativar cache em tarefas de escrita no banco (como <code>load_prices</code>) garante reconstruções rápidas e seguras do Data Warehouse, pois o {{orquestrador|orquestrador}} reaplica automaticamente os <code>INSERT</code>s salvos no cache sempre que o banco inicia vazio.',
        'Substituir um agendamento {{cron|Cron}} fixo por um {{event-driven|gatilho orientado a eventos}} reduz a latência e evita execuções ociosas quando não há arquivo novo, mas exige tarefas de carga {{idempotencia|idempotentes}} porque sistemas de eventos podem entregar a mesma notificação mais de uma vez.',
      ],
      opts: [
        'Apenas I.',
        'Apenas III.',
        'Apenas I e II.',
        'Apenas I e III.',
        'I, II e III.',
      ],
      ans: 3,
      exp: `
        <p><b>D (Apenas I e III) está correta.</b></p>
        <ul>
          <li><b>I — Verdadeira:</b> falhas transitórias se recuperam com {{backoff|backoff exponencial}}; erros determinísticos de qualidade (<code>QualityError</code>) devem falhar imediatamente via {{retry-condition|retry_condition}}.</li>
          <li><b>II — Falsa:</b> armadilha clássica! Cache em tarefa de escrita faz o orquestrador devolver <code>Cached</code> e <b>pular a gravação</b>, deixando o banco recriado com <b>0 linhas</b> enquanto o pipeline aparece verde. Escritas exigem <code>NO_CACHE</code> + {{idempotencia|idempotência}}.</li>
          <li><b>III — Verdadeira:</b> {{event-driven|gatilhos por evento}} reduzem latência e execuções vazias, mas entregas <i>at-least-once</i> tornam a {{idempotencia|idempotência}} obrigatória.</li>
        </ul>
      `,
      caderno: 'Nunca habilite cache em tarefas com efeito colateral de gravação: use <b><code>NO_CACHE</code> + {{idempotencia|idempotência}}</b>. Em {{event-driven|gatilhos por evento}}, a idempotência também protege contra notificações duplicadas.',
    },

    {
      id: 'q3-ar-camadas-testes',
      kind: 'ar',
      arc: 'Simulado · Q8 (Camadas & Testes)',
      title: 'Simulado 3 · Asserção-Razão (3 Camadas e Empacotamento)',
      examTag: 'Q8 · Asserção-Razão #1',
      stem: 'Avalie as asserções a seguir e a relação proposta entre elas sobre a arquitetura e o empacotamento de um DataApp:',
      p1: 'Estruturar um DataApp em {{camadas|arquitetura em 3 camadas}} com direção estrita de dependências (<code>views -> processors -> etls</code>), empacotado em {{src-layout|layout src/}} via {{pyproject|pyproject.toml}} e configurado por variáveis de ambiente em <code>config.py</code>, eleva a manutenibilidade e a confiabilidade do produto de dados.',
      p2: 'A dependência unidirecional impede que alterações em <code>views</code> quebrem <code>etls</code> ou que <code>views</code> acesse a camada Bronze diretamente, isolando regras puras em <code>processors</code> e permitindo validar cada camada no {{pytest|pytest}} com {{fake|FakeClient}} e diretórios temporários (<code>tmp_path</code>), sem acesso à rede real.',
      ans: 0,
      exp: `
        <p><b>A está correta</b> (ambas verdadeiras, e II justifica I).</p>
        <ul>
          <li><b>Asserção I (Verdadeira):</b> descreve exatamente a organização em 3 camadas, {{src-layout|layout src/}}, {{pyproject|pyproject.toml}} e <code>config.py</code>, e seus ganhos diretos de manutenibilidade e confiabilidade.</li>
          <li><b>Asserção II (Verdadeira):</b> explica os dois mecanismos concretos gerados por essa estrutura: isolamento de mudanças (sem imports invertidos nem pulo até a Bronze) e testabilidade rápida e determinística por camada no {{pytest|pytest}} sem internet.</li>
          <li><b>Relação causal (Justifica):</b> é exatamente <i>por causa</i> do isolamento de mudanças e da testabilidade independente descritos em II que a arquitetura descrita em I aumenta manutenibilidade e confiabilidade.</li>
        </ul>
      `,
    },

    {
      id: 'q4-mc-ticket-medio',
      kind: 'mc',
      arc: 'Simulado · Q8 (Camadas & Testes)',
      title: 'Simulado 4 · Leitura de Teste Unitário (ticket_medio)',
      examTag: 'Q8 · Código pytest & Arquitetura',
      stem: 'Analise o trecho de teste automatizado abaixo, executado em <b>4 ms</b> pelo {{pytest|pytest}} sem acesso à rede nem banco de dados, e assinale a alternativa que identifica corretamente sua posição na {{piramide-testes|Pirâmide de Testes}} e a decisão arquitetural que o torna possível.',
      contextHtml: `<pre style="margin:0;padding:10px 12px;border-radius:8px;border:1px solid var(--hair);background:var(--card);font:500 12px/1.55 var(--mono);color:var(--ink);overflow-x:auto;white-space:pre">import pandas as pd
from cartabase.processors import ticket_medio

def test_ticket_medio():
    df = pd.DataFrame({"valor": [100, 200, 300]})
    assert ticket_medio(df) == 200.0</pre>`,
      opts: [
        'Teste ponta a ponta (E2E) no topo da pirâmide, viabilizado porque a camada <code>views</code> consulta diretamente as tabelas Bronze para calcular o indicador em tempo real.',
        'Teste unitário em memória na base da pirâmide, viabilizado porque a regra de negócio <code>ticket_medio</code> foi isolada como função pura na camada <code>processors</code>, sem acoplamento com rede, banco ou interface.',
        'Teste de integração na faixa intermediária da pirâmide, pois a criação de um <code>DataFrame</code> exige conexão transacional ativa com o banco de produção e execução prévia da camada <code>etls</code>.',
        '{{quality-gate|Portão de qualidade}} de produção, cuja execução diária sobre lotes reais substitui integralmente a suíte de testes automatizados de código na esteira de {{ci-cd|CI/CD}}.',
        'Teste de contrato de interface externa, que somente permanece válido se <code>processors</code> importar <code>views</code> para verificar simultaneamente a renderização do gráfico final.',
      ],
      ans: 1,
      exp: `
        <p><b>B está correta.</b> O código importa <code>ticket_medio</code> diretamente de <code>cartabase.processors</code>, monta 3 pedidos em memória (<i>Arrange</i>), chama a função pura (<i>Act</i>) e valida <code>== 200.0</code> (<i>Assert</i>). Isso caracteriza um <b>teste unitário</b> na base da {{piramide-testes|Pirâmide de Testes}}, viabilizado pelo isolamento de regras puras em <code>processors/</code>.</p>
        <ul>
          <li><b>A:</b> não é E2E e <code>views</code> nunca deve consultar Bronze diretamente.</li>
          <li><b>C:</b> criar um <code>DataFrame</code> em memória não toca banco de produção nem executa <code>etls</code>.</li>
          <li><b>D:</b> {{quality-gate|Quality Gates}} validam dados reais em produção e não substituem testes de código no {{ci-cd|CI/CD}}.</li>
          <li><b>E:</b> <code>processors</code> nunca deve importar <code>views</code> (violaria a direção única das camadas).</li>
        </ul>
      `,
      caderno: 'Um teste de 4 ms sobre 3 linhas em RAM chamando <code>processors.ticket_medio</code> é um <b>teste unitário</b> (base da pirâmide), possível porque <code>processors</code> mantém regras puras livres de rede, banco e <code>views</code>.',
    },

    {
      id: 'q5-ar-piramide-atam-assert',
      kind: 'ar',
      arc: 'Simulado · Q8 (Pirâmide & ATAM)',
      title: 'Simulado 5 · Asserção-Razão (Pirâmide, Quality Gates & ATAM)',
      examTag: 'Q8 · Asserção-Razão #2',
      stem: 'Avalie as asserções a seguir e a relação proposta entre elas sobre {{piramide-testes|Pirâmide de Testes}}, {{quality-gate|Quality Gates}} e {{atam|ATAM}}:',
      p1: 'Em um DataApp em camadas, manter uma base ampla de testes unitários em memória e testes de integração sobre banco temporário, complementada por poucos testes ponta a ponta sobre {{fake|fonte falsa}}, localiza defeitos de código com mais rapidez e precisão do que depender exclusivamente de testes E2E.',
      p2: 'Os {{quality-gate|portões de qualidade}} executados em produção durante a carga diária substituem a necessidade de testes automatizados no {{ci-cd|CI/CD}}, e quando um <code>assert</code> derivado de um cenário {{atam|ATAM}} falha contra o código atual, deve-se flexibilizar a asserção para manter a suíte verde e evitar bloqueios de entrega.',
      ans: 2,
      exp: `
        <p><b>C está correta</b> (I é verdadeira e II é falsa).</p>
        <ul>
          <li><b>Asserção I (Verdadeira):</b> resume com precisão a {{piramide-testes|Pirâmide de Testes}}: testes unitários e de integração são mais rápidos e apontam a causa exata do erro, enquanto poucos E2E com {{fake|FakeClient}} verificam o encadeamento completo sem internet.</li>
          <li><b>Asserção II (Duplamente falsa):</b> primeiro, {{quality-gate|Quality Gates}} validam <b>dados reais em produção</b> e jamais substituem testes de código no {{ci-cd|CI/CD}}; segundo, enfraquecer um <code>assert</code> derivado do {{atam|ATAM}} para ver a suíte verde destrói a avaliação arquitetural e esconde um {{risco-atam|risco}} real.</li>
        </ul>
      `,
    },

    {
      id: 'q6-tf-atam-regra-ouro',
      kind: 'tf',
      arc: 'Simulado · Q8 (ATAM)',
      title: 'Simulado 6 · Verdadeiro ou Falso (ATAM e Regra do Assert)',
      examTag: 'Q8 · V/F · ATAM & Assert',
      stem: 'Julgue a afirmação a seguir como Verdadeira ou Falsa: <i>“Na aplicação do {{atam|ATAM}} a um DataApp, todas as folhas da {{utility-tree|Árvore de Utilidade}} devem ser marcadas como <code>(H,H)</code> para garantir cobertura máxima; além disso, se um teste no {{pytest|pytest}} criado a partir da Medida da Resposta de um {{cenario-atam|cenário em 6 partes}} falhar contra o código atual, a equipe deve ajustar o valor esperado no <code>assert</code> até que o teste fique verde.”</i>',
      ans: 1,
      exp: `
        <p><b>Falso.</b> A afirmação contém dois erros clássicos na aplicação do {{atam|ATAM}}:</p>
        <ul>
          <li><b>Priorização na {{utility-tree|Árvore de Utilidade}}:</b> se todas as folhas receberem <code>(H,H)</code>, a priorização relativa deixa de existir. As folhas devem ser diferenciadas entre <code>H</code>, <code>M</code> e <code>L</code> em <i>(Importância de negócio, Dificuldade/risco técnico)</i> para focar primeiro nos cenários realmente críticos.</li>
          <li><b>Regra de ouro do <code>assert</code>:</b> quando um teste derivado da Medida da Resposta falha contra o código atual, isso representa um <b>achado arquitetural real</b> (um {{risco-atam|risco}}). Jamais se adultera o <code>assert</code> para forçar verde: ou corrige-se a arquitetura/código, ou registra-se formalmente o risco e o {{tradeoff|tradeoff}}.</li>
        </ul>
      `,
      caderno: 'No {{atam|ATAM}}, <b>nunca</b> classifique todas as folhas como <code>(H,H)</code> nem enfraqueça um <code>assert</code> que falhou: a falha do teste é a evidência objetiva de um {{risco-atam|risco arquitetural}}.',
    },
  ],
};
