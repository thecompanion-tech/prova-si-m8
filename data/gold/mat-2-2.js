/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Gold Standard Lesson Data
   Mat 2.2 · PCA & Covariância
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['mat-2-2'] = {
  id: 'mat-2-2',
  code: '2.2',
  axis: 'mat',
  axisLabel: 'Matemática',
  title: 'PCA & Covariância',
  nextUrl: 'study.html?id=mat-2-3',
  nextLabel: 'Lição 2.3 · Regressão, Hipóteses & K-Means',

  terms: {
    'pca': {
      pt: 'PCA (Análise de Componentes Principais)',
      en: 'Principal Component Analysis',
      def: 'Técnica de redução de dimensionalidade que cria novos eixos ortogonais (combinações lineares das variáveis originais) ordenados pela maior variância capturada.',
    },
    'matriz-dados': {
      pt: 'Matriz de Dados $[D]_{n \\times p}$',
      en: 'Data Matrix',
      def: 'Tabela numérica com $n$ linhas (amostras ou observações) e $p$ colunas (variáveis ou atributos).',
    },
    'covariancia': {
      pt: 'Covariância Amostral',
      en: 'Sample Covariance',
      def: 'Medida da variação conjunta entre duas variáveis: $\\text{Cov}(a_1,a_2) = \\frac{\\sum (a_{1i}-\\bar{a}_1)(a_{2i}-\\bar{a}_2)}{n-1}$. Positiva = mesmo sentido; negativa = sentidos opostos.',
    },
    'matriz-covariancia': {
      pt: 'Matriz de Covariância ($\\mathbf{\\Sigma}$)',
      en: 'Covariance Matrix',
      def: 'Matriz quadrada e simétrica ($p \\times p$) cuja diagonal principal contém as variâncias de cada variável e os elementos fora da diagonal contêm as covariâncias entre pares.',
    },
    'z-score': {
      pt: 'Padronização (Z-score)',
      en: 'Z-score Standardization',
      def: 'Transformação $z = \\frac{x - \\bar{x}}{s}$ aplicada antes da PCA para que todas as variáveis tenham média $0$ e variância $1$, impedindo que unidades maiores dominem o PC1.',
    },
    'feature-extraction': {
      pt: 'Extração de Atributos',
      en: 'Feature Extraction',
      def: 'Criação de novas variáveis sintéticas a partir de combinações das originais (como faz a PCA), diferente de simplesmente selecionar um subconjunto das colunas existentes.',
    },
    'feature-selection': {
      pt: 'Seleção de Atributos',
      en: 'Feature Selection',
      def: 'Escolha de um subconjunto das variáveis originais, descartando as demais sem criar novos eixos combinados; a PCA NÃO faz feature selection.',
    },
    'ortogonalidade': {
      pt: 'Ortogonalidade',
      en: 'Orthogonality',
      def: 'Condição geométrica em que dois componentes principais formam ângulo de $90^\\circ$ (produto interno zero) e possuem correlação linear nula entre si.',
    },
    'autovetor': {
      pt: 'Autovetor ($\\mathbf{v}_k$)',
      en: 'Eigenvector',
      def: 'Vetor não nulo cuja direção permanece preservada sob $\\mathbf{\\Sigma}\\mathbf{v}_k = \\lambda_k \\mathbf{v}_k$; na PCA, define a direção de cada eixo principal (seus pesos são os loadings).',
    },
    'autovalor': {
      pt: 'Autovalor ($\\lambda_k$)',
      en: 'Eigenvalue',
      def: 'Escalar associado a um autovetor que mede exatamente quanta variância dos dados é capturada ao longo daquela direção principal.',
    },
    'pve': {
      pt: 'Proporção de Variância Explicada (PVE)',
      en: 'Proportion of Variance Explained',
      def: 'Fração da variância total retida pelo $k$-ésimo componente: $\\text{PVE}_k = \\frac{\\lambda_k}{\\sum_{j=1}^p \\lambda_j}$.',
    },
    'variancia-acumulada': {
      pt: 'Variância Acumulada',
      en: 'Cumulative Proportion of Variance',
      def: 'Soma das proporções de variância explicada dos primeiros $k$ componentes principais, usada para decidir quantos eixos reter.',
    },
    'prcomp': {
      pt: 'Tabela summary(prcomp)',
      en: 'R prcomp Summary Table',
      def: 'Saída clássica de PCA com três linhas: Standard deviation ($\\sqrt{\\lambda_k}$), Proportion of Variance ($\\text{PVE}_k$) e Cumulative Proportion.',
    },
    'scree-plot': {
      pt: 'Scree Plot (Gráfico de Cotovelo)',
      en: 'Scree Plot',
      def: 'Gráfico que exibe a variância (ou autovalor) de cada PC em ordem decrescente para ajudar a localizar o ponto de corte onde o ganho marginal se achata.',
    },
    'feature-vector': {
      pt: 'Feature Vector ($\\mathbf{W}_k$)',
      en: 'Feature Vector Matrix',
      def: 'Matriz formada apenas pelos $k$ autovetores retidos (como colunas), usada para projetar os dados padronizados no novo espaço reduzido.',
    },
    'scores': {
      pt: 'Scores ($[S]$)',
      en: 'PCA Scores',
      def: 'Novas coordenadas de cada amostra (linha) após ser projetada nos eixos dos componentes principais.',
    },
    'loadings': {
      pt: 'Loadings (Cargas)',
      en: 'PCA Loadings',
      def: 'Coeficientes de cada variável original na formação de um componente principal; indicam quais variáveis mais pesam naquele eixo.',
    },
    'biplot': {
      pt: 'Biplot',
      en: 'Biplot',
      def: 'Gráfico que sobrepõe os scores das amostras (pontos) e os vetores de loadings das variáveis originais (setas) no mesmo plano principal.',
    },
    'svd': {
      pt: 'SVD (Decomposição em Valores Singulares)',
      en: 'Singular Value Decomposition',
      def: 'Fatoração matricial usada na prática por algoritmos de PCA; o autovalor é proporcional ao quadrado do valor singular.',
    },
    'kernel-pca': {
      pt: 'Kernel PCA',
      en: 'Kernel PCA',
      def: 'Variante não linear da PCA que mapeia os dados para um espaço de maior dimensão (truque do kernel) para capturar estruturas curvas.',
    },
    'sparse-pca': {
      pt: 'Sparse PCA',
      en: 'Sparse PCA',
      def: 'Variante que adiciona penalização para zerar vários loadings, tornando cada componente dependente de poucas variáveis e mais interpretável.',
    },
    'robust-pca': {
      pt: 'Robust PCA',
      en: 'Robust PCA',
      def: 'Variante que separa a matriz em estrutura de baixo posto mais matriz esparsa de anomalias, reduzindo a distorção causada por outliers.',
    },
    'incremental-pca': {
      pt: 'Incremental PCA',
      en: 'Incremental PCA',
      def: 'Variante que processa dados em pequenos lotes (mini-batches), permitindo rodar PCA em fluxos contínuos ou bases maiores que a memória RAM.',
    },
    'probabilistic-pca': {
      pt: 'Probabilistic PCA',
      en: 'Probabilistic PCA',
      def: 'Formulação probabilística com variáveis latentes e ruído gaussiano, útil para lidar naturalmente com valores ausentes.',
    },
  },

  steps: [
    /* ══════════════ ARCO 1 · REDUNDÂNCIA & COVARIÂNCIA ══════════════ */
    {
      id: 's01',
      kind: 'editorial',
      arc: 'Arco 1 · Redundância & Covariância',
      arcBanner: 'Arco 1 · Redundância & Covariância',
      title: 'Dezesseis colunas que contam quase a mesma história',
      heading: 'Dezesseis colunas que contam quase a mesma história',
      prose: [
        'Imagina que você está trabalhando com o time de operações da <b>AeroPulse</b>, uma rede com 200 centros urbanos de distribuição. Cada centro envia diariamente 16 indicadores de telemetria: quilometragem da frota, litros de combustível, consumo de energia em kWh, número de pedidos, horas ociosas, atraso médio, faturamento em reais e mais nove métricas correlacionadas.',
        'Juntando tudo, temos uma {{matriz-dados|matriz de dados}} $[D]_{200 \\times 16}$, com 200 linhas (amostras) e 16 colunas (variáveis). O problema aparece rápido: quando a quilometragem da frota sobe, combustível, energia e faturamento sobem quase juntos. Visualizar 16 dimensões ao mesmo tempo é impossível, e alimentar modelos com tantas colunas redundantes aumenta ruído e custo computacional.',
        'A saída é a {{pca|PCA}} (<i>Principal Component Analysis</i>). Ela aceita um compromisso explícito: trocar 16 eixos redundantes por 2 ou 3 eixos sintéticos muito mais limpos, perdendo apenas uma fração pequena e mensurável da informação. Para chegar lá sem mistério, vamos percorrer exatamente as cinco engrenagens da PCA, começando pela peça que mede quando duas colunas caminham juntas: a {{covariancia|covariância}}.',
      ],
      visualTitle: 'Mapa completo da PCA na AeroPulse (200 centros x 16 indicadores)',
      visualBadge: '5 etapas em sequência',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step hi">
            <div class="v-n">1</div>
            <div><div class="v-t">Centralizar e padronizar via {{z-score|Z-score}}</div><div class="v-p">Coloca todas as 16 métricas em média $0$ e variância $1$ para eliminar vantagens de unidade.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">2</div>
            <div><div class="v-t">Calcular a {{matriz-covariancia|matriz de covariância}} $\\mathbf{\\Sigma}$</div><div class="v-p">Mede como cada par de variáveis varia em conjunto numa tabela $16 \\times 16$ simétrica.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">3</div>
            <div><div class="v-t">Extrair {{autovetor|autovetores}} e {{autovalor|autovalores}}</div><div class="v-p">Descobre as direções de máxima variância e quanta informação cada direção concentra.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">4</div>
            <div><div class="v-t">Escolher $k$ componentes ({{feature-vector|Feature Vector}})</div><div class="v-p">Lê a tabela de {{variancia-acumulada|variância acumulada}} e o {{scree-plot|scree plot}} para cortar o ruído.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">5</div>
            <div><div class="v-t">Projetar os dados nos novos eixos</div><div class="v-p">Gera os {{scores|scores}} reduzidos ($200 \\times k$) prontos para gráficos e modelos.</div></div>
          </div>
        </div>
      `,
      caderno: 'A {{pca|PCA}} parte de uma {{matriz-dados|matriz de dados}} $[D]_{n \\times p}$ (linhas = amostras, colunas = variáveis) e equilibra redução de dimensionalidade contra perda controlada de variância em 5 passos.',
    },

    {
      id: 's02',
      kind: 'split',
      arc: 'Arco 1 · Redundância & Covariância',
      title: 'Covariância Passo a Passo: Os 4 Blocos da Fórmula',
      prose: [
        'Antes de lidar com 16 colunas de uma vez, vamos pegar apenas duas da AeroPulse: quilometragem da frota ($a_1$) e consumo de combustível ($a_2$). Como traduzir em um único número se elas tendem a subir juntas ou em direções opostas?',
        'A resposta é a {{covariancia|covariância amostral}}. A fórmula parece densa à primeira vista, mas ela é apenas a montagem de quatro blocos muito simples. Primeiro, para cada centro $i$, medimos o <b>desvio</b> em relação à média de cada coluna: $(a_{1i} - \\bar{a}_1)$ e $(a_{2i} - \\bar{a}_2)$.',
        'Depois, multiplicamos os dois desvios. Aqui acontece a mágica dos sinais: quando um centro está <b>acima</b> da média nas duas métricas (<code>++</code>) ou <b>abaixo</b> nas duas (<code>--</code>), o produto dá <b>positivo</b>. Quando está acima em uma e abaixo na outra (<code>+-</code> ou <code>-+</code>), o produto dá <b>negativo</b>. Por fim, somamos todos os produtos ($\\sum_{i=1}^n$) e dividimos por $n - 1$.',
        'Clique nos quatro blocos ao lado para inspecionar o papel de cada pedaço na conta com três centros da AeroPulse.',
      ],
      visualTitle: 'Anatomia da fórmula de covariância (clique nas 4 peças)',
      visualBadge: 'Interativo · 4 blocos',
      renderVisual(vb, { rich }) {
        const pieces = [
          {
            id: 'dev',
            label: '1. Desvios',
            tone: 'var(--mat)',
            desc: 'Medem a distância com sinal de cada centro $i$ até a média de cada variável: $(a_{1i} - \\bar{a}_1)$ e $(a_{2i} - \\bar{a}_2)$. Centros acima da média ficam positivos; abaixo, negativos.',
          },
          {
            id: 'prod',
            label: '2. Produto (sinais)',
            tone: 'var(--ok)',
            desc: 'Multiplica os dois desvios: <code>++</code> gera <b>$+$</b> e <code>--</code> gera <b>$+$</b> (mesmo lado da média). Já <code>+-</code> e <code>-+</code> geram <b>$-$</b> (lados opostos).',
          },
          {
            id: 'sum',
            label: '3. Somatório',
            tone: 'var(--warn)',
            desc: 'Soma os $n$ produtos com sinal ($\\sum_{i=1}^{n}$). Se a maioria dos pontos concorda em direção, os termos positivos acumulam; se discordam, os negativos vencem.',
          },
          {
            id: 'den',
            label: '4. Divisor n - 1',
            tone: 'var(--bad)',
            desc: 'Divide pelos $n - 1$ graus de liberdade da amostra, transformando a soma total em uma covariação média por observação.',
          },
        ];
        let active = 'dev';

        function draw() {
          const cur = pieces.find(p => p.id === active) || pieces[0];
          vb.innerHTML = rich(`
            <div class="v-formula">
              $$\\text{Cov}(a_1, a_2) = \\frac{\\sum_{i=1}^{n} (a_{1i} - \\bar{a}_1)(a_{2i} - \\bar{a}_2)}{n - 1}$$
              <div class="f-cap">Sinal $> 0$: sobem juntas · Sinal $< 0$: uma sobe quando a outra cai · $\\approx 0$: sem relação linear.</div>
            </div>
            <div class="v-tabs">
              ${pieces.map(p => `<button type="button" class="v-tab ${p.id === active ? 'on' : ''}" data-p="${p.id}">${p.label}</button>`).join('')}
            </div>
            <div class="v-box hi">
              <div class="v-k">${cur.label}</div>
              <div class="v-p">${cur.desc}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span class="chip ok">(+)(+) = + mesmo sentido</span>
              <span class="chip ok">(-)(-) = + mesmo sentido</span>
              <span class="chip bad">(+)(-) = - opostos</span>
              <span class="chip bad">(-)(+) = - opostos</span>
            </div>
            <table class="v-tbl">
              <thead>
                <tr>
                  <th>Centro</th>
                  <th class="num">$a_1$ (km)</th>
                  <th class="num">$a_1 - 20$</th>
                  <th class="num">$a_2$ (L)</th>
                  <th class="num">$a_2 - 4$</th>
                  <th class="num">Produto</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Hub A</td><td class="num">10</td><td class="num">-10</td><td class="num">2</td><td class="num">-2</td><td class="num"><b>+20</b> (--)</td></tr>
                <tr><td>Hub B</td><td class="num">20</td><td class="num">0</td><td class="num">4</td><td class="num">0</td><td class="num"><b>0</b></td></tr>
                <tr><td>Hub C</td><td class="num">30</td><td class="num">+10</td><td class="num">6</td><td class="num">+2</td><td class="num"><b>+20</b> (++)</td></tr>
                <tr class="hi"><td colspan="5"><b>$\\text{Cov}(a_1, a_2) = \\frac{20 + 0 + 20}{3 - 1} = \\frac{40}{2}$</b></td><td class="num"><b>+20,0</b></td></tr>
              </tbody>
            </table>
          `);
          vb.querySelectorAll('.v-tab').forEach(b => {
            b.addEventListener('click', () => { active = b.dataset.p; draw(); });
          });
        }
        draw();
      },
      caderno: '$\\text{Cov}(a_1, a_2) = \\frac{\\sum_{i=1}^n (a_{1i} - \\bar{a}_1)(a_{2i} - \\bar{a}_2)}{n - 1}$. O <b>sinal</b> diz a direção ($>0$ variam juntas, $<0$ em sentidos opostos).',
    },

    {
      id: 's03',
      kind: 'split',
      arc: 'Arco 1 · Redundância & Covariância',
      title: 'O Sinal Ajuda, Mas a Escala Engana',
      prose: [
        'Acabamos de encontrar $\\text{Cov}(a_1, a_2) = +20$ para os três centros da AeroPulse. Agora vem uma pergunta que derruba muita gente: se outra dupla de sensores der covariância igual a $+80$, isso significa que a relação linear é quatro vezes mais forte?',
        '<b>Não!</b> A magnitude isolada da {{covariancia|covariância}} depende diretamente das <b>unidades de medida</b> das variáveis e não mede nem a inclinação da reta nem o quão perto os pontos estão dela.',
        'Veja a demonstração imediata ao lado. Se pegarmos os mesmíssimos três centros da AeroPulse e apenas dobrarmos a escala numérica das duas colunas ($2a_1$ e $2a_2$), cada desvio dobra, logo cada produto $(2\\Delta a_1)(2\\Delta a_2)$ multiplica por $2 \\times 2 = 4$. A covariância salta de <code>+20</code> para <code>+80</code>, <b>quadruplicando</b> sem que o comportamento físico dos centros tenha mudado um milímetro.',
      ],
      visualTitle: 'Sensibilidade à escala: dobrar as duas variáveis quadruplica a covariância',
      visualBadge: '2x * 2x = 4x',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box">
            <div class="v-k">Escala original ($a_1, a_2$)</div>
            <div class="v-t">Cov = +20,0</div>
            <div class="v-p">$a_1 = [10, 20, 30]$ (desvios $-10, 0, +10$)</div>
            <div class="v-p">$a_2 = [2, 4, 6]$ (desvios $-2, 0, +2$)</div>
            <div class="v-p">$\\text{Cov} = \\frac{(-10)(-2) + 0 + (+10)(+2)}{2} = \\mathbf{+20}$</div>
          </div>
          <div class="v-box warn">
            <div class="v-k">Ambas dobradas ($2a_1, 2a_2$)</div>
            <div class="v-t">Cov = +80,0 (4x maior!)</div>
            <div class="v-p">$2a_1 = [20, 40, 60]$ (desvios $-20, 0, +20$)</div>
            <div class="v-p">$2a_2 = [4, 8, 12]$ (desvios $-4, 0, +4$)</div>
            <div class="v-p">$\\text{Cov} = \\frac{(-20)(-4) + 0 + (+20)(+4)}{2} = \\mathbf{+80}$</div>
          </div>
        </div>
        <div class="v-formula">
          $$\\begin{gathered} \\text{Cov}(c \\cdot a_1,\\; c \\cdot a_2) = c^2 \\cdot \\text{Cov}(a_1, a_2) \\\\[4pt] \\xrightarrow{c = 2} \\quad \\text{Cov}(2a_1,\\; 2a_2) = 4 \\cdot \\text{Cov}(a_1, a_2) \\end{gathered}$$
          <div class="f-cap">A covariância preserva o sinal, mas a magnitude muda com a unidade. Por isso padronizar antes da PCA é obrigatório.</div>
        </div>
      `,
      caderno: 'A magnitude da {{covariancia|covariância}} depende da escala: multiplicar ambas as variáveis por $2$ <b>quadruplica</b> ($2^2 = 4\\times$) a covariância, sem mudar a força real da relação.',
    },

    {
      id: 's04',
      kind: 'split',
      arc: 'Arco 1 · Redundância & Covariância',
      title: 'Matriz de Covariância e Padronização Obrigatória',
      prose: [
        'Quando saímos de duas colunas para as $p = 16$ variáveis da AeroPulse, organizamos todas as variâncias e covariâncias de uma só vez na {{matriz-covariancia|matriz de covariância}} $\\mathbf{\\Sigma}$. Ela é quadrada ($p \\times p$) e <b>simétrica</b>, porque $\\text{Cov}(x_1, x_2) = \\text{Cov}(x_2, x_1)$.',
        'Olhe para a diagonal principal de $\\mathbf{\\Sigma}$: a covariância de uma variável consigo mesma é a sua própria <b>variância</b> ($\\text{Cov}(x_j, x_j) = \\text{Var}(x_j)$). Já os termos fora da diagonal medem a covariação entre cada par diferente de variáveis.',
        'Agora junte isso com o alerta da cena anterior: se você montar $\\mathbf{\\Sigma}$ diretamente sobre os dados brutos da AeroPulse, onde <code>faturamento</code> está em dezenas de milhares de reais e <code>atraso</code> está em minutos, a variância do faturamento será milhões de vezes maior. Como a PCA busca a direção de maior variância, o faturamento vai <b>sequestrar o PC1</b> sozinho!',
        'A solução obrigatória é centralizar na origem (preservando posições relativas) e aplicar {{z-score|padronização via Z-score}} ($z = \\frac{x - \\bar{x}}{s}$) antes de rodar a PCA. Com isso, cada coluna passa a ter $\\text{Var} = 1$, a matriz de covariância vira exatamente a <b>matriz de correlação</b> (diagonal toda igual a $1$), e a soma de todos os autovalores passa a ser igual ao número de variáveis: $\\sum_{j=1}^{p} \\lambda_j = p$.',
      ],
      visualTitle: 'Estrutura da matriz de covariância e efeito do Z-score',
      visualBadge: 'Simétrica · p x p',
      visualHtml: `
        <div class="v-formula">
          $$\\mathbf{\\Sigma} = \\begin{bmatrix} \\text{Var}(x_1) & \\text{Cov}(x_1, x_2) & \\cdots & \\text{Cov}(x_1, x_p) \\\\ \\text{Cov}(x_2, x_1) & \\text{Var}(x_2) & \\cdots & \\text{Cov}(x_2, x_p) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ \\text{Cov}(x_p, x_1) & \\text{Cov}(x_p, x_2) & \\cdots & \\text{Var}(x_p) \\end{bmatrix}$$
          <div class="f-cap">Diagonal principal = <b>variâncias</b> · Fora da diagonal = <b>covariâncias</b> ($\\Sigma_{ij} = \\Sigma_{ji}$).</div>
        </div>
        <div class="v-grid2">
          <div class="v-box bad">
            <div class="v-k">Sem {{z-score|Z-score}} (escalas mistas)</div>
            <div class="v-t">PC1 sequestrado pela unidade</div>
            <div class="v-p">Faturamento em R$ ($\\text{Var} = 10^8$) esmaga atraso em minutos ($\\text{Var} = 12$). A PCA vira apenas um espelho da coluna de maior unidade.</div>
          </div>
          <div class="v-box ok">
            <div class="v-k">Com {{z-score|Z-score}} (padronizado)</div>
            <div class="v-t">Competição justa ($\\sum \\lambda_j = p$)</div>
            <div class="v-p">Todas as $p$ colunas têm $\\text{Var} = 1$. A matriz $\\mathbf{\\Sigma}$ iguala-se à matriz de correlação e a variância total é exatamente $p$.</div>
          </div>
        </div>
      `,
      caderno: '$\\mathbf{\\Sigma}$ é $p \\times p$ simétrica (diagonal = variâncias, fora = covariâncias). Sempre padronize com {{z-score|Z-score}} antes da {{pca|PCA}} quando as escalas diferem: assim $\\text{Var}(z_j)=1$ e $\\sum_{j=1}^p \\lambda_j = p$.',
    },

    /* ══════════════ ARCO 2 · GEOMETRIA & DECOMPOSIÇÃO ESPECTRAL ══════════════ */
    {
      id: 's05',
      kind: 'split',
      arc: 'Arco 2 · Geometria & Decomposição Espectral',
      arcBanner: 'Arco 2 · Geometria & Decomposição Espectral',
      title: 'Geometria dos Componentes Principais (Feature Extraction)',
      prose: [
        'Com os dados da AeroPulse centralizados na origem e padronizados, chegamos à ideia geométrica que faz a {{pca|PCA}} funcionar. Em vez de olhar a nuvem de pontos pelos eixos antigos (km e litros), giramos o sistema de coordenadas para encontrar a reta que atravessa a nuvem na sua direção mais alongada.',
        'Esse primeiro eixo girado é o <b>PC1</b>. Ele não é uma das colunas antigas escolhida a dedo: ele é uma <b>combinação linear de todas as variáveis originais</b> ($\\text{PC}_1 = w_{11}z_1 + w_{12}z_2 + \\dots + w_{1p}z_p$). Por isso, dizemos que a PCA realiza {{feature-extraction|extração de atributos (feature extraction)}}, e <b>não</b> {{feature-selection|seleção de atributos (feature selection)}}. Esse poder de compressão traz um custo conhecido: interpretar diretamente um PC em termos de negócio costuma ser menos óbvio do que ler uma coluna original.',
        'O segundo eixo (<b>PC2</b>) busca a maior variância restante sob uma restrição rígida: ele precisa ser <b>perpendicular</b> ao PC1. Essa {{ortogonalidade|ortogonalidade}} ($90^\\circ$) garante que os componentes sejam <b>não correlacionados</b> entre si e ordenados por variância decrescente (até o máximo de $\\min(n, p)$ ou $p$ componentes).',
        'Por fim, um fato geométrico bonito que vem direto do Teorema de Pitágoras: girar a reta para <b>maximizar a variância das projeções</b> ($\\sum (x_i \\cdot \\mathbf{u})^2$) equivale matematicamente a <b>minimizar a soma dos quadrados das distâncias perpendiculares</b> dos pontos até a reta.',
      ],
      visualTitle: 'Rotação ortogonal dos eixos e Feature Extraction vs. Selection',
      visualBadge: 'Max variância = Min erro perp.',
      visualHtml: `
        <div style="display:flex;justify-content:center;padding:6px 0">
          <svg viewBox="0 0 380 210" style="width:100%;max-width:380px;height:auto" role="img" aria-label="Nuvem de pontos rotacionada para PC1 e PC2 ortogonais">
            <line x1="30" y1="105" x2="350" y2="105" stroke="var(--hair-2)" stroke-width="1" stroke-dasharray="4 4"/>
            <line x1="190" y1="15" x2="190" y2="195" stroke="var(--hair-2)" stroke-width="1" stroke-dasharray="4 4"/>
            <text x="346" y="98" font-size="11" fill="var(--muted)" text-anchor="end">z1</text>
            <text x="198" y="25" font-size="11" fill="var(--muted)">z2</text>
            <line x1="65" y1="168" x2="315" y2="42" stroke="var(--mat)" stroke-width="2.5"/>
            <text x="318" y="38" font-size="12" font-weight="700" fill="var(--mat)">PC1 (máx. variância)</text>
            <line x1="152" y1="30" x2="228" y2="180" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="232" y="186" font-size="11.5" font-weight="600" fill="var(--ok)">PC2 (90°)</text>
            <rect x="190" y="93" width="11" height="11" fill="none" stroke="var(--ok)" stroke-width="1.3" transform="rotate(-27 190 105)"/>
            <line x1="255" y1="48" x2="266" y2="67" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="2 2"/>
            <circle cx="95" cy="148" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="122" cy="142" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="145" cy="120" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="168" cy="122" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="192" cy="103" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="215" cy="86" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="240" cy="88" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="255" cy="48" r="4.5" fill="var(--bad)"/>
            <circle cx="282" cy="60" r="4" fill="var(--ink)" opacity=".75"/>
            <circle cx="295" cy="48" r="4" fill="var(--ink)" opacity=".75"/>
            <text x="250" y="40" font-size="10.5" fill="var(--bad)" text-anchor="end">dist. perp.</text>
          </svg>
        </div>
        <div class="v-grid2">
          <div class="v-box hi">
            <div class="v-k">O que a PCA faz</div>
            <div class="v-t">{{feature-extraction|Feature Extraction}}</div>
            <div class="v-p">Cria <b>novos eixos</b> como combinações lineares de todas as colunas originais, ortogonais e sem correlação.</div>
          </div>
          <div class="v-box bad">
            <div class="v-k">O que a PCA NÃO faz</div>
            <div class="v-t">{{feature-selection|Feature Selection}}</div>
            <div class="v-p">Não escolhe "as 2 colunas originais mais importantes" intactas para descartar o resto.</div>
          </div>
        </div>
      `,
      caderno: 'Os PCs são <b>combinações lineares</b> das variáveis originais ({{feature-extraction|feature extraction}}, não {{feature-selection|feature selection}}), <b>ortogonais</b>, <b>não correlacionados</b> e ordenados por variância decrescente. Maximizar variância projetada $\\iff$ minimizar distâncias perpendiculares ao quadrado.',
    },

    {
      id: 's06',
      kind: 'split',
      arc: 'Arco 2 · Geometria & Decomposição Espectral',
      title: 'Autovetores, Autovalores e Proporção de Variância Explicada',
      prose: [
        'Como a matemática encontra exatamente esses eixos ortogonais sem testar infinitas rotações no braço? Resolvendo a equação espectral da matriz de covariância: $\\mathbf{\\Sigma}\\mathbf{v}_k = \\lambda_k \\mathbf{v}_k$.',
        'Cada solução vem em um par inseparável, e nunca vale confundir o papel dos dois elementos. O {{autovetor|autovetor}} $\\mathbf{v}_k$ fornece a <b>direção</b> do $k$-ésimo eixo principal (suas coordenadas são os pesos, ou {{loadings|loadings}}, de cada variável original). O {{autovalor|autovalor}} $\\lambda_k$ fornece a <b>quantidade de variância</b> capturada ao longo daquela direção.',
        'Ordenamos os pares do maior para o menor autovalor ($\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p \\ge 0$). Para saber que fatia da informação total cada componente carrega, dividimos $\\lambda_k$ pela soma de todos os autovalores: essa é a {{pve|Proporção de Variância Explicada (PVE)}}. (Em implementações por {{svd|SVD}}, o autovalor é proporcional ao quadrado do valor singular.)',
        'Num exemplo enxuto de duas variáveis padronizadas ($\\lambda_1 + \\lambda_2 = 2{,}00$) onde $\\lambda_1 = 1{,}92$ e $\\lambda_2 = 0{,}08$, o PC1 já explica $\\frac{1{,}92}{2{,}00} = 96\\%$ da variância, enquanto o PC2 explica apenas $4\\%$. Descartar o PC2 reduz a dimensão pela metade retendo $96\\%$ da informação.',
      ],
      visualTitle: 'Equação espectral, PVE e contraste Autovetor vs. Autovalor',
      visualBadge: 'Par inseparável (v_k, lambda_k)',
      visualHtml: `
        <div class="v-formula">
          $$\\begin{gathered} \\mathbf{\\Sigma}\\mathbf{v}_k = \\lambda_k \\mathbf{v}_k \\\\[8pt] \\text{PVE}_k = \\frac{\\lambda_k}{\\sum_{j=1}^{p} \\lambda_j} \\qquad \\text{Acumulada}(k) = \\frac{\\sum_{i=1}^{k} \\lambda_i}{\\sum_{j=1}^{p} \\lambda_j} \\end{gathered}$$
          <div class="f-cap">Ordenação decrescente: $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p \\ge 0$.</div>
        </div>
        <div class="v-grid2">
          <div class="v-box hi">
            <div class="v-k">{{autovetor|Autovetor}} ($\\mathbf{v}_k$)</div>
            <div class="v-t">A DIREÇÃO do novo eixo</div>
            <div class="v-p">Vetor de pesos ({{loadings|loadings}}) que define como combinar as colunas originais para apontar no eixo $k$.</div>
          </div>
          <div class="v-box ok">
            <div class="v-k">{{autovalor|Autovalor}} ($\\lambda_k$)</div>
            <div class="v-t">A VARIÂNCIA capturada</div>
            <div class="v-p">Número escalar que mede quanta dispersão (informação) existe projetada sobre a direção $\\mathbf{v}_k$.</div>
          </div>
        </div>
        <table class="v-tbl">
          <thead><tr><th>Componente (2D)</th><th class="num">Autovalor ($\\lambda_k$)</th><th class="num">$\\text{PVE}_k$</th><th class="num">Acumulada</th></tr></thead>
          <tbody>
            <tr class="hi"><td><b>PC1</b></td><td class="num">1,92</td><td class="num"><b>96,0%</b></td><td class="num"><b>96,0%</b></td></tr>
            <tr><td>PC2</td><td class="num">0,08</td><td class="num">4,0%</td><td class="num">100,0%</td></tr>
          </tbody>
        </table>
      `,
      caderno: '<b>{{autovetor|Autovetor}} ($\\mathbf{v}_k$)</b> = direção do PC ({{loadings|loadings}}); <b>{{autovalor|Autovalor}} ($\\lambda_k$)</b> = variância capturada. $\\text{PVE}_k = \\frac{\\lambda_k}{\\sum_{j=1}^p \\lambda_j}$.',
    },

    /* ══════════════ ARCO 3 · LEITURA DE TABELAS, PROJEÇÃO & VARIANTES ══════════════ */
    {
      id: 's07',
      kind: 'split',
      arc: 'Arco 3 · Leitura de Tabelas, Projeção & Variantes',
      arcBanner: 'Arco 3 · Leitura de Tabelas, Projeção & Variantes',
      title: 'Como Ler a Tabela de Variância Explicada (Layout prcomp)',
      prose: [
        'Na prática real de ciência de dados, o software faz a decomposição matricial em milissegundos e entrega uma {{prcomp|tabela de variância explicada}} como a saída de <code>summary(prcomp)</code> no R. O seu trabalho como analista é saber ler essas três linhas sem cair em nenhuma pegadinha numérica.',
        'Olhe com atenção para a primeira linha da tabela à direita: ela se chama <code>Standard deviation</code>. Esse valor <b>não é o autovalor</b> $\\lambda_k$, e sim a <b>raiz quadrada do autovalor</b> ($\\sqrt{\\lambda_k}$)! Portanto, sempre que precisar recuperar o {{autovalor|autovalor}} (variância) a partir dessa linha, você precisa <b>elevar ao quadrado</b>: $\\lambda_k = (\\text{sd}_k)^2$.',
        'Confira na tabela de 16 indicadores ao lado: para o PC1, <code>Standard deviation = 3,3134</code>. Elevando ao quadrado, temos $\\lambda_1 = (3{,}3134)^2 \\approx 10{,}98$. Dividindo pela variância total ($16$, já que são 16 variáveis padronizadas), chegamos exatamente à segunda linha: $10{,}98 / 16 = 0{,}6862$, ou seja, <b>68,62%</b> da variância total.',
        'A terceira linha (<code>Cumulative Proportion</code>) soma as proporções da esquerda para a direita. Em apenas dois componentes (PC1 + PC2), já retemos <b>98,59%</b> de toda a variância de 16 variáveis originais, permitindo descartar 14 componentes que carregam praticamente só ruído!',
      ],
      visualTitle: 'Layout real de summary(prcomp) · 16 variáveis padronizadas',
      visualBadge: 'lambda_k = (sd_k)^2',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Métrica</th>
              <th class="num">PC1</th>
              <th class="num">PC2</th>
              <th class="num">PC3</th>
              <th class="num">PC4</th>
            </tr>
          </thead>
          <tbody>
            <tr class="hi">
              <td><b>Standard deviation ($\\sqrt{\\lambda_k}$)</b></td>
              <td class="num">3,3134</td>
              <td class="num">2,1901</td>
              <td class="num">0,4256</td>
              <td class="num">0,1759</td>
            </tr>
            <tr>
              <td>Autovalor derivado ($\\lambda_k = \\text{sd}_k^2$)</td>
              <td class="num">10,98</td>
              <td class="num">4,80</td>
              <td class="num">0,18</td>
              <td class="num">0,03</td>
            </tr>
            <tr>
              <td><b>Proportion of Variance ($\\text{PVE}_k$)</b></td>
              <td class="num">0,6862</td>
              <td class="num">0,2998</td>
              <td class="num">0,0113</td>
              <td class="num">0,0019</td>
            </tr>
            <tr class="ok">
              <td><b>Cumulative Proportion</b></td>
              <td class="num">0,6862</td>
              <td class="num"><b>0,9859</b></td>
              <td class="num">0,9973</td>
              <td class="num">0,9992</td>
            </tr>
          </tbody>
        </table>
        <div class="v-box warn">
          <div class="v-k">Regra de leitura imediata</div>
          <div class="v-p">Linha 1 (<code>Standard deviation</code>) $= \\sqrt{\\lambda_k}$, <b>não</b> $\\lambda_k$. Para achar a variância do componente, sempre calcule $\\lambda_k = (\\text{sd}_k)^2$.</div>
        </div>
      `,
      caderno: 'Em tabelas <code>summary(prcomp)</code>, a 1ª linha é <b>Standard deviation</b> ($= \\sqrt{\\lambda_k}$), logo $\\lambda_k = (\\text{sd}_k)^2$. Use <b>Cumulative Proportion</b> para escolher o menor $k$ que atinge a meta.',
    },

    {
      id: 's08',
      kind: 'split',
      arc: 'Arco 3 · Leitura de Tabelas, Projeção & Variantes',
      title: 'Laboratório Interativo: Critério de Corte e Scree Plot',
      prose: [
        'Nem toda base se comprime em dois componentes com 98% de variância. Na operação diária da AeroPulse (8 indicadores padronizados), a variância costuma se espalhar de forma mais gradual entre os primeiros componentes.',
        'Clique nos limiares de retenção ao lado (<b>$\\ge 80\\%$</b>, <b>$\\ge 85\\%$</b>, <b>$\\ge 90\\%$</b> e <b>$\\ge 95\\%$</b>) e veja quantos componentes principais precisamos reter em cada meta. Observe também as barras individuais no {{scree-plot|scree plot}}: o chamado "cotovelo" aparece quando a queda entre um componente e o seguinte se torna suave, indicando que adicionar novos eixos traz retorno marginal pequeno.',
        'Depois de definir o menor $k$ que atende ao critério da análise, pegamos apenas os $k$ primeiros autovetores e empilhamos suas colunas numa matriz chamada {{feature-vector|Feature Vector}} ($\\mathbf{W}_k$), deixando os demais componentes de fora.',
      ],
      visualTitle: 'Simulador de retenção: Tabela de Variância + Scree Plot',
      visualBadge: 'Clique no corte desejado',
      renderVisual(vb, { rich }) {
        const pcs = [
          { pc: 'PC1', lam: 3.20, sd: 1.789, pve: 40, cum: 40 },
          { pc: 'PC2', lam: 2.08, sd: 1.442, pve: 26, cum: 66 },
          { pc: 'PC3', lam: 1.20, sd: 1.095, pve: 15, cum: 81 },
          { pc: 'PC4', lam: 0.56, sd: 0.748, pve: 7, cum: 88 },
          { pc: 'PC5', lam: 0.40, sd: 0.632, pve: 5, cum: 93 },
          { pc: 'PC6', lam: 0.32, sd: 0.566, pve: 4, cum: 97 },
        ];
        const cuts = [80, 85, 90, 95];
        let cut = 85;

        function draw() {
          const k = pcs.findIndex(x => x.cum >= cut) + 1;
          const chosen = pcs[k - 1];

          const bars = pcs.map((x, idx) => {
            const kept = idx < k;
            const h = Math.round((x.pve / 42) * 84);
            return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
              <div style="font:600 11px/1 var(--mono);color:${kept ? 'var(--mat)' : 'var(--muted)'}">${x.pve}%</div>
              <div style="height:88px;width:100%;display:flex;align-items:flex-end;justify-content:center">
                <div style="width:74%;height:${h}px;border-radius:6px 6px 2px 2px;background:${kept ? 'var(--mat)' : 'var(--hair-2)'};opacity:${kept ? 1 : .55};transition:all .2s"></div>
              </div>
              <div style="font:600 11px/1 var(--mono);color:${kept ? 'var(--ink)' : 'var(--muted)'}">${x.pc}</div>
            </div>`;
          }).join('');

          const rows = pcs.map((x, idx) => {
            const kept = idx < k;
            const isEdge = idx === k - 1;
            return `<tr class="${isEdge ? 'ok' : kept ? 'hi' : ''}" style="${kept ? '' : 'opacity:.6'}">
              <td><b>${x.pc}</b></td>
              <td class="num">${x.sd.toFixed(3).replace('.', ',')}</td>
              <td class="num">${x.lam.toFixed(2).replace('.', ',')}</td>
              <td class="num">${x.pve}%</td>
              <td class="num"><b>${x.cum}%</b></td>
              <td>${isEdge ? '<span class="chip ok">Corte k=' + k + '</span>' : kept ? '<span class="chip hi">Retido</span>' : '<span class="chip">Descartado</span>'}</td>
            </tr>`;
          }).join('');

          vb.innerHTML = rich(`
            <div class="v-tabs">
              ${cuts.map(c => `<button type="button" class="v-tab ${c === cut ? 'on' : ''}" data-c="${c}">Meta &ge; ${c}%</button>`).join('')}
            </div>
            <div style="padding:12px 14px;border-radius:11px;border:1px solid var(--hair);background:var(--surface)">
              <div class="v-k" style="margin-bottom:8px">{{scree-plot|Scree Plot}} (PVE individual por componente · p = 8 padronizadas)</div>
              <div style="display:flex;align-items:flex-end;gap:8px">${bars}</div>
            </div>
            <table class="v-tbl">
              <thead>
                <tr><th>PC</th><th class="num">sd</th><th class="num">$\\lambda_k$</th><th class="num">PVE</th><th class="num">Acum.</th><th>Status</th></tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div class="v-box ok">
              <div class="v-k">Decisão para meta &ge; ${cut}%</div>
              <div class="v-p">Menor número de componentes: <b>$k = ${k}$</b> (PC1 até ${chosen.pc}), retendo <b>${chosen.cum}%</b> da variância total. O {{feature-vector|Feature Vector}} $\\mathbf{W}_{${k}}$ terá dimensão $8 \\times ${k}$.</div>
            </div>
          `);

          vb.querySelectorAll('.v-tab').forEach(b => {
            b.addEventListener('click', () => { cut = +b.dataset.c; draw(); });
          });
        }
        draw();
      },
      caderno: 'O {{scree-plot|scree plot}} mostra a queda marginal de variância por PC. Escolha o menor $k$ cuja {{variancia-acumulada|variância acumulada}} atinge a meta do projeto e monte o {{feature-vector|Feature Vector}} $\\mathbf{W}_k$.',
    },

    {
      id: 's09',
      kind: 'split',
      arc: 'Arco 3 · Leitura de Tabelas, Projeção & Variantes',
      title: 'Projeção, Scores, Loadings, Biplot e a Armadilha do 2D',
      prose: [
        'Com o {{feature-vector|Feature Vector}} $\\mathbf{W}_k$ em mãos, executamos a quinta etapa: projetar os dados padronizados nos $k$ eixos escolhidos via multiplicação matricial $\\mathbf{Z}_{\\text{proj}} = \\mathbf{X}_{\\text{pad}} \\mathbf{W}_k$.',
        'Na notação de fatorização de dados, essa projeção separa a matriz original em duas peças com papéis bem distintos: $[D]_{n \\times p} \\approx [S]_{n \\times k} \\times [L]_{k \\times p}$. Os {{scores|scores}} ($S$) são as <b>novas coordenadas de cada amostra</b> (os 200 centros da AeroPulse desenhados como pontos no plano). Os {{loadings|loadings}} ($L$) são os <b>pesos de cada variável original</b> (cossenos dos ângulos entre o PC e os eixos antigos), dizendo quais métricas puxaram cada direção.',
        'Quando desenhamos os pontos de {{scores|scores}} e as setas de {{loadings|loadings}} no mesmo gráfico, temos um {{biplot|biplot}}, que permite enxergar grupos de centros e entender imediatamente quais variáveis explicam essa separação.',
        'Mas cuidado com uma armadilha frequente: <b>um gráfico 2D (PC1 x PC2) não é automaticamente confiável</b>. Se PC1 + PC2 soma apenas 52% da variância total e PC3 ainda carrega 25%, quase metade da estrutura real ficou fora da tela, e os agrupamentos aparentes no plano podem ser ilusórios.',
      ],
      visualTitle: 'Fatorização Scores x Loadings e limite de fidelidade 2D',
      visualBadge: 'Sempre checar acumulada 2D',
      visualHtml: `
        <div class="v-formula">
          $$\\mathbf{Z}_{\\text{proj}} = \\mathbf{X}_{\\text{pad}}\\,\\mathbf{W}_k \\qquad \\text{e} \\qquad [D]_{n \\times p} \\approx [S]_{n \\times k} \\times [L]_{k \\times p}$$
          <div class="f-cap">$[S]$ = coordenadas das amostras (<b>{{scores|scores}}</b>) · $[L]$ = contribuição das variáveis (<b>{{loadings|loadings}}</b>).</div>
        </div>
        <div class="v-grid2">
          <div class="v-box hi">
            <div class="v-k">{{scores|Scores}} vs. {{loadings|Loadings}}</div>
            <div class="v-t">Como ler um {{biplot|Biplot}}</div>
            <div class="v-p"><b>Pontos</b> = centros (amostras) próximos têm perfil parecido. <b>Setas</b> = variáveis originais; setas longas na mesma direção indicam alta correlação positiva.</div>
          </div>
          <div class="v-box warn">
            <div class="v-k">Armadilha da fidelidade 2D</div>
            <div class="v-t">PC1 + PC2 = 52% não basta!</div>
            <div class="v-p">Se 48% da variância ainda está em PC3, PC4..., dois centros que parecem colados em 2D podem estar bem distantes em 3D ou 4D.</div>
          </div>
        </div>
      `,
      caderno: '$[D]_{n \\times p} \\approx [S]_{n \\times k} \\times [L]_{k \\times p}$: <b>{{scores|Scores}}</b> = coordenadas das amostras; <b>{{loadings|Loadings}}</b> = pesos das variáveis; <b>{{biplot|Biplot}}</b> sobrepõe os dois. Nunca confie num gráfico PC1 x PC2 sem checar se a variância acumulada é alta.',
    },

    {
      id: 's10',
      kind: 'split',
      arc: 'Arco 3 · Leitura de Tabelas, Projeção & Variantes',
      title: 'Limites da PCA Clássica e Suas Variantes',
      prose: [
        'Para fechar o domínio técnico sobre {{pca|PCA}}, vale conhecer exatamente onde a versão clássica encontra parede. Ela busca apenas <b>combinações lineares</b> e maximiza variância quadrática, o que traz duas vulnerabilidades claras: estruturas de dados fortemente <b>não lineares</b> (como espirais ou anéis concêntricos) escapam dela, e <b>outliers extremos</b> puxam o eixo PC1 na direção do ponto espúrio.',
        'Além disso, matrizes gigantescas em streaming nem sempre cabem inteiras na memória RAM, e componentes densos (misturando todas as 16 colunas com pesos não nulos) podem ser difíceis de explicar para a diretoria.',
        'Para cada um desses limites, a literatura e as bibliotecas modernas oferecem uma variante dedicada, resumida na tabela ao lado: {{kernel-pca|Kernel PCA}}, {{sparse-pca|Sparse PCA}}, {{robust-pca|Robust PCA}}, {{incremental-pca|Incremental PCA}} e {{probabilistic-pca|Probabilistic PCA}}.',
      ],
      visualTitle: 'Quando a PCA clássica não basta: guia de variantes',
      visualBadge: '5 variantes práticas',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Variante</th>
              <th>Problema que resolve</th>
              <th>Mecanismo principal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>{{kernel-pca|Kernel PCA}}</b></td>
              <td>Relações <b>não lineares</b></td>
              <td>Usa funções kernel para projetar em espaço implícito onde a estrutura se torna linear.</td>
            </tr>
            <tr>
              <td><b>{{sparse-pca|Sparse PCA}}</b></td>
              <td>Baixa <b>interpretabilidade</b></td>
              <td>Força vários {{loadings|loadings}} a zero, deixando cada PC ligado a poucas variáveis.</td>
            </tr>
            <tr>
              <td><b>{{robust-pca|Robust PCA}}</b></td>
              <td>Presença de <b>outliers</b> severos</td>
              <td>Decompõe a matriz em parte de baixo posto + matriz esparsa que isola anomalias.</td>
            </tr>
            <tr>
              <td><b>{{incremental-pca|Incremental PCA}}</b></td>
              <td>Base maior que a <b>RAM / streaming</b></td>
              <td>Atualiza os componentes em pequenos lotes (<i>mini-batches</i>) sem carregar tudo junto.</td>
            </tr>
            <tr>
              <td><b>{{probabilistic-pca|Probabilistic PCA}}</b></td>
              <td><b>Dados ausentes</b> e modelagem de ruído</td>
              <td>Modela variáveis latentes com ruído gaussiano via máxima verossimilhança.</td>
            </tr>
          </tbody>
        </table>
      `,
      caderno: 'Limites da {{pca|PCA}} clássica: só captura relações <b>lineares</b> e é sensível a <b>outliers</b>. Variantes: {{kernel-pca|Kernel}} (não linear), {{sparse-pca|Sparse}} (interpretabilidade), {{robust-pca|Robust}} (outliers), {{incremental-pca|Incremental}} (RAM/streaming), {{probabilistic-pca|Probabilistic}} (ausentes/ruído).',
    },

    /* ══════════════ ARCO 4 · BATERIA SIMULADO (Q10) ══════════════ */
    {
      id: 'q1',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q10',
      title: 'Simulado 1 · Escolha de k na Tabela de Variância',
      examTag: 'Estilo Q10 · Tabela PCA',
      stem: 'Cenário novo, mesma lógica. Uma equipe de engenharia aplicou {{pca|PCA}} sobre uma base padronizada de 10 sensores industriais ($\\sum_{j=1}^{10} \\lambda_j = 10$) e obteve a tabela abaixo para os cinco primeiros componentes principais. Qual é o <b>menor número de componentes</b> necessário para reter <b>pelo menos 85%</b> da variância total, e o que essa escolha significa?',
      contextHtml: `
        <table class="v-tbl">
          <thead>
            <tr><th>Métrica</th><th class="num">PC1</th><th class="num">PC2</th><th class="num">PC3</th><th class="num">PC4</th><th class="num">PC5</th></tr>
          </thead>
          <tbody>
            <tr><td><b>Standard deviation</b></td><td class="num">2,00</td><td class="num">1,50</td><td class="num">1,20</td><td class="num">1,00</td><td class="num">0,70</td></tr>
            <tr><td><b>Proportion of Variance</b></td><td class="num">0,400</td><td class="num">0,225</td><td class="num">0,144</td><td class="num">0,100</td><td class="num">0,049</td></tr>
            <tr class="hi"><td><b>Cumulative Proportion</b></td><td class="num">0,400</td><td class="num">0,625</td><td class="num">0,769</td><td class="num">0,869</td><td class="num">0,918</td></tr>
          </tbody>
        </table>
      `,
      opts: [
        '2 componentes (PC1 e PC2), pois gráficos 2D sempre capturam a estrutura principal com 62,5% da variância.',
        '3 componentes (PC1 a PC3), pois a variância acumulada de 76,9% já supera o limiar exigido de 85%.',
        '4 componentes (PC1 a PC4), retendo 86,9% da variância total por meio de novas combinações lineares ortogonais.',
        '4 componentes (PC1 a PC4), selecionando intactas as 4 colunas originais dos sensores com maior variância.',
        '5 componentes (PC1 a PC5), pois é o menor número de componentes que ultrapassa 85% de variância acumulada.',
      ],
      ans: 2,
      exp: 'Olhando a linha <code>Cumulative Proportion</code>: PC1 (40,0%), PC2 (62,5%) e PC3 (76,9%) ainda ficam abaixo de 85%. Ao incluir o PC4, a {{variancia-acumulada|variância acumulada}} chega a <b>86,9%</b>, cumprindo a meta com o menor $k = 4$. Além disso, os PCs são novas combinações lineares ortogonais ({{feature-extraction|feature extraction}}).<ul><li><b>A:</b> 62,5% fica bem abaixo de 85% e cai na armadilha de achar que 2D sempre basta.</li><li><b>B:</b> 76,9% é menor que 85%.</li><li><b>D:</b> acerta $k = 4$, mas confunde PCA com {{feature-selection|feature selection}} (manter 4 colunas originais intactas).</li><li><b>E:</b> 5 componentes atingem 91,8%, mas não é o <i>menor</i> $k$ que atinge 85%.</li></ul>',
      caderno: 'Em leitura de tabela PCA: busque sempre o <b>menor $k$</b> cujo <code>Cumulative Proportion</code> seja $\\ge$ meta, lembrando que os PCs são novas combinações lineares.',
    },

    {
      id: 'q2',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q10',
      title: 'Simulado 2 · Autovalor a Partir da Tabela prcomp',
      examTag: 'Estilo Q10 · Cálculo + Tabela',
      stem: 'Em um relatório gerado via {{prcomp|summary(prcomp)}} sobre $p = 10$ variáveis padronizadas (com variância total igual a $10$), o primeiro componente principal apresenta <code>Standard deviation = 2,50</code>. Quais são, respectivamente, o {{autovalor|autovalor}} ($\\lambda_1$) e a {{pve|proporção de variância explicada}} ($\\text{PVE}_1$) desse componente?',
      opts: [
        '$\\lambda_1 = 2{,}50$ e $\\text{PVE}_1 = 25{,}0\\%$.',
        '$\\lambda_1 = 6{,}25$ e $\\text{PVE}_1 = 62{,}5\\%$.',
        '$\\lambda_1 = 1{,}58$ e $\\text{PVE}_1 = 15{,}8\\%$.',
        '$\\lambda_1 = 6{,}25$ e $\\text{PVE}_1 = 25{,}0\\%$.',
        '$\\lambda_1 = 5{,}00$ e $\\text{PVE}_1 = 50{,}0\\%$.',
      ],
      ans: 1,
      exp: 'Na tabela <code>summary(prcomp)</code>, a linha <code>Standard deviation</code> reporta $\\sqrt{\\lambda_k}$. Logo, o autovalor é obtido elevando ao quadrado: $\\lambda_1 = (2{,}50)^2 = 6{,}25$. Como há $10$ variáveis padronizadas ($\\sum_{j=1}^{10} \\lambda_j = 10$), a proporção explicada é $\\text{PVE}_1 = \\frac{6{,}25}{10} = 0{,}625 = 62{,}5\\%$.<ul><li><b>A:</b> armadilha clássica de confundir <code>standard deviation</code> diretamente com $\\lambda_1$.</li><li><b>C:</b> extraiu a raiz quadrada ($\\sqrt{2{,}50} \\approx 1{,}58$) em vez de elevar ao quadrado.</li><li><b>D:</b> acertou $\\lambda_1 = 6{,}25$, mas dividiu o desvio-padrão ($2{,}50$) por $10$ para a PVE.</li><li><b>E:</b> multiplicou por $2$ ($2 \\times 2{,}50 = 5{,}00$) em vez de elevar ao quadrado.</li></ul>',
    },

    {
      id: 'q3',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q10',
      title: 'Simulado 3 · Autovetores, Autovalores e Projeção',
      examTag: 'Estilo Q10 · Conceito',
      stem: 'Na decomposição espectral da {{matriz-covariancia|matriz de covariância}} $\\mathbf{\\Sigma}\\mathbf{v}_k = \\lambda_k \\mathbf{v}_k$ usada pela {{pca|PCA}}, assinale a alternativa que descreve corretamente o papel de $\\mathbf{v}_k$, de $\\lambda_k$ e da projeção final nos $k$ componentes escolhidos:',
      opts: [
        'O autovalor $\\lambda_k$ define a direção do eixo principal no espaço original, enquanto o autovetor $\\mathbf{v}_k$ mede a porcentagem de variância explicada.',
        'Os componentes principais são obrigados a ser positivamente correlacionados entre si para preservar a redundância das variáveis originais.',
        'O {{autovetor|autovetor}} $\\mathbf{v}_k$ define a direção (pesos/{{loadings|loadings}}) do $k$-ésimo eixo principal, o {{autovalor|autovalor}} $\\lambda_k$ mede a variância capturada ao longo dessa direção, e a projeção gera {{scores|scores}} ortogonais em um espaço de dimensão reduzida.',
        'Maximizar a variância das projeções sobre o eixo PC1 equivale a maximizar a soma dos quadrados das distâncias perpendiculares dos pontos até essa reta.',
        'O {{feature-vector|Feature Vector}} $\\mathbf{W}_k$ é formado pelas $k$ linhas da tabela original com maior variância individual.',
      ],
      ans: 2,
      exp: 'A alternativa <b>C</b> sintetiza exatamente a mecânica da PCA: $\\mathbf{v}_k$ dá a <b>direção</b> (loadings), $\\lambda_k$ mede a <b>variância</b> naquela direção, e multiplicar $\\mathbf{X}_{\\text{pad}} \\mathbf{W}_k$ projeta as amostras em {{scores|scores}} ortogonais.<ul><li><b>A:</b> inverteu completamente os papéis de autovetor e autovalor.</li><li><b>B:</b> falso; PCs são <b>ortogonais e não correlacionados</b> (covariância zero entre pares de PCs).</li><li><b>D:</b> inverteu o princípio geométrico; maximizar variância projetada equivale a <b>minimizar</b> as distâncias perpendiculares ao quadrado.</li><li><b>E:</b> o Feature Vector é formado pelos $k$ <b>autovetores</b> retidos (como colunas), não por linhas da tabela original.</li></ul>',
    },

    {
      id: 'q4',
      kind: 'multi',
      arc: 'Arco 4 · Simulado Estilo Q10',
      title: 'Simulado 4 · Escala da Covariância, Z-score e Fidelidade 2D',
      examTag: 'Estilo Q10 · I, II, III',
      stem: 'Avalie as afirmações a seguir sobre {{covariancia|covariância}}, padronização e interpretação de gráficos em {{pca|PCA}}:',
      statements: [
        'Se multiplicarmos duas variáveis $x$ e $y$ por $2$ (passando para $2x$ e $2y$), a covariância amostral entre elas também dobra, preservando a mesma proporção em relação aos desvios originais.',
        'Se a tabela de variância explicada indicar que PC1 retém $32\\%$ e PC2 retém $20\\%$ da variância total, um gráfico 2D (PC1 x PC2) representa apenas $52\\%$ da variância e pode omitir estruturas importantes presentes em PC3 e PC4.',
        'Em um conjunto com faturamento anual em reais e idade do cliente em anos, aplicar PCA diretamente sem {{z-score|padronização via Z-score}} tende a fazer com que a variável de maior escala numérica domine o PC1.',
      ],
      opts: [
        'Apenas I.',
        'Apenas III.',
        'Apenas I e II.',
        'Apenas II e III.',
        'I, II e III.',
      ],
      ans: 3,
      exp: 'Apenas as afirmações <b>II e III</b> são verdadeiras (alternativa <b>D</b>).<ul><li><b>I é falsa:</b> dobrar ambas as variáveis multiplica cada produto de desvios por $2 \\times 2 = 4$, ou seja, a {{covariancia|covariância}} <b>quadruplica</b> (não apenas dobra).</li><li><b>II é verdadeira:</b> com apenas $52\\%$ de variância acumulada em 2D, quase metade da informação permanece nos componentes superiores (limite de fidelidade 2D).</li><li><b>III é verdadeira:</b> sem {{z-score|Z-score}}, a variância colossal da variável em reais sequestra o PC1.</li></ul>',
    },

    {
      id: 'q5',
      kind: 'ar',
      arc: 'Arco 4 · Simulado Estilo Q10',
      title: 'Simulado 5 · Ortogonalidade e Extração vs. Seleção',
      examTag: 'Estilo Q10 · Asserção-Razão',
      stem: 'Analise as duas asserções abaixo sobre a {{pca|Análise de Componentes Principais (PCA)}} e a relação proposta entre elas:',
      p1: 'A {{pca|PCA}} clássica produz componentes principais {{ortogonalidade|ortogonais}} e não correlacionados, construídos como combinações lineares das variáveis originais, o que reduz redundância mas pode tornar a interpretação direta em termos de negócio menos imediata.',
      p2: 'A PCA clássica executa {{feature-selection|seleção de atributos (feature selection)}}, descartando as colunas originais com menor correlação e preservando intactos os eixos originais da tabela de entrada.',
      ans: 2,
      exp: 'O gabarito é <b>C</b>: a asserção I é <b>verdadeira</b>, e a asserção II é <b>falsa</b>.<ul><li><b>Asserção I (Verdadeira):</b> os PCs são combinações lineares ortogonais e não correlacionadas, o que comprime muito bem a redundância, mas mistura as variáveis originais (reduzindo a leitura direta de negócio; quando interpretabilidade é prioridade, recorre-se a variantes como {{sparse-pca|Sparse PCA}}).</li><li><b>Asserção II (Falsa):</b> a PCA realiza <b>{{feature-extraction|extração de atributos (feature extraction)}}</b>, criando novos eixos rotacionados, e <b>não</b> seleção de colunas originais intactas.</li></ul>',
    },
  ],
};
