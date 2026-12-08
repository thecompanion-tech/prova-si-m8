/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.4
   Orquestração com DAGs + DataApp em Camadas, ATAM & Testes Automatizados
   Cobertura: Q7 · Q8 — Prof. Afonso Brandão (Aulas 7, 8 e 9)

   Registra:
     M8.LESSONS['comp-1-4']
     M8.STAGES['comp-1-4-dag-sim']      (why-dag · anatomy · retries-cache ·
                                          triggers · lab-dag)
     M8.STAGES['comp-1-4-atam-tracer']  (layers · packaging · pyramid ·
                                          atam-intro · lab-atam · traps · ar-guide)

   Notas de implementação
   - Classic script (file:// friendly), zero dependências.
   - CSS próprio injetado uma única vez em <style id="m8-comp34-stages-css">
     (bloco .c14-*, idempotente; compartilhado com comp-1-3.js).
   - Simulador do DAG: o estado inicial de cada render é sempre o estado
     final do cenário padrão (determinístico); a animação só roda após
     um clique e é cancelada no cleanup().
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';

  var M8 = window.M8;
  var T = function (key, label) { return '<span class="term" data-term="' + key + '">' + label + '</span>'; };
  var C = function (s) { return '<code>' + s + '</code>'; };

  M8.LESSONS['comp-1-4'] = {
    id: 'comp-1-4',
    axis: 'comp',
    code: '1.4',
    title: 'Orquestração com DAGs, DataApp em Camadas, ATAM & Testes Automatizados',
    subtitle: 'Como um pipeline decide o que roda, em que ordem e o que fazer quando algo quebra — e como provar, com testes rastreáveis, que a arquitetura entrega o que o negócio exige.',
    examRefs: ['Q7', 'Q8'],
    professor: 'Prof. Afonso Brandão',
    estimatedMin: 18,

    glossary: {
      'dag': { pt: 'Grafo acíclico dirigido', en: 'Directed Acyclic Graph (DAG)', def: 'Tarefas (nós) ligadas por setas de dependência sem ciclos; define a ordem de execução e o que pode rodar em paralelo.' },
      'topological-sort': { pt: 'Ordenação topológica', en: 'Topological Sort', def: 'Sequência válida de execução de um DAG em que cada tarefa aparece depois de todas as suas dependências. Só existe se não houver ciclo.' },
      'upstream': { pt: 'A montante', en: 'Upstream', def: 'Tarefas anteriores das quais um nó depende. Em A → B, A é upstream de B.' },
      'downstream': { pt: 'A jusante', en: 'Downstream', def: 'Tarefas posteriores que dependem de um nó. Em A → B, B é downstream de A.' },
      'orchestrator': { pt: 'Orquestrador', en: 'Workflow Orchestrator', def: 'Ferramenta (Prefect, Apache Airflow) que executa DAGs com paralelismo, retries, cache, agendamento, gatilhos e monitoramento.' },
      'flow-task': { pt: 'Fluxo / tarefa / futuro', en: 'Flow / Task / Future', def: 'No Prefect, o flow coordena as tasks; enviar uma task devolve um future (promessa do resultado), e passá-lo adiante cria a aresta do DAG.' },
      'fan-in': { pt: 'Convergência / bifurcação', en: 'Fan-in / Fan-out', def: 'Fan-in: vários ramos convergem num nó que espera todos. Fan-out: um nó abre vários ramos paralelos.' },
      'false-edge': { pt: 'Aresta falsa', en: 'False Edge', def: 'Dependência declarada sem necessidade real dos dados; impede paralelismo e atrasa o pipeline sem ganho de segurança.' },
      'retry-backoff': { pt: 'Retry com recuo exponencial', en: 'Retry with Exponential Backoff', def: 'Nova tentativa automática com pausas crescentes (2 s, 4 s, 8 s), indicada para falhas transitórias de rede.' },
      'retry-condition': { pt: 'Condição de retry', en: 'Retry Condition', def: 'Regra que decide se uma falha merece nova tentativa: erro de rede, sim; QualityError de grão quebrado, não.' },
      'notready': { pt: 'Não pronto (bloqueado)', en: 'NotReady', def: 'Estado da tarefa downstream que nem chegou a rodar porque um upstream falhou. É consequência, nunca causa-raiz.' },
      'cache-policy': { pt: 'Política de cache', en: 'Cache Policy', def: 'Reaproveita o resultado persistido de uma tarefa de leitura imutável. Jamais usada em tarefas de escrita (NO_CACHE).' },
      'idempotency': { pt: 'Idempotência', en: 'Idempotency', def: 'Propriedade de uma escrita que pode ser repetida sem mudar o resultado (ex.: substituir o lote atomicamente em vez de anexar de novo).' },
      'cron': { pt: 'Agendamento cron', en: 'Cron Schedule', def: 'Disparo por relógio com 5 campos (minuto, hora, dia do mês, mês, dia da semana), normalmente interpretado em UTC.' },
      'event-trigger': { pt: 'Gatilho por evento', en: 'Event-Driven Trigger', def: 'Disparo imediato em reação a um evento (arquivo novo, mensagem, fim de outro fluxo): menos latência e zero execuções ociosas.' },
      'at-least-once': { pt: 'Entrega pelo menos uma vez', en: 'At-least-once Delivery', def: 'Garantia comum em sistemas de eventos: a notificação pode chegar duplicada, por isso o consumidor precisa ser idempotente.' },
      'deployment': { pt: 'Implantação', en: 'Deployment', def: 'Registro no orquestrador de o que rodar, quando ou com qual gatilho e com quais parâmetros, desacoplado do código do fluxo.' },
      'layered-architecture': { pt: 'Arquitetura em camadas', en: 'Layered Architecture', def: 'Código dividido por responsabilidade (views → processors → etls) com imports permitidos apenas numa direção.' },
      'quality-gate': { pt: 'Portão de qualidade', en: 'Quality Gate', def: 'Checagem em produção que bloqueia a publicação quando os dados violam contratos (grão, nulos, frescor). Diferente dos testes de código no CI/CD.' },
      'src-layout': { pt: 'Layout src/', en: 'src/ Layout', def: 'Código em src/<pacote>/, o que obriga os testes a importar o pacote realmente instalado.' },
      'entry-point': { pt: 'Ponto de entrada', en: 'Entry Point', def: 'Comando de linha (ex.: tcg-dataapp) criado ao instalar o pacote, declarado no pyproject.toml.' },
      'package-data': { pt: 'Dados empacotados', en: 'Package Data', def: 'Arquivos não-Python (ex.: .sql) que viajam dentro do pacote e são lidos com importlib.resources.' },
      'test-pyramid': { pt: 'Pirâmide de testes', en: 'Test Pyramid', def: 'Estratégia com muitos testes unitários rápidos na base, testes de integração no meio e poucos ponta a ponta no topo.' },
      'unit-test': { pt: 'Teste unitário', en: 'Unit Test', def: 'Testa 1 função pura, sem banco, disco ou rede, em milissegundos; aponta a causa exata da falha.' },
      'integration-test': { pt: 'Teste de integração', en: 'Integration Test', def: 'Testa uma camada com um recurso real leve (ex.: DuckDB temporário).' },
      'contract-test': { pt: 'Teste de contrato', en: 'Contract Test', def: 'Verifica se o esquema da saída (nomes e tipos de colunas) respeita o combinado com quem consome os dados.' },
      'aaa': { pt: 'Preparar, agir, verificar', en: 'Arrange, Act, Assert (AAA)', def: 'Estrutura de um bom teste: prepara o contexto, executa uma única ação e verifica o resultado.' },
      'fixture': { pt: 'Fixture', en: 'Fixture', def: 'Função do pytest que prepara um recurso limpo e o injeta nos testes que pedem por ele (ex.: tmp_path, no_network).' },
      'fake': { pt: 'Dublê de teste / monkeypatch', en: 'Fake / Monkeypatch', def: 'Substitui dependências instáveis (API, relógio, variáveis de ambiente) por versões controladas, como o FakeClient.' },
      'marker': { pt: 'Marcador', en: 'Marker', def: 'Etiqueta do pytest (ex.: @pytest.mark.scenario("S04")) que liga um teste ao seu cenário ATAM; --strict-markers barra erros de digitação.' },
      'atam': { pt: 'ATAM', en: 'Architecture Tradeoff Analysis Method', def: 'Método do SEI/CMU para avaliar uma arquitetura frente a atributos de qualidade derivados de direcionadores de negócio.' },
      'utility-tree': { pt: 'Árvore de utilidade', en: 'Utility Tree', def: 'Refina atributos de qualidade em cenários concretos, priorizados pelo par (Importância, Dificuldade).' },
      'six-part-scenario': { pt: 'Cenário em 6 partes', en: 'Six-Part Quality Attribute Scenario', def: 'Fonte, Estímulo, Artefato, Ambiente, Resposta e Medida da resposta — esta última objetiva e testável.' },
      'risk': { pt: 'Risco / não-risco', en: 'Risk / Non-risk', def: 'Risco: decisão arquitetural que pode impedir a resposta esperada. Não-risco: decisão comprovada sólida pelos testes.' },
      'sensitivity-point': { pt: 'Ponto de sensibilidade', en: 'Sensitivity Point', def: 'Parâmetro crítico do qual a resposta de um atributo depende (ex.: o limite de nulos de um gate).' },
      'tradeoff': { pt: 'Tradeoff', en: 'Tradeoff', def: 'Decisão que melhora um atributo de qualidade e piora outro ao mesmo tempo (ex.: gate rígido: mais corretude, menos disponibilidade).' }
    },

    beats: [
      /* ── ARCO 1 · Orquestração com DAGs (Q7) ───────────────────────── */
      {
        id: 'b1',
        eyebrow: 'Arco 1 · Orquestração',
        title: 'Por que um relógio de parede não basta — e o que é um DAG',
        kind: 'analogy',
        bodyHtml:
          '<p>Imagine a cozinha de um restaurante coordenada só por <strong>despertadores na parede</strong>: “às 19h00 corte os legumes; às 19h10 ligue o forno; às 19h25 sirva o prato”. No primeiro atraso do corte, o garçom serve um prato cru às 19h25 — o relógio não sabe se a etapa anterior deu certo.</p>' +
          '<p>Scripts soltos num ' + C('crontab') + ' sofrem do mesmo mal: disparam na hora marcada, mas <strong>não enxergam dependências, não rodam ramos independentes em paralelo, não refazem só o passo que falhou e não protegem o relatório final quando a extração quebra</strong>.</p>' +
          '<p>Quem resolve isso é um ' + T('orchestrator', 'orquestrador de pipelines') + ', cujo coração matemático é um ' + T('dag', 'DAG') + ' — <em>Directed Acyclic Graph</em>:</p>' +
          '<ul>' +
            '<li><strong>Vértices:</strong> cada tarefa (baixar preços de uma data, carregar no banco, construir a Gold, validar o grão, gerar o relatório).</li>' +
            '<li><strong>Arestas dirigidas:</strong> ' + C('A → B') + ' diz que B depende do resultado (ou do efeito) de A. A Gold precisa dos preços carregados; carregar preços nunca precisa da Gold.</li>' +
            '<li><strong>Acíclico:</strong> jamais ' + C('A → B → C → A') + '. Se cada tarefa espera a anterior em círculo, <strong>nenhuma pode começar</strong>. Sem ciclo, sempre existe uma ' + T('topological-sort', 'ordenação topológica') + ' válida.</li>' +
          '</ul>' +
          '<p><strong>Regra de ouro do paralelismo:</strong> duas tarefas <strong>sem caminho dirigido entre si</strong> são independentes e podem rodar ao mesmo tempo. Uma ' + T('false-edge', 'aresta falsa') + ' — dependência que os dados não exigem — desperdiça tempo sem adicionar segurança. Na Aula 8, os downloads de preços estavam presos atrás de ' + C('extract_products') + '; quem precisa dos dois é só ' + C('build_gold') + '. Remover a aresta derrubou a execução de <strong>~40 s para ~9 s</strong>.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-dag-sim',
          state: 'why-dag',
          figLabel: 'FIG. 01 · AS 3 PROPRIEDADES DO DAG',
          caption: 'Ordem topológica, rejeição de ciclo e o custo de uma aresta falsa.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b2',
        eyebrow: 'Arco 1 · Anatomia',
        title: 'Estados das tarefas e como uma falha se propaga',
        kind: 'diagram',
        bodyHtml:
          '<p>Este é o fluxo <em>Prefect</em> do DataApp TCGplayer (Aula 8): <strong>17 tarefas</strong>. No topo, o ramo do catálogo (' + C('extract_sets → extract_products') + '); embaixo, <strong>5 ramos paralelos</strong> ' + C('fetch_prices → load_prices') + ', um por data. Tudo converge (' + T('fan-in', 'fan-in') + ') em ' + C('build_gold → check_quality') + ', que abre em paralelo ' + C('freeze_reports') + ' e ' + C('export_marts') + ' e fecha em ' + C('write_report') + '.</p>' +
          '<p>Quatro regras resolvem quase toda questão de interpretação de DAG:</p>' +
          '<ol>' +
            '<li><strong>' + T('upstream', 'Upstream') + ' vs. ' + T('downstream', 'downstream') + '.</strong> Em ' + C('A → B') + ', A está a montante de B; B está a jusante de A.</li>' +
            '<li><strong>Quando um nó começa?</strong> Só quando <strong>todos</strong> os seus upstreams terminaram em ' + C('Completed') + ' ou ' + C('Cached') + '.</li>' +
            '<li><strong>Quando um nó falha de vez (' + C('Failed') + ')</strong>, todo downstream direto ou indireto <strong>nem roda</strong>: recebe ' + T('notready', 'NotReady') + '. Se ' + C('fetch_prices_2026-07-01') + ' falha, seu load, ' + C('build_gold') + ', ' + C('check_quality') + ', ' + C('freeze_reports') + ', ' + C('export_marts') + ' e ' + C('write_report') + ' ficam NotReady — nenhum relatório parcial é publicado. <strong>Mas os ramos independentes seguem</strong>: o catálogo e as outras 4 datas terminam Completed.</li>' +
            '<li><strong>Diagnóstico:</strong> ignore os NotReady como causa — são vítimas que nem rodaram. Vá direto ao nó Failed, cujo log carrega a exceção real.</li>' +
          '</ol>',
        deepDiveHtml:
          '<p><strong>Nota de engenharia (Aula 8).</strong> Tarefas paralelas rodam em várias threads ao mesmo tempo — por isso <strong>nunca compartilhe a mesma conexão de banco entre tarefas paralelas</strong>: cada tarefa abre e fecha a sua.</p>' +
          '<p>No Prefect, enviar uma tarefa devolve um ' + T('flow-task', 'future') + '; passar esse future para outra tarefa é o que cria a aresta. O DAG nasce do próprio código Python.</p>',
        stage: {
          id: 'comp-1-4-dag-sim',
          state: 'anatomy',
          figLabel: 'FIG. 02 · DAG DE 17 TAREFAS',
          caption: 'Uma falha definitiva em 07-01: 1 causa-raiz, 6 vítimas NotReady, 10 tarefas independentes concluídas.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b3',
        eyebrow: 'Arco 1 · Falhas e reexecução',
        title: 'Retries, condição de retry e a lei de ouro: cache vs. idempotência',
        kind: 'diagram',
        bodyHtml:
          '<p>Uma tarefa falhou às 3h da manhã. Tentar de novo? A resposta nunca é “sempre” nem “nunca” — depende da <strong>natureza da falha</strong> e da <strong>natureza da tarefa</strong>.</p>' +
          '<p><strong>Falha transitória</strong> (internet oscilou, API reiniciando, timeout) merece ' + T('retry-backoff', 'retry com backoff exponencial') + ': pausas crescentes (' + C('2 s → 4 s → 8 s') + ') dão tempo para a fonte se recuperar. <strong>Falha determinística</strong> — um ' + C('QualityError') + ' porque o grão quebrou ou a fonte renomeou uma coluna — <strong>não</strong> merece retry: revalidar o mesmo dado quebrado dá o mesmo resultado. Uma ' + T('retry-condition', 'condição de retry') + ' inspeciona o tipo do erro e recusa a nova tentativa na hora.</p>' +
          '<p>Por que a Aula 8 dividiu ' + C('extract_prices') + ' em ' + C('fetch_prices') + ' (download) + ' + C('load_prices') + ' (escrita)? Porque as duas metades pedem políticas opostas:</p>' +
          '<ul>' +
            '<li>' + C('fetch_prices') + ' lê um arquivo histórico <strong>imutável</strong> — usa ' + T('cache-policy', 'cache') + ' (chave = entradas + código da tarefa). Na 2ª execução, termina em ' + C('Cached') + ' sem tocar a rede.</li>' +
            '<li>' + C('load_prices') + ', ' + C('build_gold') + ' e ' + C('write_report') + ' <strong>gravam dados</strong> — <strong>nunca</strong> usam cache (' + C('NO_CACHE') + '). Em vez disso, são ' + T('idempotency', 'idempotentes') + ': substituem o lote atomicamente numa transação.</li>' +
          '</ul>' +
          '<p>Cachear uma escrita é armadilha fatal: no dia em que alguém recria o arquivo do DW (ou sobe o sistema num servidor novo), o orquestrador responde “já fiz isso — Cached”, <strong>pula a gravação</strong> e deixa a tabela vazia com o pipeline todo verde. A frase-síntese do Prof. Afonso: <em>“Cache evita repetir trabalho; idempotência torna inofensivo repetir uma escrita.”</em></p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-dag-sim',
          state: 'retries-cache',
          figLabel: 'FIG. 03 · RETRY × CACHE × IDEMPOTÊNCIA',
          caption: 'Em cima, a natureza da falha decide o retry. Embaixo, a natureza da tarefa decide o cache.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b4',
        eyebrow: 'Arco 1 · Gatilhos',
        title: 'Cron ou evento: o que dispara o pipeline?',
        kind: 'diagram',
        bodyHtml:
          '<p>O DAG define <strong>o quê</strong> roda e <strong>em que ordem</strong>. Falta decidir <strong>o que dispara</strong> o pipeline — e a Q7 cobra os dois grandes modelos.</p>' +
          '<p>O ' + T('cron', 'agendamento cron') + ' é um metrônomo: ' + C('0 6 * * *') + ' dispara todo dia às 06:00. Os 5 campos são <em>minuto · hora · dia do mês · mês · dia da semana</em> (' + C('0 6 * * 1') + ' = toda segunda às 06:00). Com arquivos chegando de forma irregular, o cron cobra três preços: <strong>latência</strong> (o arquivo das 02h17 espera até as 06h00), <strong>execuções ociosas</strong> (roda sem dado novo) e <strong>execução cedo demais</strong> (se a fonte atrasou para 06h15, pega o dia incompleto).</p>' +
          '<p>O ' + T('event-trigger', 'gatilho por evento') + ' dorme em silêncio e acorda <strong>no segundo exato</strong> do evento: arquivo novo no bucket, mensagem numa fila ou tópico, conclusão de outro fluxo. Ganha baixa latência, zero execuções ociosas e desacoplamento. O preço: sistemas de eventos costumam entregar ' + T('at-least-once', 'pelo menos uma vez') + ' — então <strong>pipelines orientados a eventos exigem tarefas idempotentes</strong>, para que um evento duplicado nunca duplique linhas.</p>' +
          '<p>Dois detalhes da Aula 8: no Prefect, cron sem fuso explícito é <strong>UTC</strong> (' + C('06:00 UTC') + ' = 03:00 em São Paulo), e o horário deve respeitar a cadência da fonte. E o ' + T('deployment', 'deployment') + ' — <em>o que rodar, quando e com quais parâmetros</em> — fica <strong>desacoplado</strong> do código do fluxo.</p>',
        deepDiveHtml:
          '<p><strong>Runner manual vs. Prefect 3 vs. Apache Airflow.</strong></p>' +
          '<ul>' +
            '<li><strong>Runner manual (' + C('pipeline.py') + '):</strong> lista estática de tarefas, ' + C('crontab') + ' externo, contexto em memória. Bom para aprender, frágil em produção.</li>' +
            '<li><strong>Prefect 3 (usado no curso):</strong> DAG em Python dinâmico (futures criam as arestas; ' + C('for') + '/' + C('if') + ' naturais), infraestrutura leve, deployments com cron e automações por evento desacoplados do código.</li>' +
            '<li><strong>Apache Airflow:</strong> DAG estático parseado pelo scheduler, infraestrutura pesada (scheduler, banco de metadados e executor sempre ativos), <em>XCom</em> só para metadados pequenos. Encaixa em organizações que centralizam centenas de pipelines de vários times.</li>' +
          '</ul>',
        stage: {
          id: 'comp-1-4-dag-sim',
          state: 'triggers',
          figLabel: 'FIG. 04 · CRON × EVENTO',
          caption: 'Mesma chegada irregular de arquivos, dois modelos de disparo.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b5',
        eyebrow: 'Arco 1 · Laboratório 1',
        title: 'Simulador de DAG & falhas (Prefect, 17 tarefas)',
        kind: 'interactive',
        bodyHtml:
          '<p>O palco agora é um simulador do DAG de 17 tarefas. Cada cenário pinta os nós com os estados oficiais do orquestrador e desenha a linha do tempo de execução embaixo.</p>' +
          '<ol>' +
            '<li><strong>Normal paralelo</strong> (~9 s) — depois ligue <em>Aresta falsa</em> e veja o mesmo fluxo arrastado para ~40 s.</li>' +
            '<li><strong>2ª execução</strong> — downloads em Cached; escritas com ' + C('NO_CACHE') + ' reexecutam e mantêm exatamente ' + C('5.951') + ' linhas.</li>' +
            '<li><strong>Falha transitória</strong> — AwaitingRetry, pausa, nova tentativa e tudo termina verde.</li>' +
            '<li><strong>Falha definitiva num ramo</strong> — um nó Failed, vítimas NotReady e ramos independentes Completed.</li>' +
            '<li><strong>QualityError</strong> — a condição de retry recusa a 2ª tentativa e bloqueia a publicação.</li>' +
          '</ol>' +
          '<p>No rodapé, compare <strong>Cron</strong> e <strong>Evento</strong> sobre a mesma chegada irregular de arquivos.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-dag-sim',
          state: 'lab-dag',
          figLabel: 'LAB 01 · SIMULADOR DE DAG',
          caption: 'Escolha um cenário: os nós mudam de estado e a linha do tempo mostra o paralelismo.',
          keyHint: 'Clique nos 5 cenários'
        },
        inlineCheck: {
          type: 'mc',
          prompt: 'Num DAG, A (extrair catálogo) e B (baixar preços do dia) são independentes. C (carregar preços) depende só de B. D (construir a Gold) depende de A e de C. E (publicar o dashboard) depende de D. Se B esgota os retries e termina Failed, o que acontece com A, C, D e E?',
          options: [
            'Todas (A, C, D e E) são abortadas imediatamente e marcadas como Failed.',
            'A segue e pode terminar Completed; C, D e E não executam e ficam NotReady, preservando o dashboard anterior.',
            'C falha, mas D e E rodam normalmente usando apenas os dados de A.'
          ],
          correctIndex: 1,
          feedbackCorrect: 'Isso. Não há caminho de B até A, então A segue. C, D e E estão a jusante de B: ficam NotReady e o dashboard anterior é preservado. Só B é Failed — a causa-raiz.',
          feedbackWrong: 'Releia as setas: A não depende de B, então continua. C, D e E dependem de B (direta ou indiretamente) e nem rodam — NotReady, não Failed. D nunca ignora uma dependência.'
        }
      },

      /* ── ARCO 2 · DataApp, testes e ATAM (Q8) ──────────────────────── */
      {
        id: 'b6',
        eyebrow: 'Arco 2 · Arquitetura em camadas',
        title: 'De pasta cheia de scripts a DataApp em 3 camadas',
        kind: 'analogy',
        bodyHtml:
          '<p>Pense num restaurante profissional com três zonas e <strong>portas de mão única</strong>:</p>' +
          '<ol>' +
            '<li><strong>Doca de recebimento — ' + C('etls/') + '.</strong> Recebe caixas dos fornecedores (APIs, arquivos) e guarda no almoxarifado bruto (' + C('db_ingestion') + ', a Bronze). Quem trabalha na doca não sabe como o prato será decorado.</li>' +
            '<li><strong>Cozinha — ' + C('processors/') + '.</strong> Limpa e transforma em pratos padronizados (Silver/Gold, cubo, relatórios congelados) e passa pelo chef de qualidade — o ' + T('quality-gate', 'quality gate') + ' — que impede prato estragado de sair.</li>' +
            '<li><strong>Salão — ' + C('views/') + '.</strong> Serve os pratos prontos: respostas das perguntas de negócio, ' + C('report.md') + ', Parquet para dashboards. O garçom <strong>nunca</strong> entra na doca para servir ingrediente cru.</li>' +
          '</ol>' +
          '<p>Essa é a ' + T('layered-architecture', 'arquitetura em camadas') + ', e sua regra de ouro é a <strong>direção única dos imports</strong>: ' + C('views → processors → etls') + ' (e ' + C('config') + ' pode ser lido por qualquer camada).</p>' +
          '<p>A disciplina gera duas propriedades impossíveis num script monolítico — o coração da <strong>Q8</strong>:</p>' +
          '<ul>' +
            '<li><strong>Isolamento de mudanças:</strong> mudar o formato de um relatório em ' + C('views/') + ' jamais quebra a extração, porque ' + C('etls/') + ' não conhece ' + C('views/') + '. Se a API mudar, o ajuste fica contido em ' + C('etls/') + '.</li>' +
            '<li><strong>Testabilidade independente:</strong> cada camada é testada sozinha e sem internet — ' + C('etls/') + ' com fonte falsa, ' + C('processors/') + ' sobre uma mini ' + C('db_ingestion') + ' em memória, ' + C('views/') + ' sobre uma mini Gold.</li>' +
          '</ul>',
        deepDiveHtml:
          '<p><strong>Medalhão não é o mesmo que camadas de código (Aula 7).</strong> A arquitetura Medalhão descreve o <strong>estado dos dados</strong> (Bronze → Silver → Gold). A arquitetura em camadas descreve a <strong>organização do código</strong> que move e transforma esses dados (' + C('etls → processors → views') + '). As duas se espelham, mas respondem a perguntas diferentes.</p>',
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'layers',
          figLabel: 'FIG. 05 · TRÊS CAMADAS, MÃO ÚNICA',
          caption: 'Setas verdes: imports permitidos. Setas vermelhas: o import invertido e o atalho que pula a cozinha.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b7',
        eyebrow: 'Arco 2 · Empacotamento',
        title: 'O que transforma uma pasta solta num pacote profissional',
        kind: 'diagram',
        bodyHtml:
          '<p>Muita gente entrega “uma pasta zipada com cinco ' + C('.py') + ' e um <em>na minha máquina funcionou</em>”. Em produção, um DataApp precisa ser um <strong>pacote instalável e reproduzível</strong> em qualquer máquina, servidor ou container de CI/CD. O raio-X do ' + C('tcg-dataapp') + ':</p>' +
          '<ul>' +
            '<li><strong>' + C('pyproject.toml') + ' (PEP 621):</strong> a certidão de nascimento — nome, versão, Python mínimo, dependências de produção (' + C('duckdb') + ', ' + C('py7zr') + '), extras de desenvolvimento (' + C('pytest') + '), o ' + T('entry-point', 'ponto de entrada') + ' da CLI (' + C('tcg-dataapp') + ') e os arquivos ' + C('.sql') + ' como ' + T('package-data', 'package data') + '.</li>' +
            '<li><strong>' + C('src/tcg_dataapp/') + ':</strong> o ' + T('src-layout', 'src layout') + ', código separado da raiz do repositório.</li>' +
            '<li><strong>' + C('config.py') + ':</strong> tudo que muda (caminho do banco, pasta de saída, coleções, retries, mês congelado) vem de variáveis de ambiente com padrões seguros — zero caminho fixo no código.</li>' +
            '<li><strong>' + C('tests/') + ':</strong> fora de ' + C('src/') + ', testando o pacote como um usuário o instalaria.</li>' +
          '</ul>' +
          '<p>Três decisões que viram pergunta de prova:</p>' +
          '<ol>' +
            '<li><strong>Por que ' + C('src/') + '?</strong> Com o código solto na raiz, o ' + C('pytest') + ' pode importar a pasta local em vez do pacote instalado — mascarando um ' + C('.sql') + ' esquecido ou uma dependência não declarada. Com ' + C('src/') + ', os testes <strong>só passam se o pacote instalado estiver completo</strong>.</li>' +
            '<li><strong>Por que SQL como package data?</strong> Caminhos relativos como ' + C('../sql/01_dimensions.sql') + ' quebram conforme o diretório de onde o comando é chamado. Dentro do pacote (lido por ' + C('importlib.resources') + '), o SQL viaja junto.</li>' +
            '<li><strong>Por que configuração por ambiente?</strong> O mesmo pacote roda no laptop, no orquestrador de produção e em cada teste (apontando para uma pasta temporária) sem mudar uma linha.</li>' +
          '</ol>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'packaging',
          figLabel: 'FIG. 06 · RAIO-X DO PACOTE',
          caption: 'Clique em cada arquivo para ver seu papel arquitetural.',
          keyHint: 'Clique nos arquivos'
        },
        inlineCheck: null
      },
      {
        id: 'b8',
        eyebrow: 'Arco 2 · Testes automatizados',
        title: 'Pirâmide de testes e o raciocínio do pytest — sem decoreba',
        kind: 'diagram',
        bodyHtml:
          '<p>Se o DataApp roda sozinho todo dia, como garantir que a melhoria da Sprint 4 não quebrou em silêncio a regra semi-aditiva da Sprint 2? <strong>Com testes automatizados.</strong> Além de prevenir regressões, eles são uma <strong>especificação executável</strong> da regra de negócio e <strong>impõem bom design</strong>: só código que recebe sua fonte por parâmetro (em vez de chamar a internet escondido) pode ser testado isolado.</p>' +
          '<p>A ' + T('test-pyramid', 'pirâmide de testes') + ' (Mike Cohn), adaptada a dados:</p>' +
          '<ul>' +
            '<li><strong>Base · ' + T('unit-test', 'unitários') + '</strong> (milissegundos): 1 função pura, sem banco, disco ou rede. Ex.: ' + C('order()') + ' rejeita ciclo no DAG.</li>' +
            '<li><strong>Meio · ' + T('integration-test', 'integração') + '</strong> (dezenas de ms): uma camada com recurso real leve, como DuckDB temporário. Ex.: carregar o mesmo lote duas vezes não duplica; ' + C('check_gold()') + ' bloqueia grão quebrado.</li>' +
            '<li><strong>Lateral · ' + T('contract-test', 'contrato') + ':</strong> o esquema de ' + C('out/marts/*.parquet') + ' respeita o combinado com quem consome.</li>' +
            '<li><strong>Topo · ponta a ponta</strong> (décimos de segundo): o pipeline inteiro — <strong>com fonte falsa, nunca a internet real</strong>.</li>' +
            '<li><strong>Carga · desempenho:</strong> 100.000 preços em ~1,3 s, abaixo do orçamento de 10 s.</li>' +
          '</ul>' +
          '<p>O que a prova cobra do ' + C('pytest') + ', conceitualmente: o padrão ' + T('aaa', 'AAA') + ' (<em>Arrange, Act, Assert</em>); a ' + T('fixture', 'fixture') + ', que injeta um recurso limpo em cada teste (' + C('tmp_path') + ', ou ' + C('no_network') + ' bloqueando qualquer conexão); o ' + T('fake', 'dublê') + ' ' + C('FakeClient') + ' e o ' + C('monkeypatch') + ', que trocam API, relógio e ambiente por versões controladas; ' + C('parametrize') + ', que roda a mesma lógica sobre uma tabela de entradas; e os ' + T('marker', 'markers') + ', que ligam cada teste ao seu cenário ATAM. Resultado da Aula 9: <strong>29 testes em segundos, determinísticos e sem internet</strong>.</p>' +
          '<p><strong>Distinção cirúrgica:</strong> testes automatizados rodam no <strong>CI/CD</strong> e validam o <strong>código</strong> antes do merge — falhou, bloqueia. <em>Quality gates</em> como ' + C('check_gold') + ' rodam <strong>em produção</strong>, sobre os <strong>dados reais</strong> de cada carga. Um não substitui o outro — e os testes verificam se os gates disparam de verdade.</p>',
        deepDiveHtml:
          '<p><strong>O ' + C('FakeClient') + ' da Aula 9</strong> tem 2 coleções, 4 produtos e 2 datas — incluindo, de propósito, duas coleções com o mesmo código ' + C('TS1') + ', para testar a armadilha da chave natural da Lição 1.3. Pequeno, controlado e cheio de intenção.</p>',
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'pyramid',
          figLabel: 'FIG. 07 · PIRÂMIDE DE TESTES',
          caption: 'Base larga, rápida e precisa; topo estreito e abrangente. À direita, CI/CD vs. quality gate.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b9',
        eyebrow: 'Arco 2 · ATAM',
        title: 'Dos direcionadores de negócio à rastreabilidade em testes',
        kind: 'diagram',
        bodyHtml:
          '<p>Na versão ' + C('0.1.0') + ' do DataApp TCGplayer, <strong>os 9 testes passavam</strong> — e havia três falhas graves escondidas: perdia em silêncio preços de produtos fora do catálogo, publicava relatório vazio se a fonte renomeasse ' + C('marketPrice') + ' e não avisava se a fonte ficasse dias sem publicar. Testes escritos “do que o programador lembrou” deixam pontos cegos.</p>' +
          '<p>Para descobrir o que <strong>importa para o negócio</strong>, o Prof. Afonso aplica o ' + T('atam', 'ATAM') + ' (SEI/Carnegie Mellon — Kazman, Klein &amp; Clements), trocando reuniões opinativas por <strong>testes executáveis como evidência</strong>:</p>' +
          '<ol>' +
            '<li><strong>Direcionadores de negócio:</strong> “um número errado custa mais caro que um atrasado” → exige Corretude. Atributo sem direcionador não entra.</li>' +
            '<li><strong>' + T('utility-tree', 'Árvore de utilidade') + ':</strong> ' + C('Utility → atributo → refinamento → folha') + ', priorizada por <strong>(Importância, Dificuldade)</strong> em H/M/L. Começa por (H,H) e (H,M).</li>' +
            '<li><strong>' + T('six-part-scenario', 'Cenário em 6 partes') + ':</strong> Fonte, Estímulo, Artefato, Ambiente, Resposta e <strong>Medida da resposta</strong> — objetiva e testável. <strong>É a medida que vira os ' + C('assert') + 's.</strong></li>' +
            '<li><strong>Casos de teste</strong> (' + C('TC04.1') + ', ' + C('TC04.2') + ') executados <strong>contra o código como ele está</strong>; falhas viram achados.</li>' +
            '<li><strong>Achados:</strong> ' + T('risk', 'risco') + ' (decisão que pode impedir a resposta — o ' + C('INNER JOIN') + ' que descarta preços sem produto), não-risco (decisão comprovada sólida), ' + T('sensitivity-point', 'ponto de sensibilidade') + ' (parâmetro do qual a resposta depende — o limite de 1% ou 10% do gate) e ' + T('tradeoff', 'tradeoff') + ' (melhora um atributo e piora outro — gate mais rígido aumenta Corretude e reduz Disponibilidade).</li>' +
          '</ol>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'atam-intro',
          figLabel: 'FIG. 08 · O FLUXO DO ATAM',
          caption: 'Cinco estágios com rastreabilidade completa: do negócio ao assert e de volta.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b10',
        eyebrow: 'Arco 2 · Laboratório 2',
        title: 'Rastreador ATAM → pirâmide de testes',
        kind: 'interactive',
        bodyHtml:
          '<p>O rastreador conecta os três pilares da Q8 — camadas, ATAM e pirâmide de testes — num único clique.</p>' +
          '<p>Escolha uma folha da Árvore de Utilidade. O cartão revela, em sincronia:</p>' +
          '<ol>' +
            '<li>as <strong>6 partes do cenário</strong>, com a <em>Medida da resposta</em> em destaque;</li>' +
            '<li>o <strong>degrau da pirâmide</strong> onde o teste mora, a <strong>camada</strong> isolada e o recurso do ' + C('pytest') + ' que torna o teste possível;</li>' +
            '<li>a <strong>evidência</strong> e a <strong>classificação ATAM</strong> — risco, não-risco, ponto de sensibilidade ou tradeoff.</li>' +
          '</ol>' +
          '<p>Repare em <strong>S04</strong>: o teste derivado do cenário <strong>falhou</strong> na primeira rodada contra a ' + C('v0.1.0') + '. Isso não é teste ruim — é <strong>achado arquitetural</strong>. A correção foi no código (um gate de nulos acima de 10%, calibrado contra o máximo real de 1,7%), nunca no ' + C('assert') + '.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'lab-atam',
          figLabel: 'LAB 02 · RASTREADOR ATAM',
          caption: 'Clique numa folha da Árvore de Utilidade para rastrear cenário, teste e achado.',
          keyHint: 'Clique em S01 … S13'
        },
        inlineCheck: {
          type: 'mc',
          prompt: 'Ao avaliar um DataApp, a equipe nota que endurecer o portão de qualidade (limite de preços nulos de 10% para 0,5%) reduz a chance de publicar indicadores incorretos, mas aumenta a frequência com que o pipeline interrompe a atualização matinal do dashboard. Na terminologia do ATAM, essa relação é:',
          options: [
            'Um não-risco, pois demonstra que o sistema sempre atende às metas de negócio.',
            'Um tradeoff, pois a mesma decisão melhora a Corretude e degrada a Disponibilidade / Atualidade.',
            'Uma folha-desejo, pois não envolve métricas verificáveis.'
          ],
          correctIndex: 1,
          feedbackCorrect: 'Exato: melhora um atributo e piora outro ao mesmo tempo — tradeoff. E o próprio limite (0,5% vs. 10%) é o ponto de sensibilidade que regula esse equilíbrio.',
          feedbackWrong: 'Olhe para os dois efeitos: mais Corretude e menos Disponibilidade, causados pela mesma decisão. Isso é tradeoff — e o limite numérico é o ponto de sensibilidade.'
        }
      },
      {
        id: 'b11',
        eyebrow: 'Arco 2 · Armadilhas',
        title: 'Os 6 erros fatais em Q7 e Q8',
        kind: 'trap',
        bodyHtml:
          '<p>Direto dos <em>recurring mistakes</em> das Aulas 7, 8 e 9:</p>' +
          '<ol>' +
            '<li><strong>Cache em tarefa que grava dados.</strong> Banco recriado → Cached → tabela vazia com pipeline verde. Cache só em leitura imutável; escrita = ' + C('NO_CACHE') + ' + idempotência.</li>' +
            '<li><strong>Retry em ' + C('QualityError') + '.</strong> Revalidar o mesmo modelo quebrado não conserta o grão. Backoff só para falha transitória; a condição de retry barra o resto.</li>' +
            '<li><strong>Inverter ou pular camadas.</strong> ' + C('etls') + ' importando ' + C('views') + ', ou ' + C('views') + ' lendo ' + C('db_ingestion') + ' direto: acopla tudo e destrói a testabilidade por camada.</li>' +
            '<li><strong>Testes com rede real ou estado compartilhado.</strong> Lentos, frágeis e dependentes da ordem. Use ' + C('FakeClient') + ', ' + C('tmp_path') + ' e ' + C('no_network') + '.</li>' +
            '<li><strong>Mudar o ' + C('assert') + ' até ficar verde — o pecado mortal da Aula 9.</strong> Teste ATAM que falha na primeira rodada é achado arquitetural. Corrija o código ou registre o risco aberto; nunca o critério.</li>' +
            '<li><strong>Folhas-desejo, medidas vagas ou tudo (H,H).</strong> “Sistema robusto” não é cenário; “relatório rápido” não é medida (' + C('&lt; 10 s para 100.000 linhas') + ' é); se tudo é (H,H), nada é prioridade.</li>' +
          '</ol>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'traps',
          figLabel: 'FIG. 09 · ERROS FATAIS',
          caption: 'Cada armadilha com o sintoma que engana e a regra que corrige.',
          keyHint: null
        },
        inlineCheck: null
      },
      {
        id: 'b12',
        eyebrow: 'Arco 2 · Preparação Q8',
        title: 'Manual cirúrgico da Asserção-Razão',
        kind: 'narrative',
        bodyHtml:
          '<p>A <strong>Q8 (Difícil)</strong> usa o formato mais temido do Enade: <strong>Asserção-Razão</strong>. Duas frases ligadas por <strong>PORQUE</strong> e cinco alternativas fixas:</p>' +
          '<ul>' +
            '<li><strong>A</strong> — I e II verdadeiras, e II justifica I.</li>' +
            '<li><strong>B</strong> — I e II verdadeiras, mas II não justifica I.</li>' +
            '<li><strong>C</strong> — I verdadeira, II falsa.</li>' +
            '<li><strong>D</strong> — I falsa, II verdadeira.</li>' +
            '<li><strong>E</strong> — I e II falsas.</li>' +
          '</ul>' +
          '<p><strong>Método em 3 passos — nunca leia tudo de uma vez:</strong></p>' +
          '<ol>' +
            '<li><strong>Tampe o PORQUE e julgue a I sozinha.</strong> Procure palavras extremas (“sempre”, “nunca”, “exclusivamente”, “dispensa”) e inversões sutis (“etls importa views”, “E2E substitui unitário”).</li>' +
            '<li><strong>Julgue a II sozinha.</strong> Se qualquer uma for falsa, A e B caem na hora — crave C, D ou E.</li>' +
            '<li><strong>Só se ambas forem verdadeiras, faça o teste do “por causa disso”:</strong> I acontece <em>por causa de</em> II? A armadilha clássica da B são duas verdades do curso que não se explicam — ' + C('src/') + ' layout de um lado, priorização (H,H) do ATAM do outro. Também é B quando a II inverte causa e efeito.</li>' +
          '</ol>' +
          '<p>O Quiz de Fechamento traz duas Asserção-Razão no nível da Q8 — uma delas feita para quem responde no automático.</p>',
        deepDiveHtml: null,
        stage: {
          id: 'comp-1-4-atam-tracer',
          state: 'ar-guide',
          figLabel: 'FIG. 10 · ÁRVORE DE DECISÃO A–E',
          caption: 'Julgue I, julgue II, e só então pergunte se II justifica I.',
          keyHint: null
        },
        inlineCheck: null
      }
    ],

    quiz: {
      title: 'Quiz de Fechamento · Lição 1.4',
      subtitle: 'Q7 e Q8 no padrão Enade: interpretação de DAG, I-II-III e duas Asserção-Razão calibradas.',
      questions: [
        {
          id: 'q1',
          type: 'mc',
          badge: 'Enade · Q7 · Difícil',
          promptHtml:
            '<p>Considere o DAG de um DataApp analítico com 8 tarefas:</p>' +
            '<ul><li><code>T1 (extract_catalog) → T2 (load_catalog)</code></li>' +
            '<li><code>T3 (fetch_sales_day) → T4 (load_sales_day)</code> — sem dependência com T1 ou T2</li>' +
            '<li><code>T5 (fetch_fx_rates) → T6 (load_fx_rates)</code> — sem dependência com T1–T4</li>' +
            '<li><code>T7 (build_gold_star)</code> depende de <strong>T2</strong>, <strong>T4</strong> e <strong>T6</strong></li>' +
            '<li><code>T8 (publish_marts)</code> depende de <strong>T7</strong></li></ul>' +
            '<p>T1, T3 e T5 fazem chamadas HTTP externas (<code>retries = 3</code>, backoff exponencial); as escritas (T2, T4, T6, T7, T8) são idempotentes e têm <code>cache_policy = NO_CACHE</code>. Numa execução automatizada, a API de câmbio sai do ar de forma permanente e <strong>T5 termina em Failed</strong> após esgotar as tentativas. As demais APIs respondem normalmente. Assinale a alternativa correta.</p>',
          options: [
            { key: 'A', label: 'Ao detectar a falha em T5, o orquestrador interrompe imediatamente T1, T2, T3 e T4 e marca todas as tarefas do fluxo como Failed.', feedback: 'Ramos sem caminho a partir de T5 não são afetados; e quem nem rodou fica NotReady, não Failed.' },
            { key: 'B', label: 'Os ramos T1 → T2 e T3 → T4 podem rodar em paralelo e terminar Completed; T6, T7 e T8 não executam e terminam NotReady, preservando os marts publicados anteriormente e apontando apenas T5 como causa-raiz (Failed).', feedback: 'Correta: paralelismo dos ramos independentes, propagação NotReady e diagnóstico da causa-raiz.' },
            { key: 'C', label: 'Como T2 e T4 concluíram, T7 executa ignorando T6, e T8 publica o dashboard com taxas de câmbio nulas.', feedback: 'T7 exige todos os seus upstreams concluídos; nunca ignora uma dependência que falhou.' },
            { key: 'D', label: 'O DAG é inválido porque T7 recebe três arestas de entrada (T2, T4 e T6), o que caracteriza um ciclo e impede a ordenação topológica.', feedback: 'Várias arestas chegando num nó é fan-in, não ciclo. Ciclo exige um caminho fechado.' },
            { key: 'E', label: 'Se T6 tivesse cache ativado, preencheria a tabela de câmbio mesmo num banco recém-criado e vazio, garantindo que T7 produzisse resultados íntegros.', feedback: 'Armadilha da Aula 8: cache em escrita devolve Cached sem escrever nada — banco vazio.' }
          ],
          correctKey: 'B',
          explanationHtml:
            '<p><strong>Alternativa B.</strong> Três ideias juntas: ramos sem caminho dirigido a partir de T5 (<code>T1 → T2</code>, <code>T3 → T4</code>) seguem e terminam Completed; tudo a jusante de T5 (T6, T7, T8) fica <strong>NotReady</strong>, protegendo a publicação; e o único nó <strong>Failed</strong> é T5, a causa-raiz.</p>'
        },
        {
          id: 'q2',
          type: 'enade-multi',
          badge: 'Enade · Q7 · Difícil · I, II, III',
          promptHtml:
            '<p>A respeito de retries, cache, idempotência e gatilhos em pipelines orquestrados por DAGs, avalie as afirmações.</p>' +
            '<p><strong>I.</strong> Uma tarefa <code>check_quality</code> que detecta quebra de grão na Gold (<code>QualityError</code>) não deve ser submetida a retries automáticos para esse erro, pois repetir a verificação sobre o mesmo dado defeituoso é determinístico e só atrasa a sinalização — diferentemente de falhas transitórias de rede em tarefas de extração.</p>' +
            '<p><strong>II.</strong> Tarefas que apenas baixam arquivos históricos imutáveis são candidatas naturais a <strong>cache</strong> por entradas e código-fonte, ao passo que tarefas que <strong>escrevem</strong> no Data Warehouse não devem ser cacheadas, confiando na <strong>idempotência</strong> para tornar reexecuções seguras.</p>' +
            '<p><strong>III.</strong> Trocar um agendamento <code>cron</code> por um <strong>gatilho orientado a eventos</strong> — disparando assim que um arquivo chega ao Object Storage — reduz a latência e elimina execuções ociosas, mas exige pipeline idempotente caso o sistema de eventos entregue a mesma notificação mais de uma vez.</p>' +
            '<p>É correto o que se afirma em:</p>',
          options: [
            { key: 'A', label: 'I, apenas.', feedback: 'II e III também estão corretas.' },
            { key: 'B', label: 'II, apenas.', feedback: 'I e III também estão corretas.' },
            { key: 'C', label: 'I e III, apenas.', feedback: 'II também está correta: é a lei de ouro cache × idempotência.' },
            { key: 'D', label: 'II e III, apenas.', feedback: 'I também está correta: QualityError não merece retry.' },
            { key: 'E', label: 'I, II e III.', feedback: 'Correta: as três afirmações descrevem a Aula 8 com precisão.' }
          ],
          correctKey: 'E',
          explanationHtml:
            '<ul><li><strong>I — correta.</strong> Falha transitória justifica retry com backoff; erro determinístico de qualidade é recusado pela condição de retry.</li>' +
            '<li><strong>II — correta.</strong> “Cache evita repetir trabalho; idempotência torna inofensivo repetir uma escrita.”</li>' +
            '<li><strong>III — correta.</strong> Benefícios do event-driven (latência, zero execuções vazias) e seu requisito (idempotência frente a entregas duplicadas).</li></ul>'
        },
        {
          id: 'q3',
          type: 'assertion-reason',
          badge: 'Enade · Q8 · Difícil · Asserção-Razão',
          promptHtml: '<p>Avalie as asserções a seguir e a relação proposta entre elas sobre a arquitetura e os testes automatizados de um DataApp.</p>',
          assertion1: 'Organizar um DataApp em uma <strong>arquitetura em camadas</strong> com direção única de dependências (<code>views → processors → etls</code>), empacotado com <code>pyproject.toml</code> em <code>src/</code> layout e configurado por variáveis de ambiente, aumenta significativamente a manutenibilidade e a confiabilidade do produto de dados.',
          assertion2: 'O desacoplamento unidirecional impede que alterações na camada de apresentação (<code>views</code>) quebrem a extração (<code>etls</code>) e permite injetar fontes falsas e ambientes temporários via <code>pytest</code>, viabilizando testes unitários e de integração rápidos, determinísticos e independentes de rede para cada camada isoladamente.',
          a1True: true,
          a2True: true,
          justifies: true,
          correctKey: 'A',
          explanationHtml:
            '<p><strong>Alternativa A.</strong></p>' +
            '<ol><li><strong>I sozinha — verdadeira.</strong> Descreve a arquitetura da Aula 7 (camadas, <code>pyproject.toml</code>, <code>src/</code>, configuração por ambiente) e seu efeito em manutenibilidade e confiabilidade.</li>' +
            '<li><strong>II sozinha — verdadeira.</strong> Isolamento de mudanças e testabilidade por camada, com fontes falsas e <code>tmp_path</code>, sem rede.</li>' +
            '<li><strong>Por causa disso? Sim.</strong> É exatamente o isolamento e a testabilidade descritos em II que produzem a manutenibilidade e a confiabilidade afirmadas em I.</li></ol>'
        },
        {
          id: 'q4',
          type: 'assertion-reason',
          badge: 'Enade · Q8 · Difícil · Anti-automático',
          promptHtml: '<p>Avalie as asserções a seguir e a relação proposta entre elas sobre <strong>pirâmide de testes</strong>, <strong>quality gates</strong> e <strong>ATAM</strong>.</p>',
          assertion1: 'Na estratégia de testes de um DataApp, manter uma base robusta de testes <strong>unitários</strong> (funções puras, em milissegundos) e de <strong>integração</strong> (camadas com banco leve em memória ou temporário), somada a poucos testes ponta a ponta sobre fonte falsa, localiza defeitos com mais precisão e rapidez do que depender exclusivamente de testes ponta a ponta.',
          assertion2: 'Os portões de qualidade (<em>quality gates</em>) executados em produção durante a carga diária substituem a necessidade de testes automatizados no pipeline de CI/CD, visto que qualquer falha em uma asserção de teste deve ser corrigida ajustando-se a asserção até que a suíte fique verde.',
          a1True: true,
          a2True: false,
          justifies: false,
          correctKey: 'C',
          explanationHtml:
            '<p><strong>Alternativa C.</strong></p>' +
            '<ol><li><strong>I sozinha — verdadeira.</strong> É a pirâmide de testes da Aula 9: quanto mais baixo o nível, mais rápido o teste e mais precisa a localização da causa; E2E com fonte falsa complementa o topo.</li>' +
            '<li><strong>II sozinha — falsa, duas vezes.</strong> Quality gates validam <strong>dados em produção</strong> e não substituem os testes de <strong>código</strong> no CI/CD (que, inclusive, testam se os gates funcionam). E ajustar a asserção até o teste passar é o erro mais grave da Aula 9: falha de teste é achado sobre o código, nunca motivo para adulterar o critério.</li>' +
            '<li>Com II falsa, A e B caem sem precisar do teste do “por causa disso”: <strong>C</strong>.</li></ol>'
        },
        {
          id: 'q5',
          type: 'tf',
          badge: 'V ou F · ATAM',
          promptHtml: '<p>Avalie a afirmação como <strong>Verdadeira (V)</strong> ou <strong>Falsa (F)</strong>.</p>',
          statementHtml:
            '<p>“Na aplicação do ATAM a um DataApp, cada folha da Árvore de Utilidade deve descrever uma situação concreta priorizada pelo par (Importância para o negócio, Dificuldade arquitetural), refinada num cenário de seis partes cuja <strong>Medida da resposta</strong> precisa ser objetiva e verificável — como <code>menos de 10 s para 100.000 linhas</code> ou <code>exit code 1 e relatório anterior idêntico byte a byte</code> — para poder ser transformada em asserções de testes automatizados rastreáveis.”</p>',
          falseHighlight: null,
          correctBool: true,
          explanationHtml:
            '<p><strong>Verdadeira.</strong> Resume a Aula 9: folhas são situações testáveis (nunca desejos como “ser rápido” ou “ser robusto”), priorizadas por (Importância, Dificuldade), detalhadas nas 6 partes de Bass, Clements e Kazman — Fonte, Estímulo, Artefato, Ambiente, Resposta e Medida da resposta. É a medida verificável que liga o requisito de negócio aos <code>assert</code>s do <code>pytest</code>, rastreados por marcador de cenário.</p>'
        }
      ]
    },

    revisionSummary: {
      traps: [
        { title: 'Cachear tarefa de escrita', body: 'Num banco recriado, o orquestrador devolve Cached e pula a gravação: tabela vazia, pipeline verde. Cache só em leitura imutável; escrita usa NO_CACHE + idempotência.' },
        { title: 'Retry em QualityError', body: 'Falha determinística de dados não se resolve tentando de novo. A condição de retry recusa a nova tentativa; backoff é para falha transitória de rede.' },
        { title: 'Failed × NotReady', body: 'Failed é a causa-raiz; NotReady é consequência a jusante que nem rodou. Ramos independentes continuam e terminam Completed.' },
        { title: 'Aresta falsa', body: 'Dependência que os dados não exigem mata o paralelismo: ~9 s viram ~40 s sem ganho de segurança.' },
        { title: 'Camadas invertidas ou puladas', body: 'etls nunca importa views; views nunca lê db_ingestion (Bronze) direto.' },
        { title: 'Testes com rede real ou estado compartilhado', body: 'Lentos, frágeis e dependentes da ordem. Use FakeClient, tmp_path e no_network.' },
        { title: 'Adulterar o assert', body: 'Teste derivado de cenário ATAM que falha na primeira rodada é achado arquitetural. Corrija o código ou registre o risco — nunca o critério.' }
      ],
      takeaways: [
        'DAG: dirigido (a ordem importa), acíclico (admite ordenação topológica); tarefas sem caminho entre si rodam em paralelo.',
        'Uma tarefa só começa quando todos os upstreams terminam em Completed ou Cached.',
        'Gatilhos: cron (relógio, UTC, cadência da fonte) vs. evento (menor latência, zero execuções ociosas, exige idempotência).',
        'Medalhão = estado dos dados (Bronze → Silver → Gold); camadas = organização do código (views → processors → etls), em direção única.',
        'Empacotamento: pyproject.toml (PEP 621), src/ layout, package data (.sql), entry point da CLI e config.py por variáveis de ambiente.',
        'Pirâmide: unitário (ms) → integração (banco leve) → contrato (esquema de saída) → E2E com FakeClient → desempenho. AAA + fixture, monkeypatch, parametrize, marker.',
        'ATAM: direcionadores → árvore de utilidade (Importância, Dificuldade) → cenário em 6 partes → casos de teste rastreáveis → risco, não-risco, ponto de sensibilidade, tradeoff.',
        'Asserção-Razão: julgue I sozinha, julgue II sozinha e só então teste se II justifica I.'
      ]
    }
  };

  /* ══════════════════════════════════════════════════════════════════
     STAGE CSS (idempotent, namespaced .c14-*, Companion tokens only)
     ══════════════════════════════════════════════════════════════════ */
  var CSS_C14 = `
.c14-root{--solid:var(--ok-tx,#047857);--shaky:var(--warn-tx,#92400e);--danger-tx:var(--bad-tx,#b84438);container-type:inline-size;font-family:var(--font);color:var(--text);width:100%;max-width:920px;margin:0 auto;display:flex;flex-direction:column;gap:14px;padding:2px 2px 10px;box-sizing:border-box;font-size:13px;line-height:1.5}
.c14-root *,.c14-root *::before,.c14-root *::after{box-sizing:border-box}
.c14-ic{display:inline-block;vertical-align:-3px;flex:none}
.c14-eyebrow{font:700 10.5px/1.2 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--mat)}
.c14-h{font-family:var(--font-display);font-size:19px;line-height:1.22;letter-spacing:-.01em;margin:3px 0 0;color:var(--text);font-weight:600}
.c14-sub{font-family:var(--font-reading);font-size:13.5px;line-height:1.55;color:var(--text-secondary);margin:4px 0 0}
.c14-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
.c14-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px 16px;min-width:0}
.c14-card--soft{background:var(--surface-soft)}
.c14-card--mat{background:var(--mat-soft);border-color:color-mix(in srgb,var(--mat) 35%,var(--border))}
.c14-card--bad{border-color:var(--danger-tx);background:color-mix(in srgb,var(--danger-tx) 7%,var(--surface))}
.c14-card--ok{border-color:color-mix(in srgb,var(--solid) 60%,var(--border));background:color-mix(in srgb,var(--solid) 7%,var(--surface))}
.c14-card--warn{border-color:color-mix(in srgb,var(--shaky) 60%,var(--border));background:color-mix(in srgb,var(--shaky) 8%,var(--surface))}
.c14-kicker{font:700 10px/1.2 var(--font);letter-spacing:.13em;text-transform:uppercase;color:var(--text-muted);margin:0 0 6px;display:flex;align-items:center;gap:6px}
.c14-mono{font-family:var(--font-mono);font-size:12px}
.c14-code{font-family:var(--font-mono);font-size:11.5px;background:var(--surface-soft);border:1px solid var(--border);border-radius:6px;padding:1px 6px;white-space:nowrap;color:var(--text)}
.c14-muted{color:var(--text-muted)}
.c14-sec{color:var(--text-secondary)}
.c14-note{font-family:var(--font-reading);font-size:12.5px;line-height:1.55;color:var(--text-secondary);margin:6px 0 0}
.c14-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.c14-grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.c14-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.c14-split{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:12px;align-items:start}
@container (max-width:620px){.c14-grid2,.c14-split{grid-template-columns:1fr}.c14-grid3{grid-template-columns:1fr}}
.c14-seg{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border:1px solid var(--border);border-radius:10px;background:var(--surface-soft)}
.c14-seg button,.c14-btn{appearance:none;font:600 12px/1.2 var(--font);color:var(--text-secondary);background:transparent;border:1px solid transparent;border-radius:8px;padding:7px 11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .18s cubic-bezier(.4,0,.2,1),color .18s cubic-bezier(.4,0,.2,1),border-color .18s cubic-bezier(.4,0,.2,1),transform .18s cubic-bezier(.4,0,.2,1)}
.c14-seg button:hover{color:var(--text);background:var(--surface)}
.c14-seg button[aria-pressed="true"]{background:var(--mat);color:var(--surface);border-color:var(--mat)}
.c14-btn{border-color:var(--border-strong);background:var(--surface);color:var(--text)}
.c14-btn:hover:not([disabled]){border-color:var(--mat);color:var(--mat);transform:translateY(-1px)}
.c14-btn[aria-pressed="true"]{background:var(--mat);border-color:var(--mat);color:var(--surface)}
.c14-btn--danger{border-color:color-mix(in srgb,var(--danger-tx) 55%,var(--border));color:var(--danger-tx)}
.c14-btn--danger[aria-pressed="true"]{background:var(--danger-tx);border-color:var(--danger-tx);color:var(--surface)}
.c14-btn[disabled]{opacity:.45;cursor:not-allowed}
.c14-btn:focus-visible,.c14-seg button:focus-visible{outline:2px solid var(--mat);outline-offset:2px}
.c14-chip{display:inline-flex;align-items:center;gap:5px;font:600 11px/1.2 var(--font);padding:4px 9px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text-secondary);white-space:nowrap}
.c14-chip--mat{background:var(--mat-soft);color:var(--mat);border-color:color-mix(in srgb,var(--mat) 40%,var(--border))}
.c14-chip--ok{color:var(--solid);border-color:color-mix(in srgb,var(--solid) 55%,var(--border));background:color-mix(in srgb,var(--solid) 9%,var(--surface))}
.c14-chip--warn{color:var(--shaky);border-color:color-mix(in srgb,var(--shaky) 55%,var(--border));background:color-mix(in srgb,var(--shaky) 10%,var(--surface))}
.c14-chip--bad{color:var(--danger-tx);border-color:color-mix(in srgb,var(--danger-tx) 55%,var(--border));background:color-mix(in srgb,var(--danger-tx) 8%,var(--surface))}
.c14-chip--off{opacity:.42}
.c14-chip--nr{color:var(--text-muted);border-style:dashed}
.c14-svg{width:100%;height:auto;display:block;overflow:visible}
.c14-svg text{font-family:var(--font)}
.c14-svg .t{fill:var(--text)} .c14-svg .t2{fill:var(--text-secondary)} .c14-svg .tm{fill:var(--text-muted)} .c14-svg .tmat{fill:var(--mat)} .c14-svg .tbad{fill:var(--danger-tx)} .c14-svg .tok{fill:var(--solid)}
.c14-svg .mono{font-family:var(--font-mono)}
.c14-svg .n{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.5}
.c14-svg .n-soft{fill:var(--surface-soft);stroke:var(--border);stroke-width:1.5}
.c14-svg .n-mat{fill:var(--mat-soft);stroke:var(--mat);stroke-width:1.5}
.c14-svg .n-bad{fill:color-mix(in srgb,var(--danger-tx) 10%,var(--surface));stroke:var(--danger-tx);stroke-width:2}
.c14-svg .n-ok{fill:color-mix(in srgb,var(--solid) 12%,var(--surface));stroke:var(--solid);stroke-width:1.5}
.c14-svg .e{stroke:var(--border-strong);stroke-width:1.6;fill:none}
.c14-svg .e-ok{stroke:var(--solid);stroke-width:2.2;fill:none}
.c14-svg .e-mat{stroke:var(--mat);stroke-width:2.2;fill:none}
.c14-svg .e-bad{stroke:var(--danger-tx);stroke-width:2;fill:none;stroke-dasharray:5 4}
.c14-svg .ah{fill:var(--border-strong)} .c14-svg .ah-bad{fill:var(--danger-tx)} .c14-svg .ah-ok{fill:var(--solid)} .c14-svg .ah-mat{fill:var(--mat)}
/* DAG nodes */
.c14-node rect{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.5;transition:fill .3s cubic-bezier(.4,0,.2,1),stroke .3s cubic-bezier(.4,0,.2,1)}
.c14-node text{fill:var(--text);font-family:var(--font-mono);font-size:9.6px}
.c14-node .dot{fill:var(--border-strong);transition:fill .3s cubic-bezier(.4,0,.2,1)}
.c14-node[data-st="pending"] rect{fill:var(--surface-soft);stroke:var(--border)}
.c14-node[data-st="pending"] text{fill:var(--text-muted)}
.c14-node[data-st="run"] rect{fill:var(--surface);stroke:var(--mat);stroke-width:2.4}
.c14-node[data-st="run"] .dot{fill:var(--mat);animation:c14-pulse 1s cubic-bezier(.4,0,.2,1) infinite}
.c14-node[data-st="done"] rect{fill:color-mix(in srgb,var(--solid) 12%,var(--surface));stroke:var(--solid)}
.c14-node[data-st="done"] .dot{fill:var(--solid)}
.c14-node[data-st="cached"] rect{fill:var(--mat-soft);stroke:var(--mat);stroke-dasharray:6 2}
.c14-node[data-st="cached"] .dot{fill:var(--mat)}
.c14-node[data-st="retry"] rect{fill:color-mix(in srgb,var(--shaky) 14%,var(--surface));stroke:var(--shaky);stroke-width:2}
.c14-node[data-st="retry"] .dot{fill:var(--shaky);animation:c14-pulse 1s cubic-bezier(.4,0,.2,1) infinite}
.c14-node[data-st="failed"] rect{fill:color-mix(in srgb,var(--danger-tx) 13%,var(--surface));stroke:var(--danger-tx);stroke-width:2.2}
.c14-node[data-st="failed"] .dot{fill:var(--danger-tx)}
.c14-node[data-st="notready"] rect{fill:transparent;stroke:var(--text-muted);stroke-dasharray:4 3}
.c14-node[data-st="notready"] text{fill:var(--text-muted)}
.c14-node[data-st="notready"] .dot{fill:transparent;stroke:var(--text-muted);stroke-width:1.2}
.c14-legend{display:flex;flex-wrap:wrap;gap:6px}
.c14-sw{display:inline-block;width:12px;height:12px;border-radius:3px;border:1.5px solid currentColor;vertical-align:-2px;margin-right:5px}
/* gantt */
.c14-gantt .lane{fill:var(--surface-soft)}
.c14-gantt .b-run{fill:var(--mat)}
.c14-gantt .b-cached{fill:var(--mat-soft);stroke:var(--mat);stroke-width:1}
.c14-gantt .b-retry{fill:var(--shaky)}
.c14-gantt .b-fail{stroke:var(--danger-tx);stroke-width:2.4;fill:none;stroke-linecap:round}
.c14-gantt .b-nr{fill:none;stroke:var(--text-muted);stroke-width:1.2;stroke-dasharray:3 2}
.c14-gantt .cursor{stroke:var(--text);stroke-width:1.2;stroke-dasharray:2 2;opacity:.6}
.c14-gantt .tick{font:500 9.5px var(--font-mono);fill:var(--text-muted)}
.c14-gantt .lbl{font:600 9.5px var(--font-mono);fill:var(--text-secondary)}
.c14-clock{font-family:var(--font-display);font-size:28px;line-height:1;color:var(--mat);font-variant-numeric:tabular-nums}
.c14-clock--bad{color:var(--danger-tx)}
.c14-scen{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.c14-scen .c14-btn{justify-content:center;text-align:center;flex-direction:column;gap:3px;padding:8px 6px;line-height:1.25}
.c14-scen .c14-btn small{font:500 10.5px var(--font-mono);color:inherit;opacity:.85}
@container (max-width:620px){.c14-scen{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* timelines (retries / cache) */
.c14-tl{display:flex;align-items:stretch;gap:4px;flex-wrap:wrap;margin-top:6px}
.c14-seg-b{font:600 11px/1.25 var(--font);padding:7px 9px;border-radius:8px;border:1.5px solid var(--border);background:var(--surface);display:inline-flex;align-items:center;gap:6px}
.c14-seg-b--run{border-color:var(--mat);color:var(--mat)}
.c14-seg-b--ok{border-color:var(--solid);color:var(--solid);background:color-mix(in srgb,var(--solid) 9%,var(--surface))}
.c14-seg-b--bad{border-color:var(--danger-tx);color:var(--danger-tx);background:color-mix(in srgb,var(--danger-tx) 8%,var(--surface))}
.c14-seg-b--wait{border-color:var(--shaky);color:var(--shaky);border-style:dashed}
.c14-seg-b--cached{border-color:var(--mat);color:var(--mat);background:var(--mat-soft);border-style:dashed}
.c14-seg-b--block{border-color:var(--text-muted);color:var(--text-secondary);border-style:dashed}
.c14-arrow{color:var(--text-muted);display:inline-flex;align-items:center}
.c14-quote{font-family:var(--font-display);font-size:16px;line-height:1.4;color:var(--text);border-left:3px solid var(--mat);padding:4px 0 4px 12px;margin:0}
/* packaging tree */
.c14-tree{font-family:var(--font-mono);font-size:12px;display:flex;flex-direction:column;gap:1px}
.c14-tree button{appearance:none;display:flex;align-items:center;gap:7px;width:100%;text-align:left;font:500 12px/1.3 var(--font-mono);color:var(--text);background:transparent;border:1px solid transparent;border-radius:7px;padding:5px 8px;cursor:pointer}
.c14-tree button:hover{background:var(--surface-soft)}
.c14-tree button[aria-pressed="true"]{background:var(--mat-soft);border-color:color-mix(in srgb,var(--mat) 40%,var(--border));color:var(--mat)}
.c14-tree .dirn{color:var(--text-secondary);font-weight:600}
/* pyramid */
.c14-pyr .tier{fill:var(--surface-soft);stroke:var(--border-strong);stroke-width:1.5;transition:fill .35s cubic-bezier(.4,0,.2,1),stroke .35s cubic-bezier(.4,0,.2,1)}
.c14-pyr .tier.on{fill:var(--mat);stroke:var(--mat)}
.c14-pyr .tier.on + text,.c14-pyr .tier.on ~ .lab-on{fill:var(--surface)}
.c14-pyr .band{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.5;stroke-dasharray:4 3}
.c14-pyr .band.on{fill:var(--mat);stroke:var(--mat);stroke-dasharray:none}
.c14-pyr .lt{font:700 11px var(--font);fill:var(--text)}
.c14-pyr .ls{font:500 9px var(--font-mono);fill:var(--text-muted)}
.c14-pyr .on-t{fill:var(--surface)}
/* utility tree */
.c14-ut{display:flex;flex-direction:column;gap:8px}
.c14-ut-attr{font:700 10px/1.2 var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--text-muted);margin:4px 0 2px;display:flex;align-items:center;gap:6px}
.c14-leaf{appearance:none;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;text-align:left;font:500 12px/1.3 var(--font);color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:7px 9px;cursor:pointer;transition:border-color .18s cubic-bezier(.4,0,.2,1),transform .18s cubic-bezier(.4,0,.2,1)}
.c14-leaf:hover{border-color:var(--mat);transform:translateY(-1px)}
.c14-leaf[aria-pressed="true"]{border-color:var(--mat);background:var(--mat-soft);box-shadow:inset 3px 0 0 var(--mat)}
.c14-leaf .sid{font:700 11px var(--font-mono);color:var(--mat)}
.c14-leaf .prio{font:600 10px var(--font-mono);color:var(--text-secondary);border:1px solid var(--border-strong);border-radius:999px;padding:2px 7px}
.c14-leaf:focus-visible,.c14-tree button:focus-visible{outline:2px solid var(--mat);outline-offset:2px}
.c14-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
@container (max-width:620px){.c14-six{grid-template-columns:1fr 1fr}}
.c14-six div{border:1px solid var(--border);border-radius:8px;padding:7px 9px;background:var(--surface);min-width:0}
.c14-six b{display:block;font:700 9.5px/1.2 var(--font);letter-spacing:.11em;text-transform:uppercase;color:var(--text-muted);margin-bottom:3px}
.c14-six span{font-size:12px;line-height:1.4;color:var(--text)}
.c14-six .measure{border-color:var(--mat);background:var(--mat-soft);grid-column:span 3}
@container (max-width:620px){.c14-six .measure{grid-column:span 2}}
.c14-six .measure b{color:var(--mat)}
.c14-find{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 10px;align-items:start;margin-top:6px;font-size:12px}
/* flow / ladder */
.c14-flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
@container (max-width:620px){.c14-flow{grid-template-columns:1fr}}
.c14-stage{position:relative;border:1px solid var(--border);border-top:3px solid var(--mat);border-radius:10px;padding:10px;background:var(--surface);animation:c14-rise .55s cubic-bezier(.16,1,.3,1) both}
.c14-stage:nth-child(2){animation-delay:.05s}.c14-stage:nth-child(3){animation-delay:.1s}.c14-stage:nth-child(4){animation-delay:.15s}.c14-stage:nth-child(5){animation-delay:.2s}
.c14-stage-n{font-family:var(--font-display);font-size:22px;line-height:1;color:var(--mat)}
.c14-stage-t{font-weight:700;font-size:12.5px;margin:4px 0}
.c14-ar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
@container (max-width:620px){.c14-ar{grid-template-columns:1fr 1fr}}
.c14-ar div{border:1px solid var(--border);border-radius:10px;padding:9px;text-align:center;background:var(--surface)}
.c14-ar .k{font-family:var(--font-display);font-size:22px;color:var(--mat);display:block}
.c14-ar .vf{font:600 11px var(--font-mono);color:var(--text-secondary)}
.c14-step{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:start}
.c14-step-n{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--mat);color:var(--mat);font-family:var(--font-display);font-size:16px}
@keyframes c14-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes c14-pulse{0%,100%{opacity:1}50%{opacity:.3}}
.c14-fade{animation:c14-rise .45s cubic-bezier(.16,1,.3,1) both}
@media (prefers-reduced-motion:reduce){.c14-root *{animation:none!important;transition:none!important}}
`;

  function ensureCss() {
    if (typeof document === 'undefined' || !document.head) return;
    var el = document.getElementById('m8-comp34-stages-css');
    if (!el) {
      el = document.createElement('style');
      el.id = 'm8-comp34-stages-css';
      document.head.appendChild(el);
    }
    if (el.getAttribute('data-c14') === '1') return;
    el.appendChild(document.createTextNode(CSS_C14));
    el.setAttribute('data-c14', '1');
  }
  ensureCss();

  var ICONS = {
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.01"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    replay: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4v4h4"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    file: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    layers: '<path d="M12 4l9 4.5-9 4.5-9-4.5z"/><path d="M3 13l9 4.5 9-4.5"/>',
    pkg: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    folder: '<path d="M3.5 6.5h6l2 2h9v10h-17z"/>',
    test: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/>',
    tree: '<path d="M12 4v5M12 9H6v4M12 9h6v4M6 13v3M18 13v3M12 9v7"/><circle cx="12" cy="4" r="1.5"/>',
    scale: '<path d="M12 4v16M5 20h14M6 8l-3 6h6zM18 8l-3 6h6zM6 8h12"/>',
    gauge: '<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l4-4"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M9 16a4.5 4.5 0 0 1 6 0"/><path d="M3 3l18 18"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowD: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    cycle: '<path d="M19.5 10A8 8 0 0 0 5 7"/><path d="M4.5 3.5V7.5h4"/><path d="M4.5 14a8 8 0 0 0 14.5 3"/><path d="M19.5 20.5v-4h-4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'
  };
  function ic(name, size) {
    var s = size || 16;
    return '<svg class="c14-ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function head(eyebrow, title, sub) {
    return '<div><div class="c14-eyebrow">' + eyebrow + '</div><h3 class="c14-h">' + title + '</h3>' + (sub ? '<p class="c14-sub">' + sub + '</p>' : '') + '</div>';
  }
  function safeApi(ctx, fn, arg) {
    try { if (ctx && ctx.api && typeof ctx.api[fn] === 'function') ctx.api[fn](arg); } catch (e) { /* noop */ }
  }
  function mountRoot(container) {
    container.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'c14-root';
    container.appendChild(root);
    return root;
  }
  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  var UID = 0;
  function arrowDefs(uid) {
    var m = function (id, cls) { return '<marker id="' + id + '-' + uid + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="' + cls + '" d="M0 0L10 5L0 10z"/></marker>'; };
    return '<defs>' + m('c14ah', 'ah') + m('c14ahb', 'ah-bad') + m('c14aho', 'ah-ok') + m('c14ahm', 'ah-mat') + '</defs>';
  }

  /* ══════════════════════════════════════════════════════════════════
     STAGE 1 · comp-1-4-dag-sim
     ══════════════════════════════════════════════════════════════════ */
  var NW = 132, NH = 26;
  var COLX = [20, 166, 318, 452, 590, 720];
  var ROWY = [24, 72, 118, 164, 210, 256];
  var DATES = ['03-01', '05-01', '07-01', '09-01', '11-07'];
  var NODES = (function () {
    var n = [{ id: 'sets', label: 'extract_sets', x: COLX[0], y: ROWY[0] }, { id: 'products', label: 'extract_products', x: COLX[1], y: ROWY[0] }];
    DATES.forEach(function (d, i) {
      n.push({ id: 'f' + i, label: 'fetch_prices ' + d, x: COLX[0], y: ROWY[i + 1] });
      n.push({ id: 'l' + i, label: 'load_prices ' + d, x: COLX[1], y: ROWY[i + 1] });
    });
    n.push({ id: 'gold', label: 'build_gold', x: COLX[2], y: 140 });
    n.push({ id: 'check', label: 'check_quality', x: COLX[3], y: 140 });
    n.push({ id: 'freeze', label: 'freeze_reports', x: COLX[4], y: 108 });
    n.push({ id: 'export', label: 'export_marts', x: COLX[4], y: 172 });
    n.push({ id: 'write', label: 'write_report', x: COLX[5], y: 140 });
    return n;
  })();
  var NODE_BY = {};
  NODES.forEach(function (n) { NODE_BY[n.id] = n; });
  var EDGES = (function () {
    var e = [['sets', 'products'], ['products', 'gold']];
    for (var i = 0; i < 5; i++) { e.push(['f' + i, 'l' + i]); e.push(['l' + i, 'gold']); }
    e.push(['gold', 'check'], ['check', 'freeze'], ['check', 'export'], ['freeze', 'write'], ['export', 'write']);
    return e;
  })();
  var DOWNSTREAM_OF_F2 = ['l2', 'gold', 'check', 'freeze', 'export', 'write'];

  /* scenario timelines: tl[id] = { segs:[{s,e,st}], fin, at } (time in simulated seconds) */
  function buildScenario(key, falseEdge) {
    var tl = {};
    function S(id, segs, fin) { tl[id] = { segs: segs, fin: fin }; }
    function NR(id, at) { tl[id] = { segs: [], fin: 'notready', at: at }; }
    function run(s, e) { return { s: s, e: e, st: 'run' }; }
    var i, fs, fe;
    var sc = { key: key, falseEdge: !!falseEdge };

    if (key === 'normal' && falseEdge) {
      S('sets', [run(0, 1.5)], 'done'); S('products', [run(1.5, 3.5)], 'done');
      for (i = 0; i < 5; i++) { fs = 3.5 + 6.9 * i; fe = fs + 5.0; S('f' + i, [run(fs, fe)], 'done'); S('l' + i, [run(fe, fe + 0.6)], 'done'); }
      S('gold', [run(36.8, 38.0)], 'done'); S('check', [run(38.0, 38.6)], 'done');
      S('freeze', [run(38.6, 39.2)], 'done'); S('export', [run(38.6, 39.1)], 'done'); S('write', [run(39.2, 39.8)], 'done');
      sc.end = 39.8; sc.clock = '~40 s'; sc.title = 'Aresta falsa';
      sc.note = 'A aresta falsa prende os downloads atrás de <span class="c14-code">extract_products</span> e os enfileira um a um. Mesmo trabalho, nenhuma segurança extra: <strong>~40 s</strong>.';
      sc.seal = '<span class="c14-chip c14-chip--bad">' + ic('alert', 12) + 'paralelismo perdido</span>';
    } else if (key === 'cached') {
      S('sets', [run(0, 1.5)], 'done'); S('products', [run(1.5, 3.0)], 'done');
      for (i = 0; i < 5; i++) { S('f' + i, [{ s: 0, e: 0.15, st: 'cached' }], 'cached'); S('l' + i, [run(0.15 + 0.05 * i, 0.75 + 0.05 * i)], 'done'); }
      S('gold', [run(3.0, 4.0)], 'done'); S('check', [run(4.0, 4.5)], 'done');
      S('freeze', [run(4.5, 5.0)], 'done'); S('export', [run(4.5, 4.9)], 'done'); S('write', [run(5.0, 5.5)], 'done');
      sc.end = 5.5; sc.clock = '~5,5 s'; sc.title = '2ª execução';
      sc.note = '<span class="c14-code">fetch_prices</span> lê arquivos históricos imutáveis: <strong>Cached</strong>, zero download. <span class="c14-code">load</span>, <span class="c14-code">build_gold</span> e <span class="c14-code">write_report</span> são <span class="c14-code">NO_CACHE</span> e idempotentes: reexecutam, substituem o lote e mantêm exatamente 5.951 linhas.';
      sc.seal = '<span class="c14-chip c14-chip--ok">' + ic('check', 12) + '5.951 linhas · nada duplicado</span>';
    } else if (key === 'transient') {
      S('sets', [run(0, 1.0), { s: 1.0, e: 3.0, st: 'retry' }, run(3.0, 4.5)], 'done'); S('products', [run(4.5, 6.5)], 'done');
      for (i = 0; i < 5; i++) { fe = 4.6 + 0.2 * i; S('f' + i, [run(0, fe)], 'done'); S('l' + i, [run(fe, fe + 0.6)], 'done'); }
      S('gold', [run(6.5, 7.7)], 'done'); S('check', [run(7.7, 8.3)], 'done');
      S('freeze', [run(8.3, 8.9)], 'done'); S('export', [run(8.3, 8.8)], 'done'); S('write', [run(8.9, 9.5)], 'done');
      sc.end = 9.5; sc.clock = '~9,5 s'; sc.title = 'Falha transitória';
      sc.note = '<span class="c14-code">extract_sets</span> sofre timeout na 1ª tentativa, espera <strong>2 s em AwaitingRetry</strong> e conclui na 2ª. Retry com backoff é o remédio certo para falha transitória — o DAG inteiro termina verde.';
      sc.seal = '<span class="c14-chip c14-chip--ok">' + ic('check', 12) + 'recuperado no retry</span>';
    } else if (key === 'fail') {
      S('sets', [run(0, 1.5)], 'done'); S('products', [run(1.5, 3.5)], 'done');
      for (i = 0; i < 5; i++) {
        fe = 4.6 + 0.2 * i;
        if (i === 2) {
          S('f2', [run(0, 1), { s: 1, e: 3, st: 'retry' }, run(3, 4), { s: 4, e: 8, st: 'retry' }, run(8, 9), { s: 9, e: 17, st: 'retry' }, run(17, 18)], 'failed');
        } else { S('f' + i, [run(0, fe)], 'done'); S('l' + i, [run(fe, fe + 0.6)], 'done'); }
      }
      DOWNSTREAM_OF_F2.forEach(function (id) { NR(id, 18); });
      sc.end = 18; sc.clock = '~18 s'; sc.title = 'Falha definitiva';
      sc.note = '<span class="c14-code">fetch_prices 07-01</span> esgota os retries (2 s → 4 s → 8 s) e vira <strong>Failed</strong> — a causa-raiz. As 6 tarefas a jusante ficam <strong>NotReady</strong>; catálogo e as outras 4 datas terminam <strong>Completed</strong>.';
      sc.seal = '<span class="c14-chip c14-chip--mat">' + ic('lock', 12) + 'relatório publicado anterior preservado</span>';
    } else if (key === 'quality') {
      S('sets', [run(0, 1.5)], 'done'); S('products', [run(1.5, 3.5)], 'done');
      for (i = 0; i < 5; i++) { fe = 4.6 + 0.2 * i; S('f' + i, [run(0, fe)], 'done'); S('l' + i, [run(fe, fe + 0.6)], 'done'); }
      S('gold', [run(6.0, 7.2)], 'done'); S('check', [run(7.2, 7.8)], 'failed');
      NR('freeze', 7.8); NR('export', 7.8); NR('write', 7.8);
      sc.end = 7.8; sc.clock = '~7,8 s'; sc.title = 'QualityError';
      sc.note = '<span class="c14-code">check_quality</span> levanta <strong>QualityError</strong> (grão quebrado). A condição de retry recusa nova tentativa: <strong>1 tentativa só</strong>. <span class="c14-code">freeze_reports</span>, <span class="c14-code">export_marts</span> e <span class="c14-code">write_report</span> ficam NotReady — nada é publicado.';
      sc.seal = '<span class="c14-chip c14-chip--mat">' + ic('lock', 12) + 'relatório publicado anterior preservado</span>';
    } else {
      S('sets', [run(0, 1.5)], 'done'); S('products', [run(1.5, 3.5)], 'done');
      for (i = 0; i < 5; i++) { fe = 4.6 + 0.2 * i; S('f' + i, [run(0, fe)], 'done'); S('l' + i, [run(fe, fe + 0.6)], 'done'); }
      S('gold', [run(6.0, 7.2)], 'done'); S('check', [run(7.2, 7.8)], 'done');
      S('freeze', [run(7.8, 8.4)], 'done'); S('export', [run(7.8, 8.3)], 'done'); S('write', [run(8.4, 9.0)], 'done');
      sc.end = 9.0; sc.clock = '~9 s'; sc.title = 'Normal paralelo';
      sc.note = '<span class="c14-code">extract_sets</span> e os 5 <span class="c14-code">fetch_prices</span> partem juntos: sem caminho entre eles, o orquestrador roda tudo em paralelo. Só <span class="c14-code">build_gold</span> espera — é o fan-in.';
      sc.seal = '<span class="c14-chip c14-chip--ok">' + ic('check', 12) + '17/17 concluídas</span>';
    }
    sc.tl = tl;
    return sc;
  }
  function stateAt(entry, t) {
    if (!entry) return 'pending';
    if (!entry.segs.length) return t >= entry.at ? entry.fin : 'pending';
    var last = entry.segs[entry.segs.length - 1];
    if (t >= last.e) return entry.fin;
    for (var i = 0; i < entry.segs.length; i++) {
      var sg = entry.segs[i];
      if (t >= sg.s && t < sg.e) return sg.st;
    }
    return 'pending';
  }
  var ST_LABEL = { pending: 'Pending', run: 'Running', done: 'Completed', cached: 'Cached', retry: 'AwaitingRetry', failed: 'Failed', notready: 'NotReady' };

  function edgePath(a, b) {
    var x1 = a.x + NW, y1 = a.y, x2 = b.x, y2 = b.y, dx = (x2 - x1) / 2;
    return 'M' + x1 + ' ' + y1 + ' C ' + (x1 + dx) + ' ' + y1 + ', ' + (x2 - dx) + ' ' + y2 + ', ' + (x2 - 4) + ' ' + y2;
  }
  function dagSvg(sc, t, uid) {
    var out = '<svg class="c14-svg" viewBox="0 0 860 282" role="img" aria-label="DAG de 17 tarefas · ' + esc(sc.title) + '">' + arrowDefs(uid);
    EDGES.forEach(function (e) {
      out += '<path class="e" d="' + edgePath(NODE_BY[e[0]], NODE_BY[e[1]]) + '" marker-end="url(#c14ah-' + uid + ')"/>';
    });
    if (sc.falseEdge) {
      var p = NODE_BY.products, f0 = NODE_BY.f0;
      out += '<path class="e-bad" d="M' + (p.x + 30) + ' ' + (p.y + NH / 2) + ' C ' + (p.x + 30) + ' 52, ' + (f0.x + 100) + ' 44, ' + (f0.x + 100) + ' ' + (f0.y - NH / 2 - 2) + '" marker-end="url(#c14ahb-' + uid + ')"/>';
      for (var i = 0; i < 4; i++) {
        var a = NODE_BY['f' + i], b = NODE_BY['f' + (i + 1)];
        out += '<path class="e-bad" d="M' + a.x + ' ' + (a.y + 6) + ' C ' + (a.x - 16) + ' ' + (a.y + 10) + ', ' + (b.x - 16) + ' ' + (b.y - 10) + ', ' + (b.x - 2) + ' ' + (b.y - 6) + '" marker-end="url(#c14ahb-' + uid + ')"/>';
      }
      out += '<text class="tbad" x="' + (p.x + 40) + '" y="52" font-size="10" font-weight="700">arestas falsas</text>';
    }
    NODES.forEach(function (n) {
      var st = stateAt(sc.tl[n.id], t);
      out += '<g class="c14-node" data-node="' + n.id + '" data-st="' + st + '"><title>' + n.label + ' · ' + ST_LABEL[st] + '</title>' +
        '<rect x="' + n.x + '" y="' + (n.y - NH / 2) + '" width="' + NW + '" height="' + NH + '" rx="7"/>' +
        '<circle class="dot" cx="' + (n.x + 10) + '" cy="' + n.y + '" r="3.6"/>' +
        '<text x="' + (n.x + 19) + '" y="' + (n.y + 3.4) + '">' + n.label + '</text></g>';
    });
    out += '</svg>';
    return out;
  }

  var LANES = [
    { label: 'catálogo', ids: ['sets', 'products'] },
    { label: 'preços 03-01', ids: ['f0', 'l0'] },
    { label: 'preços 05-01', ids: ['f1', 'l1'] },
    { label: 'preços 07-01', ids: ['f2', 'l2'] },
    { label: 'preços 09-01', ids: ['f3', 'l3'] },
    { label: 'preços 11-07', ids: ['f4', 'l4'] },
    { label: 'gold → report', ids: ['gold', 'check', 'freeze', 'write'] },
    { label: 'export_marts', ids: ['export'] }
  ];
  var GX0 = 108, GX1 = 848, GMAX = 40, GK = (GX1 - GX0) / GMAX, LH = 17;
  function ganttSvg(sc, t, uid) {
    var H = LANES.length * LH + 30;
    var out = '<svg class="c14-svg c14-gantt" viewBox="0 0 860 ' + H + '" role="img" aria-label="Linha do tempo de execução">' +
      '<defs><clipPath id="c14clip-' + uid + '"><rect data-clip="1" x="0" y="0" width="' + (GX0 + t * GK).toFixed(1) + '" height="' + H + '"/></clipPath></defs>';
    LANES.forEach(function (ln, li) {
      var y = li * LH + 4;
      out += '<rect class="lane" x="' + GX0 + '" y="' + y + '" width="' + (GX1 - GX0) + '" height="' + (LH - 4) + '" rx="3"/>';
      out += '<text class="lbl" x="' + (GX0 - 8) + '" y="' + (y + 10) + '" text-anchor="end">' + ln.label + '</text>';
    });
    out += '<g clip-path="url(#c14clip-' + uid + ')">';
    LANES.forEach(function (ln, li) {
      var y = li * LH + 6, h = LH - 8;
      ln.ids.forEach(function (id) {
        var en = sc.tl[id];
        if (!en) return;
        en.segs.forEach(function (sg) {
          var cls = sg.st === 'retry' ? 'b-retry' : sg.st === 'cached' ? 'b-cached' : 'b-run';
          var w = Math.max(2, (sg.e - sg.s) * GK);
          out += '<rect class="' + cls + '" x="' + (GX0 + sg.s * GK).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="2"/>';
        });
        if (en.fin === 'failed') {
          var xe = GX0 + en.segs[en.segs.length - 1].e * GK;
          out += '<path class="b-fail" d="M' + (xe + 2) + ' ' + (y - 1) + 'l9 ' + (h + 2) + 'M' + (xe + 11) + ' ' + (y - 1) + 'l-9 ' + (h + 2) + '"/>';
        }
        if (en.fin === 'notready') {
          out += '<rect class="b-nr" x="' + (GX0 + en.at * GK + 2).toFixed(1) + '" y="' + y + '" width="22" height="' + h + '" rx="2"/>';
        }
      });
    });
    out += '</g>';
    var axisY = LANES.length * LH + 16;
    [0, 10, 20, 30, 40].forEach(function (s) {
      out += '<text class="tick" x="' + (GX0 + s * GK) + '" y="' + axisY + '" text-anchor="middle">' + s + ' s</text>';
    });
    out += '<line class="cursor" data-cursor="1" x1="' + (GX0 + t * GK).toFixed(1) + '" x2="' + (GX0 + t * GK).toFixed(1) + '" y1="2" y2="' + (LANES.length * LH + 4) + '"/>';
    out += '</svg>';
    return out;
  }
  function countsFor(sc) {
    var c = { done: 0, cached: 0, failed: 0, notready: 0 };
    NODES.forEach(function (n) { var s = stateAt(sc.tl[n.id], sc.end + 1); if (c[s] !== undefined) c[s]++; });
    return c;
  }
  function legendHtml() {
    var items = [['done', 'Completed', 'var(--solid)'], ['cached', 'Cached', 'var(--mat)'], ['run', 'Running', 'var(--mat)'], ['retry', 'AwaitingRetry', 'var(--shaky)'], ['failed', 'Failed · causa-raiz', 'var(--danger-tx)'], ['notready', 'NotReady · vítima', 'var(--text-muted)']];
    return '<div class="c14-legend">' + items.map(function (it) {
      var dash = it[0] === 'notready' || it[0] === 'cached' ? 'border-style:dashed;' : '';
      return '<span class="c14-chip"><span class="c14-sw" style="color:' + it[2] + ';' + dash + '"></span>' + it[1] + '</span>';
    }).join('') + '</div>';
  }

  /* triggers: 72 h timeline, Fri–Sun */
  var TX0 = 104, TX1 = 848, TK = (TX1 - TX0) / 72;
  function hx(h) { return (TX0 + h * TK).toFixed(1); }
  function triggerLane(kind, y0) {
    var out = '';
    var label = kind === 'cron' ? 'cron 0 6 * * *' : 'evento';
    out += '<text class="t2 mono" x="' + (TX0 - 8) + '" y="' + (y0 + 4) + '" text-anchor="end" font-size="9.5" font-weight="600">' + label + '</text>';
    out += '<line class="e" x1="' + TX0 + '" x2="' + TX1 + '" y1="' + y0 + '" y2="' + y0 + '"/>';
    var arrivals = [[2.283, '02:17'], [8.7, '08:42']];
    arrivals.forEach(function (a) {
      out += '<g><rect class="n-mat" x="' + (hx(a[0]) - 5) + '" y="' + (y0 - 22) + '" width="10" height="12" rx="2"/><text class="tm mono" x="' + hx(a[0]) + '" y="' + (y0 - 26) + '" text-anchor="middle" font-size="8.5">' + a[1] + '</text></g>';
    });
    if (kind === 'cron') {
      [[6, 'proc. 02:17', 'ok'], [30, 'proc. 08:42', 'ok'], [54, 'ociosa', 'idle']].forEach(function (r) {
        var cls = r[2] === 'idle' ? 'n-soft' : 'n-ok';
        out += '<circle class="' + cls + '" cx="' + hx(r[0]) + '" cy="' + y0 + '" r="7"/><text class="' + (r[2] === 'idle' ? 'tm' : 't2') + '" x="' + hx(r[0]) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="9">' + r[1] + '</text>';
      });
      out += '<path class="e-bad" d="M' + hx(2.283) + ' ' + (y0 - 8) + ' Q ' + hx(4.1) + ' ' + (y0 - 24) + ' ' + hx(6) + ' ' + (y0 - 8) + '"/>';
      out += '<text class="tbad" x="' + hx(4.6) + '" y="' + (y0 - 40) + '" text-anchor="start" font-size="9.5" font-weight="700">3h43</text>';
      out += '<path class="e-bad" d="M' + hx(8.7) + ' ' + (y0 - 8) + ' Q ' + hx(19.35) + ' ' + (y0 - 40) + ' ' + hx(30) + ' ' + (y0 - 8) + '"/>';
      out += '<text class="tbad" x="' + hx(19.35) + '" y="' + (y0 - 28) + '" text-anchor="middle" font-size="9.5" font-weight="700">21h18 de espera</text>';
    } else {
      arrivals.forEach(function (a) {
        out += '<circle class="n-ok" cx="' + hx(a[0] + 0.4) + '" cy="' + y0 + '" r="7"/>';
      });
      out += '<text class="tok" x="' + hx(5.5) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="9" font-weight="700">dispara em segundos</text>';
      out += '<text class="tm" x="' + hx(54) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="9">sem arquivo · sem execução</text>';
    }
    return out;
  }
  function triggersSvg(kinds) {
    var H = 30 + kinds.length * 78;
    var out = '<svg class="c14-svg" viewBox="0 0 860 ' + H + '" role="img" aria-label="Linha do tempo de gatilhos, sexta a domingo">';
    ['Sex', 'Sáb', 'Dom'].forEach(function (d, i) {
      out += '<text class="tmat" x="' + hx(i * 24 + 12) + '" y="12" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1">' + d.toUpperCase() + '</text>';
      if (i) out += '<line class="e" stroke-dasharray="3 3" x1="' + hx(i * 24) + '" x2="' + hx(i * 24) + '" y1="4" y2="' + (H - 4) + '"/>';
    });
    kinds.forEach(function (k, i) { out += triggerLane(k, 62 + i * 78); });
    out += '</svg>';
    return out;
  }
  function triggerMetrics(kind) {
    if (kind === 'cron') {
      return '<div class="c14-row"><span class="c14-chip">3 execuções</span><span class="c14-chip c14-chip--warn">1 ociosa (domingo)</span><span class="c14-chip c14-chip--bad">latência máx. 21h18</span><span class="c14-chip">06:00 UTC = 03:00 em SP</span></div>' +
        '<p class="c14-note">E se a fonte atrasar para 06h15, o cron roda cedo demais e pega o dia incompleto.</p>';
    }
    return '<div class="c14-row"><span class="c14-chip">2 execuções</span><span class="c14-chip c14-chip--ok">0 ociosas</span><span class="c14-chip c14-chip--ok">latência ≈ segundos</span><span class="c14-chip c14-chip--warn">exige idempotência</span></div>' +
      '<p class="c14-note">Eventos costumam ser entregues <em>pelo menos uma vez</em>: um aviso duplicado não pode duplicar linhas.</p>';
  }

  function renderWhyDag() {
    var uid = ++UID;
    var topo = '<svg class="c14-svg" viewBox="0 0 280 150" role="img" aria-label="Ordenação topológica">' + arrowDefs(uid) +
      [['A', 30, 34, 'extract'], ['B', 30, 104, 'fetch'], ['C', 112, 104, 'load'], ['D', 190, 69, 'gold'], ['E', 254, 69, 'report']].map(function (n) {
        return '<g><circle class="n-mat" cx="' + n[1] + '" cy="' + n[2] + '" r="17"/><text class="t" x="' + n[1] + '" y="' + (n[2] + 4) + '" text-anchor="middle" font-size="12" font-weight="700">' + n[0] + '</text><text class="tm" x="' + n[1] + '" y="' + (n[2] + 31) + '" text-anchor="middle" font-size="9">' + n[3] + '</text></g>';
      }).join('') +
      '<path class="e-mat" d="M47 38 L171 64" marker-end="url(#c14ahm-' + uid + ')"/><path class="e-mat" d="M47 104 L93 104" marker-end="url(#c14ahm-' + uid + ')"/><path class="e-mat" d="M129 99 L172 76" marker-end="url(#c14ahm-' + uid + ')"/><path class="e-mat" d="M207 69 L235 69" marker-end="url(#c14ahm-' + uid + ')"/></svg>';
    var cyc = '<svg class="c14-svg" viewBox="0 0 280 150" role="img" aria-label="Ciclo rejeitado">' + arrowDefs(uid) +
      [['A', 140, 26], ['B', 214, 112], ['C', 66, 112]].map(function (n) {
        return '<g><circle class="n-bad" cx="' + n[1] + '" cy="' + n[2] + '" r="17"/><text class="tbad" x="' + n[1] + '" y="' + (n[2] + 4) + '" text-anchor="middle" font-size="12" font-weight="700">' + n[0] + '</text></g>';
      }).join('') +
      '<path class="e-bad" d="M154 38 L201 97" marker-end="url(#c14ahb-' + uid + ')"/><path class="e-bad" d="M196 112 L86 112" marker-end="url(#c14ahb-' + uid + ')"/><path class="e-bad" d="M76 97 L126 38" marker-end="url(#c14ahb-' + uid + ')"/>' +
      '<g transform="translate(128 62)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--danger-tx)">' + ICONS.lock + '</g></svg>';
    function bars(parallel) {
      var o = '<svg class="c14-svg" viewBox="0 0 280 92" role="img" aria-label="' + (parallel ? 'Downloads em paralelo' : 'Downloads enfileirados') + '">';
      for (var i = 0; i < 5; i++) {
        var x = parallel ? 10 : 10 + i * 50, w = parallel ? 52 : 46;
        o += '<rect class="' + (parallel ? 'n-ok' : 'n-bad') + '" x="' + x + '" y="' + (8 + i * 14) + '" width="' + w + '" height="10" rx="2"/>';
      }
      o += '<text class="' + (parallel ? 'tok' : 'tbad') + '" x="' + (parallel ? 76 : 272) + '" y="' + (parallel ? 46 : 86) + '" text-anchor="' + (parallel ? 'start' : 'end') + '" font-size="13" font-weight="700">' + (parallel ? '~9 s' : '~40 s') + '</text></svg>';
      return o;
    }
    return head('DAG · Directed Acyclic Graph', 'Ordem, ausência de ciclo e paralelismo', null) +
      '<div class="c14-grid3">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('arrowR', 13) + '1 · Ordem topológica</div>' + topo +
          '<p class="c14-note">A e B não têm caminho entre si: rodam juntos. Uma ordem válida: <span class="c14-code">A·B → C → D → E</span>.</p></div>' +
        '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('cycle', 13) + '2 · Ciclo rejeitado</div>' + cyc +
          '<p class="c14-note">A espera C, C espera B, B espera A: <strong>não existe primeira tarefa</strong>. O orquestrador recusa antes de rodar.</p></div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('clock', 13) + '3 · Aresta falsa (Aula 8)</div>' +
          '<div class="c14-muted" style="font-size:11px">com a aresta falsa</div>' + bars(false) +
          '<div class="c14-muted" style="font-size:11px;margin-top:4px">sem ela · 5 downloads em paralelo</div>' + bars(true) + '</div>' +
      '</div>' +
      '<div class="c14-card c14-card--soft c14-row">' + ic('alert', 15) + '<span style="font-size:12.5px"><strong>Cron</strong> dispara no horário; o <strong>DAG</strong> dispara quando as dependências terminam — e só elas.</span></div>';
  }

  function renderAnatomy() {
    var uid = ++UID;
    var sc = buildScenario('fail');
    var c = countsFor(sc);
    return head('Prefect · DataApp TCGplayer', '17 tarefas, 1 falha definitiva', null) +
      '<div class="c14-card" style="padding:10px">' + dagSvg(sc, sc.end + 1, uid) + '</div>' + legendHtml() +
      '<div class="c14-grid3">' +
        '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('target', 13) + 'Causa-raiz</div><div class="c14-clock c14-clock--bad">' + c.failed + '</div><p class="c14-note"><span class="c14-code">fetch_prices 07-01</span> · Failed. É aqui que o log tem a exceção.</p></div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('lock', 13) + 'Vítimas a jusante</div><div class="c14-clock" style="color:var(--text-muted)">' + c.notready + '</div><p class="c14-note">NotReady: nem rodaram. Nenhum relatório parcial publicado.</p></div>' +
        '<div class="c14-card c14-card--ok"><div class="c14-kicker" style="color:var(--solid)">' + ic('check', 13) + 'Ramos independentes</div><div class="c14-clock" style="color:var(--solid)">' + c.done + '</div><p class="c14-note">Completed: catálogo e as outras 4 datas não dependem de 07-01.</p></div>' +
      '</div>';
  }

  function renderRetriesCache() {
    var arrow = '<span class="c14-arrow">' + ic('arrowR', 14) + '</span>';
    return head('Natureza da falha × natureza da tarefa', 'Quando tentar de novo — e quando reaproveitar', null) +
      '<div class="c14-grid2">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('replay', 13) + 'A · Política de retry</div>' +
          '<div style="font-weight:700;font-size:12.5px">Falha transitória · timeout de rede</div>' +
          '<div class="c14-tl"><span class="c14-seg-b c14-seg-b--bad">' + ic('x', 12) + 'tentativa 1</span>' + arrow + '<span class="c14-seg-b c14-seg-b--wait">' + ic('clock', 12) + '2 s</span>' + arrow + '<span class="c14-seg-b c14-seg-b--ok">' + ic('check', 12) + 'tentativa 2</span></div>' +
          '<p class="c14-note">Se falhar de novo: espera 4 s, depois 8 s (backoff exponencial).</p>' +
          '<div style="font-weight:700;font-size:12.5px;margin-top:12px">Falha determinística · QualityError</div>' +
          '<div class="c14-tl"><span class="c14-seg-b c14-seg-b--bad">' + ic('x', 12) + 'tentativa 1</span>' + arrow + '<span class="c14-seg-b c14-seg-b--block">' + ic('shield', 12) + 'retry_condition: recusa</span>' + arrow + '<span class="c14-seg-b c14-seg-b--bad">Failed imediato</span></div>' +
          '<p class="c14-note">O mesmo dado quebrado dá o mesmo erro. Tentar de novo só atrasa o alarme.</p></div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('db', 13) + 'B · Cache × idempotência</div>' +
          '<div style="font-weight:700;font-size:12.5px"><span class="c14-code">fetch_prices</span> · leitura imutável</div>' +
          '<div class="c14-tl"><span class="c14-seg-b c14-seg-b--ok">1ª: download</span>' + arrow + '<span class="c14-seg-b c14-seg-b--cached">2ª: Cached · 0 rede</span></div>' +
          '<div style="font-weight:700;font-size:12.5px;margin-top:12px"><span class="c14-code">load_prices</span> · escrita · NO_CACHE</div>' +
          '<div class="c14-tl"><span class="c14-seg-b c14-seg-b--ok">1ª: grava lote</span>' + arrow + '<span class="c14-seg-b c14-seg-b--ok">2ª: substitui lote</span>' + arrow + '<span class="c14-seg-b c14-seg-b--run">5.951 linhas</span></div>' +
          '<p class="c14-note">Idempotente: repetir a escrita não muda o resultado.</p></div>' +
      '</div>' +
      '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('alert', 13) + 'Armadilha · cache numa escrita</div>' +
        '<div class="c14-tl"><span class="c14-seg-b c14-seg-b--block">' + ic('db', 12) + 'banco recriado (vazio)</span>' + arrow + '<span class="c14-seg-b c14-seg-b--cached">load_prices: Cached</span>' + arrow + '<span class="c14-seg-b c14-seg-b--bad">0 linhas · pipeline verde</span></div></div>' +
      '<p class="c14-quote">“Cache evita repetir trabalho; idempotência torna inofensivo repetir uma escrita.”</p>';
  }

  function renderTriggers() {
    var fields = [['0', 'minuto'], ['6', 'hora'], ['*', 'dia do mês'], ['*', 'mês'], ['*', 'dia da semana']];
    return head('Gatilhos', 'Mesma chegada irregular, dois disparos', 'Arquivos chegam sexta às 02h17 e às 08h42; nenhum no fim de semana.') +
      '<div class="c14-card" style="padding:10px">' + triggersSvg(['cron', 'event']) + '</div>' +
      '<div class="c14-grid2">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('clock', 13) + 'Cron · relógio</div>' + triggerMetrics('cron') + '</div>' +
        '<div class="c14-card c14-card--ok"><div class="c14-kicker" style="color:var(--solid)">' + ic('bolt', 13) + 'Evento · chegada do arquivo</div>' + triggerMetrics('event') + '</div>' +
      '</div>' +
      '<div class="c14-card c14-card--soft"><div class="c14-kicker">Anatomia de <span class="c14-code">0 6 * * *</span></div><div class="c14-ar">' +
        fields.map(function (f) { return '<div><span class="k">' + f[0] + '</span><span class="vf">' + f[1] + '</span></div>'; }).join('') +
      '</div><p class="c14-note">Sem fuso explícito, o Prefect lê em <strong>UTC</strong>. O deployment guarda gatilho e parâmetros, separado do código.</p></div>';
  }

  function renderLabDag(st) {
    var uid = ++UID;
    var sc = buildScenario(st.scen, st.falseEdge);
    var c = countsFor(sc);
    var scenBtns = [['normal', 'Normal paralelo', '~9 s'], ['cached', '2ª execução', 'Cached + NO_CACHE'], ['transient', 'Falha transitória', 'retry 2 s'], ['fail', 'Falha num ramo', 'Failed + NotReady'], ['quality', 'QualityError', 'sem retry']];
    return '<div class="c14-head">' + head('Laboratório 1', 'Simulador de DAG & falhas', null) +
        '<div class="c14-row"><button type="button" class="c14-btn c14-btn--danger" data-act="false" data-v="1" aria-pressed="' + st.falseEdge + '"' + (st.scen === 'normal' ? '' : ' disabled') + '>' + ic('alert', 14) + 'Aresta falsa</button>' +
        '<button type="button" class="c14-btn" data-act="replay" data-v="1">' + ic('replay', 14) + 'Reproduzir</button></div></div>' +
      '<div class="c14-scen">' + scenBtns.map(function (b, i) {
        return '<button type="button" class="c14-btn" data-act="scen" data-v="' + b[0] + '" aria-pressed="' + (st.scen === b[0]) + '"><span>' + (i + 1) + '. ' + b[1] + '</span><small>' + b[2] + '</small></button>';
      }).join('') + '</div>' +
      '<div class="c14-card" style="padding:10px">' + dagSvg(sc, sc.end + 1, uid) +
        '<div style="margin-top:6px">' + ganttSvg(sc, sc.end, uid) + '</div></div>' +
      '<div class="c14-split" style="grid-template-columns:minmax(0,.55fr) minmax(0,1.45fr)">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('clock', 13) + 'Tempo de execução</div><div class="c14-clock' + (sc.falseEdge ? ' c14-clock--bad' : '') + '" data-clock="1">' + sc.clock + '</div>' +
          '<div class="c14-row" style="margin-top:8px"><span class="c14-chip c14-chip--ok">' + c.done + ' Completed</span>' + (c.cached ? '<span class="c14-chip c14-chip--mat">' + c.cached + ' Cached</span>' : '') + (c.failed ? '<span class="c14-chip c14-chip--bad">' + c.failed + ' Failed</span>' : '') + (c.notready ? '<span class="c14-chip c14-chip--nr">' + c.notready + ' NotReady</span>' : '') + '</div></div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('target', 13) + esc(sc.title) + '</div><p class="c14-note" style="margin:0 0 8px">' + sc.note + '</p>' + sc.seal + '</div>' +
      '</div>' +
      '<div class="c14-card c14-card--soft"><div class="c14-head"><div class="c14-kicker" style="margin:0">' + ic('calendar', 13) + 'O que dispara o pipeline?</div>' +
        '<div class="c14-seg" role="group" aria-label="Gatilho"><button type="button" data-act="trig" data-v="cron" aria-pressed="' + (st.trig === 'cron') + '">' + ic('clock', 14) + 'Cron · 0 6 * * * UTC</button><button type="button" data-act="trig" data-v="event" aria-pressed="' + (st.trig === 'event') + '">' + ic('bolt', 14) + 'Evento · arquivo no bucket</button></div></div>' +
        triggersSvg([st.trig]) + triggerMetrics(st.trig) + '</div>';
  }

  M8.STAGES['comp-1-4-dag-sim'] = function render(container, ctx) {
    ensureCss();
    var state = (ctx && ctx.state) || 'why-dag';
    var st = { scen: 'normal', falseEdge: false, trig: 'cron', seen: {}, done: false };
    var root = mountRoot(container);
    var raf = null;

    function stop() {
      if (raf !== null) {
        try { (window.cancelAnimationFrame || clearTimeout)(raf); } catch (e) { /* noop */ }
        raf = null;
      }
    }
    function apply(sc, t) {
      var nodes = root.querySelectorAll ? root.querySelectorAll('[data-node]') : [];
      for (var i = 0; i < nodes.length; i++) {
        var id = nodes[i].getAttribute('data-node');
        nodes[i].setAttribute('data-st', stateAt(sc.tl[id], t));
      }
      var clip = root.querySelector ? root.querySelector('[data-clip]') : null;
      if (clip) clip.setAttribute('width', (GX0 + Math.min(t, GMAX) * GK).toFixed(1));
      var cur = root.querySelector ? root.querySelector('[data-cursor]') : null;
      if (cur) { var x = (GX0 + Math.min(t, GMAX) * GK).toFixed(1); cur.setAttribute('x1', x); cur.setAttribute('x2', x); }
      var clock = root.querySelector ? root.querySelector('[data-clock]') : null;
      if (clock) clock.textContent = t >= sc.end ? sc.clock : t.toFixed(1).replace('.', ',') + ' s';
    }
    function play() {
      stop();
      var sc = buildScenario(st.scen, st.falseEdge);
      if (reducedMotion() || typeof window.requestAnimationFrame !== 'function') { apply(sc, sc.end + 1); return; }
      var D = Math.min(4200, Math.max(1800, sc.end * 110));
      var t0 = null;
      apply(sc, 0);
      var frame = function (now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / D);
        apply(sc, p >= 1 ? sc.end + 1 : p * sc.end);
        raf = p < 1 ? window.requestAnimationFrame(frame) : null;
      };
      raf = window.requestAnimationFrame(frame);
    }
    function draw() {
      var html;
      UID = 0; /* deterministic SVG ids per render */
      switch (state) {
        case 'anatomy': html = renderAnatomy(); break;
        case 'retries-cache': html = renderRetriesCache(); break;
        case 'triggers': html = renderTriggers(); break;
        case 'lab-dag': html = renderLabDag(st); break;
        default: html = renderWhyDag();
      }
      root.innerHTML = html;
    }
    function onClick(ev) {
      var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!t || !root.contains(t) || t.hasAttribute('disabled')) return;
      var act = t.getAttribute('data-act'), v = t.getAttribute('data-v');
      var animate = false;
      if (act === 'scen') { st.scen = v; if (v !== 'normal') st.falseEdge = false; animate = true; st.seen[v] = true; }
      else if (act === 'false') { st.falseEdge = !st.falseEdge; st.scen = 'normal'; animate = true; st.seen.falseEdge = true; }
      else if (act === 'replay') { animate = true; }
      else if (act === 'trig') { st.trig = v === 'event' ? 'event' : 'cron'; }
      else return;
      stop();
      draw();
      if (animate) play();
      if (!st.done && Object.keys(st.seen).length >= 4) { st.done = true; safeApi(ctx, 'notifyInteractionComplete'); }
      if (act === 'scen' || act === 'false') {
        var sc = buildScenario(st.scen, st.falseEdge);
        safeApi(ctx, 'setStageCaption', sc.title + ' · ' + sc.clock + '. Os nós mudam de estado e a linha do tempo mostra o paralelismo.');
      }
      var again = root.querySelector ? root.querySelector('[data-act="' + act + '"][data-v="' + v + '"]') : null;
      if (again && again.focus) { try { again.focus({ preventScroll: true }); } catch (e) { again.focus(); } }
    }
    root.addEventListener('click', onClick);
    draw();
    return function cleanup() {
      stop();
      root.removeEventListener('click', onClick);
    };
  };

  /* ══════════════════════════════════════════════════════════════════
     STAGE 2 · comp-1-4-atam-tracer
     ══════════════════════════════════════════════════════════════════ */
  function layersSvg() {
    var uid = ++UID;
    var L = [
      ['views/', 'respostas, report.md, marts Parquet', 'consome Gold', 20],
      ['processors/', 'Silver/Gold, cubo, quality gates', 'constrói Gold', 120],
      ['etls/', 'clientes de API, carga idempotente', 'grava Bronze', 220]
    ];
    var out = '<svg class="c14-svg" viewBox="0 0 520 300" role="img" aria-label="Arquitetura em três camadas com dependências de mão única">' + arrowDefs(uid);
    L.forEach(function (l) {
      out += '<rect class="n" x="110" y="' + l[3] + '" width="290" height="60" rx="11"/>' +
        '<text class="t mono" x="126" y="' + (l[3] + 26) + '" font-size="13" font-weight="700">' + l[0] + '</text>' +
        '<text class="t2" x="126" y="' + (l[3] + 44) + '" font-size="10">' + l[1] + '</text>' +
        '<rect class="n-mat" x="304" y="' + (l[3] + 19) + '" width="86" height="22" rx="11"/>' +
        '<text class="tmat" x="347" y="' + (l[3] + 34) + '" text-anchor="middle" font-size="9.5" font-weight="700">' + l[2] + '</text>';
    });
    out += '<path class="e-ok" d="M250 80 L250 116" marker-end="url(#c14aho-' + uid + ')"/><path class="e-ok" d="M250 180 L250 216" marker-end="url(#c14aho-' + uid + ')"/>';
    out += '<text class="tok" x="260" y="102" font-size="10" font-weight="700">importa</text><text class="tok" x="260" y="202" font-size="10" font-weight="700">importa</text>';
    out += '<path class="e-bad" d="M110 250 C 70 250, 70 50, 106 50" marker-end="url(#c14ahb-' + uid + ')"/>';
    out += '<circle class="n-bad" cx="80" cy="150" r="10"/><path d="M75.5 145.5l9 9M84.5 145.5l-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="color:var(--danger-tx)"/>';
    out += '<path class="e-bad" d="M400 52 C 440 52, 440 248, 404 248" marker-end="url(#c14ahb-' + uid + ')"/>';
    out += '<circle class="n-bad" cx="430" cy="150" r="10"/><path d="M425.5 145.5l9 9M434.5 145.5l-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="color:var(--danger-tx)"/>';
    out += '<rect class="n-soft" x="452" y="20" width="60" height="260" rx="10"/>';
    out += '<text class="t mono" x="482" y="140" text-anchor="middle" font-size="10.5" font-weight="700">config</text><text class="tm" x="482" y="156" text-anchor="middle" font-size="9">qualquer</text><text class="tm" x="482" y="168" text-anchor="middle" font-size="9">camada lê</text>';
    out += '</svg>';
    return out;
  }
  function renderLayers() {
    return head('Arquitetura em camadas · Aula 7', 'Imports só descem: views → processors → etls', null) +
      '<div class="c14-split" style="grid-template-columns:minmax(0,1.35fr) minmax(0,.9fr)">' +
        '<div class="c14-card" style="padding:10px">' + layersSvg() + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          '<div class="c14-card c14-card--ok"><div class="c14-kicker" style="color:var(--solid)">' + ic('check', 13) + 'Permitido</div><p class="c14-note" style="margin:0">Cada camada importa só a de baixo. <span class="c14-code">config</span> é lido por todas.</p></div>' +
          '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('x', 13) + 'Proibido · à esquerda</div><p class="c14-note" style="margin:0"><span class="c14-code">etls</span> importar <span class="c14-code">views</span> (ex.: para imprimir um resumo): a doca passa a depender do salão.</p></div>' +
          '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('x', 13) + 'Proibido · à direita</div><p class="c14-note" style="margin:0"><span class="c14-code">views</span> ler <span class="c14-code">db_ingestion</span> direto, pulando a cozinha e seus quality gates.</p></div>' +
        '</div>' +
      '</div>' +
      '<div class="c14-grid2">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('layers', 13) + 'Isolamento de mudanças</div><p class="c14-note" style="margin:0">Novo formato de relatório? Só <span class="c14-code">views/</span> muda. API mudou? Só <span class="c14-code">etls/</span>.</p></div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('test', 13) + 'Testabilidade por camada</div><p class="c14-note" style="margin:0"><span class="c14-code">etls</span> + FakeClient · <span class="c14-code">processors</span> + mini db_ingestion · <span class="c14-code">views</span> + mini Gold. Tudo sem rede.</p></div>' +
      '</div>';
  }

  var PKG = [
    { id: 'root', depth: 0, name: 'tcg-dataapp/', dir: true, role: 'Raiz do repositório', why: 'Separa o que é pacote (src/) do que é verificação (tests/) e configuração de build (pyproject.toml).' },
    { id: 'pyproject', depth: 1, name: 'pyproject.toml', role: 'PEP 621 · certidão de nascimento', why: 'Nome, versão, Python mínimo, dependências de produção (duckdb, py7zr), extra dev com pytest, entry point tcg-dataapp, package data (.sql) e os markers do pytest registrados com --strict-markers.' },
    { id: 'src', depth: 1, name: 'src/', dir: true, role: 'src layout', why: 'Os testes só conseguem importar o pacote instalado: um .sql esquecido ou uma dependência não declarada quebram o teste, em vez de passarem escondidos.' },
    { id: 'pkg', depth: 2, name: 'tcg_dataapp/', dir: true, role: 'O pacote', why: 'Tudo que é instalado com pip mora aqui.' },
    { id: 'config', depth: 3, name: 'config.py', role: 'Settings imutável por variáveis de ambiente', why: 'Caminho do banco, pasta de saída, coleções, retries e mês congelado vêm do ambiente, com padrões seguros. O mesmo pacote roda no laptop, na produção e no teste (apontando para tmp_path).' },
    { id: 'cli', depth: 3, name: 'cli.py', role: 'Entry point da CLI', why: 'Vira o comando tcg-dataapp ao instalar. Devolve exit code 1 quando o pipeline falha — medida usada no cenário S07.' },
    { id: 'pipeline', depth: 3, name: 'pipeline.py', role: 'O fluxo (DAG)', why: 'Declara as tarefas e suas dependências; orquestra etls → processors → views sem conter regra de negócio.' },
    { id: 'etls', depth: 3, name: 'etls/', dir: true, role: 'Camada de ingestão', why: 'Clientes de API e arquivos; carga idempotente em db_ingestion (Bronze). Recebe o cliente por parâmetro, por isso aceita um FakeClient.' },
    { id: 'processors', depth: 3, name: 'processors/', dir: true, role: 'Camada de transformação', why: 'Silver/Gold, dimensões, fato, cubo, relatórios congelados e os quality gates (check_gold).' },
    { id: 'views', depth: 3, name: 'views/', dir: true, role: 'Camada de apresentação', why: 'Respostas das perguntas de negócio, report.md e marts em Parquet. Lê apenas a Gold.' },
    { id: 'sql', depth: 3, name: 'sql/01_dimensions.sql', role: 'Package data', why: 'Lido com importlib.resources: viaja dentro do wheel. Um caminho relativo como ../sql/ quebraria conforme o diretório de execução.' },
    { id: 'tests', depth: 1, name: 'tests/', dir: true, role: 'Suíte isolada, fora de src/', why: 'Testa o pacote como um usuário o instalaria.' },
    { id: 'conftest', depth: 2, name: 'conftest.py', role: 'Fixtures compartilhadas', why: 'tmp_path por teste, FakeClient e a fixture no_network aplicada automaticamente, que faz qualquer tentativa de conexão falhar.' },
    { id: 'tfiles', depth: 2, name: 'test_*.py', role: 'Testes rastreáveis', why: 'Cada teste carrega @pytest.mark.scenario("S04") e afins, ligando o assert ao cenário ATAM de origem.' }
  ];
  function renderPackaging(st) {
    var sel = PKG.filter(function (p) { return p.id === st.pkg; })[0] || PKG[1];
    return head('Empacotamento · tcg-dataapp', 'Raio-X de um pacote reproduzível', null) +
      '<div class="c14-split">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('folder', 13) + 'Estrutura</div><div class="c14-tree">' +
          PKG.map(function (p) {
            return '<button type="button" data-act="pkg" data-v="' + p.id + '" aria-pressed="' + (p.id === sel.id) + '" style="padding-left:' + (8 + p.depth * 16) + 'px">' + ic(p.dir ? 'folder' : 'file', 13) + '<span class="' + (p.dir ? 'dirn' : '') + '">' + esc(p.name) + '</span></button>';
          }).join('') + '</div></div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          '<div class="c14-card c14-card--mat c14-fade"><div class="c14-kicker" style="color:var(--mat)">' + ic('pkg', 13) + esc(sel.role) + '</div><div class="c14-mono" style="font-size:14px;font-weight:600">' + esc(sel.name) + '</div><p class="c14-note">' + esc(sel.why) + '</p></div>' +
          '<div class="c14-card"><div class="c14-kicker">' + ic('question', 13) + '3 decisões que viram prova</div>' +
            '<div class="c14-find"><span class="c14-chip c14-chip--mat">src/</span><span>Testes só passam se o pacote instalado estiver completo.</span>' +
            '<span class="c14-chip c14-chip--mat">.sql</span><span>Package data viaja dentro do pacote.</span>' +
            '<span class="c14-chip c14-chip--mat">env</span><span>Mesmo pacote em laptop, produção e teste.</span></div></div>' +
        '</div>' +
      '</div>';
  }

  function hw(y) { return 18 + (y - 16) * (122 / 210); }
  function tierPoly(y0, y1) {
    var cx = 150;
    return [[cx - hw(y0), y0], [cx + hw(y0), y0], [cx + hw(y1), y1], [cx - hw(y1), y1]].map(function (p) { return p[0].toFixed(1) + ',' + p[1]; }).join(' ');
  }
  function pyramidSvg(on) {
    var tiers = [['e2e', 16, 80, 'E2E', 'décimos de s', 52], ['integ', 84, 150, 'Integração', 'dezenas de ms', 114], ['unit', 154, 226, 'Unitário', 'milissegundos', 188]];
    var out = '<svg class="c14-svg c14-pyr" viewBox="0 0 400 236" role="img" aria-label="Pirâmide de testes' + (on ? ' · destaque ' + on : '') + '">';
    tiers.forEach(function (t) {
      var isOn = on === t[0];
      out += '<polygon class="tier' + (isOn ? ' on' : '') + '" points="' + tierPoly(t[1], t[2]) + '"/>' +
        '<text class="lt' + (isOn ? ' on-t' : '') + '" x="150" y="' + t[5] + '" text-anchor="middle">' + t[3] + '</text>' +
        '<text class="ls' + (isOn ? ' on-t' : '') + '" x="150" y="' + (t[5] + 14) + '" text-anchor="middle">' + t[4] + '</text>';
    });
    [['perf', 16, 80, 'Desempenho', '100k < 10 s'], ['contract', 84, 150, 'Contrato', 'esquema de saída']].forEach(function (b) {
      var isOn = on === b[0];
      out += '<rect class="band' + (isOn ? ' on' : '') + '" x="304" y="' + b[1] + '" width="92" height="' + (b[2] - b[1]) + '" rx="9"/>' +
        '<text class="lt' + (isOn ? ' on-t' : '') + '" x="350" y="' + ((b[1] + b[2]) / 2 - 2) + '" text-anchor="middle" font-size="10.5">' + b[3] + '</text>' +
        '<text class="ls' + (isOn ? ' on-t' : '') + '" x="350" y="' + ((b[1] + b[2]) / 2 + 12) + '" text-anchor="middle">' + b[4] + '</text>';
    });
    out += '<text class="ls" x="350" y="196" text-anchor="middle">muitos, rápidos,</text><text class="ls" x="350" y="208" text-anchor="middle">precisos na base</text>';
    out += '</svg>';
    return out;
  }
  function renderPyramid() {
    var concepts = [['AAA', 'Arrange · Act · Assert: prepara, faz uma ação, verifica.'], ['fixture', 'tmp_path limpo por teste; no_network bloqueia conexões.'], ['FakeClient', 'Fonte falsa em memória: 2 coleções, 4 produtos, 2 datas.'], ['monkeypatch', 'Troca relógio, ambiente e API por versões controladas.'], ['parametrize', 'Mesma lógica sobre uma tabela de entradas.'], ['marker', '@pytest.mark.scenario liga o teste ao cenário ATAM.']];
    return head('Testes automatizados · Aula 9', 'Pirâmide de testes de um DataApp', null) +
      '<div class="c14-split" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)">' +
        '<div class="c14-card" style="padding:10px">' + pyramidSvg(null) + '</div>' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('test', 13) + 'pytest, conceitualmente</div><div class="c14-find">' +
          concepts.map(function (c) { return '<span class="c14-chip c14-chip--mat">' + c[0] + '</span><span>' + c[1] + '</span>'; }).join('') +
        '</div><p class="c14-note"><strong>29 testes</strong> em segundos, determinísticos, sem internet.</p></div>' +
      '</div>' +
      '<div class="c14-grid2">' +
        '<div class="c14-card"><div class="c14-kicker">' + ic('shield', 13) + 'Testes automatizados · CI/CD</div><p class="c14-note" style="margin:0">Validam o <strong>código</strong> no merge request, com dados sintéticos e sem rede. Falhou: bloqueia o merge.</p></div>' +
        '<div class="c14-card c14-card--warn"><div class="c14-kicker" style="color:var(--shaky)">' + ic('db', 13) + 'Quality gate · produção</div><p class="c14-note" style="margin:0">Valida os <strong>dados reais</strong> de cada carga e bloqueia a publicação. Não substitui o CI — e é testado por ele.</p></div>' +
      '</div>';
  }

  function renderAtamIntro() {
    var stages = [
      ['Direcionadores', 'BD1: “um número errado custa mais que um atrasado” → Corretude.'],
      ['Árvore de utilidade', 'Utility → atributo → refinamento → folha (H,H).'],
      ['Cenário em 6 partes', 'Fonte · Estímulo · Artefato · Ambiente · Resposta · Medida.'],
      ['Casos de teste', 'TC04.1, TC04.2 rodados contra o código atual.'],
      ['Achados', 'Risco · Não-risco · Ponto de sensibilidade · Tradeoff.']
    ];
    return head('ATAM · SEI / Carnegie Mellon', 'Do negócio ao assert, com rastreabilidade', null) +
      '<div class="c14-flow">' + stages.map(function (s, i) {
        return '<div class="c14-stage"><div class="c14-stage-n">' + (i + 1) + '</div><div class="c14-stage-t">' + s[0] + '</div><p class="c14-note" style="margin:0">' + s[1] + '</p></div>';
      }).join('') + '</div>' +
      '<div class="c14-card"><div class="c14-kicker">' + ic('target', 13) + 'Exemplo real · S07 · fonte fora do ar</div><div class="c14-six">' +
        sixHtml(LEAVES.S07.six) + '</div></div>' +
      '<div class="c14-grid2">' +
        '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('alert', 13) + 'v0.1.0 · 9/9 testes verdes</div><p class="c14-note" style="margin:0">E três falhas escondidas: preços fora do catálogo perdidos, relatório vazio se marketPrice for renomeado, nenhum aviso de fonte congelada.</p></div>' +
        '<div class="c14-card c14-card--soft"><div class="c14-kicker">' + ic('scale', 13) + 'Priorização</div><p class="c14-note" style="margin:0">(Importância, Dificuldade) em H/M/L. Analise (H,H) e (H,M) primeiro. Se tudo é (H,H), nada é prioridade.</p></div>' +
      '</div>';
  }

  var SIX_LABELS = [['fonte', 'Fonte'], ['estimulo', 'Estímulo'], ['artefato', 'Artefato'], ['ambiente', 'Ambiente'], ['resposta', 'Resposta']];
  function sixHtml(six) {
    return SIX_LABELS.map(function (l) { return '<div><b>' + l[1] + '</b><span>' + esc(six[l[0]]) + '</span></div>'; }).join('') +
      '<div class="measure"><b>Medida da resposta → vira o assert</b><span>' + esc(six.medida) + '</span></div>';
  }
  var LEAVES = {
    S01: {
      attr: 'Corretude', refine: 'Reexecução', title: 'Execução idempotente no mesmo dia', prio: 'H,M',
      six: { fonte: 'Orquestrador (retry ou reexecução manual)', estimulo: 'O pipeline roda duas vezes para a mesma data', artefato: 'load_prices (etls) e db_ingestion', ambiente: 'Operação normal, lote do dia já carregado', resposta: 'O lote é substituído atomicamente, sem duplicar', medida: 'Mesmo total de linhas após a 2ª execução (5.951 = 5.951) e 0 chaves repetidas' },
      tier: 'integ', layer: 'etls', tools: ['tmp_path', 'DuckDB temporário', 'FakeClient'],
      evidence: 'Carregar o mesmo lote duas vezes substitui sem duplicar.',
      find: { nonrisk: 'Substituição atômica do lote comprovada pelo teste de integração.', sens: 'O timestamp do lote fixado ao meio-dia UTC define a identidade do lote — e, com ela, a idempotência.' }
    },
    S03: {
      attr: 'Corretude', refine: 'Integridade referencial', title: 'Preço de produto fora do catálogo', prio: 'H,M',
      six: { fonte: 'tcgcsv.com', estimulo: 'Publica preço de um produto ausente do catálogo', artefato: 'build_gold (processors), JOIN da fato', ambiente: 'Carga diária normal', resposta: 'O preço órfão é detectado e contado, nunca descartado em silêncio', medida: 'Órfãos contados; publicação bloqueada se passarem de 1% das linhas' },
      tier: 'integ', layer: 'processors', tools: ['FakeClient com produto órfão', 'mini db_ingestion'],
      evidence: 'v0.1.0: FAIL — o INNER JOIN descartava o preço sem aviso. Corrigido no código, com gate de 1%.',
      find: { risk: 'INNER JOIN da fato descarta preços sem produto silenciosamente.', sens: 'Limite de 1% de órfãos no quality gate.' }
    },
    S04: {
      attr: 'Corretude', refine: 'Schema drift da fonte', title: 'Fonte renomeia marketPrice', prio: 'H,H',
      six: { fonte: 'tcgcsv.com', estimulo: 'Renomeia o campo marketPrice no arquivo de preços', artefato: 'Parser em etls e check_gold em processors', ambiente: 'Carga diária automática', resposta: 'Para antes de publicar e nomeia a regra violada', medida: 'check_gold falha quando nulos de preço passam de 10%; nada é publicado' },
      tier: 'e2e', layer: 'etls + processors', tools: ['FakeClient com coluna renomeada', '@pytest.mark.scenario("S04")'],
      evidence: 'TC04.1 + TC04.2 · v0.1.0: FAIL 1/2 → v0.3.0: PASS 2/2 (corrigido no código, nunca no assert).',
      find: { risk: 'v0.1.0 publicava relatório vazio — risco fechado com o gate de nulos.', nonrisk: 'TC04.2: ler o JSON por nome torna inofensivo um campo novo na API.', sens: 'Limite de 10% de nulos, calibrado contra o máximo real de 1,7%.', tradeoff: 'Gate mais rígido: mais Corretude, menos Disponibilidade (mais execuções paradas).' }
    },
    S07: {
      attr: 'Confiabilidade', refine: 'Indisponibilidade da fonte', title: 'Fonte fora do ar durante toda a carga', prio: 'H,M',
      six: { fonte: 'tcgcsv.com', estimulo: 'Fica fora do ar durante toda a execução', artefato: 'pipeline.py e cli.py', ambiente: 'Execução diária automática após uma carga bem-sucedida', resposta: 'Falha nomeando a tarefa, pula os dependentes e preserva a publicação', medida: 'exit code 1; 0 linhas novas em db_ingestion; report.md idêntico byte a byte' },
      tier: 'e2e', layer: 'orquestração (pipeline.py · cli.py)', tools: ['FakeClient que sempre falha', 'monkeypatch', 'tmp_path'],
      evidence: 'A medida é verificada literalmente: código de saída, contagem de linhas e comparação byte a byte.',
      find: { nonrisk: 'Dependentes em NotReady preservam a publicação anterior.', sens: 'Número de retries e backoff (config.py) define quanto o pipeline espera antes de falhar.' }
    },
    S12: {
      attr: 'Desempenho', refine: 'Volume', title: '100.000 preços em menos de 10 s', prio: 'M,M',
      six: { fonte: 'Crescimento do catálogo', estimulo: 'Lote sintético de 100.000 preços', artefato: 'processors (construção da Gold)', ambiente: 'Máquina comum de CI', resposta: 'Processa o lote inteiro', medida: 'Menos de 10 s para 100.000 linhas (medido: ~1,3 s)' },
      tier: 'perf', layer: 'processors', tools: ['dados sintéticos', 'marker de cenário'],
      evidence: '~1,3 s para 100.000 preços — folga ampla sobre o orçamento de 10 s.',
      find: { nonrisk: 'Orçamento de tempo atendido com folga.', tradeoff: 'Gold em views: mais Atualidade, mais custo de leitura (Desempenho).' }
    },
    S13: {
      attr: 'Testabilidade', refine: 'Isolamento', title: 'Suíte inteira sem acesso à rede', prio: 'M,L',
      six: { fonte: 'Desenvolvedor ou CI', estimulo: 'Roda a suíte completa numa máquina sem internet', artefato: 'tests/ e fixtures do conftest', ambiente: 'CI no merge request', resposta: 'Todos os testes passam usando só FakeClient e tmp_path', medida: '29 testes em segundos; qualquer tentativa de conexão falha o teste' },
      tier: 'unit', layer: 'todas as camadas', tools: ['no_network (autouse)', 'FakeClient', 'tmp_path'],
      evidence: '29 testes determinísticos, em segundos, sem internet.',
      find: { nonrisk: 'Fonte injetada por parâmetro em cada camada torna a rede dispensável nos testes.' }
    }
  };
  var LEAF_ORDER = ['S01', 'S03', 'S04', 'S07', 'S12', 'S13'];
  var TIER_LABEL = { unit: 'Unitário (base)', integ: 'Integração', e2e: 'Ponta a ponta', perf: 'Desempenho', contract: 'Contrato' };

  function renderLabAtam(st) {
    var lf = LEAVES[st.leaf] || LEAVES.S04;
    var attrs = [];
    LEAF_ORDER.forEach(function (k) { if (attrs.indexOf(LEAVES[k].attr) < 0) attrs.push(LEAVES[k].attr); });
    var tree = '<div class="c14-ut"><div class="c14-kicker">' + ic('tree', 13) + 'Utility · tcg-dataapp</div>' + attrs.map(function (a) {
      return '<div><div class="c14-ut-attr">' + a + '</div>' + LEAF_ORDER.filter(function (k) { return LEAVES[k].attr === a; }).map(function (k) {
        return '<button type="button" class="c14-leaf" data-act="leaf" data-v="' + k + '" aria-pressed="' + (k === st.leaf) + '" style="margin-top:4px"><span class="sid">' + k + '</span><span>' + esc(LEAVES[k].title) + '</span><span class="prio">(' + LEAVES[k].prio + ')</span></button>';
      }).join('') + '</div>';
    }).join('') + '</div>';
    var F = [['risk', 'Risco', 'bad'], ['nonrisk', 'Não-risco', 'ok'], ['sens', 'Ponto de sensibilidade', 'warn'], ['tradeoff', 'Tradeoff', 'mat']];
    var card = '<div class="c14-card c14-fade">' +
      '<div class="c14-row" style="justify-content:space-between"><div><span class="c14-code">' + st.leaf + '</span> <strong>' + esc(lf.title) + '</strong></div><span class="c14-chip">' + lf.attr + ' › ' + esc(lf.refine) + ' · (' + lf.prio + ')</span></div>' +
      '<div class="c14-kicker" style="margin-top:12px">' + ic('target', 13) + 'Cenário em 6 partes</div><div class="c14-six">' + sixHtml(lf.six) + '</div>' +
      '<div class="c14-split" style="grid-template-columns:minmax(0,.9fr) minmax(0,1fr);margin-top:12px">' +
        '<div>' + pyramidSvg(lf.tier) + '</div>' +
        '<div><div class="c14-kicker">' + ic('test', 13) + 'Onde o teste mora</div>' +
          '<div class="c14-find"><span class="c14-muted">nível</span><span><strong>' + TIER_LABEL[lf.tier] + '</strong></span>' +
          '<span class="c14-muted">camada</span><span><span class="c14-code">' + esc(lf.layer) + '</span></span>' +
          '<span class="c14-muted">pytest</span><span class="c14-row" style="gap:4px">' + lf.tools.map(function (t) { return '<span class="c14-chip c14-chip--mat">' + esc(t) + '</span>'; }).join('') + '</span></div>' +
          '<div class="c14-kicker" style="margin-top:10px">' + ic('check', 13) + 'Evidência</div><p class="c14-note" style="margin:0">' + esc(lf.evidence) + '</p></div>' +
      '</div>' +
      '<div class="c14-kicker" style="margin-top:12px">' + ic('scale', 13) + 'Classificação ATAM</div>' +
      '<div class="c14-row">' + F.map(function (f) { return '<span class="c14-chip c14-chip--' + f[2] + (lf.find[f[0]] ? '' : ' c14-chip--off') + '">' + f[1] + '</span>'; }).join('') + '</div>' +
      '<div class="c14-find">' + F.filter(function (f) { return lf.find[f[0]]; }).map(function (f) { return '<span class="c14-chip c14-chip--' + f[2] + '">' + f[1] + '</span><span>' + esc(lf.find[f[0]]) + '</span>'; }).join('') + '</div>' +
      '</div>';
    return head('Laboratório 2', 'Rastreador ATAM → pirâmide de testes', null) +
      '<div class="c14-split" style="grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr)">' + '<div class="c14-card">' + tree + '</div>' + card + '</div>';
  }

  function renderTraps() {
    var traps = [
      ['db', 'Cache em escrita', 'Banco recriado → Cached → tabela vazia, pipeline verde.', 'Cache só em leitura imutável; escrita = NO_CACHE + idempotência.'],
      ['replay', 'Retry em QualityError', 'Três tentativas sobre o mesmo grão quebrado.', 'retry_condition recusa; backoff só para rede.'],
      ['layers', 'Camadas invertidas', 'etls importa views; views lê db_ingestion.', 'Imports só descem: views → processors → etls.'],
      ['wifi', 'Rede real nos testes', 'Suíte lenta, frágil e dependente da ordem.', 'FakeClient, tmp_path e no_network.'],
      ['edit', 'Mudar o assert', 'Teste ATAM falhou? “Ajusta o esperado.”', 'Falha é achado: corrija o código ou registre o risco.'],
      ['tree', 'Folhas-desejo', '“Sistema robusto”, “relatório rápido”, tudo (H,H).', 'Medida verificável: < 10 s para 100.000 linhas.']
    ];
    return head('Armadilhas · Q7 e Q8', 'Seis erros fatais das Aulas 7, 8 e 9', null) +
      '<div class="c14-grid3">' + traps.map(function (t, n) {
        return '<div class="c14-card c14-fade" style="animation-delay:' + (n * 0.05) + 's"><div class="c14-row" style="font-weight:700;color:var(--danger-tx)">' + ic(t[0], 15) + (n + 1) + '. ' + t[1] + '</div>' +
          '<div class="c14-row" style="margin-top:8px;align-items:flex-start;flex-wrap:nowrap"><span style="color:var(--danger-tx)">' + ic('x', 14) + '</span><span class="c14-sec" style="font-size:12px">' + esc(t[2]) + '</span></div>' +
          '<div class="c14-row" style="margin-top:6px;align-items:flex-start;flex-wrap:nowrap"><span style="color:var(--solid)">' + ic('check', 14) + '</span><span style="font-size:12px">' + esc(t[3]) + '</span></div></div>';
      }).join('') + '</div>';
  }

  function renderArGuide() {
    var alts = [['A', 'V · V', 'II justifica I'], ['B', 'V · V', 'II não justifica'], ['C', 'V · F', ''], ['D', 'F · V', ''], ['E', 'F · F', '']];
    return head('Asserção-Razão · Q8', 'Julgue separado, conecte por último', null) +
      '<div class="c14-card"><div style="display:flex;flex-direction:column;gap:12px">' +
        '<div class="c14-step"><div class="c14-step-n">1</div><div><strong>Tampe o PORQUE. A asserção I é verdadeira sozinha?</strong><p class="c14-note" style="margin:2px 0 0">Caça a “sempre”, “nunca”, “exclusivamente”, “dispensa”, “substitui”.</p></div></div>' +
        '<div class="c14-step"><div class="c14-step-n">2</div><div><strong>A asserção II é verdadeira sozinha?</strong><p class="c14-note" style="margin:2px 0 0">Alguma falsa? A e B caem na hora: escolha entre C, D e E.</p></div></div>' +
        '<div class="c14-step"><div class="c14-step-n">3</div><div><strong>Ambas verdadeiras? I acontece <em>por causa de</em> II?</strong><p class="c14-note" style="margin:2px 0 0">Sim → A. Não (verdades soltas, ou causa invertida) → B.</p></div></div>' +
      '</div></div>' +
      '<div class="c14-ar">' + alts.map(function (a) {
        return '<div><span class="k">' + a[0] + '</span><span class="vf">I · II = ' + a[1] + '</span>' + (a[2] ? '<div class="c14-muted" style="font-size:11px;margin-top:3px">' + a[2] + '</div>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="c14-grid2">' +
        '<div class="c14-card c14-card--warn"><div class="c14-kicker" style="color:var(--shaky)">' + ic('alert', 13) + 'Armadilha da B</div><p class="c14-note" style="margin:0">I sobre <span class="c14-code">src/</span> layout, II sobre priorização (H,H) no ATAM: as duas são verdade e nenhuma explica a outra.</p></div>' +
        '<div class="c14-card c14-card--bad"><div class="c14-kicker" style="color:var(--danger-tx)">' + ic('alert', 13) + 'Armadilha do automático</div><p class="c14-note" style="margin:0">I impecável, II com “quality gate substitui o CI” ou “ajuste o assert”: II é falsa, então é C — sem nem chegar ao passo 3.</p></div>' +
      '</div>';
  }

  M8.STAGES['comp-1-4-atam-tracer'] = function render(container, ctx) {
    ensureCss();
    var state = (ctx && ctx.state) || 'layers';
    var st = { leaf: 'S04', pkg: 'pyproject', seen: {}, done: false };
    var root = mountRoot(container);

    function draw() {
      var html;
      UID = 0; /* deterministic SVG ids per render */
      switch (state) {
        case 'packaging': html = renderPackaging(st); break;
        case 'pyramid': html = renderPyramid(); break;
        case 'atam-intro': html = renderAtamIntro(); break;
        case 'lab-atam': html = renderLabAtam(st); break;
        case 'traps': html = renderTraps(); break;
        case 'ar-guide': html = renderArGuide(); break;
        default: html = renderLayers();
      }
      root.innerHTML = html;
    }
    function onClick(ev) {
      var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!t || !root.contains(t)) return;
      var act = t.getAttribute('data-act'), v = t.getAttribute('data-v');
      if (act === 'leaf' && LEAVES[v]) {
        st.leaf = v; st.seen[v] = true;
        if (!st.done && Object.keys(st.seen).length >= 3) { st.done = true; safeApi(ctx, 'notifyInteractionComplete'); }
        safeApi(ctx, 'setStageCaption', v + ' · ' + LEAVES[v].title + ' → ' + TIER_LABEL[LEAVES[v].tier] + '.');
      } else if (act === 'pkg') {
        st.pkg = v;
      } else return;
      draw();
      var again = root.querySelector ? root.querySelector('[data-act="' + act + '"][data-v="' + v + '"]') : null;
      if (again && again.focus) { try { again.focus({ preventScroll: true }); } catch (e) { again.focus(); } }
    }
    root.addEventListener('click', onClick);
    draw();
    return function cleanup() { root.removeEventListener('click', onClick); };
  };
})();
