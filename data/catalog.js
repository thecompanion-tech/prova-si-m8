/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Curriculum Catalog (Prova M8 blueprint)
   Any lesson registered in M8.LESSONS[id] automatically becomes
   Disponível / Continuar / Concluída on the Home. The rest render as
   «Em construção» (muted, never broken).
   cinemaUrl (relative!) marks a Cinema v3 lesson: the Home links straight
   to it and reads its progress from localStorage['m8-cinema-x-y']
   ({ cur, seen, n, done, at, quiz }) — override with cinemaStore if needed.
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

window.M8.CATALOG = {
  exam: {
    title: 'Prova M8',
    course: 'Sistemas de Informação',
    date: '2026-12-11T08:00:00-03:00',
    dateLabel: '11/12',
    objective: 20,
    essays: 2,
    format: '20 objetivas + 2 dissertativas',
    note: 'Questões no padrão Enade: múltipla escolha, V/F, I-II-III, Asserção-Razão e dissertativas transversais.',
  },
  axes: [
    {
      id: 'comp', number: 1, label: 'Computação',
      weight: '3,85 pts', pct: '38,5%',
      questions: 'Q1–Q8 + Q21',
      summary: 'Do dado bruto ao produto de dados: ciclo de vida, OLTP/OLAP, ETL/ELT, Medalhão, Star Schema, Cubos OLAP, DAGs e testes automatizados.',
      lessons: [
        { id: 'comp-1-1', code: '1.1', cinemaUrl: 'study.html?id=comp-1-1', cinemaStore: 'm8-study-comp-1-1', studyMode: true, title: 'Organização Data-Driven, Ciclo de Vida & OLTP vs. OLAP', examRefs: ['Q1', 'Q2'], estimatedMin: 18 },
        { id: 'comp-1-2', code: '1.2', cinemaUrl: 'study.html?id=comp-1-2', cinemaStore: 'm8-study-comp-1-2', studyMode: true, title: 'Do Object Storage ao Lakehouse: ETL vs. ELT e Arquitetura Medalhão', examRefs: ['Q3', 'Q4', 'Q21a'], estimatedMin: 20 },
        { id: 'comp-1-3', code: '1.3', cinemaUrl: 'study.html?id=comp-1-3', cinemaStore: 'm8-study-comp-1-3', studyMode: true, title: 'Modelagem Dimensional (Star Schema) & Cubos OLAP', examRefs: ['Q5', 'Q6', 'Q21b'], estimatedMin: 20 },
        { id: 'comp-1-4', code: '1.4', cinemaUrl: 'study.html?id=comp-1-4', cinemaStore: 'm8-study-comp-1-4', studyMode: true, title: 'Orquestração com DAGs, DataApp em Camadas, ATAM & pytest', examRefs: ['Q7', 'Q8'], estimatedMin: 18 },
      ],
    },
    {
      id: 'mat', number: 2, label: 'Matemática',
      weight: '1,65 pts', pct: '16,5%',
      questions: 'Q9–Q11 + Q22a',
      summary: 'Estatística aplicada e ML: pré-processamento e Z-score, PCA e covariância, regressão, p-valor, erros Tipo I/II e K-Means.',
      lessons: [
        { id: 'mat-2-1', code: '2.1', cinemaUrl: 'study.html?id=mat-2-1', cinemaStore: 'm8-study-mat-2-1', studyMode: true, title: 'Pré-processamento: Ausentes, Outliers, Encoding & Padronização (Z-score)', examRefs: ['Q9'], estimatedMin: 16 },
        { id: 'mat-2-2', code: '2.2', cinemaUrl: 'study.html?id=mat-2-2', cinemaStore: 'm8-study-mat-2-2', studyMode: true, title: 'PCA & Covariância', examRefs: ['Q10'], estimatedMin: 18 },
        { id: 'mat-2-3', code: '2.3', cinemaUrl: 'study.html?id=mat-2-3', cinemaStore: 'm8-study-mat-2-3', studyMode: true, title: 'Regressão Linear & Logística, Teste de Hipótese (p-valor, Erros I/II) & K-Means', examRefs: ['Q11', 'Q22a'], estimatedMin: 22 },
      ],
    },
    {
      id: 'neg', number: 3, label: 'Negócios',
      weight: '1,85 pts', pct: '18,5%',
      questions: 'Q12–Q15 + Q21b',
      summary: 'BI e inteligência de mercado, mapa perceptual, transformação digital omnichannel/phygital e economia da inovação.',
      lessons: [
        { id: 'neg-3-1', code: '3.1', cinemaUrl: 'study.html?id=neg-3-1', cinemaStore: 'm8-study-neg-3-1', studyMode: true, title: 'BI, Inteligência de Mercado & Mapa Perceptual', examRefs: ['Q12', 'Q13', 'Q21b'], estimatedMin: 18 },
        { id: 'neg-3-2', code: '3.2', cinemaUrl: 'study.html?id=neg-3-2', cinemaStore: 'm8-study-neg-3-2', studyMode: true, title: 'Transformação Digital, Inovação Aberta & Estratégia Omnichannel/Phygital', examRefs: ['Q14'], estimatedMin: 16 },
        { id: 'neg-3-3', code: '3.3', cinemaUrl: 'study.html?id=neg-3-3', cinemaStore: 'm8-study-neg-3-3', studyMode: true, title: 'Economia da Inovação: Schumpeter, Ciclos & Curva de Difusão', examRefs: ['Q15'], estimatedMin: 18 },
      ],
    },
    {
      id: 'arena', number: 4, label: 'Arena da Prova',
      weight: 'Q21 + Q22', pct: '3,0 pts',
      questions: 'Q21–Q22',
      summary: 'Oficina das dissertativas transversais com padrão de resposta comentado e bateria no formato exato do simulado.',
      lessons: [
        { id: 'arena-6-1', code: '4.1', title: 'Dissertativas Q21–Q22 & Simulado Calibrado', examRefs: ['Q21', 'Q22'], estimatedMin: 35 },
      ],
    },
    {
      id: 'ux', number: 5, label: 'User Experience (próxima leva)',
      weight: '1,65 pts', pct: '16,5%',
      questions: 'Q16–Q18 + Q22b',
      summary: 'JTBD e outcomes vs. outputs, arquitetura de dashboards e storytelling acessível (WCAG). Deixado em espera por enquanto.',
      lessons: [
        { id: 'ux-4-1', code: '5.1', title: 'Jobs to be Done (JTBD) & Outcomes vs. Outputs', examRefs: ['Q16'], estimatedMin: 14 },
        { id: 'ux-4-2', code: '5.2', title: 'Arquitetura de Dashboards & Progressive Disclosure', examRefs: ['Q17'], estimatedMin: 14 },
        { id: 'ux-4-3', code: '5.3', title: 'Percepção Visual, Contraste WCAG & Storytelling com Dados', examRefs: ['Q18', 'Q22b'], estimatedMin: 16 },
      ],
    },
    {
      id: 'lid', number: 6, label: 'Liderança (próxima leva)',
      weight: '1,00 pt', pct: '10,0%',
      questions: 'Q19–Q20 + Q22b',
      summary: 'Estruturas organizacionais, liderança em rede, 5 disfunções e decisão humano-IA. Deixado em espera por enquanto.',
      lessons: [
        { id: 'lid-5-1', code: '6.1', title: 'Estruturas Organizacionais, Hierarquia & Liderança em Rede', examRefs: ['Q19', 'Q22b'], estimatedMin: 12 },
        { id: 'lid-5-2', code: '6.2', title: '5 Disfunções de Equipe, Metas Compartilhadas & Decisão Humano-IA', examRefs: ['Q20'], estimatedMin: 14 },
      ],
    },
  ],
};
