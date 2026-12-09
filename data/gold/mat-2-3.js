/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 2.3 (Gold Standard)
   Regressão Linear & Logística, Teste de Hipótese & K-Means
   Blueprint: Q11 (Objetiva · Difícil · I-II-III) + Q22a (40% Dissertativa Q22)
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['mat-2-3'] = {
  id: 'mat-2-3',
  code: '2.3',
  axis: 'mat',
  axisLabel: 'Matemática',
  title: 'Regressão Linear & Logística, Teste de Hipótese & K-Means',
  nextUrl: 'study.html?id=neg-3-1',
  nextLabel: 'Lição 3.1 · BI, Inteligência de Mercado & Mapa Perceptual',

  terms: {
    ols: {
      pt: 'Mínimos Quadrados Ordinários',
      en: 'OLS (Ordinary Least Squares)',
      def: 'Método de estimação da regressão linear que escolhe os coeficientes minimizando a soma dos quadrados dos resíduos ($SSE$).',
    },
    residuo: {
      pt: 'Resíduo',
      en: 'Residual',
      def: 'Diferença entre o valor observado e o valor previsto pelo modelo: $e_i = y_i - \\hat{y}_i$. Positivo indica subestimação; negativo indica superestimação.',
    },
    r2: {
      pt: 'Coeficiente de Determinação',
      en: 'R-squared ($R^2$)',
      def: 'Proporção da variabilidade total da variável resposta $y$ explicada pelo modelo linear: $R^2 = 1 - SSE/SST$. Nunca diminui ao adicionar novos preditores.',
    },
    r2_adj: {
      pt: 'R² Ajustado',
      en: 'Adjusted R-squared',
      def: 'Versão do $R^2$ que penaliza o número de preditores $k$ pelos graus de liberdade ($n - k - 1$). Só sobe se a nova variável melhorar o ajuste mais do que o esperado por acaso.',
    },
    ceteris: {
      pt: 'Interpretação Condicional (Ceteris Paribus)',
      en: 'Holding Other Variables Constant',
      def: 'Em regressão múltipla, cada coeficiente $b_j$ mede a variação média esperada em $y$ por unidade de $x_j$ mantendo todos os demais preditores constantes.',
    },
    homoced: {
      pt: 'Homocedasticidade',
      en: 'Homoscedasticity',
      def: 'Condição em que a variância dos resíduos permanece constante ao longo de todos os valores previstos. Quando forma um funil ou leque, ocorre heterocedasticidade.',
    },
    colinear: {
      pt: 'Colinearidade',
      en: 'Collinearity / Multicollinearity',
      def: 'Correlação forte entre dois ou mais preditores na regressão múltipla. Torna os coeficientes instáveis e inflaciona seus erros padrão.',
    },
    lasso: {
      pt: 'Regularização Lasso (L1)',
      en: 'Lasso Regression (L1 Penalty)',
      def: 'Penalização baseada na soma dos valores absolutos dos coeficientes ($\\lambda \\sum |\\beta_j|$). Pode zerar coeficientes fracos, realizando seleção automática de variáveis.',
    },
    ridge: {
      pt: 'Regularização Ridge (L2)',
      en: 'Ridge Regression (L2 Penalty)',
      def: 'Penalização baseada na soma dos quadrados dos coeficientes ($\\lambda \\sum \\beta_j^2$). Encolhe coeficientes sem zerá-los, reduzindo variância sob colinearidade.',
    },
    logit: {
      pt: 'Função Logit (Log-Odds)',
      en: 'Logit / Log-Odds',
      def: 'Transformação $\\ln(p/(1-p))$ que mapeia uma probabilidade $p \\in (0,1)$ para toda a reta real $(-\\infty, +\\infty)$, permitindo modelá-la como combinação linear dos preditores.',
    },
    sigmoide: {
      pt: 'Função Sigmoide (Logit Inverso)',
      en: 'Sigmoid / Inverse Logit',
      def: 'Curva em S dada por $\\hat{p} = 1 / (1 + e^{-\\eta})$, que converte qualquer escore linear $\\eta$ em uma probabilidade válida entre $0$ e $1$.',
    },
    limiar: {
      pt: 'Limiar de Classificação',
      en: 'Classification Threshold',
      def: 'Ponto de corte $\\tau$ aplicado sobre a probabilidade prevista $\\hat{p}$ para decidir entre classe $1$ e classe $0$. Deve ser calibrado conforme os custos de FP e FN.',
    },
    confusao: {
      pt: 'Matriz de Confusão',
      en: 'Confusion Matrix',
      def: 'Tabela 2x2 que cruza classe real e classe prevista em Verdadeiros Positivos (VP), Falsos Positivos (FP), Falsos Negativos (FN) e Verdadeiros Negativos (VN).',
    },
    precisao: {
      pt: 'Precisão',
      en: 'Precision',
      def: 'Entre todos os casos que o modelo marcou como positivos, a fração que era realmente positiva: $VP / (VP + FP)$.',
    },
    recall: {
      pt: 'Sensibilidade (Recall)',
      en: 'Recall / Sensitivity',
      def: 'Entre todos os casos realmente positivos na base, a fração que o modelo conseguiu capturar: $VP / (VP + FN)$.',
    },
    roc_auc: {
      pt: 'Curva ROC e AUC',
      en: 'ROC Curve & Area Under Curve',
      def: 'A curva ROC traça Taxa de Verdadeiros Positivos versus Taxa de Falsos Positivos para todos os limiares possíveis. A AUC ($0{,}5$ a $1{,}0$) resume a capacidade discriminatória global.',
    },
    h0: {
      pt: 'Hipótese Nula',
      en: 'Null Hypothesis ($H_0$)',
      def: 'Afirmação conservadora de ausência de efeito, diferença igual a zero ou manutenção do status quo. É o cenário assumido como verdadeiro para calcular o p-valor.',
    },
    ha: {
      pt: 'Hipótese Alternativa',
      en: 'Alternative Hypothesis ($H_A$)',
      def: 'Afirmação que representa a presença de efeito ou mudança investigada. Deve ser definida como unilateral ou bilateral antes da inspeção dos dados.',
    },
    pvalor: {
      pt: 'p-valor',
      en: 'p-value',
      def: 'Probabilidade condicional $P(\\text{dados tão ou mais extremos} \\mid H_0 \\text{ verdadeira})$. Não é a probabilidade de $H_0$ ser verdadeira.',
    },
    alfa: {
      pt: 'Nível de Significância',
      en: 'Significance Level ($\\alpha$)',
      def: 'Limiar máximo tolerado para a taxa de Erro Tipo I (comumente $0{,}05$ ou $0{,}01$). Rejeitamos $H_0$ quando $p < \\alpha$.',
    },
    erro1: {
      pt: 'Erro Tipo I (Falso Positivo)',
      en: 'Type I Error ($\\alpha$)',
      def: 'Rejeitar a hipótese nula $H_0$ quando ela é verdadeira na realidade (alarme falso).',
    },
    erro2: {
      pt: 'Erro Tipo II (Falso Negativo)',
      en: 'Type II Error ($\\beta$)',
      def: 'Não rejeitar a hipótese nula $H_0$ quando ela é falsa na realidade (deixar um efeito real passar despercebido).',
    },
    se: {
      pt: 'Erro Padrão',
      en: 'Standard Error ($SE$)',
      def: 'Desvio-padrão da distribuição amostral de um estimador. Para a média, $SE = s/\\sqrt{n}$, diminuindo conforme o tamanho da amostra cresce.',
    },
    supervisionado: {
      pt: 'Aprendizado Supervisionado',
      en: 'Supervised Learning',
      def: 'Paradigma em que o modelo aprende a partir de exemplos rotulados $(x, y)$ para prever um alvo numérico (regressão) ou categórico (classificação).',
    },
    naosupervisionado: {
      pt: 'Aprendizado Não Supervisionado',
      en: 'Unsupervised Learning',
      def: 'Paradigma sem variável resposta rotulada: o algoritmo busca padrões latentes, grupos de similaridade ou estruturas nos dados (ex.: K-Means, PCA).',
    },
    centroide: {
      pt: 'Centróide',
      en: 'Centroid',
      def: 'Ponto central de um cluster no K-Means, calculado como a média vetorial de todas as observações atribuídas àquele grupo (não precisa coincidir com um registro real).',
    },
    wcss: {
      pt: 'WCSS (Inércia)',
      en: 'Within-Cluster Sum of Squares',
      def: 'Soma das distâncias quadráticas de cada ponto ao centróide do seu próprio cluster. Mede compactação interna e diminui sempre que $k$ aumenta.',
    },
    cotovelo: {
      pt: 'Método do Cotovelo',
      en: 'Elbow Method',
      def: 'Heurística visual para escolher $k$ observando o ponto na curva WCSS versus $k$ em que a queda da inércia passa a ter retornos marginais decrescentes.',
    },
    silhueta: {
      pt: 'Coeficiente de Silhueta',
      en: 'Silhouette Score',
      def: 'Métrica em $[-1, 1]$ que compara coesão interna $a(i)$ e separação para o cluster vizinho $b(i)$. Valores próximos de $1$ indicam boa separação; perto de $0$, sobreposição; negativos, má atribuição.',
    },
    davies: {
      pt: 'Índice Davies-Bouldin',
      en: 'Davies-Bouldin Index',
      def: 'Razão média entre a dispersão interna dos clusters e a distância entre seus centróides. Quanto menor o índice, melhor a separação entre os grupos.',
    },
    zscore: {
      pt: 'Padronização Z-score',
      en: 'Z-score Standardization',
      def: 'Transformação $z = (x - \\bar{x})/s$ que coloca todas as variáveis em média $0$ e desvio-padrão $1$, evitando que variáveis em escalas maiores dominem distâncias Euclidianas.',
    },
    kmedoids: {
      pt: 'k-medoids',
      en: 'k-medoids (PAM)',
      def: 'Alternativa ao K-Means que usa um ponto real da base (medóide) em vez da média como centro do cluster, tornando o agrupamento muito menos sensível a outliers.',
    },
    dbscan: {
      pt: 'DBSCAN',
      en: 'Density-Based Spatial Clustering',
      def: 'Algoritmo baseado em densidade (parâmetros eps e min_samples) que encontra clusters de formatos arbitrários não convexos, dispensa $k$ prévio e rotula outliers como ruído.',
    },
  },

  steps: [
    /* ══════════════════════════════════════════════════════════════════
       ARCO 1 — REGRESSÃO LINEAR & LOGÍSTICA
       ══════════════════════════════════════════════════════════════════ */
    {
      id: 'a1-open',
      kind: 'editorial',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'Três perguntas na mesma mesa de dados',
      arcBanner: 'Arco 1 · Regressão Linear & Logística',
      heading: 'Da linha de tendência à probabilidade de decisão',
      prose: [
        'Imagine que você assumiu a análise de dados da <b>Aura</b>, uma plataforma brasileira de eletrônicos seminovos e clube de assinatura de suporte técnico. Logo na segunda-feira de manhã, três times chegam à sua mesa com perguntas diferentes sobre a mesma base de clientes.',
        'O time de marketplace quer prever por quanto um fone usado será vendido antes de publicar o anúncio. O time de retenção quer estimar a chance de um assinante cancelar o plano no mês seguinte. E a equipe de produto quer saber se o novo fluxo de suporte realmente reduziu o tempo de resposta ou se a melhora foi apenas sorte da amostra.',
        'No fim da tarde, a diretoria ainda pede um quarto estudo: descobrir perfis naturais na base de clientes sem nenhum rótulo prévio. Cada uma dessas perguntas exige uma ferramenta estatística própria, com métricas de validação e limites que você precisa saber ler com precisão.',
      ],
      visualTitle: 'Mapa do nosso estudo de caso na Aura',
      visualBadge: '3 arcos conectados',
      visualHtml: `<div class="v-grid3">
        <div class="v-box hi">
          <span class="v-k">Arco 1 · Prever</span>
          <span class="v-t">Regressão Linear &amp; Logística</span>
          <span class="v-p">Preço esperado ($y$ contínuo) e probabilidade de cancelamento ($Y \\in \\{0,1\\}$).</span>
        </div>
        <div class="v-box">
          <span class="v-k">Arco 2 · Testar</span>
          <span class="v-t">Teste de Hipótese</span>
          <span class="v-p">Avaliar se a mudança no suporte supera o acaso via $p$-valor e controle de erros.</span>
        </div>
        <div class="v-box">
          <span class="v-k">Arco 3 · Segmentar</span>
          <span class="v-t">K-Means &amp; Limites</span>
          <span class="v-p">Agrupar clientes sem rótulos, validar $k$ e declarar limitações antes da ação.</span>
        </div>
      </div>`,
      caderno: 'A escolha do método nasce do tipo de pergunta: alvo numérico pede <b>regressão linear</b>; alvo binário pede <b>regressão logística</b>; comparação contra um padrão pede <b>teste de hipótese</b>; busca de grupos sem rótulo pede <b>clusterização</b>.',
    },

    {
      id: 'a1-ols',
      kind: 'split',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'Regressão linear simples, resíduos e mínimos quadrados',
      prose: [
        'Vamos começar pela primeira pergunta da Aura: estimar o preço de venda $y$ de um console ou fone seminovo com base no número de acessórios inclusos $x$. Quando traçamos um gráfico de dispersão, os pontos não formam uma linha perfeita, mas sobem juntos de forma visível.',
        'A regressão linear simples resume essa relação por uma reta $\\hat{y} = b_0 + b_1 x$, onde $b_0$ é o intercepto e $b_1$ é a inclinação. Como quase nenhum anúncio cai exatamente sobre a reta, cada observação carrega um {{residuo|resíduo}} $e_i = y_i - \\hat{y}_i$. Se $e_i > 0$, o preço real ficou acima da reta e o modelo subestimou; se $e_i < 0$, o modelo superestimou.',
        'Entre infinitas retas possíveis, o método dos {{ols|Mínimos Quadrados Ordinários}} escolhe exatamente aquela que minimiza a soma dos quadrados dos resíduos ($SSE$). Essa escolha decompõe toda a variação observada nos preços em duas parcelas ortogonais: o que a reta conseguiu explicar ($SSR$) e o que restou de erro ($SSE$).',
      ],
      caderno: 'Resíduo é sempre <b>observado menos previsto</b> ($e_i = y_i - \\hat{y}_i$). A decomposição da variabilidade satisfaz $SST = SSR + SSE$, e os mínimos quadrados minimizam $SSE = \\sum e_i^2$.',
      visualTitle: 'Reta OLS, resíduos e decomposição SST = SSR + SSE',
      visualBadge: 'Mínimos Quadrados',
      visualHtml: `<svg viewBox="0 0 460 215" style="width:100%;height:auto;display:block" role="img" aria-label="Gráfico de dispersão com reta de regressão linear e resíduos verticais">
        <rect x="0" y="0" width="460" height="215" rx="10" fill="var(--surface)"/>
        <g stroke="var(--hair)" stroke-width="1">
          <line x1="52" y1="180" x2="430" y2="180"/>
          <line x1="52" y1="24" x2="52" y2="180"/>
          <line x1="52" y1="140" x2="430" y2="140" stroke-dasharray="3 4"/>
          <line x1="52" y1="100" x2="430" y2="100" stroke-dasharray="3 4"/>
          <line x1="52" y1="60" x2="430" y2="60" stroke-dasharray="3 4"/>
        </g>
        <text x="240" y="202" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="var(--chrome)">Número de acessórios inclusos (x)</text>
        <text x="18" y="104" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="var(--chrome)" transform="rotate(-90 18 104)">Preço (y)</text>
        <line x1="68" y1="162" x2="416" y2="46" stroke="var(--mat)" stroke-width="2.5"/>
        <line x1="150" y1="134.7" x2="150" y2="105" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="255" y1="99.7" x2="255" y2="128" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="345" y1="69.7" x2="345" y2="48" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="95" cy="156" r="4.5" fill="var(--ink)"/>
        <circle cx="150" cy="105" r="5" fill="var(--ok)"/>
        <circle cx="205" cy="113" r="4.5" fill="var(--ink)"/>
        <circle cx="255" cy="128" r="5" fill="var(--bad)"/>
        <circle cx="305" cy="86" r="4.5" fill="var(--ink)"/>
        <circle cx="345" cy="48" r="5" fill="var(--ok)"/>
        <circle cx="395" cy="56" r="4.5" fill="var(--ink)"/>
        <text x="158" y="114" fill="var(--ok)" font-size="11" font-weight="600" font-family="var(--mono)">e &gt; 0 (subestimou)</text>
        <text x="263" y="133" fill="var(--bad)" font-size="11" font-weight="600" font-family="var(--mono)">e &lt; 0 (superestimou)</text>
        <text x="330" y="37" fill="var(--mat)" font-size="11" font-weight="600" font-family="var(--mono)">ŷ = b₀ + b₁x</text>
      </svg>
      <div class="v-formula">
        $$\\hat{y} = b_0 + b_1 x \\qquad e_i = y_i - \\hat{y}_i \\qquad SST = SSR + SSE$$
        <div class="f-cap">$\\sum(y_i - \\bar{y})^2 = \\sum(\\hat{y}_i - \\bar{y})^2 + \\sum(y_i - \\hat{y}_i)^2$. Quanto menor o $SSE$ em relação ao $SST$, melhor a reta acompanha os preços.</div>
      </div>`,
    },

    {
      id: 'a1-r2',
      kind: 'split',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'R² versus R² ajustado: a armadilha das variáveis extras',
      prose: [
        'Para saber quanto da variação nos preços o modelo explicou, usamos o {{r2|coeficiente de determinação}} $R^2 = 1 - SSE/SST$. Em uma regressão simples, ele equivale ao quadrado da correlação linear ($r^2$); em uma regressão múltipla, mede a fração da variância de $y$ capturada pelo conjunto de preditores.',
        'Aqui surge um detalhe enganoso que costuma iludir analistas apressados. Se você adicionar cinco colunas totalmente irrelevantes ao modelo, como o dia do mês em que o vendedor nasceu ou um número sorteado, o $R^2$ comum <b>nunca diminui</b>. Na pior das hipóteses ele fica igual, e quase sempre sobe um pouco porque o algoritmo aproveita coincidências do ruído.',
        'Por isso, quando comparamos modelos com números diferentes de preditores $k$, olhamos para o {{r2_adj|R² ajustado}}. Ele multiplica a fração de erro pelo fator de penalização $(n-1)/(n-k-1)$. Teste os botões ao lado para ver o que acontece na base de anúncios da Aura ($n = 141$) quando adicionamos preditores úteis e depois variáveis de ruído puro.',
      ],
      caderno: 'O $R^2$ comum nunca cai ao adicionar preditores (mesmo ruído). Use <b>$R^2_{\\text{adj}}$</b> para comparar modelos com $k$ diferente: $R^2_{\\text{adj}} = 1 - \\frac{\\text{Var}(e_i)}{\\text{Var}(y_i)}\\cdot\\frac{n-1}{n-k-1}$.',
      visualTitle: 'Simulador de R² vs. R² ajustado (n = 141)',
      visualBadge: 'Interativo',
      renderVisual: (vb, { rich }) => {
        const cases = [
          {
            id: 'base',
            label: 'k = 2 (base)',
            k: 2,
            varE: '28,40',
            r2: '0,658',
            r2a: '0,653',
            factor: '140 / 138 = 1,014',
            verdict: 'ok',
            msg: 'Modelo enxuto com condição do item e número de acessórios. Boa base inicial, mas ainda deixa variação relevante de fora.',
          },
          {
            id: 'util',
            label: 'k = 4 (+2 úteis)',
            k: 4,
            varE: '23,34',
            r2: '0,719',
            r2a: '0,711',
            factor: '140 / 136 = 1,029',
            verdict: 'hi',
            msg: 'As duas variáveis reais reduzem bastante a variância dos resíduos (de 28,40 para 23,34). Tanto $R^2$ quanto $R^2_{\\text{adj}}$ sobem de forma sólida.',
          },
          {
            id: 'ruido',
            label: 'k = 9 (+5 ruído)',
            k: 9,
            varE: '22,76',
            r2: '0,726',
            r2a: '0,702',
            factor: '140 / 131 = 1,069',
            verdict: 'bad',
            msg: 'Adicionamos 5 colunas aleatórias! O $R^2$ comum subiu ilusoriamente (0,719 para 0,726), mas a penalização $(n-1)/(n-k-1)$ puxou o $R^2_{\\text{adj}}$ para baixo (0,711 para 0,702).',
          },
        ];
        let active = 1;
        function draw() {
          const c = cases[active];
          vb.innerHTML = rich(`
            <div class="v-tabs">${cases.map((x, i) => `<button type="button" class="v-tab ${i === active ? 'on' : ''}" data-idx="${i}">${x.label}</button>`).join('')}</div>
            <div class="v-formula">
              $$R^2 = 1 - \\frac{SSE}{SST} \\qquad R^2_{\\text{adj}} = 1 - \\frac{\\text{Var}(e_i)}{\\text{Var}(y_i)} \\cdot \\frac{n - 1}{n - k - 1}$$
              <div class="f-cap">Com $n = 141$, $\\text{Var}(y_i) = 83{,}06$ e $\\text{Var}(e_i) = ${c.varE}$, o fator de penalização vale <code>${c.factor}</code>.</div>
            </div>
            <div class="v-grid2">
              <div class="v-box">
                <span class="v-k">R² comum (k = ${c.k})</span>
                <span class="v-t" style="font-family:var(--mono);font-size:22px">${c.r2}</span>
                <span class="v-p">Sempre igual ou maior quando $k$ cresce.</span>
              </div>
              <div class="v-box ${c.verdict}">
                <span class="v-k">R² ajustado (penaliza k)</span>
                <span class="v-t" style="font-family:var(--mono);font-size:22px">${c.r2a}</span>
                <span class="v-p">${c.verdict === 'bad' ? 'Caiu ao detectar variáveis sem valor real.' : 'Sobe apenas quando o ganho compensa os graus de liberdade.'}</span>
              </div>
            </div>
            <div class="v-box ${c.verdict}"><span class="v-p">${c.msg}</span></div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { active = +b.dataset.idx; draw(); }));
        }
        draw();
      },
    },

    {
      id: 'a1-mult',
      kind: 'split',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'Tabela de regressão múltipla, diagnóstico e regularização',
      prose: [
        'Quando rodamos a regressão múltipla nos anúncios da Aura, cada linha da tabela traz um coeficiente estimado, seu erro padrão e um p-valor. A leitura precisa ser sempre {{ceteris|condicional}}: o coeficiente de $+7{,}29$ em <code>acessorios</code> significa um aumento médio esperado de R$ 7,29 por acessório adicional, mantendo condição, foto e duração constantes.',
        'Dois cuidados evitam erros graves na leitura dessa tabela. Primeiro, cheque a sanidade do intercepto: quando $x = 0$ não existe no mundo real (por exemplo, um anúncio com duração de $0$ dias), o intercepto serve apenas como âncora matemática da reta e não tem interpretação isolada. Segundo, observe variáveis com p-valor alto (como <code>duracao_dias</code>, $p = 0{,}888$): não há evidência de efeito linear além do acaso.',
        'Por fim, inspecione os resíduos para checar linearidade e {{homoced|homocedasticidade}} (dispersão constante em torno de zero, sem curva nem funil), fique atento à {{colinear|colinearidade}} entre preditores parecidos, use {{lasso|Lasso (L1)}} ou {{ridge|Ridge (L2)}} contra sobreajuste e nunca confunda <b>associação</b> em dados observacionais com <b>causalidade</b>.',
      ],
      caderno: 'Na regressão múltipla: leia coeficientes em <b>ceteris paribus</b>; cheque se $x=0$ faz sentido no intercepto; valide linearidade e <b>homocedasticidade</b> nos resíduos; <b>Lasso (L1)</b> zera coeficientes e <b>Ridge (L2)</b> encolhe; dados observacionais mostram <b>associação, não causalidade</b>.',
      visualTitle: 'Leitura prática da regressão múltipla',
      visualBadge: '3 lentes',
      renderVisual: (vb, { rich }) => {
        let tab = 0;
        const tabs = ['Tabela de Coeficientes', 'Diagnóstico de Resíduos', 'Lasso (L1) vs. Ridge (L2)'];
        function draw() {
          let body = '';
          if (tab === 0) {
            body = `
              <table class="v-tbl">
                <thead><tr><th>Preditor</th><th class="num">Estimativa</th><th class="num">p-valor</th><th>Leitura condicional</th></tr></thead>
                <tbody>
                  <tr><td><b>Intercepto</b></td><td class="num">36,21</td><td class="num">&lt;0,001</td><td>Âncora matemática (duração = 0 não existe).</td></tr>
                  <tr class="ok"><td><b>cond_novo</b> (1=novo)</td><td class="num">+5,13</td><td class="num">&lt;0,001</td><td>+R$ 5,13 em média, mantendo demais fixas.</td></tr>
                  <tr class="ok"><td><b>acessorios</b></td><td class="num">+7,29</td><td class="num">&lt;0,001</td><td>+R$ 7,29 por item extra (ceteris paribus).</td></tr>
                  <tr><td><b>foto_catalogo</b></td><td class="num">+1,08</td><td class="num">0,309</td><td>Sem evidência estatística a 5%.</td></tr>
                  <tr class="bad"><td><b>duracao_dias</b></td><td class="num">-0,03</td><td class="num">0,888</td><td>Não significativo; candidato à remoção.</td></tr>
                </tbody>
              </table>
              <div class="v-box warn"><span class="v-k">Atenção causal</span><span class="v-p">Mesmo com $p &lt; 0{,}001$ e controles, anúncios observados não provam causalidade: variáveis omitidas (como reputação do vendedor) podem gerar confundimento.</span></div>`;
          } else if (tab === 1) {
            body = `
              <div class="v-grid3">
                <div class="v-box ok">
                  <span class="v-k">Adequado</span>
                  <svg viewBox="0 0 120 74" style="width:100%;height:auto"><line x1="8" y1="37" x2="112" y2="37" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="18" cy="26" r="2.6" fill="var(--ok)"/><circle cx="28" cy="48" r="2.6" fill="var(--ok)"/><circle cx="42" cy="31" r="2.6" fill="var(--ok)"/><circle cx="55" cy="46" r="2.6" fill="var(--ok)"/><circle cx="70" cy="24" r="2.6" fill="var(--ok)"/><circle cx="84" cy="49" r="2.6" fill="var(--ok)"/><circle cx="96" cy="33" r="2.6" fill="var(--ok)"/><circle cx="106" cy="43" r="2.6" fill="var(--ok)"/></svg>
                  <span class="v-p">Nuvem aleatória em torno de $0$: linearidade e variância constante.</span>
                </div>
                <div class="v-box bad">
                  <span class="v-k">Curvatura</span>
                  <svg viewBox="0 0 120 74" style="width:100%;height:auto"><line x1="8" y1="37" x2="112" y2="37" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="16" cy="54" r="2.6" fill="var(--bad)"/><circle cx="30" cy="36" r="2.6" fill="var(--bad)"/><circle cx="46" cy="22" r="2.6" fill="var(--bad)"/><circle cx="62" cy="18" r="2.6" fill="var(--bad)"/><circle cx="78" cy="24" r="2.6" fill="var(--bad)"/><circle cx="94" cy="38" r="2.6" fill="var(--bad)"/><circle cx="106" cy="55" r="2.6" fill="var(--bad)"/></svg>
                  <span class="v-p">Padrão curvo: relação não linear (termo polinomial ou transformação).</span>
                </div>
                <div class="v-box warn">
                  <span class="v-k">Funil (leque)</span>
                  <svg viewBox="0 0 120 74" style="width:100%;height:auto"><line x1="8" y1="37" x2="112" y2="37" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="18" cy="35" r="2.6" fill="var(--warn)"/><circle cx="28" cy="39" r="2.6" fill="var(--warn)"/><circle cx="44" cy="30" r="2.6" fill="var(--warn)"/><circle cx="54" cy="44" r="2.6" fill="var(--warn)"/><circle cx="74" cy="22" r="2.6" fill="var(--warn)"/><circle cx="84" cy="54" r="2.6" fill="var(--warn)"/><circle cx="102" cy="13" r="2.6" fill="var(--warn)"/><circle cx="106" cy="62" r="2.6" fill="var(--warn)"/></svg>
                  <span class="v-p">Heterocedasticidade: erro cresce com $\\hat{y}$, distorcendo p-valores.</span>
                </div>
              </div>
              <div class="v-box"><span class="v-p">Complemente com o <b>gráfico Q-Q normal</b> (resíduos próximos da diagonal confirmam normalidade) e cheque {{colinear|colinearidade}} entre preditores redundantes.</span></div>`;
          } else {
            body = `
              <div class="v-grid2">
                <div class="v-box hi">
                  <span class="v-k">Lasso · Penalização L1</span>
                  <span class="v-t">Soma dos módulos: $\\lambda \\sum |\\beta_j|$</span>
                  <span class="v-p">Empurra coeficientes fracos <b>exatamente para zero</b>, fazendo seleção automática de variáveis e gerando modelos mais esparsos.</span>
                </div>
                <div class="v-box">
                  <span class="v-k">Ridge · Penalização L2</span>
                  <span class="v-t">Soma dos quadrados: $\\lambda \\sum \\beta_j^2$</span>
                  <span class="v-p"><b>Encolhe</b> todos os coeficientes suavemente sem zerá-los. Estabiliza estimativas quando há forte {{colinear|colinearidade}}.</span>
                </div>
              </div>
              <div class="v-box"><span class="v-p">O hiperparâmetro $\\lambda$ controla o equilíbrio entre viés e variância para combater o sobreajuste (<i>overfitting</i>) medido em erro quadrático médio (MSE).</span></div>`;
          }
          vb.innerHTML = rich(`
            <div class="v-tabs">${tabs.map((t, i) => `<button type="button" class="v-tab ${i === tab ? 'on' : ''}" data-t="${i}">${t}</button>`).join('')}</div>
            ${body}
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { tab = +b.dataset.t; draw(); }));
        }
        draw();
      },
    },

    {
      id: 'a1-logit',
      kind: 'split',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'Regressão logística: do escore linear à probabilidade',
      prose: [
        'Agora passamos para a segunda pergunta da Aura: prever se um assinante vai cancelar o plano no próximo mês ($Y = 1$) ou renovar ($Y = 0$). Se tentássemos ajustar uma reta linear comum sobre zeros e uns, ela facilmente produziria valores absurdos como $-0{,}20$ ou $+1{,}35$, que não existem como probabilidade.',
        'A regressão logística resolve esse impasse modelando o {{logit|log-odds}} (logaritmo da razão de chances) como uma equação linear $\\eta = \\beta_0 + \\beta_1 x$, e depois comprimindo $\\eta$ com a função {{sigmoide|sigmoide}} para que $\\hat{p}$ permaneça sempre entre $0$ e $1$.',
        'Preste muita atenção à leitura dos coeficientes. Se uma variável tem $\\beta_1 = +1{,}70$, isso <b>não</b> significa "+170% na probabilidade" nem "+1,70 em $p$". Significa que o log-odds sobe $1{,}70$ mantendo o resto constante. O sinal de $\\beta$ dá a direção da probabilidade ($\\beta > 0$ aumenta $\\hat{p}$; $\\beta < 0$ reduz $\\hat{p}$), mas o ganho em pontos percentuais depende de onde o cliente está na curva em S.',
      ],
      caderno: 'Na logística ($Y \\in \\{0,1\\}$): $\\text{logit}(p) = \\ln\\!\\left(\\frac{p}{1-p}\\right) = \\beta_0 + \\beta_1 x$ e $\\hat{p} = \\frac{1}{1+e^{-\\eta}}$. Leia $\\beta$ em <b>log-odds</b> (o sinal mostra se $\\hat{p}$ sobe ou desce), nunca como variação direta na probabilidade.',
      visualTitle: 'Curva sigmoide e leitura correta de β',
      visualBadge: 'Interativo',
      renderVisual: (vb, { rich }) => {
        // Worked example inspired by OpenIntro spam / Aura churn
        const scenarios = [
          { lbl: 'x = 0 (envio único)', eta: -2.12, p: 0.107, pct: '10,7%', cx: 148, cy: 132, note: 'Com $x = 0$: $\\eta = -2{,}12 \\implies \\hat{p} = \\frac{1}{1+e^{2{,}12}} \\approx 0{,}11$ (11%).' },
          { lbl: 'x = 1 (envio múltiplo)', eta: -3.93, p: 0.019, pct: '1,9%', cx: 90, cy: 147, note: 'Como $\\beta_1 = -1{,}81 < 0$, ativar $x = 1$ leva $\\eta$ para $-3{,}93$ e derruba $\\hat{p}$ de 11% para apenas 2%.' },
          { lbl: 'η = 0 (ponto neutro)', eta: 0.0, p: 0.50, pct: '50,0%', cx: 225, cy: 84, note: 'Quando o escore linear $\\eta = 0$, a chance é $e^0 = 1$ (1 para 1) e a probabilidade exata é $\\hat{p} = 0{,}50$.' },
          { lbl: 'η = +1,70 (risco alto)', eta: 1.7, p: 0.846, pct: '84,6%', cx: 294, cy: 36, note: 'Subir $\\eta$ em $+1{,}70$ a partir de $0$ leva $\\hat{p}$ de 50% para 84,6% (+34,6 p.p.), nunca "+170% de probabilidade"!' },
        ];
        let cur = 0;
        function draw() {
          const s = scenarios[cur];
          vb.innerHTML = rich(`
            <div class="v-formula">
              $$\\begin{gathered} \\text{logit}(p) = \\ln\\!\\left(\\frac{p}{1 - p}\\right) = \\beta_0 + \\beta_1 x \\\\[6pt] \\hat{p} = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x)}} \\end{gathered}$$
              <div class="f-cap">Exemplo com filtro de spam: $\\text{logit}(\\hat{p}) = -2{,}12 - 1{,}81 \\cdot x$.</div>
            </div>
            <div class="v-tabs">${scenarios.map((x, i) => `<button type="button" class="v-tab ${i === cur ? 'on' : ''}" data-i="${i}">${x.lbl}</button>`).join('')}</div>
            <svg viewBox="0 0 450 170" style="width:100%;height:auto;display:block" role="img" aria-label="Curva sigmoide ligando o escore linear eta à probabilidade p">
              <rect x="0" y="0" width="450" height="170" rx="10" fill="var(--surface)"/>
              <line x1="48" y1="150" x2="425" y2="150" stroke="var(--hair)" stroke-width="1"/>
              <line x1="48" y1="18" x2="425" y2="18" stroke="var(--hair)" stroke-dasharray="3 4"/>
              <line x1="48" y1="84" x2="425" y2="84" stroke="var(--hair)" stroke-dasharray="3 4"/>
              <line x1="225" y1="16" x2="225" y2="152" stroke="var(--hair)" stroke-dasharray="3 4"/>
              <text x="40" y="22" text-anchor="end" fill="var(--muted)" font-size="10.5" font-family="var(--mono)">1,0</text>
              <text x="40" y="88" text-anchor="end" fill="var(--muted)" font-size="10.5" font-family="var(--mono)">0,5</text>
              <text x="40" y="153" text-anchor="end" fill="var(--muted)" font-size="10.5" font-family="var(--mono)">0,0</text>
              <text x="225" y="164" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="var(--mono)">η = 0</text>
              <path d="M 55 149 C 125 149, 175 140, 225 84 C 275 28, 325 19, 415 19" fill="none" stroke="var(--mat)" stroke-width="2.8"/>
              <line x1="${s.cx}" y1="150" x2="${s.cx}" y2="${s.cy}" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="3 3"/>
              <line x1="48" y1="${s.cy}" x2="${s.cx}" y2="${s.cy}" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="3 3"/>
              <circle cx="${s.cx}" cy="${s.cy}" r="6" fill="var(--brand)" stroke="var(--card)" stroke-width="2"/>
              <text x="${s.cx > 260 ? s.cx - 10 : s.cx + 10}" y="${s.cy < 45 ? s.cy + 16 : s.cy - 8}" text-anchor="${s.cx > 260 ? 'end' : 'start'}" fill="var(--ink)" font-size="11.5" font-weight="600" font-family="var(--mono)">η = ${s.eta.toFixed(2).replace('.', ',')} → p̂ = ${s.pct}</text>
            </svg>
            <div class="v-box hi"><span class="v-p">${s.note}</span></div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { cur = +b.dataset.i; draw(); }));
        }
        draw();
      },
    },

    {
      id: 'a1-class',
      kind: 'split',
      arc: 'Arco 1 · Modelos Preditivos',
      title: 'Limiar de decisão, Matriz de Confusão e ROC/AUC',
      prose: [
        'A regressão logística entrega uma probabilidade $\\hat{p}$ entre $0$ e $1$, mas o time de retenção da Aura precisa de uma ação concreta: mandar ou não o cupom de retenção para aquele cliente? Para transformar probabilidade em classe, definimos um {{limiar|limiar de classificação}} $\\tau$.',
        'Esse corte não precisa ficar preso em $0{,}50$. Tudo depende da assimetria dos custos de erro. Num filtro de spam, bloquear um e-mail legítimo de um cliente importante (Falso Positivo) custa muito mais caro do que deixar um spam passar (Falso Negativo), então subimos o limiar para algo como $0{,}75$. Já na retenção de clientes de alto valor, perder um cancelamento real sai mais caro do que enviar um desconto extra, então baixamos o limiar para $0{,}25$.',
        'Para medir o desempenho real de qualquer classificador, construímos a {{confusao|Matriz de Confusão}} e calculamos acurácia, {{precisao|precisão}}, {{recall|recall}} e a {{roc_auc|Curva ROC / AUC}}. Guarde esta fronteira com firmeza: <b>$R^2$ avalia regressão linear (alvo contínuo)</b>, enquanto <b>acurácia, precisão, recall e AUC avaliam classificação</b>.',
      ],
      caderno: '<b>$R^2$ é para regressão linear; Matriz de Confusão, precisão, recall e ROC/AUC são para classificação.</b> Escolha o limiar $\\tau$ pelo custo relativo entre Falsos Positivos (FP) e Falsos Negativos (FN).',
      visualTitle: 'Trade-off de limiar na Matriz de Confusão (n = 1.000)',
      visualBadge: 'Interativo',
      renderVisual: (vb, { rich }) => {
        const cuts = [
          {
            tau: '0,25 (sensível)',
            vp: 174, fn: 26, fp: 160, vn: 640,
            prec: '52,1%', rec: '87,0%',
            desc: 'Captura 87% dos cancelamentos reais (FN baixo), mas dispara muitos cupons desnecessários (FP = 160). Bom quando perder o cliente custa caro.',
          },
          {
            tau: '0,50 (padrão)',
            vp: 142, fn: 58, fp: 68, vn: 732,
            prec: '67,6%', rec: '71,0%',
            desc: 'Ponto intermediário equilibrado entre falsos alarmes e cancelamentos perdidos.',
          },
          {
            tau: '0,75 (conservador)',
            vp: 92, fn: 108, fp: 18, vn: 782,
            prec: '83,6%', rec: '46,0%',
            desc: 'Quase não gera falsos positivos (alta precisão de 83,6%), mas deixa passar metade dos casos positivos. Útil em filtro de spam rigoroso.',
          },
        ];
        let idx = 1;
        function draw() {
          const c = cuts[idx];
          vb.innerHTML = rich(`
            <div class="v-tabs">${cuts.map((x, i) => `<button type="button" class="v-tab ${i === idx ? 'on' : ''}" data-c="${i}">Limiar τ = ${x.tau}</button>`).join('')}</div>
            <table class="v-tbl">
              <thead><tr><th>Realidade \\ Previsão</th><th class="num">Previsto Positivo (1)</th><th class="num">Previsto Negativo (0)</th></tr></thead>
              <tbody>
                <tr><td><b>Positivo real (200)</b></td><td class="num" style="color:var(--ok)"><b>VP = ${c.vp}</b></td><td class="num" style="color:var(--bad)"><b>FN = ${c.fn}</b></td></tr>
                <tr><td><b>Negativo real (800)</b></td><td class="num" style="color:var(--warn)"><b>FP = ${c.fp}</b></td><td class="num" style="color:var(--ok)"><b>VN = ${c.vn}</b></td></tr>
              </tbody>
            </table>
            <div class="v-grid2">
              <div class="v-box hi"><span class="v-k">Precisão = VP/(VP+FP)</span><span class="v-t" style="font-family:var(--mono)">${c.prec}</span><span class="v-p">Qualidade dos alertas disparados.</span></div>
              <div class="v-box hi"><span class="v-k">Recall = VP/(VP+FN)</span><span class="v-t" style="font-family:var(--mono)">${c.rec}</span><span class="v-p">Cobertura dos positivos reais.</span></div>
            </div>
            <div class="v-box"><span class="v-p">${c.desc} Para comparar modelos sem fixar um único $\\tau$, olhe a <b>AUC da curva ROC</b> (0,5 = chute aleatório; 1,0 = separação perfeita).</span></div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { idx = +b.dataset.c; draw(); }));
        }
        draw();
      },
    },

    /* ══════════════════════════════════════════════════════════════════
       ARCO 2 — TESTE DE HIPÓTESE (P-VALOR & ERROS TIPO I / II)
       ══════════════════════════════════════════════════════════════════ */
    {
      id: 'a2-hyp',
      kind: 'split',
      arc: 'Arco 2 · Teste de Hipótese',
      title: 'Hipótese nula, alternativa e a regra antes dos dados',
      arcBanner: 'Arco 2 · Teste de Hipótese',
      prose: [
        'Com o modelo de retenção apontando que atrasos no atendimento elevam o risco de cancelamento, o time de produto da Aura desenhou um novo fluxo de suporte. Antes de aplicar a mudança para toda a empresa, precisamos verificar se a nova média de tempo de atendimento (ou de horas de uso) realmente difere do padrão histórico $\\mu_0$ ou se a variação veio apenas do acaso amostral.',
        'Todo teste de hipótese começa definindo duas afirmações concorrentes. A {{h0|hipótese nula}} ($H_0$) representa o status quo ou ausência de efeito, sempre escrita com igualdade ($\\mu = \\mu_0$). A {{ha|hipótese alternativa}} ($H_A$) expressa a mudança investigada: pode ser <b>bilateral</b> ($\\mu \\neq \\mu_0$) quando qualquer direção importa, ou <b>unilateral</b> ($\\mu > \\mu_0$ ou $\\mu < \\mu_0$) quando só faz sentido testar um lado.',
        'Existe uma regra de ouro inegociável: você precisa escolher entre teste unilateral e bilateral <b>antes de olhar os dados</b>. Se alguém planeja um teste bilateral a $\\alpha = 5\\%$, olha a amostra, percebe que a média subiu e troca para unilateral para cortar o p-valor pela metade, a taxa real de falso positivo dobra de $5\\%$ para $10\\%$. Antes de rodar o cálculo, valide também as condições de inferência: independência das observações, tamanho amostral adequado ($n \\ge 30$) e ausência de assimetria extrema sem controle.',
      ],
      caderno: '$H_0$ é sempre igualdade (status quo / sem efeito). Escolha $H_A$ unilateral ou bilateral <b>antes</b> de olhar os dados: trocar depois dobra o Erro Tipo I.',
      visualTitle: 'Estrutura de H₀ vs. Hₐ e regiões de rejeição',
      visualBadge: 'Bilateral vs. Unilateral',
      visualHtml: `<div class="v-grid2">
        <div class="v-box hi">
          <span class="v-k">Teste Bilateral</span>
          <span class="v-t">$H_0: \\mu = \\mu_0$ vs. $H_A: \\mu \\neq \\mu_0$</span>
          <svg viewBox="0 0 180 78" style="width:100%;height:auto;margin-top:4px">
            <path d="M 10 66 Q 48 65 68 38 Q 90 10 112 38 Q 132 65 170 66" fill="none" stroke="var(--ink-2)" stroke-width="1.8"/>
            <path d="M 10 66 Q 28 65 40 58 L 40 66 Z" fill="var(--bad)" opacity="0.55"/>
            <path d="M 140 58 Q 152 65 170 66 L 140 66 Z" fill="var(--bad)" opacity="0.55"/>
            <line x1="10" y1="66" x2="170" y2="66" stroke="var(--hair-2)"/>
            <text x="26" y="54" fill="var(--bad)" font-size="9.5" font-family="var(--mono)">α/2</text>
            <text x="142" y="54" fill="var(--bad)" font-size="9.5" font-family="var(--mono)">α/2</text>
          </svg>
          <span class="v-p">Divide $\\alpha$ igualmente nas duas caudas ($2{,}5\\%$ em cada ponta se $\\alpha = 5\\%$).</span>
        </div>
        <div class="v-box">
          <span class="v-k">Teste Unilateral</span>
          <span class="v-t">$H_0: \\mu = \\mu_0$ vs. $H_A: \\mu > \\mu_0$</span>
          <svg viewBox="0 0 180 78" style="width:100%;height:auto;margin-top:4px">
            <path d="M 10 66 Q 48 65 68 38 Q 90 10 112 38 Q 132 65 170 66" fill="none" stroke="var(--ink-2)" stroke-width="1.8"/>
            <path d="M 128 50 Q 146 64 170 66 L 128 66 Z" fill="var(--mat)" opacity="0.55"/>
            <line x1="10" y1="66" x2="170" y2="66" stroke="var(--hair-2)"/>
            <text x="136" y="50" fill="var(--mat)" font-size="9.5" font-family="var(--mono)">α inteiro</text>
          </svg>
          <span class="v-p">Concentra todo $\\alpha$ em uma só cauda. Só é válido se definido a priori.</span>
        </div>
      </div>
      <div class="v-box warn"><span class="v-k">Condições de inferência</span><span class="v-p">Cheque <b>independência</b> entre observações, tamanho amostral ($n \\ge 30$ para o Teorema Central do Limite estabilizar a média) e ausência de outliers extremos distorcendo $s$.</span></div>`,
    },

    {
      id: 'a2-pval',
      kind: 'split',
      arc: 'Arco 2 · Teste de Hipótese',
      title: 'Estatística Z, definição formal do p-valor e decisão',
      prose: [
        'Com $H_0$ e $H_A$ definidas, medimos quantos {{se|erros padrão}} a nossa média amostral $\\bar{x}$ se afastou do valor nulo $\\mu_0$ usando a estatística $Z = (\\bar{x} - \\mu_0)/(s/\\sqrt{n})$. Em um estudo clássico com $n = 110$ participantes, média $\\bar{x} = 7{,}42$ e desvio-padrão $s = 1{,}75$ testando $H_0: \\mu = 7$ contra $H_A: \\mu > 7$, temos $SE \\approx 0{,}17$ e $Z = (7{,}42 - 7)/0{,}17 = 2{,}47$, o que resulta em $p = 0{,}007$.',
        'O que esse número $0{,}007$ significa exatamente? A definição formal do {{pvalor|p-valor}} é a probabilidade condicional de observar dados tão ou mais extremos a favor de $H_A$, <b>supondo que $H_0$ seja verdadeira</b>. Ele <b>não</b> é "a probabilidade de $H_0$ ser verdadeira" e <b>não</b> é "a chance de o resultado ter acontecido por puro acaso".',
        'A regra de decisão compara o $p$-valor com o {{alfa|nível de significância}} $\\alpha$. Se $p < \\alpha$, rejeitamos $H_0$ (a evidência contra o status quo é forte). Se $p \\ge \\alpha$, dizemos que <b>não rejeitamos $H_0$</b>: falta evidência suficiente, mas jamais "aceitamos" ou "provamos" que $H_0$ é verdadeira. O mesmo raciocínio aparece na dualidade com o Intervalo de Confiança: se $\\mu_0$ cai fora do IC de $95\\%$, rejeitamos $H_0$ no teste bilateral a $\\alpha = 0{,}05$.',
      ],
      caderno: '<b>p-valor</b> $= P(\\text{dados tão ou mais extremos} \\mid H_0 \\text{ verdadeira})$. Nunca diga "probabilidade de $H_0$ ser verdadeira". Se $p \\ge \\alpha$, <b>não rejeitamos $H_0$</b> (jamais aceitamos ou provamos $H_0$).',
      visualTitle: 'Cálculo de Z e o que o p-valor realmente significa',
      visualBadge: 'Conceito crítico',
      visualHtml: `<div class="v-formula">
        $$\\begin{gathered} Z = \\frac{\\bar{x} - \\mu_0}{SE_{\\bar{x}}}, \\qquad SE_{\\bar{x}} = \\frac{s}{\\sqrt{n}} \\\\[8pt] p\\text{-valor} = P(\\text{dados tão ou mais extremos} \\mid H_0 \\text{ verdadeira}) \\end{gathered}$$
        <div class="f-cap">Exemplo: $n = 110$, $\\bar{x} = 7{,}42$, $s = 1{,}75$, $\\mu_0 = 7 \\implies SE \\approx 0{,}17$, $Z = 2{,}47$, $p = 0{,}007 &lt; 0{,}05$ (rejeita $H_0$).</div>
      </div>
      <div class="v-grid2">
        <div class="v-box ok">
          <span class="v-k">Leitura correta</span>
          <span class="v-p">Assumindo que $H_0$ é verdadeira, só em $0{,}7\\%$ das amostras veríamos uma média tão alta quanto $7{,}42$ ou maior.</span>
        </div>
        <div class="v-box bad">
          <span class="v-k">Leitura incorreta</span>
          <span class="v-p">"Existe $0{,}7\\%$ de probabilidade de $H_0$ ser verdadeira" ou "como $p &gt; \\alpha$, provamos que $H_0$ é verdadeira".</span>
        </div>
      </div>
      <table class="v-tbl">
        <thead><tr><th>Resultado</th><th>Decisão correta</th><th>Frase proibida</th></tr></thead>
        <tbody>
          <tr class="ok"><td><b>$p &lt; \\alpha$</b></td><td>Rejeitamos $H_0$ (evidência estatística a favor de $H_A$).</td><td>"Provamos $H_A$ com 100% de certeza."</td></tr>
          <tr class="hi"><td><b>$p \\ge \\alpha$</b></td><td><b>Não rejeitamos $H_0$</b> (evidência insuficiente).</td><td>"Aceitamos / provamos que $H_0$ é verdadeira."</td></tr>
        </tbody>
      </table>`,
    },

    {
      id: 'a2-err',
      kind: 'split',
      arc: 'Arco 2 · Teste de Hipótese',
      title: 'Erro Tipo I, Erro Tipo II e o trade-off do nível α',
      prose: [
        'Como decidimos a partir de uma amostra e não da população inteira, qualquer teste pode errar de duas maneiras opostas. A analogia do tribunal torna a diferença inesquecível: $H_0$ é a presunção de inocência do réu, e $H_A$ é a culpa.',
        'Condenar um inocente equivale ao {{erro1|Erro Tipo I}} ($\\alpha$, falso positivo): rejeitamos $H_0$ quando ela era verdadeira. Absolver um culpado equivale ao {{erro2|Erro Tipo II}} ($\\beta$, falso negativo): deixamos de rejeitar $H_0$ quando ela era falsa na realidade. Quando $p \\ge \\alpha$ e não rejeitamos $H_0$, o risco remanescente que nos preocupa é justamente o Erro Tipo II.',
        'Os dois erros formam uma gangorra quando o tamanho da amostra $n$ está fixo. Se você torna o critério muito rigoroso baixando $\\alpha$ de $0{,}05$ para $0{,}01$, fica mais difícil condenar um inocente (menos Erro Tipo I), mas fica mais fácil absolver um culpado (mais Erro Tipo II). Alterne os níveis de $\\alpha$ ao lado para ver como a escolha depende do custo real de cada erro.',
      ],
      caderno: '<b>Erro Tipo I ($\\alpha$):</b> rejeitar $H_0$ verdadeira (falso positivo / condenar inocente). <b>Erro Tipo II ($\\beta$):</b> não rejeitar $H_0$ falsa (falso negativo / absolver culpado). Reduzir $\\alpha$ (ex.: $0{,}01$) diminui Erro I, mas aumenta Erro II.',
      visualTitle: 'Matriz 2x2 de erros e seletor de α',
      visualBadge: 'Interativo',
      renderVisual: (vb, { rich }) => {
        const levels = [
          {
            a: 'α = 0,01 (rigoroso)',
            t1: 'Muito baixo (1%)',
            t2: 'Mais alto (β cresce)',
            use: 'Exige evidência fortíssima para rejeitar $H_0$. Ideal quando um falso positivo gera prejuízo severo, como aprovar um fármaco ineficaz ou lançar uma mudança cara e arriscada.',
            cls: 'hi',
          },
          {
            a: 'α = 0,05 (padrão)',
            t1: 'Moderado (5%)',
            t2: 'Equilibrado',
            use: 'Convenção padrão em testes A/B e ciência aplicada quando falsos positivos e falsos negativos têm custos intermediários.',
            cls: 'ok',
          },
          {
            a: 'α = 0,10 (sensível)',
            t1: 'Mais alto (10%)',
            t2: 'Mais baixo (β cai)',
            use: 'Facilita detectar efeitos reais em triagens iniciais ou problemas onde deixar um defeito passar (falso negativo) custa mais do que investigar um alarme falso.',
            cls: 'warn',
          },
        ];
        let sel = 1;
        function draw() {
          const lv = levels[sel];
          vb.innerHTML = rich(`
            <table class="v-tbl">
              <thead><tr><th>Decisão do teste \\ Realidade</th><th>$H_0$ é verdadeira (Inocente)</th><th>$H_0$ é falsa (Culpado)</th></tr></thead>
              <tbody>
                <tr><td><b>Rejeita $H_0$</b> (Condena)</td><td style="background:var(--bad-soft)"><b>Erro Tipo I ($\\alpha$)</b><br>Falso Positivo</td><td style="background:var(--ok-soft)"><b>Decisão correta</b><br>Poder ($1 - \\beta$)</td></tr>
                <tr><td><b>Não rejeita $H_0$</b> (Absolve)</td><td style="background:var(--ok-soft)"><b>Decisão correta</b><br>Confiança ($1 - \\alpha$)</td><td style="background:var(--warn-soft)"><b>Erro Tipo II ($\\beta$)</b><br>Falso Negativo</td></tr>
              </tbody>
            </table>
            <div class="v-tabs">${levels.map((x, i) => `<button type="button" class="v-tab ${i === sel ? 'on' : ''}" data-l="${i}">${x.a}</button>`).join('')}</div>
            <div class="v-grid2">
              <div class="v-box bad"><span class="v-k">Risco de Erro Tipo I</span><span class="v-t">${lv.t1}</span></div>
              <div class="v-box warn"><span class="v-k">Risco de Erro Tipo II</span><span class="v-t">${lv.t2}</span></div>
            </div>
            <div class="v-box ${lv.cls}"><span class="v-p">${lv.use}</span></div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.l; draw(); }));
        }
        draw();
      },
    },

    {
      id: 'a2-effect',
      kind: 'split',
      arc: 'Arco 2 · Teste de Hipótese',
      title: 'Significância estatística não é relevância prática',
      prose: [
        'Suponha agora que a Aura rodou um experimento de botão de checkout em $250{.}000$ sessões. O relatório volta comemorando "$p < 0{,}001$!" porque o ticket médio subiu de R$ 150,00 para R$ 150,04. Um ganho de quatro centavos justifica reescrever a tela inteira?',
        'Olhe para a fórmula do {{se|erro padrão}} $SE = s/\\sqrt{n}$. Quando o tamanho da amostra $n$ fica gigantesco, o denominador $\\sqrt{n}$ explode e o erro padrão encolhe quase a zero. Como consequência, a estatística $Z = (\\bar{x} - \\mu_0)/SE$ fica enorme mesmo para diferenças minúsculas que não movem o ponteiro do negócio.',
        'Por isso, o $p$-valor responde apenas a uma pergunta: a diferença observada é improvável sob $H_0$? Ele não diz se o efeito é grande, rentável ou relevante. Em qualquer decisão orientada por dados, avalie sempre o par completo: <b>significância estatística</b> ($p < \\alpha$) junto com a <b>magnitude do efeito</b> (relevância prática).',
      ],
      caderno: '<b>Significância estatística ($p$ pequeno) $\\neq$ relevância prática (tamanho do efeito).</b> Em amostras gigantes, $SE = s/\\sqrt{n}$ fica minúsculo e diferenças irrelevantes dão $p &lt; 0{,}001$.',
      visualTitle: 'Mesmo efeito minúsculo (+R$ 0,04) em dois tamanhos de amostra',
      visualBadge: 'Efeito do tamanho n',
      visualHtml: `<table class="v-tbl">
        <thead><tr><th>Métrica do experimento</th><th class="num">Amostra piloto<br>($n = 400$)</th><th class="num">Base gigante<br>($n = 250{.}000$)</th></tr></thead>
        <tbody>
          <tr><td><b>Diferença observada</b> ($\\bar{x} - \\mu_0$)</td><td class="num">+R$ 0,04</td><td class="num">+R$ 0,04</td></tr>
          <tr><td><b>Desvio-padrão</b> ($s$)</td><td class="num">R$ 5,00</td><td class="num">R$ 5,00</td></tr>
          <tr><td><b>Erro padrão</b> ($SE = s/\\sqrt{n}$)</td><td class="num">R$ 0,25</td><td class="num">R$ 0,01</td></tr>
          <tr><td><b>Estatística $Z$</b></td><td class="num">0,16</td><td class="num"><b>4,00</b></td></tr>
          <tr class="hi"><td><b>p-valor bilateral</b></td><td class="num">0,873<br><span style="font-family:var(--body);font-size:11.5px;color:var(--muted)">(não rejeita)</span></td><td class="num"><b>0,00006</b><br><span style="font-family:var(--body);font-size:11.5px;color:var(--mat)">(&lt; 0,001)</span></td></tr>
          <tr class="warn"><td><b>Relevância para o negócio</b></td><td style="text-align:right">Irrelevante (+0,03%)</td><td style="text-align:right">Continua irrelevante (+0,03%)</td></tr>
        </tbody>
      </table>
      <div class="v-box hi"><span class="v-k">Regra de ouro</span><span class="v-p">Um $p$-valor minúsculo prova apenas que a amostra grande detectou uma diferença diferente de zero; cabe ao analista checar se a magnitude do efeito paga o custo da ação.</span></div>`,
    },

    /* ══════════════════════════════════════════════════════════════════
       ARCO 3 — SEGMENTAÇÃO COM K-MEANS & LIMITES DE MODELOS
       ══════════════════════════════════════════════════════════════════ */
    {
      id: 'a3-kmeans',
      kind: 'split',
      arc: 'Arco 3 · Segmentação & Limites',
      title: 'Aprendizado não supervisionado e o ciclo do K-Means',
      arcBanner: 'Arco 3 · Segmentação com K-Means & Limites',
      prose: [
        'Chegamos à quarta demanda da diretoria da Aura. Até aqui, trabalhamos com {{supervisionado|aprendizado supervisionado}}: cada anúncio tinha um preço real $y$ e cada assinante tinha um rótulo de cancelamento $Y \\in \\{0, 1\\}$. Agora não existe coluna-alvo. A diretoria quer descobrir grupos naturais de clientes a partir de frequência de compra, ticket médio e tempo de casa.',
        'Esse é o terreno do {{naosupervisionado|aprendizado não supervisionado}}, e o algoritmo mais usado para segmentação é o <b>K-Means</b>. Você escolhe previamente o número de grupos $k$, posiciona $k$ {{centroide|centróides}} iniciais e entra num ciclo iterativo simples de duas etapas: primeiro, cada cliente é atribuído ao centróide mais próximo pela distância Euclidiana; depois, cada centróide é recalculado como a <b>média vetorial</b> de todos os clientes naquele grupo.',
        'O ciclo repete até que nenhum cliente mude de grupo (convergência) ou até atingir um limite de iterações. Repare num detalhe importante: como o centróide é uma média das coordenadas, ele representa o perfil típico do cluster, mas quase nunca coincide com um cliente real da tabela. Clique nas 4 etapas ao lado para acompanhar o algoritmo convergindo.',
      ],
      caderno: '<b>K-Means</b> é não supervisionado (sem rótulos). Ciclo: (1) definir $k$ e inicializar centróides → (2) atribuir pontos pela distância Euclidiana → (3) recalcular centróides como média vetorial → (4) repetir até convergir.',
      visualTitle: 'Ciclo iterativo do K-Means (k = 2)',
      visualBadge: 'Interativo',
      renderVisual: (vb, { rich }) => {
        const frames = [
          {
            lbl: '1. Inicializar',
            c1: [120, 125], c2: [240, 130],
            cols: ['var(--muted)', 'var(--muted)', 'var(--muted)', 'var(--muted)', 'var(--muted)', 'var(--muted)', 'var(--muted)', 'var(--muted)'],
            txt: 'Definimos $k = 2$ previamente e sorteamos duas posições iniciais para os centróides (estrelas/losangos). Nenhum ponto foi rotulado ainda.',
          },
          {
            lbl: '2. Atribuir',
            c1: [120, 125], c2: [240, 130],
            cols: ['var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--brand)', 'var(--brand)', 'var(--brand)', 'var(--brand)'],
            txt: 'Cada cliente mede sua distância Euclidiana até os dois centróides e entra no cluster do centróide mais próximo.',
          },
          {
            lbl: '3. Recalcular',
            c1: [108, 60], c2: [322, 126],
            cols: ['var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--brand)', 'var(--brand)', 'var(--brand)', 'var(--brand)'],
            txt: 'Cada centróide desliza para a média vetorial $(x, y)$ dos clientes atribuídos ao seu grupo. Note que o centróide cai no meio da nuvem, não sobre um ponto específico.',
          },
          {
            lbl: '4. Convergir',
            c1: [108, 60], c2: [322, 126],
            cols: ['var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--mat)', 'var(--brand)', 'var(--brand)', 'var(--brand)', 'var(--brand)'],
            txt: 'Reatribuímos os pontos com os novos centróides. Como nenhum cliente trocou de grupo, a partição estabilizou e o algoritmo convergiu.',
          },
        ];
        const pts = [[82, 48], [105, 76], [126, 44], [119, 72], [295, 118], [322, 144], [344, 110], [327, 132]];
        let step = 0;
        function draw() {
          const f = frames[step];
          vb.innerHTML = rich(`
            <div class="v-tabs">${frames.map((x, i) => `<button type="button" class="v-tab ${i === step ? 'on' : ''}" data-s="${i}">${x.lbl}</button>`).join('')}</div>
            <svg viewBox="0 0 430 185" style="width:100%;height:auto;display:block" role="img" aria-label="Etapas do algoritmo K-Means com dois centróides">
              <rect x="0" y="0" width="430" height="185" rx="10" fill="var(--surface)"/>
              ${step === 3 ? `<circle cx="108" cy="60" r="46" fill="var(--mat-soft)" stroke="var(--mat-line)" stroke-dasharray="4 3"/><circle cx="322" cy="126" r="46" fill="var(--brand-soft)" stroke="var(--brand)" stroke-dasharray="4 3" opacity="0.7"/>` : ''}
              ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${f.cols[i]}"/>`).join('')}
              <rect x="${f.c1[0] - 6}" y="${f.c1[1] - 6}" width="12" height="12" rx="2" transform="rotate(45 ${f.c1[0]} ${f.c1[1]})" fill="var(--mat)" stroke="var(--card)" stroke-width="2"/>
              <rect x="${f.c2[0] - 6}" y="${f.c2[1] - 6}" width="12" height="12" rx="2" transform="rotate(45 ${f.c2[0]} ${f.c2[1]})" fill="var(--brand)" stroke="var(--card)" stroke-width="2"/>
              <text x="16" y="172" fill="var(--muted)" font-size="10.5" font-family="var(--chrome)">Losangos = centróides (média vetorial) · Círculos = clientes</text>
            </svg>
            <div class="v-box hi"><span class="v-p">${f.txt}</span></div>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => b.addEventListener('click', () => { step = +b.dataset.s; draw(); }));
        }
        draw();
      },
    },

    {
      id: 'a3-metrics',
      kind: 'split',
      arc: 'Arco 3 · Segmentação & Limites',
      title: 'Como escolher k e validar clusters: Cotovelo, Silhueta e Davies-Bouldin',
      prose: [
        'Como não há gabarito no aprendizado não supervisionado, como saber se a base da Aura se divide melhor em $k = 3$ ou $k = 6$ perfis? A primeira métrica é a {{wcss|WCSS (inércia)}}, a soma das distâncias quadráticas de cada ponto ao centróide do seu grupo. Quanto menor a WCSS, mais compactos estão os clusters.',
        'Só que a WCSS sempre diminui quando aumentamos $k$ (no extremo $k = N$, cada cliente vira seu próprio cluster e $WCSS = 0$). Por isso usamos o {{cotovelo|Método do Cotovelo}}: plotamos WCSS contra $k$ e procuramos a dobra em que adicionar novos grupos passa a gerar ganhos marginais pequenos.',
        'Para complementar o cotovelo, medimos a qualidade da separação com o {{silhueta|Coeficiente de Silhueta}} $S \\in [-1, 1]$ e com o {{davies|Índice Davies-Bouldin}}. Na Silhueta, valores próximos de $+1$ indicam clientes bem coesos dentro do próprio grupo e distantes dos vizinhos; perto de $0$ indica fronteiras ambíguas; valores negativos indicam pontos provavelmente atribuídos ao cluster errado. No Davies-Bouldin, a lógica é inversa: <b>quanto menor, melhor</b>.',
      ],
      caderno: '<b>WCSS + Cotovelo:</b> escolhe $k$ no ponto de retornos decrescentes. <b>Silhueta ($[-1, 1]$):</b> perto de $1$ = bem separado, $0$ = ambíguo, $&lt;0$ = mal atribuído. <b>Davies-Bouldin:</b> quanto menor, melhor.',
      visualTitle: 'Fórmulas e leitura das 3 métricas de clusterização',
      visualBadge: 'Validação sem rótulos',
      visualHtml: `<div class="v-formula">
        $$\\begin{gathered} \\text{WCSS} = \\sum_{j=1}^{k} \\sum_{x_i \\in C_j} \\| x_i - \\mu_j \\|_2^2 \\\\[8pt] S = \\frac{1}{N} \\sum_{i=1}^{N} \\frac{b(i) - a(i)}{\\max\\{a(i), b(i)\\}} \\end{gathered}$$
        <div class="f-cap">$a(i)$ é a distância média do ponto $i$ aos colegas do mesmo cluster; $b(i)$ é a menor distância média até outro cluster vizinho.</div>
      </div>
      <div class="v-grid2">
        <div class="v-box">
          <span class="v-k">Método do Cotovelo (WCSS × k)</span>
          <svg viewBox="0 0 200 96" style="width:100%;height:auto;margin-top:4px">
            <line x1="26" y1="80" x2="188" y2="80" stroke="var(--hair-2)"/>
            <line x1="26" y1="12" x2="26" y2="80" stroke="var(--hair-2)"/>
            <polyline points="38,18 68,42 98,60 128,67 158,71 182,74" fill="none" stroke="var(--mat)" stroke-width="2.2"/>
            <circle cx="38" cy="18" r="3.2" fill="var(--ink-2)"/>
            <circle cx="68" cy="42" r="3.2" fill="var(--ink-2)"/>
            <circle cx="98" cy="60" r="5" fill="var(--brand)"/>
            <circle cx="128" cy="67" r="3.2" fill="var(--ink-2)"/>
            <circle cx="158" cy="71" r="3.2" fill="var(--ink-2)"/>
            <text x="104" y="51" fill="var(--brand)" font-size="10" font-weight="600" font-family="var(--mono)">cotovelo (k = 3)</text>
            <text x="38" y="92" text-anchor="middle" fill="var(--muted)" font-size="9" font-family="var(--mono)">1</text>
            <text x="68" y="92" text-anchor="middle" fill="var(--muted)" font-size="9" font-family="var(--mono)">2</text>
            <text x="98" y="92" text-anchor="middle" fill="var(--brand)" font-size="9" font-weight="700" font-family="var(--mono)">3</text>
            <text x="128" y="92" text-anchor="middle" fill="var(--muted)" font-size="9" font-family="var(--mono)">4</text>
            <text x="158" y="92" text-anchor="middle" fill="var(--muted)" font-size="9" font-family="var(--mono)">5</text>
          </svg>
        </div>
        <div class="v-box">
          <span class="v-k">Escala da Silhueta &amp; Davies-Bouldin</span>
          <div class="v-flow" style="margin-top:4px;gap:6px">
            <div class="v-p"><b style="color:var(--ok)">S perto de +1:</b> clusters compactos e bem separados.</div>
            <div class="v-p"><b style="color:var(--warn)">S perto de 0:</b> pontos na fronteira entre grupos.</div>
            <div class="v-p"><b style="color:var(--bad)">S &lt; 0:</b> observações provavelmente no cluster errado.</div>
            <div class="v-p"><b>Davies-Bouldin:</b> dispersão interna / distância entre centróides (<b>menor = melhor</b>).</div>
          </div>
        </div>
      </div>`,
    },

    {
      id: 'a3-limits',
      kind: 'split',
      arc: 'Arco 3 · Segmentação & Limites',
      title: 'Os 5 limites críticos do K-Means e suas alternativas',
      prose: [
        'Rodar o K-Means leva poucas linhas de código, mas apresentar uma segmentação sem declarar seus limites pode levar a diretoria da Aura a investir mal o orçamento de marketing. Existem cinco limites estruturais que você precisa checar sempre.',
        'Primeiro, o algoritmo <b>exige $k$ prévio</b>: ele vai dividir a base em $k$ pedaços mesmo que não exista estrutura natural ali. Segundo, como usa distância Euclidiana, ele é <b>muito sensível à escala</b>: se a renda entra em reais (de 1.000 a 50.000) e a frequência em unidades (de 1 a 12), a renda domina o cálculo sozinha, exigindo {{zscore|padronização Z-score}} prévia. Terceiro, como os centróides são médias, <b>outliers extremos puxam o centro do grupo</b> (alternativa: {{kmedoids|k-medoids}}).',
        'Quarto, o resultado depende da <b>inicialização aleatória</b>, o que pede múltiplas rodadas escolhendo a solução de menor WCSS. Quinto, o K-Means assume <b>clusters convexos, aproximadamente esféricos e de tamanhos parecidos</b>: diante de formatos curvos em meia-lua ou anéis, ele fatia o grupo ao meio com cortes retos. Nesses casos não convexos, algoritmos de densidade como o {{dbscan|DBSCAN}} (com parâmetros <code>eps</code> e <code>min_samples</code>) funcionam muito melhor e ainda isolam ruído automaticamente.',
      ],
      caderno: '<b>Os 5 limites do K-Means:</b> (1) exige $k$ prévio; (2) sensível à escala (exige Z-score); (3) sensível a outliers (alternativa: k-medoids); (4) sensível à inicialização (rodar múltiplas sementes); (5) assume clusters convexos/esféricos (alternativa para formatos arbitrários: <b>DBSCAN</b>).',
      visualTitle: 'Os 5 limites do K-Means e geometria não convexa',
      visualBadge: 'Essencial para decisão',
      visualHtml: `<div class="v-flow">
        <div class="v-step"><span class="v-n">1</span><div><b>Exige $k$ prévio:</b> precisa de heurísticas como Cotovelo, Silhueta e validação de negócio.</div></div>
        <div class="v-step hi"><span class="v-n">2</span><div><b>Sensível à escala:</b> variáveis em reais esmagam variáveis em unidades se você não aplicar {{zscore|Z-score}} antes.</div></div>
        <div class="v-step"><span class="v-n">3</span><div><b>Sensível a outliers:</b> valores extremos distorcem a média do centróide. Alternativa: {{kmedoids|k-medoids}}.</div></div>
        <div class="v-step"><span class="v-n">4</span><div><b>Sensível à inicialização:</b> sementes ruins prendem em mínimos locais; rode múltiplas inicializações e escolha a menor WCSS.</div></div>
        <div class="v-step hi"><span class="v-n">5</span><div><b>Assume clusters convexos/esféricos:</b> falha em formatos de meia-lua ou anel; use {{dbscan|DBSCAN}} (densidade).</div></div>
      </div>
      <div class="v-grid2">
        <div class="v-box bad">
          <span class="v-k">K-Means em formato "banana"</span>
          <svg viewBox="0 0 180 68" style="width:100%;height:auto">
            <path d="M 22 48 Q 70 12 118 42" fill="none" stroke="var(--mat)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
            <path d="M 62 26 Q 110 60 158 24" fill="none" stroke="var(--brand)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
            <line x1="90" y1="6" x2="90" y2="62" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 3"/>
          </svg>
          <span class="v-p">Corta as duas luas ao meio porque traça fronteiras retas.</span>
        </div>
        <div class="v-box ok">
          <span class="v-k">DBSCAN (densidade)</span>
          <svg viewBox="0 0 180 68" style="width:100%;height:auto">
            <path d="M 22 48 Q 70 12 118 42" fill="none" stroke="var(--ok)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
            <path d="M 62 26 Q 110 60 158 24" fill="none" stroke="var(--mat)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
            <circle cx="164" cy="54" r="3" fill="var(--muted)"/>
          </svg>
          <span class="v-p">Segue a densidade contínua e ainda rotula ponto isolado como ruído.</span>
        </div>
      </div>`,
    },

    {
      id: 'a3-bridge',
      kind: 'editorial',
      arc: 'Arco 3 · Segmentação & Limites',
      title: 'Da análise à decisão: interpretar o modelo e declarar seus limites',
      heading: 'Como apresentar um modelo sem prometer o que os dados não sustentam',
      prose: [
        'Quando você entrega um modelo preditivo ou uma segmentação para uma diretoria, uma resposta completa sempre caminha sobre duas pernas. A primeira perna é a <b>interpretação técnica traduzida para o negócio</b>: o que os coeficientes ou os centróides realmente mostram e quão confiável é o ajuste segundo a métrica certa.',
        'A segunda perna, frequentemente esquecida, é a <b>declaração explícita dos limites metodológicos</b>. Mostrar que você enxerga onde o modelo pode falhar (escala sem padronizar, outliers, colinearidade, extrapolação ou ausência de prova causal) não enfraquece a recomendação; pelo contrário, é o que impede decisões caras baseadas em ilusões estatísticas.',
        'Revise o quadro-síntese abaixo e, nos próximos passos, coloque todo esse raciocínio à prova em cenários novos no estilo de simulado e numa análise dissertativa completa.',
      ],
      visualTitle: 'Roteiro de duas pernas: Interpretação + Limites obrigatórios',
      visualBadge: 'Síntese dos 3 arcos',
      visualHtml: `<table class="v-tbl">
        <thead><tr><th>Família de modelo</th><th>Perna 1 · O que interpretar</th><th>Perna 2 · Limites a explicitar</th></tr></thead>
        <tbody>
          <tr>
            <td><b>Regressão Linear</b></td>
            <td>Coeficientes em <i>ceteris paribus</i> com unidades, $R^2_{\\text{adj}}$, $p$-valores e magnitude prática do efeito.</td>
            <td>Associação $\\neq$ causalidade; linearidade e homocedasticidade nos resíduos; colinearidade; não extrapolar fora da faixa observada ($x=0$).</td>
          </tr>
          <tr>
            <td><b>Regressão Logística</b></td>
            <td>Sinal de $\\beta$ em log-odds (direção da probabilidade), Matriz de Confusão, precisão, recall e ROC/AUC.</td>
            <td>$\\beta$ não é variação direta em $p$; limiar $\\tau$ exige balancear custos assimétricos de FP vs. FN; sem prova causal.</td>
          </tr>
          <tr class="hi">
            <td><b>Segmentação K-Means</b></td>
            <td>Perfil de cada cluster pelas coordenadas dos centróides, volume de registros, escolha de $k$ (Cotovelo/WCSS) e Silhueta / Davies-Bouldin.</td>
            <td>Exige $k$ prévio; sensível a escala (precisa Z-score); sensível a outliers (k-medoids); inicialização; assume clusters convexos/esféricos (DBSCAN).</td>
          </tr>
        </tbody>
      </table>`,
      caderno: 'Toda recomendação baseada em modelo exige duas entregas: <b>(1) interpretação dos números</b> (coeficientes/centróides + métricas adequadas) e <b>(2) limites metodológicos explícitos</b> antes de agir.',
    },

    /* ══════════════════════════════════════════════════════════════════
       SIMULADO — 6 QUESTÕES OBJETIVAS (Q11) + 1 DISSERTATIVA (Q22a)
       ══════════════════════════════════════════════════════════════════ */
    {
      id: 'q-r2-class',
      kind: 'multi',
      arc: 'Simulado · Q11',
      title: 'Regressão linear vs. logística e métricas de ajuste',
      examTag: 'Q11 · Enade I, II, III',
      stem: 'Cenário novo, mesma lógica. A equipe de ciência de dados de uma fintech construiu dois modelos sobre a base histórica de clientes: um modelo de <b>regressão linear múltipla</b> para estimar o gasto mensal em cartão ($R^2 = 0{,}72$; $R^2_{\\text{adj}} = 0{,}71$) e um modelo de <b>regressão logística</b> para classificar inadimplência ($Y \\in \\{0, 1\\}$). Avalie as afirmações a seguir:',
      statements: [
        'Se a equipe adicionar ao modelo linear variáveis compostas apenas por ruído aleatório, o {{r2|$R^2$ comum}} nunca diminuirá, mas o {{r2_adj|R² ajustado}} tenderá a cair por penalizar o aumento no número de preditores $k$.',
        'Para avaliar a qualidade preditiva da regressão logística de inadimplência, o $R^2$ comum dos mínimos quadrados é a métrica principal, dispensando {{confusao|Matriz de Confusão}}, {{precisao|precisão}}, {{recall|recall}} ou {{roc_auc|AUC}}.',
        'Na regressão linear múltipla com dados observacionais, obter $p < 0{,}001$ para o limite de crédito comprova automaticamente que elevar o limite causa o aumento observado nos gastos.',
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas II está correta.',
        'Apenas I e III estão corretas.',
        'Apenas II e III estão corretas.',
        'I, II e III estão corretas.',
      ],
      ans: 0,
      exp: '<ul><li><b>I (Verdadeira):</b> O $R^2$ comum nunca decresce ao incluir novos preditores; o $R^2_{\\text{adj}}$ aplica o fator $(n-1)/(n-k-1)$ e cai quando variáveis de ruído não reduzem o erro o suficiente.</li><li><b>II (Falsa):</b> $R^2$ de mínimos quadrados avalia regressão linear (alvo contínuo). Classificação binária é avaliada com Matriz de Confusão, acurácia, precisão, recall e Curva ROC/AUC.</li><li><b>III (Falsa):</b> Mesmo com $p < 0{,}001$ e múltiplos controles, dados observacionais mostram <b>associação, não causalidade</b> (pode haver causalidade reversa ou confundimento por renda).</li></ul>',
      caderno: 'Armadilha clássica: $R^2_{\\text{adj}}$ penaliza variáveis inúteis na regressão linear; classificação usa Matriz de Confusão/AUC (não $R^2$); $p &lt; 0{,}001$ em dados observacionais não prova causalidade.',
    },

    {
      id: 'q-logit-sign',
      kind: 'mc',
      arc: 'Simulado · Q11',
      title: 'Interpretação de coeficientes na regressão logística',
      examTag: 'Q11 · Regressão Logística',
      stem: 'Uma seguradora ajustou o modelo de regressão logística abaixo para prever o cancelamento da apólice ($Y = 1$), com ambos os preditores estatisticamente significativos a $\\alpha = 0{,}05$:',
      contextHtml: '$$\\text{logit}(\\hat{p}) = -2{,}40 + 1{,}70 \\cdot \\text{sinistro\\_negado} - 0{,}85 \\cdot \\text{debito\\_automatico}$$<p style="margin-top:6px">Onde <code>sinistro_negado</code> $= 1$ se o cliente teve um sinistro negado no último ano e <code>debito_automatico</code> $= 1$ se paga em débito automático.</p>',
      opts: [
        'Ter um sinistro negado aumenta a probabilidade de cancelamento em exatamente $170$ pontos percentuais.',
        'Ter um sinistro negado multiplica a probabilidade de cancelamento por $1{,}70$, independentemente das demais variáveis.',
        'Mantendo o débito automático constante, ter um sinistro negado eleva o {{logit|log-odds}} em $1{,}70$ (aumentando a probabilidade estimada de cancelamento), enquanto o débito automático reduz essa probabilidade por ter coeficiente negativo.',
        'Para obter a probabilidade estimada de cancelamento de um cliente com sinistro negado e sem débito automático, basta calcular $-2{,}40 + 1{,}70 = -0{,}70$ e descartar o sinal negativo.',
        'Na etapa de decisão, o {{limiar|limiar de classificação}} deve ser mantido obrigatoriamente em $0{,}50$, pois falsos positivos e falsos negativos possuem o mesmo impacto econômico.',
      ],
      ans: 2,
      exp: 'Na regressão logística, os coeficientes $\\beta$ atuam diretamente na escala do <b>log-odds</b> ($\\ln(p/(1-p))$), e não em pontos percentuais de probabilidade. O sinal positivo ($+1{,}70$) indica aumento na probabilidade estimada de $Y=1$ mantendo as demais variáveis constantes, e o sinal negativo ($-0{,}85$) indica redução. Para converter $\\eta = -0{,}70$ em probabilidade, aplicamos a sigmoide: $\\hat{p} = 1/(1+e^{0{,}70}) \\approx 0{,}332$ (33,2%). Além disso, o limiar deve ser calibrado conforme a assimetria de custos entre FP e FN.',
      caderno: 'Coeficiente logístico $\\beta = +1{,}70$ nunca significa "+170% de probabilidade": significa $+1{,}70$ no <b>log-odds</b>, indicando direção crescente de $\\hat{p}$ pela sigmoide.',
    },

    {
      id: 'q-pval-def',
      kind: 'multi',
      arc: 'Simulado · Q11',
      title: 'Definição do p-valor, não rejeição e troca post-hoc',
      examTag: 'Q11 · Enade I, II, III',
      stem: 'Um aplicativo de entregas realizou um teste A/B bilateral ($\\alpha = 0{,}05$) para verificar se um novo algoritmo de roteirização altera o tempo médio de entrega em relação ao padrão atual ($H_0: \\mu_{\\text{novo}} = \\mu_{\\text{atual}}$). Ao final da coleta, a equipe obteve $p = 0{,}082$. Avalie as afirmações:',
      statements: [
        'O valor $p = 0{,}082$ significa que existe $8{,}2\\%$ de probabilidade de a {{h0|hipótese nula}} $H_0$ ser verdadeira.',
        'Como $p \\ge \\alpha$, a decisão correta é <b>não rejeitar $H_0$</b> por falta de evidência suficiente; isso não prova que os algoritmos são idênticos e mantém o risco de {{erro2|Erro Tipo II}} caso exista diferença real.',
        'Se, após notar que o novo algoritmo teve média ligeiramente menor na amostra, a equipe converter o teste para unilateral dividindo o p-valor por 2 ($p = 0{,}041$) para rejeitar $H_0$, a taxa real de {{erro1|Erro Tipo I}} continuará controlada em $5\\%$.',
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas II está correta.',
        'Apenas III está correta.',
        'Apenas I e II estão corretas.',
        'Apenas II e III estão corretas.',
      ],
      ans: 1,
      exp: '<ul><li><b>I (Falsa):</b> Armadilha clássica! O {{pvalor|p-valor}} é $P(\\text{dados tão ou mais extremos} \\mid H_0 \\text{ verdadeira})$, jamais a probabilidade de $H_0$ ser verdadeira.</li><li><b>II (Verdadeira):</b> Quando $p = 0{,}082 \\ge 0{,}05$, não rejeitamos $H_0$. Não rejeitar não equivale a provar $H_0$, e se o novo algoritmo for de fato melhor, teremos cometido um Erro Tipo II (falso negativo).</li><li><b>III (Falsa):</b> Trocar de teste bilateral para unilateral depois de olhar a direção dos dados dobra a taxa efetiva de Erro Tipo I (de $5\\%$ para $10\\%$).</li></ul>',
    },

    {
      id: 'q-errors-tradeoff',
      kind: 'ar',
      arc: 'Simulado · Q11',
      title: 'Trade-off entre Erro Tipo I e Erro Tipo II',
      examTag: 'Q11 · Asserção-Razão',
      stem: 'Analise as asserções a seguir sobre o controle de erros em um teste de hipótese para triagem de falhas críticas em equipamentos médicos (mantendo o tamanho amostral fixo) e a relação proposta entre elas:',
      p1: 'Reduzir o {{alfa|nível de significância}} $\\alpha$ de $0{,}05$ para $0{,}001$ em um protocolo de triagem para uma falha grave aumenta o risco de liberar equipamentos defeituosos sem detecção.',
      p2: 'Tornar o critério de rejeição de $H_0$ mais rigoroso diminui a probabilidade de {{erro1|Erro Tipo I}} (falso positivo), mas, para um mesmo tamanho amostral, eleva a probabilidade de {{erro2|Erro Tipo II}} ($\\beta$, falso negativo).',
      ans: 0,
      exp: 'Ambas as asserções são verdadeiras e a segunda explica exatamente o mecanismo da primeira. Ao baixar $\\alpha$ de $0{,}05$ para $0{,}001$ com $n$ fixo, exigimos evidência muito mais extrema para acionar o alarme (rejeitar $H_0$). Isso reduz alarmes falsos (Erro Tipo I), mas aumenta a chance de não rejeitar $H_0$ quando há defeito real (Erro Tipo II).',
    },

    {
      id: 'q-sig-practical',
      kind: 'multi',
      arc: 'Simulado · Q11',
      title: 'Significância estatística versus relevância prática em Big Data',
      examTag: 'Q11 · Enade I, II, III',
      stem: 'Uma plataforma de streaming testou uma mudança de cor no botão de reprodução com $n = 400{.}000$ assinantes por grupo. O tempo médio diário assistido subiu de $42\\text{ min }00\\text{ s}$ para $42\\text{ min }01{,}8\\text{ s}$ ($+1{,}8$ segundos), resultando em $p = 0{,}0004$ frente a $\\alpha = 0{,}01$. Avalie as afirmações:',
      statements: [
        'O {{pvalor|p-valor}} de $0{,}0004$ indica que, assumindo $H_0$ verdadeira (nenhum efeito), seria muito improvável observar uma diferença tão ou mais extrema apenas por flutuação amostral.',
        'Como $p = 0{,}0004$ é muito inferior a $\\alpha = 0{,}01$, o ganho de $1{,}8$ segundos comprova automaticamente alta relevância prática e forte impacto econômico para o negócio.',
        'Em amostras muito grandes, o {{se|erro padrão}} $SE = s/\\sqrt{n}$ torna-se muito pequeno, fazendo com que diferenças minúsculas produzam estatísticas $Z$ elevadas e p-valores bem abaixo de $\\alpha$.',
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas II está correta.',
        'Apenas I e III estão corretas.',
        'Apenas II e III estão corretas.',
        'I, II e III estão corretas.',
      ],
      ans: 2,
      exp: '<ul><li><b>I (Verdadeira):</b> Descreve exatamente a definição condicional do p-valor sob $H_0$.</li><li><b>II (Falsa):</b> Confunde significância estatística com magnitude prática. Um acréscimo de $1{,}8$ segundos em $42$ minutos ($+0{,}07\\%$) é irrelevante na prática, independentemente de quão pequeno seja o p-valor.</li><li><b>III (Verdadeira):</b> Como $SE = s/\\sqrt{n}$ cai com $\\sqrt{n}$, grandes bases de dados têm altíssimo poder para detectar diferenças ínfimas.</li></ul>',
    },

    {
      id: 'q-kmeans-limits',
      kind: 'multi',
      arc: 'Simulado · Q11',
      title: 'Diagnóstico técnico de uma segmentação K-Means',
      examTag: 'Q11 · Enade I, II, III',
      stem: 'Um analista aplicou o algoritmo <b>K-Means</b> diretamente sobre uma tabela de clientes contendo <i>renda mensal</i> (de R$ 1.500 a R$ 80.000) e <i>acessos semanais</i> (de 1 a 14), sem nenhuma padronização prévia. O resultado exibiu {{silhueta|Coeficiente de Silhueta}} médio de $0{,}18$ e isolou dois clientes bilionários em um cluster próprio. Avalie as afirmações:',
      statements: [
        'Sem {{zscore|padronização Z-score}}, a distância Euclidiana usada no K-Means fica dominada pela variável de maior escala numérica (renda mensal), diluindo a contribuição dos acessos semanais.',
        'O Coeficiente de Silhueta de $0{,}18$ demonstra clusters extremamente compactos e bem separados, dispensando revisão do número de grupos $k$ ou do pré-processamento.',
        'Como o K-Means atualiza {{centroide|centróides}} pela média vetorial e assume clusters convexos, outliers extremos distorcem os grupos e geometrias não convexas podem exigir alternativas como {{kmedoids|k-medoids}} ou {{dbscan|DBSCAN}}.',
      ],
      opts: [
        'Apenas I está correta.',
        'Apenas II está correta.',
        'Apenas I e II estão corretas.',
        'Apenas I e III estão corretas.',
        'I, II e III estão corretas.',
      ],
      ans: 3,
      exp: '<ul><li><b>I (Verdadeira):</b> A distância Euclidiana soma diferenças quadráticas brutas; dezenas de milhares na renda esmagam diferenças de poucas unidades nos acessos sem Z-score.</li><li><b>II (Falsa):</b> A Silhueta varia em $[-1, 1]$. Um valor de $0{,}18$ está próximo de $0$, indicando forte sobreposição e fronteiras ambíguas entre grupos (boa separação fica próxima de $1$).</li><li><b>III (Verdadeira):</b> Outliers puxam a média do centróide (onde k-medoids é mais robusto), e o K-Means falha em clusters de formatos arbitrários não convexos (onde o DBSCAN se destaca).</li></ul>',
    },

    {
      id: 'q-essay-q22a',
      kind: 'essay',
      gradeKind: 'essay',
      arc: 'Simulado · Q22a',
      title: 'Dissertativa: Interpretação de K-Means e declaração de limites',
      badge: 'Dissertativa · Rubrica Q22a',
      examTag: 'Q22a · 40% da Dissertativa Q22',
      prompt: '<b>Cenário novo, mesma lógica.</b> A rede de moda omnichannel <b>Luma</b> aplicou K-Means sobre $42{.}000$ clientes ativos para orientar o orçamento trimestral de CRM. Com base na tabela e nas notas técnicas abaixo, responda em dois blocos claros:<br><b>(a)</b> Interprete os 3 perfis de clientes a partir dos centróides e avalie a qualidade da segmentação usando o {{cotovelo|Método do Cotovelo}} ({{wcss|WCSS}}) e a {{silhueta|Silhueta}} ($0{,}62$).<br><b>(b)</b> Aponte explicitamente <b>pelo menos 3 limites metodológicos</b> presentes nessa modelagem com K-Means e recomende os ajustes técnicos necessários antes de a diretoria aprovar a campanha.',
      contextHtml: `<table class="v-tbl">
        <thead><tr><th>Cluster</th><th class="num">Clientes</th><th class="num">Renda Anual (centróide)</th><th class="num">Compras / ano</th><th class="num">Ticket Médio</th></tr></thead>
        <tbody>
          <tr><td><b>Cluster 1</b></td><td class="num">24.800 (59%)</td><td class="num">R$ 42.000</td><td class="num">2,1</td><td class="num">R$ 190</td></tr>
          <tr><td><b>Cluster 2</b></td><td class="num">15.600 (37%)</td><td class="num">R$ 98.000</td><td class="num">7,4</td><td class="num">R$ 410</td></tr>
          <tr class="hi"><td><b>Cluster 3</b></td><td class="num">1.600 (4%)</td><td class="num">R$ 340.000</td><td class="num">14,8</td><td class="num">R$ 1.250</td></tr>
        </tbody>
      </table>
      <p style="margin-top:8px"><b>Notas técnicas do relatório:</b> A curva de WCSS apresentou dobra nítida (cotovelo) em $k = 3$ e o Coeficiente de Silhueta médio foi $S = 0{,}62$. Entretanto, o script utilizou as três variáveis em suas <b>escalas originais brutas</b> (sem padronização) e manteve na base <b>12 compradores corporativos extremos</b> (renda anual acima de R$ 2,5 milhões) incluídos no Cluster 3, com uma única inicialização aleatória.</p>`,
      rubric: [
        {
          id: 'perfis',
          label: 'Interpreta corretamente os 3 clusters pelas coordenadas dos centróides (Cluster 1: base massiva de menor renda/frequência/ticket; Cluster 2: recorrente intermediário; Cluster 3: nicho premium de alto ticket e frequência) reconhecendo que centróides são médias vetoriais.',
        },
        {
          id: 'metricas',
          label: 'Avalia $k = 3$ pelo Método do Cotovelo (retornos decrescentes da WCSS) e interpreta corretamente a Silhueta de $0{,}62$ (boa coesão/separação na faixa $[-1, 1]$, mas sem ser perfeita e condicionada às escalas usadas).',
        },
        {
          id: 'limites_caso',
          label: 'Explicita pelo menos 3 limites do K-Means conectados ao caso: (1) sensibilidade à escala sem Z-score (renda anual em reais dominando compras/ano na distância Euclidiana); (2) sensibilidade a outliers (os 12 compradores corporativos puxando a média do Cluster 3); (3) sensibilidade à inicialização única, necessidade de $k$ prévio ou hipótese de clusters convexos/esféricos de tamanho parecido.',
        },
        {
          id: 'acoes_alt',
          label: 'Propõe correções ou alternativas técnicas concretas antes da campanha: padronizar variáveis com Z-score, isolar/tratar outliers ou testar k-medoids, executar múltiplas inicializações escolhendo menor WCSS, avaliar DBSCAN se houver formatos não convexos e validar com Davies-Bouldin/negócio.',
        },
      ],
      modelAnswer: '<b>(a) Interpretação dos perfis e métricas:</b> Os centróides (médias vetoriais de cada grupo) sugerem três perfis distintos: o <b>Cluster 1</b> (59% da base) reúne clientes ocasionais de entrada (renda média de R$ 42 mil/ano, 2,1 compras/ano e ticket de R$ 190); o <b>Cluster 2</b> (37%) representa clientes recorrentes de faixa intermediária (7,4 compras/ano e ticket de R$ 410); e o <b>Cluster 3</b> (4%) concentra o nicho de maior valor (14,8 compras/ano e ticket de R$ 1.250). A dobra da curva WCSS (Método do Cotovelo) apoia $k = 3$ por retornos marginais decrescentes de compactação, e a Silhueta de $0{,}62$ (numa escala de $-1$ a $+1$) indica separação razoavelmente boa no espaço calculado, embora ainda sujeita a sobreposição em fronteiras e diretamente influenciada pelo pré-processamento.<br><b>(b) Limites metodológicos e recomendações antes da decisão:</b> Apesar da Silhueta de $0{,}62$, a diretoria não deve aprovar a campanha sem corrigir quatro limites críticos do K-Means presentes no relatório: (1) <b>Sensibilidade à escala:</b> sem padronização Z-score, a renda anual (dezenas/centenas de milhares) domina a distância Euclidiana e quase anula o peso de compras/ano (unidades), criando uma segmentação artificialmente puxada pela renda; (2) <b>Sensibilidade a outliers:</b> como os centróides são médias, os 12 clientes corporativos extremos distorcem o centróide do Cluster 3 para cima; (3) <b>Inicialização única e $k$ prévio:</b> rodar o algoritmo uma única vez pode prender a solução em um mínimo local de WCSS; (4) <b>Hipótese de clusters convexos e de tamanhos parecidos:</b> o K-Means falha se os grupos reais tiverem formatos não convexos ou densidades muito desiguais (aqui o Cluster 3 tem apenas 4% da base). Antes de investir, deve-se padronizar as variáveis com <b>Z-score</b>, tratar/separar os outliers corporativos (ou testar <b>k-medoids</b>), rodar múltiplas inicializações escolhendo a menor WCSS, checar o <b>Índice Davies-Bouldin</b> e testar <b>DBSCAN</b> caso existam padrões não convexos.',
      caderno: 'Estrutura vencedora para dissertativa de segmentação: <b>(1)</b> leia cada centróide + volume; <b>(2)</b> interprete Cotovelo (WCSS) e Silhueta ($[-1,1]$); <b>(3)</b> liste limites ancorados no caso (escala/Z-score, outliers/k-medoids, inicialização, $k$ prévio, convexidade/DBSCAN); <b>(4)</b> recomende ajustes antes da ação.',
    },
  ],
};
