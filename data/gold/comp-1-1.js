/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.1 (Gold Standard)
   Organização Data-Driven, Ciclo de Vida & OLTP vs. OLAP
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['comp-1-1'] = {
  id: 'comp-1-1',
  axis: 'comp',
  axisLabel: 'Computação',
  code: '1.1',
  title: 'Organização Data-Driven, Ciclo de Vida & OLTP vs. OLAP',
  nextUrl: 'study.html?id=comp-1-2',
  nextLabel: 'Lição 1.2 · ETL, Formatos & Medalhão',

  terms: {
    lgpd: {
      pt: 'LGPD',
      en: 'Lei Geral de Proteção de Dados',
      def: 'Lei brasileira (13.709/2018) que regula coleta, uso, retenção e eliminação de dados pessoais, exigindo finalidade explícita, base legal e princípio da necessidade.',
    },
    pii: {
      pt: 'Dados Pessoais Identificáveis (PII)',
      en: 'Personally Identifiable Information',
      def: 'Qualquer dado que identifica direta ou indiretamente uma pessoa natural, como CPF, e-mail, telefone ou endereço residencial.',
    },
    sla: {
      pt: 'Acordo de Nível de Serviço (SLA)',
      en: 'Service Level Agreement',
      def: 'Compromisso formal de prazo ou qualidade de entrega combinado com o cliente ou parceiro, como entregar um pedido em até 5 dias úteis.',
    },
    hippo: {
      pt: 'HiPPO',
      en: 'Highest Paid Person’s Opinion',
      def: 'Decisão tomada pela opinião ou hierarquia da pessoa mais bem paga da sala, ignorando evidências ou usando gráficos apenas para confirmar o que já foi escolhido.',
    },
    ddo: {
      pt: 'Organização Orientada a Dados',
      en: 'Data-Driven Organization',
      def: 'Organização em que decisões recorrentes (estratégicas, táticas e operacionais) são sistematicamente guiadas por evidências extraídas de dados confiáveis.',
    },
    owner: {
      pt: 'Dono do Dado',
      en: 'Data Owner',
      def: 'Executivo ou gestor de negócio responsável por um domínio de dados: define finalidade, regras de uso, prazos de retenção e quem pode acessar as informações.',
    },
    steward: {
      pt: 'Guardião do Dado',
      en: 'Data Steward',
      def: 'Responsável operacional pela qualidade, padronização, glossário e documentação das regras de negócio de um domínio de dados no dia a dia.',
    },
    custodian: {
      pt: 'Custodiante do Dado',
      en: 'Data Custodian',
      def: 'Papel técnico que opera a infraestrutura onde os dados vivem: servidores, bancos, backups, criptografia e aplicação prática das permissões de acesso.',
    },
    kpi: {
      pt: 'Indicador-Chave de Desempenho (KPI)',
      en: 'Key Performance Indicator',
      def: 'Métrica verificável ligada diretamente a um objetivo de negócio, obrigatoriamente especificada com fórmula explícita, unidade de medida e periodicidade.',
    },
    output: {
      pt: 'Entrega Técnica (Output)',
      en: 'Output',
      def: 'Medida de atividade ou volume produzido pela equipe (como número de tabelas carregadas ou gráficos publicados), sem provar impacto real no negócio.',
    },
    outcome: {
      pt: 'Resultado de Negócio (Outcome)',
      en: 'Outcome',
      def: 'Mudança mensurável no comportamento ou desempenho do negócio gerada por uma decisão, como reduzir atrasos de entrega ou elevar a nota dos clientes.',
    },
    grao: {
      pt: 'Grão (Granularidade)',
      en: 'Grain / Granularity',
      def: 'Definição exata, em uma única frase, do que cada linha de uma tabela representa (por exemplo, 1 linha por pedido entregue).',
    },
    join: {
      pt: 'Junção de Tabelas (JOIN)',
      en: 'SQL JOIN',
      def: 'Operação que combina linhas de duas tabelas por uma chave comum; se a relação for de 1 para muitos (como 1 pedido para vários itens), ela multiplica o número de linhas.',
    },
    invariante: {
      pt: 'Invariante',
      en: 'Invariant',
      def: 'Regra lógica que deve ser verdadeira em qualquer registro válido (como data de entrega nunca anterior à compra) e que orienta testes automáticos de qualidade.',
    },
    rmodp: {
      pt: 'RM-ODP',
      en: 'Reference Model of Open Distributed Processing',
      def: 'Padrão internacional (ISO/IEC 10746) que separa o projeto de sistemas em 5 pontos de vista: Empresarial, Informacional, Computacional, Engenharia e Tecnologia.',
    },
    dlm: {
      pt: 'Ciclo de Vida dos Dados (DLM)',
      en: 'Data Lifecycle Management',
      def: 'Gestão completa do dado como ativo, atravessando 6 fases sob governança: coleta, armazenamento, processamento, uso, arquivamento e descarte.',
    },
    ttl: {
      pt: 'Tempo de Vida (TTL)',
      en: 'Time to Live',
      def: 'Regra automática que define por quanto tempo um dado permanece em uma camada antes de expirar, ser arquivado ou descartado, dependendo da janela e do relógio escolhido.',
    },
    discovery: {
      pt: 'Descoberta de Dados',
      en: 'Data Discovery',
      def: 'Processo sistemático de localizar fontes, verificar cobertura, testar o grão, perfilar nulos e anomalias e registrar achados antes de construir painéis ou modelos.',
    },
    oltp: {
      pt: 'OLTP',
      en: 'Online Transaction Processing',
      def: 'Banco operacional voltado ao dia a dia do negócio (checkout, caixa, aplicativo), otimizado para muitas transações curtas, simultâneas, normalizadas e orientadas a linhas.',
    },
    olap: {
      pt: 'OLAP',
      en: 'Online Analytical Processing',
      def: 'Ambiente analítico voltado à tomada de decisão, otimizado para leituras complexas, agregações e varreduras sobre grandes volumes históricos, geralmente em formato colunar.',
    },
    fn3: {
      pt: 'Terceira Forma Normal (3FN)',
      en: 'Third Normal Form (3NF)',
      def: 'Nível de normalização relacional que elimina redundâncias e dependências indiretas entre atributos, protegendo a integridade em atualizações frequentes no OLTP.',
    },
    acid: {
      pt: 'Propriedades ACID',
      en: 'Atomicity, Consistency, Isolation, Durability',
      def: 'Conjunto de garantias transacionais que assegura operações completas, consistentes, isoladas entre usuários simultâneos e preservadas mesmo em caso de falha.',
    },
    batch: {
      pt: 'Carga em Lote (Batch)',
      en: 'Batch Processing',
      def: 'Modo de processamento que acumula e carrega blocos de registros em janelas periódicas (por hora ou por dia), típico da atualização de ambientes OLAP.',
    },
    dw: {
      pt: 'Data Warehouse (DW)',
      en: 'Enterprise Data Warehouse',
      def: 'Repositório analítico corporativo que, segundo William Inmon, é orientado a assunto, integrado, variante no tempo e não volátil, servindo como base única para decisões.',
    },
    mart: {
      pt: 'Data Mart',
      en: 'Data Mart',
      def: 'Recorte analítico focado em um departamento ou processo específico (como Logística, Comercial ou Financeiro), estruturado para respostas rápidas na linguagem daquela equipe.',
    },
    conf: {
      pt: 'Dimensões Conformadas',
      en: 'Conformed Dimensions',
      def: 'Tabelas de dimensão padronizadas (como tempo, cliente ou vendedor) com as mesmas chaves e significados compartilhadas por vários Data Marts, evitando métricas conflitantes.',
    },
    silo: {
      pt: 'Silo de Dados',
      en: 'Data Silo',
      def: 'Base isolada mantida por um departamento com filtros e definições próprias sem integração corporativa, produzindo números contraditórios entre áreas.',
    },
    bi: {
      pt: 'Inteligência de Negócios (BI)',
      en: 'Business Intelligence',
      def: 'Conjunto de painéis, relatórios e consultas analíticas usadas por gestores para acompanhar indicadores e embasar decisões.',
    },
    erp: {
      pt: 'Sistema de Gestão Integrada (ERP)',
      en: 'Enterprise Resource Planning',
      def: 'Sistema operacional corporativo que registra rotinas transacionais da empresa, como estoque, faturamento, compras e finanças.',
    },
  },

  steps: [
    /* ════════════════════════════════════════════════════════════════
       ARCO 1 · DA DECISÃO AO DADO
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a1-abertura',
      kind: 'editorial',
      arc: 'Arco 1 · Da Decisão ao Dado',
      arcBanner: 'Arco 1 · Da Decisão ao Dado',
      title: 'A queda na nota do Velo',
      heading: 'Antes de abrir o banco, qual decisão está na mesa?',
      prose: [
        'Imagine que você entrou hoje no time de dados do <b>Velo</b>, um marketplace brasileiro que conecta <b>3.095 vendedores</b> a compradores no país inteiro e soma <b>99.433 pedidos</b> no histórico recente.',
        'Logo na segunda-feira de manhã, a diretora de operações chama você para uma conversa urgente. Nas últimas seis semanas, a nota média de avaliação dos clientes caiu de <b>4,6 para 3,8</b>, e a maioria das reclamações aponta o mesmo sintoma: pacotes chegando depois do {{sla|SLA}} prometido no carrinho.',
        'A engenharia libera o seu acesso ao banco de dados da empresa, que tem <b>120 colunas</b> espalhadas por 9 tabelas. O impulso mais comum nessa hora é sair rodando consultas em tudo, contar linhas e montar vinte gráficos para mostrar serviço. Repare no problema que aparece quando fazemos isso: você passa a semana inteira descrevendo o banco, mas chega na segunda-feira seguinte sem saber qual ação a diretora deve tomar.',
      ],
      visualTitle: 'Sinais reais da semana no Velo',
      visualBadge: 'Nota 4,6 -> 3,8',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box bad">
            <span class="v-k">Pedido #84920 · Nota 1/5</span>
            <span class="v-t">14 dias após o prazo</span>
            <span class="v-p">“Comprei um fone para presente e o pacote só chegou duas semanas depois da data combinada.”</span>
          </div>
          <div class="v-box warn">
            <span class="v-k">Pedido #85104 · Nota 2/5</span>
            <span class="v-t">8 dias após o prazo</span>
            <span class="v-p">“O rastreio ficou parado no galpão do vendedor sem nenhuma atualização por dias.”</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Panorama · 6 semanas</span>
            <span class="v-t">99.433 pedidos · 3.095 lojas</span>
            <span class="v-p">Queda contínua na satisfação do marketplace. A diretoria precisa agir ainda esta semana.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-inversao',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Inverter a ordem: da pergunta para a coluna',
      prose: [
        'Para sair da armadilha das 120 colunas, precisamos inverter o ponto de partida. Uma coluna não é útil ou inútil por natureza; ela ganha relevância apenas quando responde a uma decisão concreta do negócio.',
        'Teste isso no painel ao lado alternando a pergunta da diretoria do Velo. Repare como, no mesmo banco de dados, apenas <b>4 colunas</b> acendem por vez enquanto as outras 116 ficam em segundo plano.',
        'Antes de escrever uma única linha de código, uma equipe madura responde a quatro perguntas humanas simples: <b>quem</b> toma a decisão, <b>qual</b> escolha está em jogo e com qual frequência, <b>qual processo</b> real gera esses registros e <b>quais regras</b> não podem ser quebradas, como respeitar a {{lgpd|LGPD}} evitando expor {{pii|dados pessoais}} de compradores sem necessidade.',
      ],
      caderno: 'A ordem correta vai da <b>decisão para o dado</b>, nunca do banco para a pergunta. Antes de abrir tabelas, responda às 4 perguntas humanas: <b>quem decide</b>, <b>qual decisão e frequência</b>, <b>qual processo gera os fatos</b> e <b>quais restrições legais ({{lgpd|LGPD}}) e de acesso</b> existem.',
      visualTitle: 'Mesmo banco (120 colunas), perguntas diferentes',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        const scenarios = [
          {
            id: 'atraso',
            label: 'Atraso por vendedor',
            q: 'Quais vendedores estão estourando o {{sla|SLA}} de entrega toda semana?',
            cols: ['order_id', 'seller_id', 'delivered_at', 'estimated_at'],
            why: 'Com apenas 4 colunas você calcula o atraso por loja. Colunas como peso do produto ou meio de pagamento viram ruído para esta decisão.',
            who: 'Diretora de Operações · revisão semanal',
          },
          {
            id: 'margem',
            label: 'Margem por categoria',
            q: 'Quais categorias têm o frete comendo a maior fatia do valor pago?',
            cols: ['order_id', 'product_category', 'price', 'freight_value'],
            why: 'Agora a data de entrega deixa de ser prioridade e entram preço, frete e categoria. O mesmo banco responde a outra pergunta acendendo outro conjunto mínimo.',
            who: 'Gerência Comercial · revisão mensal',
          },
          {
            id: 'devolucao',
            label: 'Cancelamento por estado',
            q: 'Em quais estados a taxa de pedidos cancelados cresceu após a compra?',
            cols: ['order_id', 'customer_state', 'order_status', 'purchased_at'],
            why: 'Note o cuidado com a {{lgpd|LGPD}}: usamos apenas a UF (customer_state) e descartamos CPF, nome e rua do comprador, pois não servem à decisão.',
            who: 'Time de Experiência · revisão quinzenal',
          },
        ];
        const allCols = [
          'order_id', 'seller_id', 'delivered_at', 'estimated_at',
          'product_category', 'price', 'freight_value', 'customer_state',
          'order_status', 'purchased_at', 'customer_cpf', 'payment_installments',
        ];
        let active = 0;

        function paint() {
          const sc = scenarios[active];
          const set = new Set(sc.cols);
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${scenarios.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${x.label}</button>`).join('')}
            </div>
            <div class="v-box hi" style="margin-top:10px">
              <span class="v-k">Pergunta de negócio · ${sc.who}</span>
              <span class="v-t">${sc.q}</span>
              <span class="v-p">${sc.why}</span>
            </div>
            <div class="v-grid3" style="margin-top:10px">
              ${allCols.map(c => {
                const on = set.has(c);
                const sens = c === 'customer_cpf';
                return `<div class="v-box ${on ? 'ok' : sens ? 'bad' : ''}" style="padding:8px 10px;opacity:${on ? 1 : sens ? .82 : .48}">
                  <span class="v-k">${on ? 'Coluna ativa' : sens ? 'Bloqueada ({{lgpd|LGPD}})' : 'Fora do foco'}</span>
                  <span class="v-t" style="font-family:var(--mono);font-size:12px">${c}</span>
                </div>`;
              }).join('')}
            </div>
            <div class="v-p" style="margin-top:8px">Mostrando 12 de 120 colunas do banco do Velo: apenas <b>4 colunas</b> sustentam a decisão escolhida.</div>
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
      id: 'a1-escada',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Do número solto à ação concreta',
      prose: [
        'Mesmo depois de escolher as quatro colunas certas, olhar para um registro isolado ainda não diz o que fazer. Pegue o pedido <code>#84920</code> que apareceu nas reclamações do Velo e observe o valor <code>14</code>.',
        'Sozinho, o número <code>14</code> é apenas um <b>dado</b> bruto: poderia ser 14 reais de frete, 14 unidades compradas ou o dia 14 do mês. Quando colocamos unidade, contexto e a promessa de {{sla|SLA}} ao lado dele, ele vira <b>informação</b>: o pedido <code>#84920</code> da Loja Sul foi entregue com 14 dias de atraso.',
        'Mesmo assim, um único atraso pode ser apenas um caminhão quebrado na estrada. O salto para <b>conhecimento e decisão</b> acontece quando cruzamos seis semanas de histórico e descobrimos que a Loja Sul atrasou <b>38% dos seus pedidos</b>, contra 6% da média do Velo. Agora sim existe base para pausar temporariamente novos anúncios dessa loja até o gargalo logístico ser corrigido.',
      ],
      caderno: '<b>Dado</b> = registro bruto sem contexto (<code>14</code>). <b>Informação</b> = dado com contexto e significado (<code>14 dias de atraso no pedido #84920</code>). <b>Conhecimento e Decisão</b> = padrão validado no histórico que dispara ação concreta (<code>38% de atraso em 6 semanas -> pausar anúncios</code>).',
      visualTitle: 'A escada de valor no pedido #84920',
      visualBadge: 'Dado -> Decisão',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step">
            <span class="v-n">1</span>
            <div>
              <div class="v-k">Dado bruto</div>
              <div class="v-t"><code>14</code></div>
              <div class="v-p">Registro isolado em uma célula da tabela. Sem unidade, sem sujeito e sem referência de prazo, não permite nenhuma ação segura.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">2</span>
            <div>
              <div class="v-k">Informação contextualizada</div>
              <div class="v-t">14 dias de atraso no pedido #84920 (Loja Sul)</div>
              <div class="v-p">Compara <code>delivered_at</code> com <code>estimated_at</code> (o {{sla|SLA}} prometido). Já explica o que houve com um comprador específico.</div>
            </div>
          </div>
          <div class="v-step hi">
            <span class="v-n">3</span>
            <div>
              <div class="v-k">Conhecimento e decisão</div>
              <div class="v-t">Curva de 6 semanas: 38% de atrasos na Loja Sul (média Velo: 6%)</div>
              <div class="v-p">Mostra falha recorrente, não acaso isolado. Ação: pausar novos anúncios da Loja Sul até regularizar expedição.</div>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-hippo',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'HiPPO vs. organização orientada a dados',
      prose: [
        'Agora imagine a reunião em que você mostra essa curva de 38% de atraso na Loja Sul. Se um diretor sênior bater na mesa dizendo que confia no dono da loja e mandar ignorar o gráfico, o Velo não é orientado a dados, mesmo com terabytes armazenados. Esse hábito de deixar o cargo mandar acima da evidência chama-se {{hippo|HiPPO}}.',
        'Uma {{ddo|organização orientada a dados}} faz o oposto: decisões recorrentes são guiadas por evidências confiáveis, inclusive quando o dado contraria a intuição de quem tem o cargo mais alto.',
        'Na prática, isso não acontece só comprando bancos ou ferramentas de BI. Três pilares precisam sustentar a operação ao mesmo tempo: <b>cultura</b> (aceitar quando a evidência muda o plano), <b>governança</b> (regras e responsáveis claros) e <b>tecnologia</b> (entregar o dado confiável no tempo da decisão).',
      ],
      caderno: '<b>{{hippo|HiPPO}}</b> = decisão pela opinião do cargo mais alto (usando gráficos só para confirmar). Ser <b>{{ddo|data-driven}}</b> exige 3 pilares juntos: <b>cultura</b> de evidências + <b>governança</b> com papéis claros + <b>tecnologia</b> no tempo da decisão.',
      visualTitle: 'A seta da decisão e os 3 pilares',
      visualBadge: 'Cultura · Governança · Tech',
      visualHtml: `
        <div class="v-grid2" style="margin-bottom:10px">
          <div class="v-box bad">
            <span class="v-k">Seta invertida · {{hippo|HiPPO}}</span>
            <span class="v-t">Hierarquia decide -> gráfico obedece</span>
            <span class="v-p">O gestor decide no achismo (“confio na Loja Sul”) e manda o time caçar um recorte que confirme a escolha pronta.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">{{ddo|Organização Data-Driven}}</span>
            <span class="v-t">Evidência confiável -> decisão recorrente</span>
            <span class="v-p">A regra de pausa (&gt;15% de atraso por 3 semanas) vale para qualquer loja, com critérios transparentes e auditáveis.</span>
          </div>
        </div>
        <div class="v-grid3">
          <div class="v-box hi">
            <span class="v-k">Pilar 1</span>
            <span class="v-t">Cultura</span>
            <span class="v-p">Abertura real para mudar o plano quando o dado contraria uma crença antiga da diretoria.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Pilar 2</span>
            <span class="v-t">Governança</span>
            <span class="v-p">Papéis claros sobre quem decide acessos, quem garante qualidade e quem protege dados pela {{lgpd|LGPD}}.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">Pilar 3</span>
            <span class="v-t">Tecnologia</span>
            <span class="v-p">Plataforma capaz de entregar o dado limpo na segunda às 9h, e não só na terça depois da reunião.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-ddo-pilares',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Os 3 papéis de governança: Caneta, Lupa e Chave',
      prose: [
        'Falar "governança" no abstrato não fixa na cabeça. Então imagine uma única cena real no Velo hoje de manhã: o Marketing pediu os <b>CPFs dos clientes que sofreram atraso</b> para mandar cupom, e na mesma hora dois painéis mostraram números diferentes de atraso. Quem resolve o quê?',
        'Para nenhum dado ficar órfão, três papéis dividem a responsabilidade com fronteiras bem nítidas. Pense em <b>Caneta · Lupa · Chave</b>: o {{owner|Data Owner}} tem <b>a caneta</b> (único com autoridade de negócio para dizer sim ou não para finalidade, acesso e prazo); o {{steward|Data Steward}} tem <b>a lupa</b> (garante que o dado está limpo, sem duplicatas e com a mesma definição para toda a empresa); e o {{custodian|Data Custodian}} tem <b>a chave do servidor</b> (executa tecnicamente no banco o que foi decidido).',
        'Repare no quadro ao lado tanto o que cada um <b>faz</b> quanto o que cada um <b>não faz</b> na cena do Velo. É essa separação que evita confusão.',
      ],
      caderno: '<b>Caneta · Lupa · Chave:</b> <b>{{owner|Data Owner}}</b> (Caneta/Negócio) <b>decide</b> finalidade, acesso e prazo; <b>{{steward|Data Steward}}</b> (Lupa/Qualidade) <b>garante</b> dados limpos e definição única; <b>{{custodian|Data Custodian}}</b> (Chave/TI) <b>implementa</b> tecnicamente no banco (permissões, backup e criptografia).',
      visualTitle: 'A mesma crise no Velo vista pelos 3 papéis',
      visualBadge: 'Caneta · Lupa · Chave',
      renderVisual(vb, { rich }) {
        const cases = [
          {
            tab: '1. Pedido de CPF (Marketing)',
            who: [
              { role: '{{owner|Data Owner}}', tag: 'A Caneta · Líder de Negócio (Operações)', cls: 'hi',
                does: '<b>Decide:</b> “Negado para o CPF (viola a {{lgpd|LGPD}}). Autorizo liberar só o <code>customer_id</code> sem dado pessoal, com retenção de 2 anos.”',
                not: 'Não escreve SQL, não configura servidor e não sai caçando nulo na tabela.' },
              { role: '{{steward|Data Steward}}', tag: 'A Lupa · Guardião de Qualidade', cls: '',
                does: '<b>Verifica:</b> confere se a tabela liberada realmente não vazou colunas sensíveis e documenta cada campo no catálogo oficial.',
                not: 'Não dá autorização jurídica no lugar do Owner nem administra o servidor.' },
              { role: '{{custodian|Data Custodian}}', tag: 'A Chave · Engenheiro de Dados / TI', cls: '',
                does: '<b>Implementa:</b> cria a view sem CPF, aplica <code>GRANT SELECT</code> só pro grupo do Marketing, liga criptografia e agenda o backup.',
                not: 'Não decide se o Marketing pode ou não ver o CPF.' },
            ],
          },
          {
            tab: '2. Dois painéis com atraso diferente',
            who: [
              { role: '{{owner|Data Owner}}', tag: 'A Caneta · Líder de Negócio (Operações)', cls: '',
                does: '<b>Chancela a regra:</b> valida oficialmente que o Velo mede atraso em dias corridos, não dias úteis.',
                not: 'Não audita manualmente as linhas quebradas no banco.' },
              { role: '{{steward|Data Steward}}', tag: 'A Lupa · Guardião de Qualidade', cls: 'hi',
                does: '<b>Investiga e padroniza:</b> descobre que Comercial usava dias úteis e Operações dias corridos, acha 400 datas nulas e publica definição única.',
                not: 'Não gerencia o cluster nem as chaves de criptografia.' },
              { role: '{{custodian|Data Custodian}}', tag: 'A Chave · Engenheiro de Dados / TI', cls: '',
                does: '<b>Garante a infra:</b> confirma que a carga rodou sem falha, preserva logs e mantém o banco saudável para as consultas.',
                not: 'Não inventa a definição comercial do que conta como atraso.' },
            ],
          },
        ];
        let active = 0;
        function paint() {
          const cur = cases[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${cases.map((c, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-i="${i}">${c.tab}</button>`).join('')}
            </div>
            <div class="v-flow" style="margin-top:10px">
              ${cur.who.map(w => `
                <div class="v-box ${w.cls}">
                  <span class="v-k">${w.tag}</span>
                  <span class="v-t">${w.role}</span>
                  <span class="v-p">${w.does}</span>
                  <span class="v-p" style="color:var(--muted);font-size:12px"><b>O que NÃO faz:</b> ${w.not}</span>
                </div>`).join('')}
            </div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.i; paint(); }));
        }
        paint();
      },
    },

    {
      id: 'a1-cadeia',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Da estratégia à tabela: a cadeia de rastreabilidade',
      prose: [
        'Com os papéis claros, o próximo passo é transformar a estratégia em algo que o banco de dados consiga medir. Um bom objetivo é sempre <b>específico, verificável e voltado a {{outcome|outcome}}</b> (resultado real de negócio, como reduzir atrasos), e nunca um objetivo vago (“melhorar a logística”) nem um {{output|output}} técnico (“subir 15 tabelas novas”).',
        'Para conectar estratégia e dado sem pontas soltas, montamos uma <b>cadeia de rastreabilidade</b> em cinco elos. Lida da <b>esquerda para a direita</b> (de cima para baixo ao lado), o objetivo vira uma pergunta analítica, a pergunta vira um {{kpi|KPI}}, o {{kpi|KPI}} exige um {{grao|grão}} específico, e o {{grao|grão}} aponta para as tabelas-fonte.',
        'Atenção ao elo 4: <b>{{grao|grão}} não é o nome de uma tabela</b> — é a regra exata que diz o que <b>uma única linha</b> da tabela representa (aqui: <i>1 linha = 1 pedido entregue</i>). E lendo a cadeia <b>de volta</b> (de baixo para cima), toda tabela que você limpa precisa justificar sua existência servindo a um {{kpi|KPI}} real.',
      ],
      caderno: '<b>Cadeia de rastreabilidade:</b> Objetivo verificável ({{outcome|outcome}}) -> Pergunta analítica -> {{kpi|KPI}} -> <b>{{grao|Grão}}</b> (o que 1 única linha representa, não o nome da tabela) -> Tabelas-fonte. Na volta, nenhuma tabela entra na fila de limpeza se não alimentar um {{kpi|KPI}}.',
      visualTitle: 'Os 5 elos da cadeia de rastreabilidade no Velo',
      visualBadge: 'Ida e volta',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step hi"><span class="v-n">1</span><div><div class="v-k">Objetivo verificável ({{outcome|outcome}})</div><div class="v-p">Reduzir entregas fora do {{sla|SLA}} nos vendedores do Velo até recuperar a nota média acima de 4,5.</div></div></div>
          <div class="v-step hi"><span class="v-n">2</span><div><div class="v-k">Pergunta analítica</div><div class="v-p">Qual percentual de pedidos entregues por cada vendedor passou da data prometida na semana?</div></div></div>
          <div class="v-step hi"><span class="v-n">3</span><div><div class="v-k">{{kpi|KPI}} (indicador formal)</div><div class="v-p">Taxa semanal de atraso por vendedor (fórmula explícita + unidade + periodicidade).</div></div></div>
          <div class="v-step hi"><span class="v-n">4</span><div><div class="v-k">{{grao|Grão}} exigido pelo KPI</div><div class="v-p"><b>1 linha = 1 pedido entregue</b> (<code>order_id</code> único). É a “resolução” de cada linha que garante uma conta fiel.</div></div></div>
          <div class="v-step"><span class="v-n">5</span><div><div class="v-k">Tabelas-fonte (apenas as necessárias)</div><div class="v-p"><code>orders</code> + <code>sellers</code>. Colunas órfãs (como peso da caixa ou cor do banner) não entram no primeiro ciclo.</div></div></div>
        </div>
      `,
    },

    {
      id: 'a1-rastreabilidade-kpi',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Anatomia de um KPI à prova de erro',
      prose: [
        'Dentro da cadeia que acabamos de montar, o elo 3 — o {{kpi|KPI}} — é onde acontecem os erros mais sutis. Muita gente escreve apenas o nome de uma coluna bruta (como <code>delivered_at</code> ou <code>dias_atraso</code>) achando que isso já é um indicador.',
        'Um {{kpi|KPI}} completo exige exatamente <b>três elementos</b>: (1) <b>fórmula explícita</b>, deixando claro numerador e denominador; (2) <b>unidade</b> (por exemplo, percentual de 0% a 100%, reais ou segundos), que define a escala e deixa imediata a leitura de direção contra o objetivo; e (3) <b>periodicidade</b> (diária, semanal, mensal), alinhada à cadência da decisão.',
        'Olhe com calma para o denominador da fórmula ao lado: dividimos pelos pedidos <b>entregues</b> na semana, e nunca pelos pedidos <i>criados</i> na semana. Um pedido criado ontem ainda está em transporte e nem teve tempo de atrasar; colocá-lo no denominador derrubaria artificialmente a taxa de atraso.',
      ],
      caderno: 'Um bom <b>{{kpi|KPI}}</b> sempre tem 3 elementos: <b>(1) fórmula explícita</b> (cuidado com o denominador!), <b>(2) unidade</b> (escala comparável contra o objetivo, ex. 0–100%, R$, segundos) e <b>(3) periodicidade</b> (cadência da decisão). Coluna bruta nunca é {{kpi|KPI}}.',
      visualTitle: 'Anatomia do KPI oficial do Velo',
      visualBadge: '3 elementos',
      visualHtml: `
        <div class="v-formula" style="margin-bottom:10px">
          <div class="v-k">Fórmula oficial · Taxa semanal de atraso</div>
          $$\\frac{\\text{pedidos entregues após o prazo}}{\\text{total de pedidos entregues na semana}} \\times 100\\%$$
          <div class="f-cap">Entram apenas pedidos <b>entregues</b> na semana (<code>delivered_at</code> preenchido), nunca pedidos recém-criados ainda em trânsito.</div>
        </div>
        <div class="v-grid3">
          <div class="v-box ok">
            <span class="v-k">1 · Fórmula</span>
            <span class="v-t">Numerador ÷ Denominador</span>
            <span class="v-p">Contagem absoluta sozinha engana na Black Friday; o denominador certo torna semanas comparáveis.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">2 · Unidade</span>
            <span class="v-t">Percentual (0% a 100%)</span>
            <span class="v-p">Escala clara contra a meta (0% ideal, limite {{sla|SLA}} de 5%). Evita misturar dias úteis com horas.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">3 · Periodicidade</span>
            <span class="v-t">Semanal (segunda 9h)</span>
            <span class="v-p">Sincronizada com a cadência em que a Diretora de Operações pausa ou libera vendedores.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-grao',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'O bug silencioso da duplicação e o conceito de grão',
      prose: [
        'Mesmo com a fórmula impecável, existe um erro silencioso que faz muitos analistas entregarem números errados na frente da diretoria. Imagine que o vendedor entregou <b>5 pedidos</b> nesta semana, e apenas <b>1 deles</b> (o <code>#84920</code>) chegou atrasado. A taxa real de atraso é 1 dividido por 5, ou seja, <b>20,0%</b>.',
        'Agora suponha que, para puxar o nome do vendedor ou o preço do produto, você faça um {{join|JOIN}} entre a tabela de pedidos e a tabela de itens do carrinho (<code>order_items</code>). Como o cliente do pedido <code>#84920</code> comprou <b>2 itens</b> no mesmo pacote, esse único pedido passa a ocupar <b>2 linhas</b> na consulta. O total sobe para 6 linhas e a mesma fórmula devolve 2 dividido por 6: <b>33,3%</b> de atraso.',
        'Esse erro aconteceu porque mudou a definição do que uma única linha da tabela representa. Essa regra exata tem um nome fundamental na engenharia de dados: {{grao|grão}}. Se o {{kpi|KPI}} conta pedidos, o {{grao|grão}} da tabela analítica precisa ser estritamente <b>1 linha por pedido</b>.',
      ],
      caderno: '<b>{{grao|Grão}}</b> é a frase exata que diz o que <b>uma única linha</b> da tabela representa. Fazer {{join|JOIN}} de <code>pedidos</code> com <code>itens</code> muda o grão para 1 linha por item e infla métricas por pedido (no exemplo do Velo, 1/5 = 20,0% virou 2/6 = 33,3%).',
      visualTitle: 'Como mudar o grão distorce o mesmo KPI',
      visualBadge: '20,0% -> 33,3%',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box ok">
            <span class="v-k">Grão correto · 1 linha por pedido</span>
            <table class="v-tbl" style="margin-top:6px">
              <thead><tr><th>order_id</th><th>Atraso?</th></tr></thead>
              <tbody>
                <tr class="hi"><td><b>#84920</b></td><td>Sim</td></tr>
                <tr><td>#84921</td><td>Não</td></tr>
                <tr><td>#84922</td><td>Não</td></tr>
                <tr><td>#84923</td><td>Não</td></tr>
                <tr><td>#84924</td><td>Não</td></tr>
              </tbody>
            </table>
            <span class="v-p" style="margin-top:6px">Resultado: $1 / 5 = \\mathbf{20{,}0\\%}$ (real).</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Após {{join|JOIN}} com itens · 1 linha por item</span>
            <table class="v-tbl" style="margin-top:6px">
              <thead><tr><th>order_id</th><th>Item</th><th>Atraso?</th></tr></thead>
              <tbody>
                <tr class="bad"><td><b>#84920</b></td><td>Fone</td><td>Sim</td></tr>
                <tr class="bad"><td><b>#84920</b></td><td>Cabo</td><td>Sim</td></tr>
                <tr><td>#84921</td><td>Mouse</td><td>Não</td></tr>
                <tr><td>#84922</td><td>Teclado</td><td>Não</td></tr>
                <tr><td>#84923</td><td>Suporte</td><td>Não</td></tr>
                <tr><td>#84924</td><td>Capa</td><td>Não</td></tr>
              </tbody>
            </table>
            <span class="v-p" style="margin-top:6px">Resultado inflado: $2 / 6 = \\mathbf{33{,}3\\%}$ (bug de grão).</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a1-rmodp',
      kind: 'split',
      arc: 'Arco 1 · Da Decisão ao Dado',
      title: 'Separar decisões em cinco camadas com o RM-ODP',
      prose: [
        'Olhe para o caminho que acabamos de percorrer no Velo. Primeiro entendemos o objetivo, quem decide e as restrições da {{lgpd|LGPD}}. Depois definimos o {{kpi|KPI}}, o {{grao|grão}} e os {{invariante|invariantes}} de qualidade (como impedir que a data de entrega seja anterior à data da compra). E repare em um detalhe intencional: até agora não escolhemos nenhum banco de dados, linguagem ou provedor de nuvem.',
        'Essa disciplina de não misturar tudo na mesma conversa segue um padrão internacional de arquitetura chamado {{rmodp|RM-ODP}}. Ele organiza o projeto de sistemas de dados em <b>cinco pontos de vista</b> progressivos, que vão do porquê de negócio até a ferramenta concreta.',
        'Os dois primeiros pontos de vista (<b>Empresarial</b> e <b>Informacional</b>) sustentam toda a arquitetura. Escolher tecnologia antes de fechar objetivo, regras e {{grao|grão}} equivale a comprar as telhas antes de desenhar a planta da casa.',
      ],
      caderno: 'Os 5 pontos de vista do <b>{{rmodp|RM-ODP}}</b> na ordem: 1. <b>Empresarial</b> (por quê, papéis, {{lgpd|LGPD}}) -> 2. <b>Informacional</b> (entidades, {{grao|grão}}, {{invariante|invariantes}}) -> 3. <b>Computacional</b> (funções e interfaces) -> 4. <b>Engenharia</b> (distribuição e tolerância a falhas) -> 5. <b>Tecnologia</b> (ferramentas e custo).',
      visualTitle: 'Os 5 pontos de vista do RM-ODP aplicados ao Velo',
      visualBadge: 'ISO/IEC 10746',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step hi">
            <span class="v-n">1</span>
            <div>
              <div class="v-k">Empresarial (Enterprise) · Fundação ativa</div>
              <div class="v-t">Por quê e sob quais regras?</div>
              <div class="v-p">Reduzir atrasos, papéis de {{owner|Owner}}/{{steward|Steward}} e restrições da {{lgpd|LGPD}}.</div>
            </div>
          </div>
          <div class="v-step hi">
            <span class="v-n">2</span>
            <div>
              <div class="v-k">Informacional (Information) · Fundação ativa</div>
              <div class="v-t">Quais dados, {{grao|grão}} e {{invariante|invariantes}}?</div>
              <div class="v-p">Entidades Pedido e Vendedor, grão de 1 linha por pedido e regra <code>delivered_at >= purchased_at</code>.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">3</span>
            <div>
              <div class="v-k">Computacional (Computational)</div>
              <div class="v-t">Quais componentes e interfaces?</div>
              <div class="v-p">Serviços de extração, limpeza, cálculo do {{kpi|KPI}} e contratos entre etapas.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">4</span>
            <div>
              <div class="v-k">Engenharia (Engineering)</div>
              <div class="v-t">Como distribuir com confiabilidade?</div>
              <div class="v-p">Particionamento por data, reprocessamento idempotente e recuperação de falhas.</div>
            </div>
          </div>
          <div class="v-step">
            <span class="v-n">5</span>
            <div>
              <div class="v-k">Tecnologia (Technology)</div>
              <div class="v-t">Com quais ferramentas concretas?</div>
              <div class="v-p">Escolha de banco, formato de arquivo, nuvem e orçamento para cumprir as camadas anteriores.</div>
            </div>
          </div>
        </div>
      `,
    },

    {
      id: 'dr-1-kpi',
      kind: 'mc',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · KPI, Denominador e Grão',
      examTag: 'Q1 · Cadeia de Rastreabilidade & KPI',
      stem: 'A diretoria de operações do Velo precisa acompanhar semanalmente quais vendedores estão descumprindo o {{sla|SLA}} de entrega para decidir eventuais pausas de anúncios. Entre as especificações abaixo, qual define corretamente um {{kpi|KPI}} confiável e alinhado ao {{grao|grão}} da decisão?',
      opts: [
        'Calcular semanalmente a razão entre pedidos entregues após o prazo e o total de pedidos criados na mesma semana, sobre uma tabela com {{grao|grão}} de 1 linha por pedido.',
        'Calcular semanalmente o percentual de linhas entregues após o prazo sobre o total de linhas entregues, usando a tabela resultante do {{join|JOIN}} entre pedidos e itens do carrinho.',
        'Calcular semanalmente, em percentual (0% a 100%), a razão entre pedidos entregues após a data estimada e o total de pedidos entregues na semana, sobre tabela no {{grao|grão}} de 1 linha por pedido.',
        'Acompanhar semanalmente o número de tabelas de logística carregadas sem erros e o tempo médio de atualização do painel em segundos, garantindo entregas rápidas para a operação.',
        'Disponibilizar a coluna bruta <code>dias_atraso</code> no painel sem fórmula fechada nem periodicidade fixa, permitindo que cada gerente escolha o recorte mais conveniente na reunião.',
      ],
      ans: 2,
      exp: `
        <p><b>C está correta</b> porque entrega um {{kpi|KPI}} completo (fórmula explícita, unidade percentual e periodicidade semanal), usa o denominador coerente (apenas pedidos <b>entregues</b> na semana) e preserva o {{grao|grão}} de <code>1 linha por pedido</code>.</p>
        <ul>
          <li><b>Por que A falha:</b> usar <i>pedidos criados na semana</i> no denominador inclui compras recém-feitas que ainda estão em trânsito e não tiveram chance de atrasar, derrubando artificialmente a taxa de atraso.</li>
          <li><b>Por que B falha:</b> o {{join|JOIN}} com itens muda o {{grao|grão}} para <code>1 linha por item</code>; um único pedido atrasado com 2 ou 3 itens passa a ser contado em dobro ou triplo, inflando o indicador.</li>
          <li><b>Por que D falha:</b> mede {{output|output}} técnico de plataforma (ponto de vista de Tecnologia) em vez de {{outcome|outcome}} de negócio sobre atrasos.</li>
          <li><b>Por que E falha:</b> coluna bruta não é {{kpi|KPI}}, e deixar cada gerente definir o cálculo cria métricas conflitantes entre áreas.</li>
        </ul>
      `,
      caderno: 'Ao revisar um {{kpi|KPI}}, confira sempre o <b>denominador</b> (pedidos entregues, nunca pedidos criados ainda em trânsito) e o <b>{{grao|grão}}</b> (evite {{join|JOIN}} com tabelas de granularidade mais fina antes de agregar).',
    },

    {
      id: 'dr-2-governanca',
      kind: 'multi',
      arc: 'Arco 1 · Checagem',
      title: 'Simulado · Governança, HiPPO e RM-ODP',
      examTag: 'Q1 · Governança & RM-ODP',
      stem: 'Cenário novo, mesma lógica: uma rede de clínicas médicas quer melhorar o agendamento de consultas usando dados dos últimos quatro anos. Avalie as afirmações a seguir sobre governança, cultura {{ddo|data-driven}} e {{rmodp|RM-ODP}}:',
      statements: [
        'Na governança de dados da rede, o {{custodian|Data Custodian}} opera a infraestrutura técnica (backups, criptografia e aplicação de permissões), enquanto o {{owner|Data Owner}} responde pelas regras de negócio e autorização de acesso ao domínio.',
        'Seguindo o {{rmodp|RM-ODP}}, a equipe deve primeiro contratar a ferramenta de banco de dados no ponto de vista de Tecnologia para depois adaptar os objetivos do ponto de vista Empresarial e o {{grao|grão}} do ponto de vista Informacional.',
        'Mesmo acumulando milhões de prontuários e dezenas de painéis, a rede deixará de ser {{ddo|orientada a dados}} se as decisões recorrentes continuarem subordinadas ao {{hippo|HiPPO}}, usando gráficos apenas para confirmar escolhas já tomadas.',
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas I e III estão corretas.',
        'Apenas II e III estão corretas.',
        'Apenas I e II estão corretas.',
        'I, II e III estão corretas.',
      ],
      ans: 1,
      exp: `
        <p><b>B está correta (apenas I e III).</b></p>
        <ul>
          <li><b>Afirmação I (Verdadeira):</b> separa com precisão o papel técnico do {{custodian|Data Custodian}} (infraestrutura, backup e segurança operacional) do papel de negócio do {{owner|Data Owner}} (finalidade, regras e quem pode acessar). O {{steward|Data Steward}} completa o trio cuidando da qualidade e das definições diárias.</li>
          <li><b>Afirmação II (Falsa):</b> inverte completamente o {{rmodp|RM-ODP}}. O projeto começa pelos pontos de vista <b>Empresarial</b> (objetivos e políticas, como a {{lgpd|LGPD}}) e <b>Informacional</b> (entidades, {{grao|grão}} e {{invariante|invariantes}}); a escolha de Tecnologia vem por último para servir a esses requisitos.</li>
          <li><b>Afirmação III (Verdadeira):</b> ter volume de dados e painéis não torna ninguém {{ddo|data-driven}}; se o {{hippo|HiPPO}} prevalece e os gráficos servem apenas de justificativa posterior, a cultura continua baseada em hierarquia.</li>
        </ul>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 2 · CICLO DE VIDA, TTL & DATA DISCOVERY
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a2-ciclo-6fases',
      kind: 'split',
      arc: 'Arco 2 · Ciclo de Vida, TTL & Data Discovery',
      arcBanner: 'Arco 2 · Ciclo de Vida, TTL & Data Discovery',
      title: 'As 6 fases do Ciclo de Vida dos Dados',
      prose: [
        'Com o {{kpi|KPI}} de atraso aprovado no Velo, surge um segundo desafio prático. A equipe percebe que o banco principal vem ficando mais caro a cada mês porque guarda absolutamente tudo desde 2016 na mesma camada rápida, incluindo CPFs e endereços de clientes inativos há anos.',
        'Guardar todo dado para sempre no mesmo lugar parece seguro à primeira vista, mas viola o princípio da necessidade da {{lgpd|LGPD}}, amplia o risco em caso de vazamento e infla o custo de armazenamento. Para governar o dado do nascimento ao fim de sua utilidade, a engenharia organiza <b>seis fases</b> no {{dlm|Ciclo de Vida dos Dados}}, todas atravessadas por segurança e governança.',
        'Preste atenção especial à diferença entre as duas últimas fases: <b>arquivar não é descartar</b>. No <b>arquivamento</b>, o dado sai do banco rápido e caro para um armazenamento frio e barato (mantido para auditorias, obrigações fiscais ou séries históricas). No <b>descarte</b>, encerrado o prazo legal e sem finalidade ativa, o registro é eliminado de forma definitiva ou anonimizado irreversivelmente.',
      ],
      caderno: 'As 6 fases do <b>{{dlm|Ciclo de Vida dos Dados (DLM)}}</b>: <b>Coleta -> Armazenamento -> Processamento -> Uso -> Arquivamento -> Descarte</b> (com governança e {{lgpd|LGPD}} em todas). <b>Arquivar != Descartar</b>: arquivar guarda em camada fria barata; descartar elimina de vez quando termina a base legal.',
      visualTitle: 'As 6 fases do Ciclo de Vida dos Dados no Velo',
      visualBadge: 'DLM + LGPD',
      visualHtml: `
        <div class="v-flow" style="margin-bottom:10px">
          <div class="v-step"><span class="v-n">1</span><div><div class="v-t">Coleta (Collection)</div><div class="v-p">Checkout, aplicativo e eventos das transportadoras geram registros já com base legal definida.</div></div></div>
          <div class="v-step"><span class="v-n">2</span><div><div class="v-t">Armazenamento (Storage)</div><div class="v-p">Persistência segura com criptografia, backup e controle de acesso por perfil.</div></div></div>
          <div class="v-step"><span class="v-n">3</span><div><div class="v-t">Processamento (Processing)</div><div class="v-p">Limpeza de duplicatas, padronização de datas, integração entre fontes e mascaramento de {{pii|PII}}.</div></div></div>
          <div class="v-step"><span class="v-n">4</span><div><div class="v-t">Uso (Usage)</div><div class="v-p">Painéis de atraso, modelos preditivos e decisões semanais da operação.</div></div></div>
          <div class="v-step hi"><span class="v-n">5</span><div><div class="v-t">Arquivamento (Archival)</div><div class="v-p">Pedidos antigos saem da camada rápida para armazenamento frio barato, preservados para auditoria e histórico.</div></div></div>
          <div class="v-step hi"><span class="v-n">6</span><div><div class="v-t">Descarte (Disposal)</div><div class="v-p">Exclusão definitiva ou anonimização irreversível ao fim do prazo legal, cumprindo a {{lgpd|LGPD}}.</div></div></div>
        </div>
        <div class="v-grid2">
          <div class="v-box hi"><span class="v-k">Arquivamento</span><span class="v-p">Dado ainda existe em storage frio e barato para consulta rara ou exigência fiscal.</span></div>
          <div class="v-box warn"><span class="v-k">Descarte planejado</span><span class="v-p">Fase legítima e obrigatória: apaga dados sem finalidade para reduzir risco e cumprir a {{lgpd|LGPD}}.</span></div>
        </div>
      `,
    },

    {
      id: 'a2-ttl',
      kind: 'split',
      arc: 'Arco 2 · Ciclo de Vida, TTL & Data Discovery',
      title: 'TTL: a janela e o relógio que podem apagar sua base',
      prose: [
        'Para tirar o arquivamento e o descarte do papel sem depender de exclusões manuais, as plataformas de dados usam um mecanismo chamado {{ttl|TTL}} (sigla em inglês para <i>Time to Live</i>, ou tempo de vida). Na prática, o {{ttl|TTL}} é uma regra automática que marca uma data de validade nos registros: vencido o prazo, o sistema move os dados para arquivo frio ou os elimina.',
        'Embora um engenheiro configure o {{ttl|TTL}} em poucas linhas de código, ele envolve <b>duas decisões de negócio</b> que pertencem ao {{owner|Data Owner}} junto ao jurídico: qual é o <b>tamanho da janela</b> (por exemplo, manter 1 ano na camada analítica rápida) e qual <b>relógio</b> conta esse tempo.',
        'Veja o desastre silencioso que acontece no Velo se alguém errar o relógio. Suponha que hoje, em <b>2026</b>, você carregue o lote histórico de <b>99.433 pedidos de 2016 a 2018</b> em uma tabela com {{ttl|TTL}} de <b>1 ano</b>. Alterne os dois botões no painel ao lado para comparar contar a janela pela data de entrada na plataforma (<code>data_ingestao</code>) versus contar pela data da compra real (<code>purchased_at</code>).',
      ],
      caderno: '<b>{{ttl|TTL}} (Time to Live)</b> automatiza expiração, arquivamento ou descarte, mas depende de <b>2 decisões de negócio</b>: tamanho da janela + escolha do <b>relógio</b>. Na carga histórica de 2016–2018 feita em 2026, <code>TTL = 1 ano</code> por <code>data_ingestao</code> mantém 99.433 pedidos; por <code>purchased_at</code> apaga <b>100%</b> na hora.',
      visualTitle: 'Simulador do relógio de TTL na carga histórica do Velo',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'ingest';
        const sample = [
          { id: '#10412', bought: '2016-10-04', ing: '2026-04-10', val: 'R$ 189,00' },
          { id: '#48219', bought: '2017-08-19', ing: '2026-04-10', val: 'R$ 312,50' },
          { id: '#84920', bought: '2018-06-22', ing: '2026-04-10', val: 'R$ 245,00' },
        ];

        function paint() {
          const byIng = mode === 'ingest';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${byIng ? 'on' : ''}" data-m="ingest">Relógio: data_ingestao (2026)</button>
              <button type="button" class="v-tab ${!byIng ? 'on' : ''}" data-m="event">Relógio: purchased_at (2016–2018)</button>
            </div>
            <div class="v-box ${byIng ? 'ok' : 'bad'}" style="margin-top:10px">
              <span class="v-k">Política aplicada: {{ttl|TTL}} = 1 ano · Data atual: 2026-04-10</span>
              <span class="v-t">${byIng ? '99.433 pedidos mantidos (100%)' : '0 pedidos mantidos (100% expirados na hora!)'}</span>
              <span class="v-p">${byIng
                ? 'Contando a partir de <code>data_ingestao</code> (quando o arquivo entrou na plataforma em 2026), todos os registros têm 0 dias de idade e permanecem disponíveis por 1 ano para análise.'
                : 'Contando a partir de <code>purchased_at</code> (quando a compra aconteceu entre 2016 e 2018), todo pedido já tem entre 8 e 10 anos de idade e o motor expira a base inteira imediatamente.'}</span>
            </div>
            <table class="v-tbl" style="margin-top:10px">
              <thead><tr><th>Pedido</th><th>purchased_at</th><th>data_ingestao</th><th>Status com {{ttl|TTL}} = 1 ano</th></tr></thead>
              <tbody>
                ${sample.map(r => `<tr class="${byIng ? 'ok' : 'bad'}">
                  <td><b>${r.id}</b></td>
                  <td style="font-family:var(--mono)">${r.bought}</td>
                  <td style="font-family:var(--mono)">${r.ing}</td>
                  <td><b>${byIng ? 'Ativo (expira em 2027)' : 'Expirado (8–10 anos)'}</b></td>
                </tr>`).join('')}
              </tbody>
            </table>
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
      id: 'a2-tres-ciclos',
      kind: 'split',
      arc: 'Arco 2 · Ciclo de Vida, TTL & Data Discovery',
      title: 'Três ciclos que convivem sem se confundir',
      prose: [
        'À medida que o projeto do Velo cresce, você vai ouvir colegas de governança, ciência de dados e engenharia falarem sobre “ciclo de vida” se referindo a coisas ligeiramente diferentes. Eles não estão se contradizendo: existem <b>três ciclos complementares</b> que se encaixam como engrenagens.',
        'O {{dlm|Ciclo de Vida dos Dados}} acompanha o ativo dado ponta a ponta, do momento em que nasce até ser arquivado ou descartado. Já o <b>Ciclo de Vida da Análise de Dados</b> acontece principalmente dentro das fases de processamento e uso: ele é altamente iterativo e descreve como uma pergunta de negócio vira um modelo ou insight em produção.',
        'Por fim, o <b>Ciclo de Vida da Engenharia de Dados</b> detalha os estágios técnicos que movem e sustentam o dado dentro da plataforma (geração, ingestão, armazenamento, transformação e entrega), sempre apoiados por segurança, governança e observabilidade.',
      ],
      caderno: 'Não misture os 3 ciclos: <b>Dados ({{dlm|DLM}})</b> = existência e governança até arquivamento e descarte; <b>Análise</b> = percurso iterativo da pergunta ao modelo/insight operacionalizado; <b>Engenharia</b> = fluxo técnico da plataforma (geração, ingestão, armazenamento, transformação e entrega).',
      visualTitle: 'Comparativo direto dos três ciclos de vida',
      visualBadge: 'Visão Geral',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Ciclo</th>
              <th>Pergunta central</th>
              <th>Fases típicas</th>
              <th>Foco principal</th>
            </tr>
          </thead>
          <tbody>
            <tr class="hi">
              <td><b>Ciclo de Vida dos Dados ({{dlm|DLM}})</b></td>
              <td>O que acontece com o ativo dado do nascimento até o fim da sua existência?</td>
              <td>Coleta -> Armazenamento -> Processamento -> Uso -> Arquivamento -> Descarte</td>
              <td>Governança, {{lgpd|LGPD}}, retenção e {{ttl|TTL}}</td>
            </tr>
            <tr>
              <td><b>Ciclo de Vida da Análise</b></td>
              <td>Como uma pergunta de negócio vira um insight testado e operacionalizado?</td>
              <td>Descoberta do problema -> Preparação -> Planejamento do modelo -> Construção -> Comunicação -> Operacionalização (iterativo)</td>
              <td>Analistas, cientistas de dados e áreas de negócio</td>
            </tr>
            <tr>
              <td><b>Ciclo de Vida da Engenharia</b></td>
              <td>Quais estágios técnicos movem e servem o dado na plataforma?</td>
              <td>Geração -> Ingestão -> Armazenamento -> Transformação -> Entrega (com segurança e governança transversais)</td>
              <td>Engenheiros e arquitetos de dados</td>
            </tr>
          </tbody>
        </table>
      `,
    },

    {
      id: 'a2-discovery',
      kind: 'split',
      arc: 'Arco 2 · Ciclo de Vida, TTL & Data Discovery',
      title: 'Data Discovery e a regra do Data Quality Log',
      prose: [
        'Antes de colocar o painel de atrasos do Velo no ar, falta uma etapa essencial que evita surpresas na hora de apresentar os números. Assim como um engenheiro civil sonda o solo antes de levantar um prédio, o time de dados executa um processo estruturado de {{discovery|Data Discovery}} para conhecer o terreno real das tabelas.',
        'Essa exploração segue cinco passos ordenados: partir da necessidade e do {{grao|grão}} esperado, inventariar fontes e períodos cobertos (duas semanas de dados não provam sazonalidade anual), extrair amostra sem alterar originais, perfilar qualidade (unicidade de chave, padrão de nulos, outliers e chaves órfãs) e registrar tudo para ação.',
        'Existe aqui uma regra de ouro que protege toda a equipe: <b>nunca conserte dados escondido dentro do notebook de exploração</b>. Se você apagar nulos ou remover duplicatas na mão para o gráfico ficar bonito, o defeito continua vivo na origem e ninguém consegue reproduzir seu resultado. Todo achado do {{discovery|Data Discovery}} vai para um <b>Data Quality Log</b>, que vira regra oficial e versionada no pipeline.',
      ],
      caderno: '<b>{{discovery|Data Discovery}}</b> em 5 passos: 1. Definir necessidade/{{grao|grão}} -> 2. Inventariar fontes e período -> 3. Coletar amostra preservando original -> 4. Perfilar chave, nulos, outliers e órfãos -> 5. Registrar no <b>Data Quality Log</b>. Regra de ouro: nunca corrija dados escondido no notebook.',
      visualTitle: 'Etapas do Data Discovery e Data Quality Log do Velo',
      visualBadge: '5 Etapas',
      visualHtml: `
        <div class="v-flow" style="margin-bottom:10px">
          <div class="v-step"><span class="v-n">1</span><div><div class="v-p"><b>Definir necessidade:</b> pergunta de atraso, {{grao|grão}} de 1 linha por pedido e {{invariante|invariantes}}.</div></div></div>
          <div class="v-step"><span class="v-n">2</span><div><div class="v-p"><b>Inventariar fontes:</b> 9 tabelas, 99.433 pedidos, janela real de 2016 a 2018.</div></div></div>
          <div class="v-step"><span class="v-n">3</span><div><div class="v-p"><b>Amostra íntegra:</b> leitura preservando tipos e fusos sem sobrescrever originais.</div></div></div>
          <div class="v-step"><span class="v-n">4</span><div><div class="v-p"><b>Perfilar qualidade:</b> testar unicidade de <code>order_id</code>, nulos por transportadora e vendedores órfãos.</div></div></div>
          <div class="v-step hi"><span class="v-n">5</span><div><div class="v-p"><b>Data Quality Log:</b> documentar desvios e transformar em regras testáveis no pipeline oficial.</div></div></div>
        </div>
        <table class="v-tbl">
          <thead><tr><th>Achado no Velo</th><th>Impacto</th><th>Ação oficial no pipeline</th></tr></thead>
          <tbody>
            <tr class="bad"><td><code>order_id</code> duplicado (0,4%)</td><td>Infla contagem de pedidos</td><td>Deduplicar por último evento validado</td></tr>
            <tr class="bad"><td><code>delivered_at</code> nulo em <code>status='delivered'</code></td><td>Quebra cálculo do {{sla|SLA}}</td><td>Isolar em quarentena e acionar {{steward|Steward}}</td></tr>
            <tr><td><code>seller_id</code> ausente no cadastro</td><td>Pedido órfão sem loja</td><td>Registrar anomalia sem apagar faturamento</td></tr>
          </tbody>
        </table>
      `,
    },

    {
      id: 'dr-3-ttl',
      kind: 'mc',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · Política de Retenção e Relógio do TTL',
      examTag: 'Q1 · Ciclo de Vida & TTL',
      stem: 'Em 2026, o time de dados do Velo realiza a carga inicial dos 99.433 pedidos históricos de 2016 a 2018 em uma camada analítica rápida configurada com {{ttl|TTL}} de 1 ano para manter apenas dados recentes disponíveis e enviar o restante ao arquivamento. Sem consultar a área de negócio, o engenheiro aponta o {{ttl|TTL}} para a coluna <code>purchased_at</code> (data da compra). Qual será o efeito imediato dessa escolha e qual princípio de governança foi desrespeitado?',
      opts: [
        'Todos os 99.433 pedidos permanecerão ativos por um ano a partir de 2026, pois o {{ttl|TTL}} sempre conta o prazo a partir da inserção no disco, e o único problema foi não mascarar colunas de {{pii|PII}}.',
        'Apenas os pedidos de 2018 permanecerão na camada rápida enquanto 2016 e 2017 serão arquivados, pois o {{ttl|TTL}} sempre preserva o ano mais recente presente no arquivo importado.',
        'Nenhum pedido será afetado, porque políticas de {{ttl|TTL}} atuam exclusivamente na fase de coleta do {{dlm|DLM}} e deixam de valer após o dado ser processado e carregado para análise.',
        'Todos os 99.433 pedidos expirarão imediatamente por terem mais de 1 ano em relação a <code>purchased_at</code>, violando o princípio de que janela e relógio de retenção são decisões de negócio e governança.',
        'Apenas os campos pessoais protegidos pela {{lgpd|LGPD}} serão excluídos automaticamente, preservando as datas de entrega e os valores financeiros de todos os 99.433 pedidos na camada quente.',
      ],
      ans: 3,
      exp: `
        <p><b>D está correta.</b> Como todos os pedidos foram comprados entre 2016 e 2018, em 2026 eles já têm de 8 a 10 anos de idade sob o relógio de <code>purchased_at</code>; um {{ttl|TTL}} de 1 ano nesse campo expira 100% da carga no ato. Além disso, definir janela e relógio (<code>data_ingestao</code> vs. <code>purchased_at</code>) é decisão de negócio ({{owner|Data Owner}} e governança), não escolha técnica isolada.</p>
        <ul>
          <li><b>Por que A falha:</b> o {{ttl|TTL}} obedece exatamente ao campo temporal configurado; se apontar para <code>purchased_at</code>, não usará a data da carga de 2026.</li>
          <li><b>Por que B falha:</b> o {{ttl|TTL}} compara a coluna com o relógio atual do sistema (2026), não com o ano máximo do arquivo; pedidos de 2018 têm 8 anos de idade e também expiram.</li>
          <li><b>Por que C falha:</b> o {{ttl|TTL}} opera justamente na transição entre armazenamento/uso, arquivamento e descarte ao longo do {{dlm|DLM}}.</li>
          <li><b>Por que E falha:</b> o {{ttl|TTL}} de tabela ou partição expira os registros (ou partições) inteiros segundo o prazo definido, e não apenas colunas específicas de {{pii|PII}}.</li>
        </ul>
      `,
      caderno: 'Nunca trate {{ttl|TTL}} como detalhe puramente técnico: confirme sempre com o {{owner|Data Owner}} qual é a <b>janela</b> e qual é o <b>relógio</b> antes de subir cargas históricas.',
    },

    {
      id: 'dr-4-ciclos-discovery',
      kind: 'ar',
      arc: 'Arco 2 · Checagem',
      title: 'Simulado · Data Discovery e Ciclos de Vida',
      examTag: 'Q1 · Data Discovery & Ciclos de Vida',
      stem: 'Avalie as duas asserções a seguir sobre {{discovery|Data Discovery}} e o {{dlm|Ciclo de Vida dos Dados}}, bem como a relação proposta entre elas:',
      p1: 'Durante o {{discovery|Data Discovery}}, quando o analista identifica pedidos duplicados ou datas de entrega nulas, ele deve documentar os desvios em um Data Quality Log para tratá-los no pipeline versionado, evitando corrigir os dados manualmente apenas no notebook de exploração.',
      p2: 'O {{dlm|Ciclo de Vida dos Dados}} e o ciclo de vida da análise de dados são sinônimos exatos, encerrando-se ambos na publicação do primeiro painel gerencial sem contemplar etapas de arquivamento ou descarte planejado.',
      ans: 2,
      exp: `
        <p><b>C está correta: a asserção I é verdadeira e a asserção II é falsa.</b></p>
        <ul>
          <li><b>Asserção I (Verdadeira):</b> no {{discovery|Data Discovery}}, o objetivo é medir, perfilar e documentar defeitos (duplicatas, nulos, outliers e chaves órfãs) em um Data Quality Log. Consertar manualmente no notebook esconde o problema da fonte e quebra a reprodutibilidade.</li>
          <li><b>Asserção II (Falsa):</b> contém dois erros graves. Primeiro, o {{dlm|Ciclo de Vida dos Dados}} (governança do ativo dado ponta a ponta) não é sinônimo do ciclo de vida da análise (iteração da pergunta ao insight/modelo). Segundo, o {{dlm|DLM}} não acaba no painel de uso: ele inclui obrigatoriamente <b>arquivamento</b> e <b>descarte</b> planejado em conformidade com a {{lgpd|LGPD}}.</li>
          <li><b>Por que A, B, D e E falham:</b> A, B e E assumem valor lógico errado para II (ou para I); D inverte os valores das duas asserções.</li>
        </ul>
      `,
    },

    /* ════════════════════════════════════════════════════════════════
       ARCO 3 · OLTP VS. OLAP, DATA WAREHOUSE & DATA MART
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'a3-gargalo-oltp',
      kind: 'editorial',
      arc: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      arcBanner: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      title: 'O checkout travado na segunda-feira às 9h',
      heading: 'Por que o checkout do Velo trava toda segunda-feira às 9h?',
      prose: [
        'O {{kpi|KPI}} semanal de atrasos ficou pronto e os dados foram auditados. Na pressa de colocar o painel no ar antes da reunião de resultados, alguém conectou a ferramenta de gráficos diretamente no banco de produção do Velo (um <b>PostgreSQL</b> que segura o site).',
        'Na segunda-feira às 9h00, três gerentes abriram o painel comparando atrasos e faturamento dos últimos três anos. No mesmo minuto, o checkout congelou: compradores tentando pagar receberam erro de tempo limite e abandonaram o carrinho.',
        'O Velo colocou dois mundos opostos disputando o mesmo motor: o banco operacional ({{oltp|OLTP}}, como PostgreSQL ou MySQL — não um cache em memória como Redis, que serve só de apoio para sessão/cache), feito para transações confiáveis em milissegundos, foi obrigado a responder consultas analíticas ({{olap|OLAP}}) que varrem anos de histórico. Na arquitetura correta, os dados nascem no {{oltp|OLTP}} e são <b>copiados em lote ({{batch|batch}}) para alimentar o {{olap|OLAP}}</b>, mantendo os dois motores separados.',
      ],
      visualTitle: 'Colisão no mesmo banco vs. fluxo separado (OLTP -> OLAP)',
      visualBadge: 'OLTP alimenta OLAP',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box hi">
            <span class="v-k">Operação · {{oltp|OLTP}} (ex.: PostgreSQL, MySQL)</span>
            <span class="v-t">1.400 compras/minuto · fonte da verdade</span>
            <span class="v-p">Grava cada pedido, baixa estoque e aprova pagamento em milissegundos com garantias {{acid|ACID}} em disco. <i>(Redis fica apenas como cache auxiliar, não substitui o OLTP.)</i></span>
          </div>
          <div class="v-box ok">
            <span class="v-k">Análise · {{olap|OLAP}} (ex.: ClickHouse, BigQuery)</span>
            <span class="v-t">Recebe cópias {{batch|batch}} do OLTP</span>
            <span class="v-p">Pipelines periódicos copiam e limpam os dados do {{oltp|OLTP}} para o {{olap|OLAP}}, onde relatórios de 3 anos rodam sem nunca travar o checkout.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-acid-3fn',
      kind: 'split',
      arc: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      title: 'Na prática: o que são Atomicidade (ACID) e Normalização (3FN)',
      prose: [
        'Para entender por que o {{oltp|OLTP}} precisa de um banco relacional como PostgreSQL e não de um cache simples, vale abrir duas palavras que sempre aparecem juntas dele: <b>Atomicidade</b> (o “A” de {{acid|ACID}}) e <b>Normalização ({{fn3|3FN}})</b>.',
        '<b>Atomicidade na prática</b> significa <b>tudo ou nada</b> dentro de uma transação. Ao fechar uma compra no Velo, o banco faz três passos juntos: cobra o pagamento, reduz 1 unidade do estoque e cria o pedido <code>#84920</code>. Se o servidor cair no meio do passo 2, o banco executa <code>ROLLBACK</code> e desfaz o passo 1 automaticamente — o cliente nunca fica cobrado sem pedido.',
        'Já <b>normalizar em {{fn3|3FN}}</b> significa <b>não repetir o mesmo dado em mil lugares</b>: cada entidade mora em uma tabela própria ligada por ID. Em vez de repetir o endereço da Loja Sul em 50 mil linhas de pedidos, você guarda só <code>seller_id = 42</code> em <code>pedidos</code> e o endereço uma única vez em <code>vendedores</code>. Mudou o endereço? Você edita <b>1 linha</b> em milissegundos, sem risco de contradição — mas paga o preço de fazer vários {{join|JOIN}}s na hora de ler relatórios.',
      ],
      caderno: '<b>Atomicidade ({{acid|ACID}}):</b> transação “tudo ou nada” (se um passo falha, <code>ROLLBACK</code> desfaz os anteriores). <b>Normalização ({{fn3|3FN}}):</b> cada entidade em sua tabela ligada por ID (sem repetir dados; acelera <code>UPDATE</code> em 1 linha, mas exige mais {{join|JOIN}}s em relatórios).',
      visualTitle: 'Por dentro do OLTP: Atomicidade e 3FN na prática',
      visualBadge: 'ACID & 3FN',
      visualHtml: `
        <div class="v-flow" style="margin-bottom:10px">
          <div class="v-box ok">
            <span class="v-k">Atomicidade ({{acid|ACID}}) · Tudo ou nada</span>
            <span class="v-t"><code>BEGIN</code> -> 1. Cobra R$ 200 -> 2. Baixa estoque -> 3. Cria pedido -> <code>COMMIT</code></span>
            <span class="v-p">Se o passo 2 falhar (estoque zerou ou queda de energia), o banco dispara <code>ROLLBACK</code>: desfaz o passo 1 automaticamente. Nunca sobra metade de uma compra.</span>
          </div>
        </div>
        <div class="v-grid2">
          <div class="v-box bad">
            <span class="v-k">Sem normalizar (dado repetido)</span>
            <span class="v-t">Endereço repetido em 50.000 pedidos</span>
            <span class="v-p">Se a Loja Sul mudar de rua, é preciso dar <code>UPDATE</code> em 50.000 linhas; se falhar em uma, o banco fica inconsistente.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">Normalizado ({{fn3|3FN}})</span>
            <span class="v-t"><code>pedidos.seller_id = 42</code> -> <code>vendedores</code></span>
            <span class="v-p">O endereço mora em <b>1 única linha</b> da tabela <code>vendedores</code>. Escrita instantânea e sem contradição; relatórios usam {{join|JOIN}}.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-row-vs-column',
      kind: 'split',
      arc: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      title: 'Disco em linhas (OLTP) vs. disco em colunas (OLAP)',
      prose: [
        'Além de {{acid|ACID}} e {{fn3|3FN}}, existe uma diferença física decisiva: <b>a ordem em que os bytes são gravados no disco</b>. Pense no disco como uma fita linear de uma única dimensão onde os valores vão sendo escritos um atrás do outro (não é um esquema visual em “2 dimensões”).',
        'O banco {{oltp|OLTP}} é <b>orientado a linhas</b>: grava um pedido inteiro grudado na fita (<code>[#1, SP, 100] [#2, RJ, 250]</code>). Isso torna instantâneo ler ou alterar um único pedido inteiro. Porém, se a tabela tem <b>30 colunas</b> e um relatório pede só <code>estado</code> e <code>atraso</code>, o disco é obrigado a ler todas as 30 colunas de cada linha para pescar apenas 2.',
        'Já o banco {{olap|OLAP}} é <b>orientado a colunas</b>: grava uma coluna inteira grudada depois da outra (<code>[#1, #2, #3] [SP, RJ, SP] [100, 250, 80]</code>). Para calcular atraso por estado, o motor pula direto para os 2 blocos necessários — lendo apenas <b>6,7% do disco (2 de 30 colunas)</b> — e comprime muito melhor valores repetidos lado a lado. Em compensação, alterar 1 pedido isolado exigiria mexer em 30 blocos separados, por isso o {{olap|OLAP}} recebe cargas em lote ({{batch|batch}}) vindas do {{oltp|OLTP}}.',
      ],
      caderno: '<b>Orientado a linhas ({{oltp|OLTP}}):</b> bytes de cada registro ficam juntos na fita (<code>[#1, SP, 100]</code>) -> ótimo para <code>INSERT/UPDATE</code> de 1 pedido. <b>Orientado a colunas ({{olap|OLAP}}):</b> bytes de cada coluna ficam juntos (<code>[SP, RJ, SP]</code>) -> lê só 2/30 colunas (6,7%) e comprime muito melhor em <code>GROUP BY</code>.',
      visualTitle: 'Como os bytes ficam na fita do disco (1D)',
      visualBadge: 'Interativo',
      renderVisual(vb, { rich }) {
        let mode = 'olap';
        function paint() {
          const isOlap = mode === 'olap';
          vb.innerHTML = rich(`
            <div class="v-tabs">
              <button type="button" class="v-tab ${isOlap ? 'on' : ''}" data-m="olap">Consulta {{bi|BI}}: atraso por estado (2 de 30 colunas)</button>
              <button type="button" class="v-tab ${!isOlap ? 'on' : ''}" data-m="oltp">Checkout: INSERT / UPDATE de 1 pedido</button>
            </div>
            <div class="v-grid2" style="margin-top:10px">
              <div class="v-box ${isOlap ? 'bad' : 'ok'}">
                <span class="v-k">{{oltp|OLTP}} · Fita orientada a linhas</span>
                <div class="v-p" style="font-family:var(--mono);font-size:11.5px;margin:2px 0"><code>[#1, SP, 100]</code> <code>[#2, RJ, 250]</code> <code>[#3, SP, 80]</code></div>
                <span class="v-t">${isOlap ? 'Lê 100% do disco (30/30 colunas)' : 'Grava 1 bloco contínuo (ms)'}</span>
                <span class="v-p">${isOlap
                  ? 'Para somar por estado, precisa atravessar as outras 28 colunas inúteis de cada linha.'
                  : 'Todos os campos do pedido #99434 vão juntos num único trecho da fita com transação {{acid|ACID}}.'}</span>
              </div>
              <div class="v-box ${isOlap ? 'ok' : 'bad'}">
                <span class="v-k">{{olap|OLAP}} · Fita orientada a colunas</span>
                <div class="v-p" style="font-family:var(--mono);font-size:11.5px;margin:2px 0"><code>[#1,#2,#3]</code> <code>[SP,RJ,SP]</code> <code>[100,250,80]</code></div>
                <span class="v-t">${isOlap ? 'Lê 6,7% do disco (2/30 colunas)' : 'Escrita unitária cara (usa {{batch|batch}})'}</span>
                <span class="v-p">${isOlap
                  ? 'Pula direto só pros blocos de <code>estado</code> e <code>valor</code>, altamente comprimidos lado a lado.'
                  : 'Alterar 1 pedido isolado exigiria tocar 30 blocos diferentes na fita; por isso recebe cargas em lote do OLTP.'}</span>
              </div>
            </div>
            <table class="v-tbl" style="margin-top:10px">
              <thead><tr><th>Dimensão</th><th>{{oltp|OLTP}}</th><th>{{olap|OLAP}}</th></tr></thead>
              <tbody>
                <tr><td><b>Carga típica</b></td><td>Muitos <code>INSERT/UPDATE</code> curtos</td><td><code>SELECT</code> com <code>GROUP BY</code> e histórico</td></tr>
                <tr><td><b>Modelagem</b></td><td>Normalizada ({{fn3|3FN}})</td><td>Desnormalizada / Dimensional</td></tr>
                <tr><td><b>Latência e foco</b></td><td>Milissegundos · {{acid|ACID}} e concorrência</td><td>Segundos · throughput de leitura</td></tr>
                <tr><td><b>Exemplos</b></td><td>PostgreSQL, MySQL, Oracle <i>(Redis = cache)</i></td><td>ClickHouse, BigQuery, Redshift, DuckDB</td></tr>
              </tbody>
            </table>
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
      id: 'a3-dw-inmon',
      kind: 'split',
      arc: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      title: 'Data Warehouse e as 4 propriedades de Inmon',
      prose: [
        'Criar um servidor {{olap|OLAP}} separado já salva o checkout do Velo, mas ainda não resolve outro caos corporativo: os dados da empresa nascem espalhados em sistemas diferentes (checkout, transportadoras, financeiro e cadastro de vendedores), cada um com seus próprios códigos e sobrescrevendo o estado anterior sempre que algo muda.',
        'É para consolidar tudo isso em uma fonte confiável que existe o {{dw|Data Warehouse}}. Segundo a definição clássica de William Inmon, um {{dw|Data Warehouse}} reúne quatro propriedades indispensáveis, cada uma resolvendo uma dor real do Velo: ele é <b>orientado a assunto</b>, <b>integrado</b>, <b>variante no tempo</b> e <b>não volátil</b>.',
        'Fique atento a um detalhe que costuma gerar confusão sobre a quarta propriedade: <b>não volátil</b> não significa que o {{dw|Data Warehouse}} nunca recebe dados novos. Ele recebe cargas {{batch|batch}} periódicas todos os dias; não volátil significa que registros históricos já carregados não são editados ou apagados avulsamente por usuários, garantindo que o relatório de ontem continue reproduzível amanhã.',
      ],
      caderno: 'As 4 propriedades do <b>{{dw|Data Warehouse}} (Inmon)</b>: <b>1. Orientado a assunto</b> (entidades do negócio), <b>2. Integrado</b> (padrão único), <b>3. Variante no tempo</b> (histórico datado) e <b>4. Não volátil</b> (recebe novas cargas {{batch|batch}}, mas não sofre edições avulsas no passado).',
      visualTitle: 'As 4 propriedades de William Inmon no Velo',
      visualBadge: 'Data Warehouse',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box hi">
            <span class="v-k">1 · Orientado a assunto</span>
            <span class="v-t">Subject-oriented</span>
            <span class="v-p">Organizado em torno de <b>Pedido</b>, <b>Cliente</b>, <b>Vendedor</b> e <b>Produto</b>, e não em torno das telas do checkout ou do {{erp|ERP}}.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">2 · Integrado</span>
            <span class="v-t">Integrated</span>
            <span class="v-p">Unifica códigos e formatos (<code>"sp"</code> e <code>"SP "</code> viram <code>"SP"</code>; fusos viram <code>-03:00</code>), criando visão corporativa única.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">3 · Variante no tempo</span>
            <span class="v-t">Time-variant</span>
            <span class="v-p">Mantém fotografias históricas de 2016 a 2026 com carimbo temporal, permitindo comparar tendências sem perder o passado.</span>
          </div>
          <div class="v-box hi">
            <span class="v-k">4 · Não volátil</span>
            <span class="v-t">Non-volatile</span>
            <span class="v-p">Atualizado por cargas {{batch|batch}} auditáveis e somente leitura para analistas; sem edições manuais soltas que alterem relatórios antigos.</span>
          </div>
        </div>
      `,
    },

    {
      id: 'a3-mart-conformadas',
      kind: 'split',
      arc: 'Arco 3 · OLTP vs. OLAP, Data Warehouse & Data Mart',
      title: 'Data Marts, Dimensões Conformadas e o risco dos silos',
      prose: [
        'Com o {{dw|Data Warehouse}} corporativo integrando as fontes do Velo, surge uma questão prática de usabilidade: a equipe financeira e a equipe comercial não querem navegar por dezenas de tabelas corporativas para acompanhar seus indicadores da semana. Para dar agilidade a cada área, entra em cena o {{mart|Data Mart}}, um recorte analítico focado em um departamento ou processo específico.',
        'Na arquitetura de dados, duas grandes escolas mostram como combinar {{dw|Data Warehouse}} e {{mart|Data Marts}} sem perder coerência. Na visão <b>Top-Down (Inmon)</b>, constrói-se o {{dw|DW}} corporativo integrado primeiro e derivam-se {{mart|Data Marts}} dependentes. Na visão <b>Bottom-Up (Kimball)</b>, entregam-se {{mart|Data Marts}} dimensionais rapidamente por processo de negócio, mas unidos por {{conf|dimensões conformadas}} (a mesma tabela de tempo, cliente e vendedor para toda a empresa).',
        'O erro fatal que você precisa evitar é criar {{mart|Data Marts}} <b>independentes</b> puxando direto das fontes operacionais com regras próprias. Esse atalho cria {{silo|silos de dados}}: na reunião mensal do Velo, o Comercial apresenta R$ 10,0 milhões de receita enquanto o Financeiro apresenta R$ 8,7 milhões para o mesmo trimestre.',
      ],
      caderno: '<b>{{dw|Data Warehouse}}</b> (escopo corporativo) e <b>{{mart|Data Mart}}</b> (escopo departamental/temático) são complementares. Seja em Inmon (Top-Down) ou Kimball (Bottom-Up), <b>{{conf|dimensões conformadas}}</b> e regras unificadas impedem a formação de <b>{{silo|silos de dados}}</b> com receitas divergentes.',
      visualTitle: 'Três desenhos possíveis para Data Marts no Velo',
      visualBadge: 'Inmon · Kimball · Silos',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box hi">
            <span class="v-k">Top-Down · Inmon</span>
            <span class="v-t">{{dw|DW}} -> {{mart|Marts}} dependentes</span>
            <span class="v-p">Fontes -> {{dw|DW}} corporativo integrado -> {{mart|Data Mart}} Comercial e {{mart|Data Mart}} Financeiro. Consistência máxima, implantação inicial mais longa.</span>
          </div>
          <div class="v-box ok">
            <span class="v-k">Bottom-Up · Kimball</span>
            <span class="v-t">Marts + {{conf|Dim. Conformadas}}</span>
            <span class="v-p">Entrega valor rápido por processo, mantendo coerência porque todos os marts compartilham as mesmas dimensões (<code>dim_tempo</code>, <code>dim_vendedor</code>).</span>
          </div>
          <div class="v-box bad">
            <span class="v-k">Antipadrão · {{silo|Silos}}</span>
            <span class="v-t">Marts independentes</span>
            <span class="v-p">Cada área extrai do {{oltp|OLTP}} com filtros próprios: <b>Comercial diz R$ 10,0M</b> vs. <b>Financeiro diz R$ 8,7M</b> no mesmo mês.</span>
          </div>
        </div>
        <table class="v-tbl" style="margin-top:10px">
          <thead><tr><th>Critério</th><th>{{dw|Data Warehouse}}</th><th>{{mart|Data Mart}}</th></tr></thead>
          <tbody>
            <tr><td><b>Escopo</b></td><td>Corporativo (toda a organização)</td><td>Departamental ou temático (ex.: Logística)</td></tr>
            <tr><td><b>Volume e custo</b></td><td>Alto volume histórico · prazo maior</td><td>Mais enxuto · entrega rápida para uma área</td></tr>
            <tr><td><b>Relação</b></td><td colspan="2">Complementares: o {{dw|DW}} garante visão única e o {{mart|Data Mart}} entrega simplicidade no consumo.</td></tr>
          </tbody>
        </table>
      `,
    },

    {
      id: 'dr-5-oltp-olap-tf',
      kind: 'tf',
      arc: 'Arco 3 · Checagem',
      title: 'Simulado · Verdadeiro ou Falso (OLTP vs. OLAP)',
      examTag: 'Q2 · OLTP vs. OLAP & Armazenamento',
      stem: 'Julgue a afirmação a seguir como Verdadeira ou Falsa: <i>“Para economizar infraestrutura garantindo dados em tempo real, a arquitetura recomendada em um marketplace de grande movimento é manter o banco {{oltp|OLTP}} altamente normalizado em {{fn3|3FN}} e executar diretamente sobre ele as consultas analíticas mensais de três anos, pois a normalização elimina {{join|JOIN}}s e o armazenamento orientado a linhas lê apenas as colunas solicitadas pelo painel.”</i>',
      ans: 1,
      exp: `
        <p><b>Falso.</b> A afirmação acumula três inversões clássicas entre {{oltp|OLTP}} e {{olap|OLAP}}:</p>
        <ul>
          <li><b>Impacto operacional:</b> rodar consultas analíticas pesadas direto no banco {{oltp|OLTP}} disputa CPU, disco e bloqueios com as transações dos clientes, travando o checkout.</li>
          <li><b>Papel da {{fn3|3FN}}:</b> a normalização protege integridade em escritas concorrentes, mas <i>aumenta</i> (e não elimina) a quantidade de {{join|JOIN}}s necessários para leituras analíticas.</li>
          <li><b>Layout em disco:</b> quem lê apenas as colunas pedidas (com alta compressão) é o armazenamento <b>orientado a colunas</b> típico de {{olap|OLAP}}; o armazenamento orientado a linhas do {{oltp|OLTP}} precisa ler o registro inteiro.</li>
        </ul>
      `,
    },

    {
      id: 'dr-6-dw-mart',
      kind: 'mc',
      arc: 'Arco 3 · Checagem',
      title: 'Simulado · Resolvendo Gargalo e Receitas Divergentes',
      examTag: 'Q2 · Data Warehouse, Data Mart & Silos',
      stem: 'No Velo, as equipes Comercial e Financeira criaram extrações separadas puxando direto do banco transacional com regras próprias para cancelamentos e frete. Como resultado, o checkout volta a ficar lento nos horários de extração e as duas áreas chegam a números distintos de faturamento para o mesmo trimestre (R$ 10,0 milhões vs. R$ 8,7 milhões). Qual decisão arquitetural resolve ambos os problemas de forma consistente?',
      opts: [
        'Separar a carga analítica em um ambiente {{olap|OLAP}} com um {{dw|Data Warehouse}} corporativo integrado, variante no tempo e não volátil, alimentando {{mart|Data Marts}} para Comercial e Financeiro apoiados em {{conf|dimensões conformadas}} e regras unificadas de receita.',
        'Manter os dois {{mart|Data Marts}} independentes conectados diretamente ao banco {{oltp|OLTP}}, mas agendar as extrações em horários diferentes da madrugada para preservar a autonomia de regras de cada diretoria.',
        'Substituir o banco transacional {{oltp|OLTP}} do checkout por um único banco colunar {{olap|OLAP}} desnormalizado, permitindo que pagamentos em tempo real e relatórios trimestrais usem a mesma tabela física.',
        'Tornar o {{dw|Data Warehouse}} volátil para que analistas comerciais e financeiros possam editar manualmente os registros históricos sempre que encontrarem divergências entre os fechamentos mensais.',
        'Adicionar novos índices ao banco {{oltp|OLTP}} em {{fn3|3FN}} e proibir a criação de {{mart|Data Marts}}, exigindo que todas as áreas consultem diretamente as tabelas operacionais do checkout.',
      ],
      ans: 0,
      exp: `
        <p><b>A está correta.</b> Ela ataca simultaneamente as duas causas-raiz: retira a carga pesada do {{oltp|OLTP}} ao isolar a análise em ambiente {{olap|OLAP}}, e elimina a divergência de faturamento ao consolidar um {{dw|Data Warehouse}} integrado com {{mart|Data Marts}} compartilhando {{conf|dimensões conformadas}} e definição única de receita.</p>
        <ul>
          <li><b>Por que B falha:</b> trocar o horário apenas alivia o pico do checkout, mas institucionaliza {{silo|silos de dados}} com duas receitas conflitantes na diretoria.</li>
          <li><b>Por que C falha:</b> bancos colunares {{olap|OLAP}} não são projetados para alta concorrência de transações curtas {{acid|ACID}}; remover o {{oltp|OLTP}} destruiria o checkout.</li>
          <li><b>Por que D falha:</b> edições manuais no histórico violam a propriedade de <b>não volatilidade</b> do {{dw|DW}} e destroem a auditabilidade dos relatórios.</li>
          <li><b>Por que E falha:</b> manter consultas analíticas sobre o {{oltp|OLTP}} continua degradando o checkout e ainda penaliza a leitura com excesso de {{join|JOIN}}s da {{fn3|3FN}}.</li>
        </ul>
      `,
      caderno: 'Quando um caso combina <b>lentidão no banco operacional</b> + <b>números conflitantes entre áreas</b>, a resposta arquitetural une separação <b>{{oltp|OLTP}} -> {{olap|OLAP}}</b> com <b>{{dw|Data Warehouse}} integrado</b> e <b>{{mart|Data Marts}} via {{conf|dimensões conformadas}}</b>.',
    },

    /* ════════════════════════════════════════════════════════════════
       SÍNTESE · DISSERTATIVA COM RUBRICA (M8AI.grade)
       ════════════════════════════════════════════════════════════════ */
    {
      id: 'dr-7-dissertativa',
      kind: 'essay',
      arc: 'Fechamento · Síntese',
      title: 'Diagnóstico de Arquiteto · Proposta do VP',
      badge: 'Simulado · Dissertativa com Rubrica',
      examTag: 'Síntese Q1 + Q2 · Diagnóstico',
      prompt: 'Você recebeu o memorando abaixo do VP de Operações de uma rede de varejo. Escreva um diagnóstico técnico objetivo (em 4 a 8 linhas) identificando e corrigindo <b>todas as falhas estruturais</b> da proposta, conectando governança, ciclo de vida e arquitetura analítica.',
      contextHtml: `
        <div style="display:flex;flex-direction:column;gap:8px">
          <div><b>Proposta do VP de Operações:</b></div>
          <div>1. “Já decidi que os atrasos são culpa das transportadoras do Nordeste; montem um painel ainda esta semana para confirmar isso e meçam o sucesso do time pelo número de tabelas colocadas no ar.”</div>
          <div>2. “Vamos subir tudo no Spark primeiro e guardar para sempre todos os CPFs e históricos de compras desde 2017 na camada rápida, com um {{ttl|TTL}} de 1 ano pela data da compra para limpar o que for velho.”</div>
          <div>3. “Para economizar servidor, conectem o painel das diretorias direto no banco {{oltp|OLTP}} do checkout e deixem Comercial e Financeiro aplicarem cada um seus próprios filtros de faturamento.”</div>
        </div>
      `,
      rubric: [
        {
          id: 'hippo-kpi',
          label: 'Identifica o viés de {{hippo|HiPPO}} (buscar gráfico apenas para confirmar decisão pronta) e corrige a métrica de {{output|output}} técnico ("número de tabelas no ar") para um {{kpi|KPI}} verificável de resultado com fórmula, unidade, periodicidade e {{grao|grão}}.',
        },
        {
          id: 'rmodp-lgpd',
          label: 'Aponta a inversão do {{rmodp|RM-ODP}} ao começar pela ferramenta (Spark) antes dos pontos de vista Empresarial e Informacional, além da violação à {{lgpd|LGPD}} e ao {{dlm|DLM}} ao reter CPFs ({{pii|PII}}) indefinidamente sem arquivamento nem descarte planejado.',
        },
        {
          id: 'ttl-clock',
          label: 'Detecta a armadilha do relógio no {{ttl|TTL}}: aplicar 1 ano sobre a data da compra em registros de 2017 expirará 100% do histórico imediatamente, reforçando que janela e relógio são decisões de negócio ({{owner|Data Owner}}).',
        },
        {
          id: 'oltp-dw-mart',
          label: 'Reprova conectar {{bi|BI}} pesado ao banco {{oltp|OLTP}} (trava o checkout) e criar filtros departamentais isolados ({{silo|silos}}), propondo separar para {{olap|OLAP}} com {{dw|Data Warehouse}} integrado e {{mart|Data Marts}} via {{conf|dimensões conformadas}}.',
        },
      ],
      modelAnswer: 'A proposta apresenta quatro falhas graves. Primeiro, parte de {{hippo|HiPPO}} (buscar dados apenas para confirmar uma culpa já decidida) e usa um {{output|output}} técnico (“tabelas no ar”) em vez de um {{kpi|KPI}} verificável de atraso com fórmula, unidade, periodicidade e {{grao|grão}} de 1 linha por pedido. Segundo, inverte o {{rmodp|RM-ODP}} ao escolher tecnologia (Spark) antes dos pontos de vista Empresarial e Informacional, e viola a {{lgpd|LGPD}} e o {{dlm|Ciclo de Vida dos Dados}} ao guardar CPFs ({{pii|PII}}) indefinidamente sem mascaramento, arquivamento frio ou descarte planejado. Terceiro, cai na armadilha do relógio do {{ttl|TTL}}: aplicar 1 ano pela data da compra em históricos de 2017 apaga 100% dos registros na hora; janela e relógio (como <code>data_ingestao</code>) precisam ser definidos com o {{owner|Data Owner}}. Por fim, conectar painéis diretamente no {{oltp|OLTP}} degrada o checkout e permitir filtros isolados por diretoria gera {{silo|silos de dados}} com receitas conflitantes; a solução é separar a carga analítica para um ambiente {{olap|OLAP}} com {{dw|Data Warehouse}} integrado, variante no tempo e não volátil, servindo {{mart|Data Marts}} conectados por {{conf|dimensões conformadas}}.',
      caderno: '<b>Checklist de Diagnóstico (Lição 1.1):</b> (1) Decisão baseada em evidência, {{kpi|KPI}} com fórmula/unidade/periodicidade e {{grao|grão}} antes da ferramenta ({{rmodp|RM-ODP}}); (2) {{dlm|DLM}} completo com {{lgpd|LGPD}}, Data Quality Log no {{discovery|Data Discovery}} e relógio certo no {{ttl|TTL}}; (3) Separação {{oltp|OLTP}} vs. {{olap|OLAP}} com {{dw|DW}} (Inmon) e {{mart|Data Marts}} via {{conf|dimensões conformadas}}.',
    },
  ],
};
