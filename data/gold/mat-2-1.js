/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Gold Standard Lesson Data
   Mat 2.1 · Pré-processamento: Ausentes, Outliers, Encoding & Z-score
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

window.M8GOLD['mat-2-1'] = {
  id: 'mat-2-1',
  code: '2.1',
  axis: 'mat',
  axisLabel: 'Matemática',
  title: 'Pré-processamento: Ausentes, Outliers, Encoding & Padronização (Z-score)',
  nextUrl: 'study.html?id=mat-2-2',
  nextLabel: 'Lição 2.2 · PCA & Covariância',

  terms: {
    'pre-processamento': {
      pt: 'Pré-processamento de Dados',
      en: 'Data Preprocessing',
      def: 'Conjunto de etapas (integração, limpeza, transformação, redução, discretização e amostragem) que prepara dados brutos antes da análise ou modelagem.',
    },
    'mcar': {
      pt: 'MCAR',
      en: 'Missing Completely At Random',
      def: 'Dados ausentes completamente ao acaso: a probabilidade de falta não depende de nenhuma variável observada nem do próprio valor ausente.',
    },
    'mar': {
      pt: 'MAR',
      en: 'Missing At Random',
      def: 'Dados ausentes ao acaso condicional: a probabilidade de falta depende de outra variável observada na tabela, mas não do próprio valor que faltou.',
    },
    'mnar': {
      pt: 'MNAR',
      en: 'Missing Not At Random',
      def: 'Dados ausentes não ao acaso: a probabilidade de falta depende diretamente do próprio valor não observado (ex.: rendas muito altas omitidas).',
    },
    'imputacao': {
      pt: 'Imputação',
      en: 'Imputation',
      def: 'Substituição de valores ausentes por estimativas estatísticas (média, mediana, moda) ou por modelos preditivos, preservando o registro na tabela.',
    },
    'outlier': {
      pt: 'Outlier (Valor Atípico)',
      en: 'Outlier',
      def: 'Observação muito distante do padrão central dos dados; pode ser erro de medição/digitação ou um caso extremo genuíno que exige diagnóstico antes de qualquer ação.',
    },
    'ruido': {
      pt: 'Ruído',
      en: 'Noise',
      def: 'Flutuações aleatórias ou erros de coleta que obscurecem o sinal real de uma variável ou série temporal.',
    },
    'media-movel': {
      pt: 'Média Móvel',
      en: 'Moving Average',
      def: 'Técnica de suavização que substitui cada ponto de uma série temporal pela média de uma janela de vizinhos (ex.: 7 dias) para reduzir ruído diário.',
    },
    'mediana': {
      pt: 'Mediana',
      en: 'Median',
      def: 'Valor central de um conjunto ordenado (50% abaixo e 50% acima); medida de posição robusta porque quase não se altera diante de outliers.',
    },
    'iqr': {
      pt: 'IQR (Intervalo Interquartil)',
      en: 'Interquartile Range',
      def: 'Dispersão dos 50% centrais dos dados, calculada como $Q_3 - Q_1$; muito mais resistente a valores extremos do que amplitude total ou desvio-padrão.',
    },
    'nao-parametrico': {
      pt: 'Teste Não Paramétrico',
      en: 'Non-parametric Test',
      def: 'Método estatístico que não assume distribuição normal (frequentemente baseado em postos/medianas) e sofre menos influência de outliers.',
    },
    'validacao': {
      pt: 'Validação de Dados',
      en: 'Data Validation',
      def: 'Verificação sistemática de precisão, completude, consistência e atualidade dos registros (ex.: detectar idade igual a 150 anos).',
    },
    'normalizacao-bd': {
      pt: 'Normalização de Banco de Dados',
      en: 'Database Normalization (1NF–BCNF)',
      def: 'Organização de tabelas relacionais em Formas Normais (1NF, 2NF, 3NF, BCNF) para eliminar redundância e anomalias; não altera a escala numérica dos valores.',
    },
    'min-max': {
      pt: 'Normalização Min-Max',
      en: 'Min-Max Scaling',
      def: 'Escalonamento linear que leva os valores para o intervalo $[0, 1]$ via $x_{\\text{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$; altamente sensível a outliers.',
    },
    'z-score': {
      pt: 'Padronização (Z-score)',
      en: 'Z-score Standardization',
      def: 'Transformação $z = \\frac{x - \\bar{x}}{s}$ que centraliza a variável em média $0$ e desvio-padrão $1$, sem limitar os valores ao intervalo $[0, 1]$.',
    },
    'robust-scaler': {
      pt: 'RobustScaler',
      en: 'Robust Scaling',
      def: 'Escalonamento que usa mediana e IQR ($\\frac{x - \\text{mediana}}{\\text{IQR}}$) em vez de média e desvio-padrão, mantendo estabilidade na presença de outliers.',
    },
    'skewness': {
      pt: 'Assimetria (Skewness)',
      en: 'Skewness',
      def: 'Desequilíbrio na forma da distribuição quando uma cauda é muito mais longa que a outra; corrigida por transformações não lineares como $\\log(x)$ ou $\\sqrt{x}$.',
    },
    'discretizacao': {
      pt: 'Discretização (Binning)',
      en: 'Binning / Discretization',
      def: 'Agrupamento de uma variável numérica contínua em faixas categóricas (ex.: idades agrupadas de 10 em 10 anos).',
    },
    'one-hot': {
      pt: 'One-Hot Encoding',
      en: 'One-Hot Encoding',
      def: 'Conversão de categorias nominais em colunas binárias $0/1$ (uma por categoria), evitando introduzir ordem numérica artificial.',
    },
    'label-encoding': {
      pt: 'Label Encoding',
      en: 'Label Encoding',
      def: 'Substituição de categorias por inteiros ($1, 2, 3, \\dots$); adequado a variáveis ordinais, mas perigoso em categorias nominais porque cria falsa hierarquia.',
    },
    'tokenizacao': {
      pt: 'Tokenização',
      en: 'Tokenization',
      def: 'Quebra de um texto bruto em unidades menores (palavras, subpalavras ou sentenças) chamadas tokens para processamento algorítmico.',
    },
    'stopwords': {
      pt: 'Stopwords',
      en: 'Stopwords',
      def: 'Palavras muito frequentes com baixo valor semântico isolado (ex.: "de", "para", "o", "em") frequentemente removidas em pipelines clássicos de texto.',
    },
    'lematizacao': {
      pt: 'Stemming e Lematização',
      en: 'Stemming & Lemmatization',
      def: 'Redução de flexões verbais ou nominais a uma raiz ou forma canônica (ex.: "correndo", "correu" para "correr"; "running", "runs", "ran" para "run").',
    },
    'embeddings': {
      pt: 'Word Embeddings',
      en: 'Word Embeddings',
      def: 'Vetores numéricos densos de baixa dimensão que codificam significado semântico de palavras, superando vetores esparsos de One-Hot.',
    },
    'box-plot': {
      pt: 'Box Plot (Diagrama de Caixa)',
      en: 'Box Plot',
      def: 'Gráfico que resume mediana, quartis ($Q_1, Q_3$), IQR e destaca possíveis outliers além das cercas estatísticas.',
    },
  },

  steps: [
    /* ══════════════ ARCO 1 · DIAGNÓSTICO, AUSENTES & OUTLIERS ══════════════ */
    {
      id: 's01',
      kind: 'editorial',
      arc: 'Arco 1 · Diagnóstico, Ausentes & Outliers',
      arcBanner: 'Arco 1 · Diagnóstico, Ausentes & Outliers',
      title: 'Quando o dado bruto sabota o modelo',
      heading: 'Antes de qualquer modelo, o dado precisa parar de mentir',
      prose: [
        'Imagina que você acabou de assumir a mesa de dados da <b>LumePay</b>, uma plataforma de crédito e entregas em São Paulo. Seu objetivo é prever quais lojistas têm maior risco de atraso na fatura no próximo mês. O time de engenharia exportou a tabela <code>clientes_lume</code> juntando dados do aplicativo, do faturamento e da logística.',
        'Você abre as primeiras cinco linhas da planilha e já encontra um pequeno campo minado: há células vazias em <code>renda_mensal</code>, uma idade registrada como <code>150</code> anos, um pico bizarro de <code>9.523</code> entregas em um único dia, texto livre na coluna <code>cidade</code> e um faturamento na casa de R$ 55.000 convivendo lado a lado com prazos de entrega entre 2 e 9 dias.',
        'Se você jogar essa tabela direto em um algoritmo de distância ou regressão, o código até roda, mas o resultado sai distorcido. O conjunto de operações que transforma essa tabela crua em entrada confiável chama-se {{pre-processamento|pré-processamento de dados}} e envolve seis frentes principais: integração e agregação de fontes, limpeza (ausentes, ruído e valores atípicos), validação, transformação de escala e forma, codificação de categorias/texto e redução ou {{discretizacao|discretização}}.',
      ],
      visualTitle: 'Amostra bruta de clientes_lume (antes do pré-processamento)',
      visualBadge: '5 problemas reais na mesma tabela',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Lojista</th>
              <th class="num">Renda (R$)</th>
              <th class="num">Idade</th>
              <th class="num">Entregas/dia</th>
              <th>Cidade</th>
              <th>Sinal de alerta</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><b>L-101</b></td><td class="num">15.000</td><td class="num">34</td><td class="num">118</td><td>São Paulo</td><td><span class="chip ok">Base limpa</span></td></tr>
            <tr class="bad"><td><b>L-102</b></td><td class="num"><i>NULL</i></td><td class="num">23</td><td class="num">96</td><td>Curitiba</td><td><span class="chip bad">Ausente</span></td></tr>
            <tr class="bad"><td><b>L-103</b></td><td class="num">35.000</td><td class="num">150</td><td class="num">124</td><td>Recife</td><td><span class="chip bad">Erro de validação</span></td></tr>
            <tr class="bad"><td><b>L-104</b></td><td class="num">50.000</td><td class="num">41</td><td class="num">9.523</td><td>São Paulo</td><td><span class="chip bad">Pico atípico</span></td></tr>
            <tr class="hi"><td><b>L-105</b></td><td class="num">55.000</td><td class="num">48</td><td class="num">142</td><td>Curitiba</td><td><span class="chip hi">Escala 400x maior</span></td></tr>
          </tbody>
        </table>
      `,
      caderno: 'O {{pre-processamento|pré-processamento}} organiza o dado bruto em etapas claras: integração/agregação, limpeza (ausentes, {{ruido|ruído}}, {{outlier|outliers}}), {{validacao|validação}}, transformação de forma/escala, codificação e {{discretizacao|discretização}}.',
    },

    {
      id: 's02',
      kind: 'split',
      arc: 'Arco 1 · Diagnóstico, Ausentes & Outliers',
      title: 'Dados Ausentes: MCAR, MAR e MNAR',
      prose: [
        'Vamos atacar primeiro aquela célula <code>NULL</code> em <code>renda_mensal</code> do lojista L-102. O impulso comum de quem está com pressa é deletar todas as linhas com falta ou preencher tudo com a média. Antes de fazer qualquer um dos dois, você precisa responder a uma pergunta mais importante: <b>por que esse dado sumiu?</b>',
        'A estatística classifica os dados ausentes em três mecanismos. No primeiro caso, uma queda aleatória de servidor apagou 2% dos envios sem relação com quem era o lojista nem com o valor da renda; chamamos isso de {{mcar|MCAR}} (<i>Missing Completely At Random</i>).',
        'No segundo caso, você cruza os nulos com as outras colunas e descobre que lojistas com menos de 25 anos deixam a renda em branco com muito mais frequência. Repare no detalhe crucial: a ausência depende de <b>outra coluna que você observou na tabela</b> (<code>idade</code>), não do valor escondido da renda. Esse mecanismo é o {{mar|MAR}} (<i>Missing At Random</i>).',
        'No terceiro caso, lojistas com faturamento altíssimo (ou muito endividados) preferem esconder o campo justamente por causa do tamanho da própria renda. Quando a falta depende do <b>próprio valor não observado</b>, estamos diante de {{mnar|MNAR}} (<i>Missing Not At Random</i>), o cenário mais perigoso porque apagar ou imputar de forma ingênua cria viés pesado.',
      ],
      visualTitle: 'Os três mecanismos de dados ausentes na LumePay',
      visualBadge: 'Causa antes da ação',
      visualHtml: `
        <div class="v-grid3">
          <div class="v-box ok">
            <div class="v-k">MCAR</div>
            <div class="v-t">Completamente ao acaso</div>
            <div class="v-p">A falta não depende de nada na base.</div>
            <div class="v-p"><b>Exemplo:</b> timeout aleatório de rede perdeu 2% dos formulários.</div>
            <div class="v-p"><b>Risco ao excluir:</b> baixo viés (apenas perda de amostra).</div>
          </div>
          <div class="v-box hi">
            <div class="v-k">MAR</div>
            <div class="v-t">Depende de outra coluna observada</div>
            <div class="v-p">A falta é explicada por variáveis presentes na tabela.</div>
            <div class="v-p"><b>Exemplo:</b> jovens (<code>idade &lt; 25</code>) omitem mais a renda.</div>
            <div class="v-p"><b>Ação típica:</b> {{imputacao|imputação}} condicionada à idade/perfil.</div>
          </div>
          <div class="v-box bad">
            <div class="v-k">MNAR</div>
            <div class="v-t">Depende do próprio valor ausente</div>
            <div class="v-p">O dado some justamente por ser muito alto ou muito baixo.</div>
            <div class="v-p"><b>Exemplo:</b> quem fatura acima de R$ 200 mil esconde a própria renda.</div>
            <div class="v-p"><b>Risco ao excluir:</b> subestima drasticamente a renda real.</div>
          </div>
        </div>
        <div class="v-box warn">
          <div class="v-k">Distinção essencial</div>
          <div class="v-p">Se a falta depende de <b>outra coluna observada</b> (ex.: idade ou cidade), é <b>{{mar|MAR}}</b>. Só é <b>{{mnar|MNAR}}</b> quando depende do <b>próprio valor que faltou</b>.</div>
        </div>
      `,
      caderno: '<b>{{mcar|MCAR}}</b> = falta aleatória pura; <b>{{mar|MAR}}</b> = falta depende de <i>outra coluna observada</i>; <b>{{mnar|MNAR}}</b> = falta depende do <i>próprio valor ausente</i>.',
    },

    {
      id: 's03',
      kind: 'split',
      arc: 'Arco 1 · Diagnóstico, Ausentes & Outliers',
      title: 'Diagnosticar Primeiro: Exclusão vs. Imputação',
      prose: [
        'Sabendo diferenciar {{mcar|MCAR}}, {{mar|MAR}} e {{mnar|MNAR}}, qual é o protocolo seguro na prática? O primeiro passo nunca é editar a tabela, e sim <b>diagnosticar o padrão das falhas</b> usando histogramas, {{box-plot|box plots}}, gráficos de dispersão e estatísticas descritivas por subgrupo.',
        'Só depois do diagnóstico você escolhe entre duas famílias de tratamento. A <b>exclusão de registros</b> (remover linhas ou colunas) é simples e preserva apenas dados reais, mas só é segura quando a proporção de faltas é pequena e compatível com MCAR; caso contrário, joga fora informação valiosa e distorce a amostra.',
        'A alternativa é a {{imputacao|imputação}}, que preenche os vazios com medidas estatísticas (média, {{mediana|mediana}} ou moda) ou com um modelo preditivo treinado nas outras colunas (muito útil em casos MAR). Qualquer que seja a escolha, o trabalho só termina quando você <b>valida</b> se a distribuição continuou coerente e <b>documenta</b> exatamente o que foi alterado.',
      ],
      visualTitle: 'Protocolo de decisão para valores ausentes',
      visualBadge: 'Diagnóstico -> Tratamento -> Validação',
      visualHtml: `
        <div class="v-flow">
          <div class="v-step hi">
            <div class="v-n">1</div>
            <div><div class="v-t">Diagnosticar antes de alterar</div><div class="v-p">Medir taxa de nulos por coluna e cruzar com histogramas, {{box-plot|box plots}} e dispersões para identificar se é {{mcar|MCAR}}, {{mar|MAR}} ou {{mnar|MNAR}}.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">2</div>
            <div><div class="v-t">Escolher entre exclusão ou imputação</div><div class="v-p">Avaliar perda de amostra, distorção da variância e impacto no objetivo do modelo.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">3</div>
            <div><div class="v-t">Validar e documentar</div><div class="v-p">Comparar média, {{mediana|mediana}} e histograma antes e depois, registrando a regra aplicada no pipeline.</div></div>
          </div>
        </div>
        <table class="v-tbl">
          <thead><tr><th>Estratégia</th><th>Quando funciona bem</th><th>Principal risco</th></tr></thead>
          <tbody>
            <tr><td><b>Exclusão</b></td><td>Poucos nulos em cenário {{mcar|MCAR}}</td><td>Perda de poder estatístico e viés em {{mar|MAR}}/{{mnar|MNAR}}</td></tr>
            <tr><td><b>{{imputacao|Imputação}} simples</b></td><td>Faltas moderadas; preferir {{mediana|mediana}} se houver assimetria</td><td>Reduz artificialmente a variância da coluna</td></tr>
            <tr><td><b>{{imputacao|Imputação}} por modelo</b></td><td>Cenário {{mar|MAR}} com variáveis correlacionadas</td><td>Complexidade maior e risco de reforçar correlações</td></tr>
          </tbody>
        </table>
      `,
      caderno: 'Nunca trate dados ausentes no escuro: <b>diagnostique primeiro</b> (gráficos + estatísticas), compare exclusão vs. {{imputacao|imputação}}, e <b>valide + documente</b> o efeito na distribuição.',
    },

    {
      id: 's04',
      kind: 'split',
      arc: 'Arco 1 · Diagnóstico, Ausentes & Outliers',
      title: 'Outliers, Ruído e Métodos Robustos',
      prose: [
        'Com os valores ausentes sob controle, voltamos àquela linha estranha da LumePay: o lojista L-104 apareceu com <code>9.523</code> entregas em uma terça-feira comum, quando a série gira em torno de 120 por dia. Na mesma semana, o lojista L-105 faturou R$ 55.000 porque fechou um grande contrato corporativo.',
        'Aqui mora uma regra de ouro: <b>nunca remova um {{outlier|outlier}} automaticamente</b>. Primeiro você investiga a origem. O pico de <code>9.523</code> foi um erro de importação que somou o acumulado do trimestre em um único dia; faz sentido corrigi-lo por uma estimativa local dos dias vizinhos (comparando a série antes e depois). Já o contrato de R$ 55.000 é um <b>valor extremo genuíno</b>; apagá-lo esconderia justamente seu cliente mais lucrativo.',
        'Quando os valores extremos são reais e permanecem na base, você protege a análise usando métodos estatísticos robustos: a {{mediana|mediana}} no lugar da média, o {{iqr|IQR}} ($Q_3 - Q_1$) no lugar do desvio-padrão e {{nao-parametrico|testes não paramétricos}}. E se o problema em uma série temporal for {{ruido|ruído}} diário (pequenas oscilações técnicas ou de coleta), uma {{media-movel|média móvel}} de 7 dias suaviza o serrilhado sem destruir a tendência.',
      ],
      visualTitle: 'Diagnóstico de extremos e resistência da mediana',
      visualBadge: 'Erro != Cliente VIP',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box bad">
            <div class="v-k">Erro de coleta / digitação</div>
            <div class="v-t">Pico espúrio: 9.523 entregas</div>
            <div class="v-p">Série diária típica em torno de 120. Causa: falha de integração.</div>
            <div class="v-p"><b>Conduta:</b> corrigir usando vizinhos locais e comparar resultados antes e depois.</div>
          </div>
          <div class="v-box ok">
            <div class="v-k">Valor extremo genuíno</div>
            <div class="v-t">Lojista VIP: R$ 55.000</div>
            <div class="v-p">Evento real de alto valor confirmado no faturamento.</div>
            <div class="v-p"><b>Conduta:</b> manter o registro e adotar {{mediana|mediana}}, {{iqr|IQR}} ou {{nao-parametrico|testes não paramétricos}}.</div>
          </div>
        </div>
        <table class="v-tbl">
          <thead><tr><th>Amostra de entregas/dia</th><th class="num">Média</th><th class="num">{{mediana|Mediana}}</th></tr></thead>
          <tbody>
            <tr><td>Sem o pico: <code>[100, 110, 120, 130]</code></td><td class="num">115,0</td><td class="num">115,0</td></tr>
            <tr class="bad"><td>Com erro: <code>[100, 110, 120, 130, 9523]</code></td><td class="num"><b>1.996,6</b></td><td class="num"><b>120,0</b></td></tr>
          </tbody>
        </table>
        <div class="v-box hi">
          <div class="v-k">Suavização de {{ruido|ruído}} temporal</div>
          <div class="v-p">Para séries diárias ruidosas (variação aleatória ou falhas de sensor), a <b>{{media-movel|média móvel}} de 7 dias</b> amortiza picos isolados e evidencia a tendência real.</div>
        </div>
      `,
      caderno: '<b>Nunca exclua {{outlier|outliers}} automaticamente:</b> separe erro de medição (ex.: pico espúrio <code>9523</code>) de extremo genuíno (cliente VIP). Para robustez, use {{mediana|mediana}}, {{iqr|IQR}} e {{nao-parametrico|testes não paramétricos}}; para {{ruido|ruído}} em séries, {{media-movel|média móvel}} de 7 dias.',
    },

    /* ══════════════ ARCO 2 · PADRONIZAÇÃO, FORMA & CODIFICAÇÃO ══════════════ */
    {
      id: 's05',
      kind: 'split',
      arc: 'Arco 2 · Padronização, Forma & Codificação',
      arcBanner: 'Arco 2 · Padronização, Forma & Codificação',
      title: 'Validação, Transformação e as Duas Normalizações',
      prose: [
        'Lembra daquela <code>idade = 150</code> no lojista L-103? Esse registro não é um valor ausente nem uma oscilação aleatória: ele falha em uma regra básica de domínio. Detectar esse tipo de problema é o papel da {{validacao|validação de dados}}, que checa quatro dimensões: <b>precisão</b>, <b>completude</b>, <b>consistência</b> e <b>atualidade</b>.',
        'No dia a dia, três palavras próximas acabam misturadas. <b>Padronização de formato</b> garante que datas, moedas e unidades falem a mesma língua (por exemplo, todas as datas em <code>AAAA-MM-DD</code> e todos os valores em reais). <b>Transformação</b> altera a estrutura matemática ou a escala da variável para a análise. Já a {{validacao|validação}} audita se os valores obedecem às regras da realidade.',
        'Há ainda uma confusão clássica de vocabulário que vale blindar agora: {{normalizacao-bd|normalização de banco de dados}} (1NF, 2NF, 3NF, BCNF) reorganiza tabelas relacionais para eliminar redundância de cadastro. Ela não tem nada a ver com {{min-max|normalização numérica}}, que reescala uma coluna de números para o intervalo $[0, 1]$.',
      ],
      visualTitle: 'Separando termos parecidos no pipeline',
      visualBadge: 'Vocabulário sem ambiguidade',
      visualHtml: `
        <div class="v-grid2">
          <div class="v-box">
            <div class="v-k">Bancos Relacionais</div>
            <div class="v-t">{{normalizacao-bd|Normalização de BD (1NF–BCNF)}}</div>
            <div class="v-p">Divide tabelas e cria chaves estrangeiras para eliminar redundância e anomalias de atualização.</div>
            <div class="v-p"><b>Não muda</b> a escala numérica dos dados.</div>
          </div>
          <div class="v-box hi">
            <div class="v-k">Ciência de Dados / Estatística</div>
            <div class="v-t">{{min-max|Normalização Numérica [0, 1]}}</div>
            <div class="v-p">Reescala uma variável contínua com $\\min$ e $\\max$ para que todos os valores caibam em $[0, 1]$.</div>
            <div class="v-p"><b>Não muda</b> o esquema de tabelas do banco.</div>
          </div>
        </div>
        <table class="v-tbl">
          <thead><tr><th>Operação</th><th>Foco central</th><th>Exemplo na LumePay</th></tr></thead>
          <tbody>
            <tr><td><b>{{validacao|Validação}}</b></td><td>Precisão, completude, consistência, atualidade</td><td>Bloquear <code>idade = 150</code> ou data futura</td></tr>
            <tr><td><b>Padronização</b></td><td>Formato consistente entre fontes</td><td>Unificar <code>SP</code> / <code>São Paulo</code> e moeda em R$</td></tr>
            <tr><td><b>Transformação</b></td><td>Alterar forma ou escala para modelagem</td><td>Aplicar $\\log(x)$, {{z-score|Z-score}} ou {{one-hot|One-Hot}}</td></tr>
          </tbody>
        </table>
      `,
      caderno: '<b>{{normalizacao-bd|Normalização de BD}}</b> (1NF–BCNF, reduzir redundância relacional) é totalmente diferente de <b>{{min-max|normalização numérica}}</b> (escalar valores para $[0,1]$). {{validacao|Validação}} audita precisão, completude, consistência e atualidade.',
    },

    {
      id: 's06',
      kind: 'split',
      arc: 'Arco 2 · Padronização, Forma & Codificação',
      title: 'Transformação de Forma vs. Escalonamento (e Binning)',
      prose: [
        'Agora observe um comportamento típico da renda de lojistas (e de fenômenos como casos de epidemias ou faturamento): a maioria está concentrada em valores baixos, enquanto alguns poucos chegam a ordens de grandeza muito maiores, como <code>1.000</code>, <code>10.000</code> e <code>100.000</code>. Esse alongamento de uma das caudas chama-se {{skewness|assimetria}} (<i>skewness</i>).',
        'Muita gente tenta resolver assimetria aplicando escalonamento ({{min-max|Min-Max}} ou {{z-score|Z-score}}). Olhe a tabela à direita e veja por que isso <b>não funciona</b>: o escalonamento é uma transformação linear que apenas muda o ponto zero e o tamanho da régua. Os pontos continuam esmagados à esquerda com exatamente a mesma assimetria!',
        'Para realmente mudar a <b>forma</b> da distribuição e comprimir caudas longas, você precisa de uma transformação não linear, como $\\log_{10}(x)$ (que leva <code>1.000, 10.000, 100.000</code> para <code>3, 4, 5</code>, igualmente espaçados) ou $\\sqrt{x}$ (e $e^x$ para o caminho inverso). E quando o problema pede faixas em vez de números contínuos, como agrupar idades de 10 em 10 anos, aplicamos {{discretizacao|discretização (binning)}}.',
      ],
      visualTitle: 'Escalonamento preserva assimetria; log muda a forma',
      visualBadge: 'Linear != Não linear',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Valor original ($x$)</th>
              <th class="num">{{min-max|Min-Max}} (linear)</th>
              <th class="num">$\\log_{10}(x)$ (forma)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>1.000</code></td><td class="num">0,000</td><td class="num"><b>3,0</b></td></tr>
            <tr class="bad"><td><code>10.000</code></td><td class="num">0,091 (ainda colado no 0!)</td><td class="num"><b>4,0</b></td></tr>
            <tr><td><code>100.000</code></td><td class="num">1,000</td><td class="num"><b>5,0</b></td></tr>
          </tbody>
        </table>
        <div class="v-grid2">
          <div class="v-box hi">
            <div class="v-k">Transformação de forma</div>
            <div class="v-t">$\\log(x)$ e $\\sqrt{x}$</div>
            <div class="v-p">Comprime caudas longas à direita e reduz {{skewness|skewness}}, aproximando a distribuição da simetria.</div>
          </div>
          <div class="v-box">
            <div class="v-k">{{discretizacao|Discretização (Binning)}}</div>
            <div class="v-t">Contínuo para faixas</div>
            <div class="v-p">Converte <code>idade</code> contínua em grupos como <code>20–29</code>, <code>30–39</code>, <code>40–49</code> para regras ou tabelas segmentadas.</div>
          </div>
        </div>
      `,
      caderno: '<b>Escalonar ({{min-max|Min-Max}} ou {{z-score|Z-score}}) NÃO corrige {{skewness|assimetria}}!</b> Para reduzir assimetria, use transformação de forma ($\\log x$, $\\sqrt{x}$). {{discretizacao|Binning}} agrupa valores contínuos em faixas.',
    },

    {
      id: 's07',
      kind: 'split',
      arc: 'Arco 2 · Padronização, Forma & Codificação',
      title: 'Codificação Categórica e Pré-processamento de Texto',
      prose: [
        'Nossa tabela da LumePay ainda tem duas barreiras que a matemática não consegue multiplicar diretamente: a coluna categórica <code>cidade</code> e os comentários de texto abertos no suporte.',
        'Para <code>cidade</code> (São Paulo, Curitiba, Recife), um erro frequente é usar {{label-encoding|Label Encoding}} atribuindo <code>1, 2, 3</code>. Como não existe ordem natural entre cidades, o modelo passa a achar que Recife vale "3 vezes São Paulo" e que Curitiba é a "média" entre as outras duas. Em categorias nominais, o caminho correto é {{one-hot|One-Hot Encoding}}, criando colunas binárias <code>0/1</code> sem hierarquia artificial. Reserve inteiros ordenados apenas para variáveis <b>ordinais</b>, como plano <code>Básico &lt; Plus &lt; Pro</code>.',
        'Já quando a coluna traz texto livre (como chamados de atraso na entrega), aplicamos um pipeline de texto: colocar tudo em minúsculas (<i>lowercasing</i>), remover pontuação, acentos e {{stopwords|stopwords}}, quebrar em palavras via {{tokenizacao|tokenização}}, reduzir flexões com {{lematizacao|stemming ou lematização}} (por exemplo, <code>running / runs / ran</code> virando <code>run</code>), opcionalmente identificar classes gramaticais (POS) e entidades (NER), e só então vetorizar com {{one-hot|One-Hot}} ou {{embeddings|Word Embeddings}}.',
      ],
      visualTitle: 'Nominal (One-Hot) vs. Label Encoding + Pipeline de Texto',
      visualBadge: 'Sem ordem falsa',
      visualHtml: `
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Cidade</th>
              <th class="num">{{label-encoding|Label}} (evitar!)</th>
              <th class="num">eh_SP</th>
              <th class="num">eh_CWB</th>
              <th class="num">eh_REC</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>São Paulo</td><td class="num" style="color:var(--bad)">1</td><td class="num"><b>1</b></td><td class="num">0</td><td class="num">0</td></tr>
            <tr><td>Curitiba</td><td class="num" style="color:var(--bad)">2</td><td class="num">0</td><td class="num"><b>1</b></td><td class="num">0</td></tr>
            <tr><td>Recife</td><td class="num" style="color:var(--bad)">3</td><td class="num">0</td><td class="num">0</td><td class="num"><b>1</b></td></tr>
          </tbody>
        </table>
        <div class="v-flow">
          <div class="v-step hi">
            <div class="v-n">1</div>
            <div><div class="v-t">Limpeza textual</div><div class="v-p"><i>Lowercasing</i>, remoção de acentos, pontuação e {{stopwords|stopwords}} ("de", "para", "o").</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">2</div>
            <div><div class="v-t">{{tokenizacao|Tokenização}} &amp; {{lematizacao|Stemming/Lematização}}</div><div class="v-p">Separar em tokens e unificar flexões (<code>running / runs / ran</code> para <code>run</code>), com POS e NER se necessário.</div></div>
          </div>
          <div class="v-step">
            <div class="v-n">3</div>
            <div><div class="v-t">Vetorização numérica</div><div class="v-p">{{one-hot|One-Hot Encoding}} (binário esparso) ou {{embeddings|Word Embeddings}} (vetores densos com semântica).</div></div>
          </div>
        </div>
      `,
      caderno: 'Categorias <b>nominais</b> (sem ordem natural) exigem <b>{{one-hot|One-Hot Encoding}}</b> (colunas $0/1$) para não inventar hierarquia; {{label-encoding|Label Encoding}} só serve para categorias <b>ordinais</b>.',
    },

    /* ══════════════ ARCO 3 · ESCALONAMENTO & CÁLCULO NA MÃO ══════════════ */
    {
      id: 's08',
      kind: 'split',
      arc: 'Arco 3 · Escalonamento & Cálculo na Mão',
      arcBanner: 'Arco 3 · Escalonamento & Cálculo na Mão',
      title: 'Normalização Min-Max: Fórmula e Conta Passo a Passo',
      prose: [
        'Agora todas as colunas da LumePay estão limpas, validadas e numéricas. Só falta resolver o último desequilíbrio da tabela inicial: <code>renda_mensal</code> varia de R$ 15.000 a R$ 55.000, enquanto <code>idade</code> varia de 22 a 64 anos. Em algoritmos baseados em distância ou variância (como kNN, K-Means, PCA ou regressão regularizada), a coluna em reais domina completamente a conta só porque usa números maiores.',
        'A primeira forma clássica de igualar escalas é a {{min-max|normalização Min-Max}}. Você subtrai o menor valor da coluna para ancorar a origem em zero e divide pela amplitude total ($x_{\\max} - x_{\\min}$). Assim, o menor registro vira exatamente $0$, o maior vira $1$ e todos os outros ficam distribuídos proporcionalmente dentro do intervalo $[0, 1]$.',
        'Vamos fazer a conta na mão com a nossa coluna de faturamento, onde $x_{\\min} = 15.000$ e $x_{\\max} = 55.000$ (amplitude igual a $40.000$). Para o lojista de R$ 50.000, fazemos $(50.000 - 15.000) / 40.000 = 35.000 / 40.000 = 0{,}875$. Para R$ 35.000, dá exatamente $0{,}50$.',
        'Fique atento ao ponto fraco do Min-Max: como a fórmula depende diretamente de $x_{\\min}$ e $x_{\\max}$, <b>um único {{outlier|outlier}} gigante estica o denominador e esmaga todos os pontos normais perto de zero</b>. Por isso, trate outliers antes de aplicar Min-Max.',
      ],
      visualTitle: 'Fórmula e exemplo calculado: Normalização Min-Max',
      visualBadge: 'Saída garantida em [0, 1]',
      visualHtml: `
        <div class="v-formula">
          $$x_{\\text{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}} \\in [0, 1]$$
          <div class="f-cap">Desloca o mínimo para $0$ e divide pela amplitude total ($x_{\\max} - x_{\\min}$).</div>
        </div>
        <table class="v-tbl">
          <thead>
            <tr>
              <th>Lojista</th>
              <th class="num">Faturamento ($x$)</th>
              <th>Cálculo ($x_{\\min}=15.000$, $x_{\\max}=55.000$)</th>
              <th class="num">$x_{\\text{norm}}$</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>L-101</td><td class="num">15.000</td><td>$\\frac{15.000 - 15.000}{40.000}$</td><td class="num"><b>0,000</b></td></tr>
            <tr><td>L-103</td><td class="num">35.000</td><td>$\\frac{35.000 - 15.000}{40.000} = \\frac{20.000}{40.000}$</td><td class="num"><b>0,500</b></td></tr>
            <tr class="hi"><td>L-104</td><td class="num">50.000</td><td>$\\frac{50.000 - 15.000}{40.000} = \\frac{35.000}{40.000}$</td><td class="num"><b>0,875</b></td></tr>
            <tr><td>L-105</td><td class="num">55.000</td><td>$\\frac{55.000 - 15.000}{40.000}$</td><td class="num"><b>1,000</b></td></tr>
          </tbody>
        </table>
      `,
      caderno: '<b>{{min-max|Min-Max}}:</b> $x_{\\text{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}} \\in [0,1]$. Sensível a {{outlier|outliers}}, pois um extremo estica $x_{\\max} - x_{\\min}$ e comprime os demais pontos.',
    },

    {
      id: 's09',
      kind: 'split',
      arc: 'Arco 3 · Escalonamento & Cálculo na Mão',
      title: 'Padronização (Z-score) e RobustScaler',
      prose: [
        'Em vez de ancorar a escala nos dois extremos da tabela, podemos medir cada observação em relação ao centro e à dispersão típica da coluna. Essa é a {{z-score|padronização via Z-score}}: subtraímos a média $\\bar{x}$ e dividimos pelo desvio-padrão $s$.',
        'O número $z$ tem uma leitura imediata: ele diz <b>quantos desvios-padrão o valor está acima ($z > 0$) ou abaixo ($z < 0$) da média</b>. Depois da transformação, a nova coluna passa a ter exatamente <b>média $= 0$</b> e <b>desvio-padrão $= 1$</b> (variância $= 1$). Guarde uma diferença fundamental: ao contrário do Min-Max, o Z-score <b>NÃO fica limitado a $[0, 1]$</b>; valores negativos ou maiores que $1$ são completamente normais.',
        'Teste na prática com o tempo médio de entrega da LumePay: $\\bar{x} = 120$ minutos e $s = 15$ minutos. Um pedido entregue em $x = 90$ minutos resulta em $z = \\frac{90 - 120}{15} = \\frac{-30}{15} = -2{,}0$. Repare no sinal negativo: como $90$ está abaixo de $120$, o $z$ obrigatoriamente é negativo (dois desvios-padrão abaixo da média).',
        'Por fim, se a base ainda mantém {{outlier|outliers}} genuínos que distorceriam até a média e o desvio-padrão, entra em cena o {{robust-scaler|RobustScaler}}, que substitui média por {{mediana|mediana}} e desvio-padrão por {{iqr|IQR}}.',
      ],
      visualTitle: 'Z-score passo a passo e comparação dos 3 escalonadores',
      visualBadge: 'Média 0 · Desvio 1',
      visualHtml: `
        <div class="v-formula">
          $$\\begin{gathered} z = \\frac{x - \\bar{x}}{s} \\\\[6pt] \\text{Ex.: } \\bar{x} = 120,\\; s = 15,\\; x = 90 \\implies z = \\frac{90 - 120}{15} = -2{,}0 \\end{gathered}$$
          <div class="f-cap">Se $x &lt; \\bar{x}$, então $z &lt; 0$. Se $x &gt; \\bar{x}$, então $z &gt; 0$. Não é restrito a $[0, 1]$.</div>
        </div>
        <div class="v-grid3">
          <div class="v-box">
            <div class="v-k">{{min-max|MinMaxScaler}}</div>
            <div class="v-t">$\\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$</div>
            <div class="v-p"><b>Intervalo:</b> $[0, 1]$ fixo.</div>
            <div class="v-p"><b>Outliers:</b> muito vulnerável.</div>
          </div>
          <div class="v-box hi">
            <div class="v-k">{{z-score|StandardScaler}}</div>
            <div class="v-t">$\\frac{x - \\bar{x}}{s}$</div>
            <div class="v-p"><b>Saída:</b> média $0$, desvio $1$ (sem teto $[0,1]$).</div>
            <div class="v-p"><b>Uso:</b> PCA, K-Means, kNN, Ridge/Lasso.</div>
          </div>
          <div class="v-box ok">
            <div class="v-k">{{robust-scaler|RobustScaler}}</div>
            <div class="v-t">$\\frac{x - \\text{mediana}}{\\text{IQR}}$</div>
            <div class="v-p"><b>Saída:</b> centrada na {{mediana|mediana}}.</div>
            <div class="v-p"><b>Outliers:</b> alta resistência.</div>
          </div>
        </div>
      `,
      caderno: '<b>{{z-score|Z-score}}:</b> $z = \\frac{x - \\bar{x}}{s}$ gera média $0$ e desvio-padrão $1$, <b>sem</b> limitar a $[0,1]$ (atenção ao sinal: $x < \\bar{x} \\implies z < 0$). Com {{outlier|outliers}} persistentes, prefira {{robust-scaler|RobustScaler}} ({{mediana|mediana}} e {{iqr|IQR}}).',
    },

    {
      id: 's10',
      kind: 'split',
      arc: 'Arco 3 · Escalonamento & Cálculo na Mão',
      title: 'Laboratório: O Impacto de Um Único Outlier na Escala',
      prose: [
        'Ver uma fórmula no papel é uma coisa; enxergar o que acontece com os mesmos cinco lojistas da LumePay quando entra um único cliente extremo de R$ 500.000 torna a escolha do escalonador intuitiva para sempre.',
        'Clique nos botões ao lado para alternar entre a base <b>sem outlier</b> e a base <b>com 1 outlier de R$ 500.000</b>. Repare especialmente no lojista de R$ 50.000: sem o outlier, ele marca <code>0,875</code> no {{min-max|Min-Max}} (quase no topo da régua). Assim que o cliente de R$ 500.000 entra, o mesmo lojista despenca para <code>0,072</code>, ficando esmagado contra os outros quatro em menos de 9% da barra.',
        'Compare com o {{robust-scaler|RobustScaler}} e o {{z-score|Z-score}} na mesma tabela. O Z-score continua expressando claramente que todos os cinco lojistas comuns estão abaixo da nova média inflada (com sinais negativos coerentes), enquanto o RobustScaler preserva quase intacto o espaçamento entre os valores centrais por se apoiar na {{mediana|mediana}} e no {{iqr|IQR}}.',
      ],
      visualTitle: 'Simulador interativo: Min-Max vs. Z-score vs. RobustScaler',
      visualBadge: 'Clique para injetar outlier',
      renderVisual(vb, { rich }) {
        let withOutlier = false;
        const base = [
          { name: 'L-101', val: 15000 },
          { name: 'L-102', val: 25000 },
          { name: 'L-103', val: 35000 },
          { name: 'L-104', val: 50000 },
          { name: 'L-105', val: 55000 },
        ];
        const fmt = (n, d = 3) => n.toFixed(d).replace('.', ',');
        const fmtR = n => 'R$ ' + n.toLocaleString('pt-BR');

        function median(arr) {
          const s = [...arr].sort((a, b) => a - b);
          const m = Math.floor(s.length / 2);
          return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
        }
        function quantile(arr, q) {
          const s = [...arr].sort((a, b) => a - b);
          const pos = (s.length - 1) * q;
          const lo = Math.floor(pos), hi = Math.ceil(pos);
          return s[lo] + (s[hi] - s[lo]) * (pos - lo);
        }

        function draw() {
          const rows = withOutlier ? base.concat([{ name: 'L-VIP', val: 500000, outlier: true }]) : base;
          const vals = rows.map(r => r.val);
          const mn = Math.min(...vals), mx = Math.max(...vals);
          const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
          const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / (vals.length - 1));
          const med = median(vals);
          const iqr = quantile(vals, 0.75) - quantile(vals, 0.25);

          const bodyRows = rows.map(r => {
            const mm = (r.val - mn) / (mx - mn);
            const z = (r.val - mean) / sd;
            const rob = (r.val - med) / iqr;
            const pct = Math.max(2, Math.round(mm * 100));
            return `<tr class="${r.outlier ? 'bad' : r.name === 'L-104' ? 'hi' : ''}">
              <td><b>${r.name}</b></td>
              <td class="num">${fmtR(r.val)}</td>
              <td class="num">
                <div><b>${fmt(mm, 3)}</b></div>
                <div style="height:6px;border-radius:99px;background:var(--hair);margin-top:4px;overflow:hidden">
                  <div style="height:100%;width:${pct}%;background:${r.outlier ? 'var(--bad)' : 'var(--mat)'};border-radius:99px"></div>
                </div>
              </td>
              <td class="num">${z >= 0 ? '+' : ''}${fmt(z, 2)}</td>
              <td class="num">${rob >= 0 ? '+' : ''}${fmt(rob, 2)}</td>
            </tr>`;
          }).join('');

          const note = withOutlier
            ? 'Com o outlier de R$ 500.000, a amplitude salta de R$ 40.000 para R$ 485.000: todos os 5 lojistas normais ficam esmagados entre <b>0,000</b> e <b>0,082</b> no Min-Max! Já o RobustScaler mantém o espaçamento central praticamente preservado.'
            : 'Sem outlier, os 5 lojistas ocupam toda a faixa de <b>0,000</b> a <b>1,000</b> no Min-Max (L-104 em <b>0,875</b>), e o Z-score centraliza a coluna em média 0 com valores simétricos entre <b>-1,26</b> e <b>+1,14</b>.';

          vb.innerHTML = rich(`
            <div class="v-tabs" style="margin-bottom:10px">
              <button type="button" class="v-tab ${!withOutlier ? 'on' : ''}" data-mode="clean">Sem outlier (máx R$ 55.000)</button>
              <button type="button" class="v-tab ${withOutlier ? 'on' : ''}" data-mode="out">Com 1 outlier (R$ 500.000)</button>
            </div>
            <table class="v-tbl">
              <thead>
                <tr>
                  <th>Lojista</th>
                  <th class="num">Valor</th>
                  <th class="num">{{min-max|Min-Max}}</th>
                  <th class="num">{{z-score|Z-score}}</th>
                  <th class="num">{{robust-scaler|Robust}}</th>
                </tr>
              </thead>
              <tbody>${bodyRows}</tbody>
            </table>
            <div class="v-box ${withOutlier ? 'warn' : 'ok'}" style="margin-top:10px">
              <div class="v-k">${withOutlier ? 'Compressão severa no Min-Max' : 'Distribuição equilibrada'}</div>
              <div class="v-p">${note}</div>
            </div>
          `);

          vb.querySelectorAll('.v-tab').forEach(btn => {
            btn.addEventListener('click', () => {
              withOutlier = btn.dataset.mode === 'out';
              draw();
            });
          });
        }
        draw();
      },
      caderno: '<b>Resumo de escolha:</b> {{min-max|Min-Max}} quando você precisa de $[0,1]$ e já tratou {{outlier|outliers}}; {{z-score|Z-score}} antes de PCA, K-Means, kNN e regressão regularizada; {{robust-scaler|RobustScaler}} quando extremos genuínos permanecem na base.',
    },

    /* ══════════════ ARCO 4 · BATERIA SIMULADO (Q9) ══════════════ */
    {
      id: 'q1',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q9',
      title: 'Simulado 1 · Cálculo de Z-score',
      examTag: 'Estilo Q9 · Cálculo',
      stem: 'Cenário novo, mesma lógica. Uma central de telemedicina monitora o tempo de espera para triagem, cuja distribuição tem média $\\bar{x} = 84$ minutos e desvio-padrão $s = 12$ minutos. Para alimentar um modelo de priorização, a equipe aplica {{z-score|padronização (Z-score)}} na coluna. Qual é o valor padronizado de um atendimento que esperou $x = 60$ minutos?',
      opts: [
        '$+2{,}0$',
        '$-2{,}0$',
        '$-0{,}50$',
        '$0{,}29$',
        '$-24{,}0$',
      ],
      ans: 1,
      exp: 'Aplicando $z = \\frac{x - \\bar{x}}{s}$, temos $z = \\frac{60 - 84}{12} = \\frac{-24}{12} = -2{,}0$. Como $60 < 84$, o atendimento ficou exatamente $2$ desvios-padrão <b>abaixo</b> da média, logo o sinal é obrigatoriamente negativo.<ul><li><b>A ($+2{,}0$):</b> erro clássico de sinal ao inverter para $\\bar{x} - x$.</li><li><b>C ($-0{,}50$):</b> inverteu numerador e denominador ($\\frac{s}{x - \\bar{x}}$).</li><li><b>D ($0{,}29$):</b> tentou forçar o resultado para $[0,1]$ como se fosse Min-Max.</li><li><b>E ($-24{,}0$):</b> calculou apenas o desvio $x - \\bar{x}$ e esqueceu de dividir por $s$.</li></ul>',
      caderno: 'No {{z-score|Z-score}}, sempre faça $x - \\bar{x}$ (nunca $\\bar{x} - x$): valor abaixo da média gera $z$ negativo.',
    },

    {
      id: 'q2',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q9',
      title: 'Simulado 2 · Cálculo Min-Max e Outlier',
      examTag: 'Estilo Q9 · Cálculo',
      stem: 'Uma rede varejista aplica {{min-max|normalização Min-Max}} sobre a coluna de vendas mensais de suas filiais, cujo menor valor é R$ 20.000 e o maior é R$ 100.000. Qual é o valor normalizado de uma filial que vendeu R$ 40.000, e o que ocorreria com esse valor normalizado se uma única filial com venda atípica de R$ 500.000 entrasse na base sem tratamento prévio?',
      opts: [
        '$0{,}40$, e o valor permaneceria inalterado porque o Min-Max usa a mediana da amostra.',
        '$0{,}25$, e o valor subiria para perto de $0{,}90$ devido ao aumento da média.',
        '$0{,}25$, e o valor seria comprimido para próximo de $0{,}04$ porque a amplitude $x_{\\max} - x_{\\min}$ aumentaria drasticamente.',
        '$0{,}20$, e o valor cairia para um número negativo abaixo de zero.',
        '$0{,}75$, e o valor permaneceria exatamente igual por estar abaixo do novo máximo.',
      ],
      ans: 2,
      exp: 'Pela fórmula $x_{\\text{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$, obtemos $\\frac{40.000 - 20.000}{100.000 - 20.000} = \\frac{20.000}{80.000} = 0{,}25$. Se entrar um {{outlier|outlier}} de R$ 500.000, o novo denominador vira $500.000 - 20.000 = 480.000$, comprimindo a mesma filial para $\\frac{20.000}{480.000} \\approx 0{,}042$.<ul><li><b>A:</b> dividiu $40.000 / 100.000$ (esqueceu de subtrair $x_{\\min}$) e confundiu Min-Max com {{robust-scaler|RobustScaler}}.</li><li><b>B:</b> acertou $0{,}25$, mas errou o efeito do outlier (ele comprime os pontos normais para baixo, não para cima).</li><li><b>D:</b> esqueceu $x_{\\min}$ no denominador ($20.000 / 100.000 = 0{,}20$) e disse que Min-Max geraria valor negativo (impossível quando $x \\ge x_{\\min}$).</li><li><b>E:</b> inverteu a fração para $(x_{\\max} - x) / (x_{\\max} - x_{\\min}) = 0{,}75$.</li></ul>',
    },

    {
      id: 'q3',
      kind: 'mc',
      arc: 'Arco 4 · Simulado Estilo Q9',
      title: 'Simulado 3 · Mecanismos de Dados Ausentes',
      examTag: 'Estilo Q9 · Conceito',
      stem: 'Em uma pesquisa de satisfação de um aplicativo de mobilidade, o time de análise notou que a coluna <code>avaliacao_app</code> tem 28% de valores ausentes. Ao cruzar os registros, verificou-se que usuários com mais de 60 anos (coluna <code>faixa_etaria</code>, totalmente preenchida) deixam a avaliação em branco com frequência muito maior do que usuários mais jovens, sem relação direta com a nota que dariam. Esse padrão caracteriza:',
      opts: [
        '{{mcar|MCAR}}, porque a falta ocorre de maneira completamente independente de qualquer coluna da base.',
        '{{mar|MAR}}, porque a probabilidade de ausência depende de outra variável observada na tabela (<code>faixa_etaria</code>).',
        '{{mnar|MNAR}}, porque toda ausência ligada a características do respondente depende do próprio valor ausente.',
        '{{ruido|Ruído}} aleatório de sensor, que deve ser corrigido exclusivamente por {{media-movel|média móvel}} de 7 dias.',
        'Falha de {{normalizacao-bd|normalização de banco de dados}} em 3NF, resolvida pela remoção automática das linhas nulas.',
      ],
      ans: 1,
      exp: 'A resposta correta é <b>B ({{mar|MAR}})</b>: a probabilidade de faltar <code>avaliacao_app</code> depende de <b>outra variável observada</b> (<code>faixa_etaria</code>), e não do próprio valor da avaliação que deixou de ser preenchido.<ul><li><b>A ({{mcar|MCAR}}):</b> falso, pois existe dependência sistemática com a faixa etária.</li><li><b>C ({{mnar|MNAR}}):</b> armadilha clássica! Só seria MNAR se a ausência dependesse da própria nota oculta (ex.: apenas quem daria nota 1 omite a avaliação).</li><li><b>D:</b> média móvel suaviza ruído em séries temporais, não classifica nem resolve ausência estrutural por faixa etária.</li><li><b>E:</b> normalização relacional (3NF) trata redundância de tabelas, não dados ausentes; além disso, excluir linhas em MAR gera viés de sub-representação dos idosos.</li></ul>',
    },

    {
      id: 'q4',
      kind: 'multi',
      arc: 'Arco 4 · Simulado Estilo Q9',
      title: 'Simulado 4 · Escalonamento, Forma e Encoding',
      examTag: 'Estilo Q9 · I, II, III',
      stem: 'Analise as afirmações a seguir sobre técnicas de transformação e codificação no {{pre-processamento|pré-processamento de dados}}:',
      statements: [
        'Aplicar {{z-score|padronização via Z-score}} elimina forte {{skewness|assimetria}} à direita de uma variável de renda e garante que todos os valores transformados fiquem estritamente dentro do intervalo $[0, 1]$.',
        'Codificar uma variável categórica nominal sem ordem natural (como região do país) usando {{label-encoding|Label Encoding}} ($1, 2, 3, 4$) pode induzir modelos baseados em distância a inferir uma hierarquia inexistente; o uso de {{one-hot|One-Hot Encoding}} evita esse artefato.',
        'A {{normalizacao-bd|normalização de banco de dados}} (1NF a 3NF) busca reduzir redundância e preservar integridade relacional, sendo um conceito distinto da {{min-max|normalização numérica Min-Max}} usada para escalonar variáveis.',
      ],
      opts: [
        'Apenas I.',
        'Apenas II.',
        'Apenas I e III.',
        'Apenas II e III.',
        'I, II e III.',
      ],
      ans: 3,
      exp: 'Apenas as afirmações <b>II e III</b> estão corretas (alternativa <b>D</b>).<ul><li><b>I é falsa por dois motivos:</b> escalonamento linear (como {{z-score|Z-score}}) <b>não</b> corrige {{skewness|assimetria}} (para isso usam-se transformações de forma como $\\log x$ ou $\\sqrt{x}$), e o Z-score <b>não</b> fica preso a $[0,1]$ (pode ser negativo ou maior que $1$).</li><li><b>II é verdadeira:</b> categorias nominais exigem {{one-hot|One-Hot Encoding}} em colunas binárias $0/1$ para não criar falsa ordem numérica.</li><li><b>III é verdadeira:</b> Formas Normais de bancos relacionais não têm relação com o reescalonamento numérico Min-Max.</li></ul>',
    },

    {
      id: 'q5',
      kind: 'tf',
      arc: 'Arco 4 · Simulado Estilo Q9',
      title: 'Simulado 5 · Conduta Diante de Outliers',
      examTag: 'Estilo Q9 · V ou F',
      stem: 'Julgue a afirmação: ao identificar um valor muito distante da média em uma base de vendas corporativas, a conduta padrão de {{pre-processamento|pré-processamento}} é excluir o registro imediatamente antes da análise exploratória, pois todo {{outlier|outlier}} decorre de erro de digitação e compromete igualmente a média e a {{mediana|mediana}}.',
      ans: 1,
      exp: '<b>Falso.</b> A afirmação acumula dois erros graves: primeiro, um {{outlier|outlier}} nunca deve ser removido automaticamente antes de diagnosticar sua origem, pois pode representar um evento real de alto impacto (como um cliente VIP) em vez de erro de digitação. Segundo, a {{mediana|mediana}} (assim como o {{iqr|IQR}} e os {{nao-parametrico|testes não paramétricos}}) é justamente uma medida <b>robusta</b>, muito menos afetada por valores extremos do que a média.',
    },
  ],
};
