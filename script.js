const screens = {
  home: document.querySelector("#home"),
  game: document.querySelector("#game"),
  phaseComplete: document.querySelector("#phaseComplete"),
  final: document.querySelector("#final")
};

const board = document.querySelector("#board");
const phaseNumber = document.querySelector("#phaseNumber");
const phaseTitle = document.querySelector("#phaseTitle");
const scoreEl = document.querySelector("#score");
const currentCellEl = document.querySelector("#currentCell");
const totalCellsEl = document.querySelector("#totalCells");
const hitsEl = document.querySelector("#hits");
const wheel = document.querySelector("#wheel");
const spinButton = document.querySelector("#spinButton");
const turnInfo = document.querySelector("#turnInfo");
const questionText = document.querySelector("#questionText");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const finalTitle = document.querySelector("#finalTitle");
const finalText = document.querySelector("#finalText");
const finalScore = document.querySelector("#finalScore");

const phases = [
  {
    number: 1,
    title: "Trilha dos Elementos",
    cells: 10,
    points: 10,
    questions: [
      {
        question: "Qual elemento visual aparece com muita frequência na Arte Nouveau?",
        options: ["Linhas curvas inspiradas na natureza", "Cubos e máquinas industriais", "Perspectiva medieval rígida", "Formas militares simétricas"],
        answer: 0
      },
      {
        question: "Em que período a Arte Nouveau se destacou?",
        options: ["Fim do século XIX e começo do século XX", "Antiguidade grega", "Renascimento italiano", "Década de 1980"],
        answer: 0
      },
      {
        question: "Qual artista é muito associado a cartazes com figuras femininas e molduras ornamentais?",
        options: ["Alphonse Mucha", "Pablo Picasso", "Michelangelo", "Candido Portinari"],
        answer: 0
      },
      {
        question: "A Arte Nouveau valorizava a integração entre arte e...",
        options: ["vida cotidiana", "armamentos", "esportes radicais", "matemática pura"],
        answer: 0
      },
      {
        question: "Flores, folhas e arabescos são exemplos de inspiração...",
        options: ["orgânica", "bélica", "digital", "pré-histórica"],
        answer: 0
      },
      {
        question: "Além de pinturas, a Arte Nouveau apareceu muito em...",
        options: ["cartazes, móveis, joias e arquitetura", "apenas cavernas", "somente esculturas gregas", "mapas astronômicos"],
        answer: 0
      },
      {
        question: "O que ajudou os cartazes Art Nouveau a circularem pelas cidades?",
        options: ["A impressão litográfica", "A televisão colorida", "O cinema digital", "A internet"],
        answer: 0
      },
      {
        question: "Qual palavra combina melhor com a aparência da Arte Nouveau?",
        options: ["Sinuosa", "Robótica", "Brutalista", "Minimalista extrema"],
        answer: 0
      },
      {
        question: "Em francês, Art Nouveau significa...",
        options: ["Arte Nova", "Arte Antiga", "Arte de Guerra", "Arte Secreta"],
        answer: 0
      },
      {
        question: "Toulouse-Lautrec ficou conhecido por cartazes ligados principalmente a...",
        options: ["cafés, teatros e vida noturna de Paris", "templos egípcios", "jogos olímpicos antigos", "castelos medievais"],
        answer: 0
      }
    ]
  },
  {
    number: 2,
    title: "Desafio dos Mestres",
    cells: 15,
    points: 15,
    questions: [
      {
        question: "Por que a Arte Nouveau é considerada importante para o design moderno?",
        options: ["Porque aproximou artes visuais, objetos úteis, publicidade e arquitetura", "Porque proibiu a criação de cartazes", "Porque abandonou qualquer decoração", "Porque só aceitava pintura religiosa"],
        answer: 0
      },
      {
        question: "A chamada linha em chicote, comum no estilo, é caracterizada por...",
        options: ["curvas longas, fluidas e assimétricas", "ângulos retos repetidos", "linhas pontilhadas digitais", "grades matemáticas sem ornamento"],
        answer: 0
      },
      {
        question: "Que influência visual aparece em obras de Aubrey Beardsley e em vários artistas do período?",
        options: ["Gravuras japonesas e composições planas", "Grafite urbano dos anos 1990", "Arte rupestre brasileira", "Arte bizantina com mosaicos dourados"],
        answer: 0
      },
      {
        question: "Qual alternativa diferencia melhor Art Nouveau e Art Déco?",
        options: ["Art Nouveau usa curvas orgânicas; Art Déco tende a geometria e simetria", "Art Nouveau é sempre abstrata; Art Déco é sempre medieval", "Art Nouveau surgiu depois da Segunda Guerra; Art Déco surgiu no Egito antigo", "Art Nouveau não usa decoração; Art Déco só usa flores naturais"],
        answer: 0
      },
      {
        question: "Em cartazes de Mucha, a figura feminina geralmente aparece...",
        options: ["integrada a halos, flores e molduras decorativas", "sem qualquer ornamentação", "como desenho técnico de fábrica", "em paisagens sem contorno"],
        answer: 0
      },
      {
        question: "Qual cidade foi um centro importante para a circulação de cartazes de Toulouse-Lautrec?",
        options: ["Paris", "Atenas", "Brasília", "Machu Picchu"],
        answer: 0
      },
      {
        question: "Na arquitetura, o Art Nouveau pode ser reconhecido por...",
        options: ["grades, fachadas e interiores com curvas vegetais", "paredes totalmente sem ornamentos", "colunas dóricas obrigatórias", "janelas minúsculas e fortificadas"],
        answer: 0
      },
      {
        question: "Qual ideia social combinava com o movimento Arts and Crafts e influenciou o período?",
        options: ["Valorizar o trabalho artesanal frente à produção industrial impessoal", "Eliminar o desenho dos objetos cotidianos", "Trocar arte por máquinas de guerra", "Separar totalmente arte e vida diária"],
        answer: 0
      },
      {
        question: "Por que a litografia colorida foi relevante para a Arte Nouveau?",
        options: ["Permitiu reproduzir cartazes atrativos em grande quantidade", "Impediu a impressão de imagens", "Criou esculturas de mármore automaticamente", "Substituiu todos os museus"],
        answer: 0
      },
      {
        question: "O que torna Absinthe Robette um bom exemplo de cartaz Art Nouveau?",
        options: ["Figura elegante, curvas decorativas e finalidade publicitária", "Ausência completa de imagem", "Composição feita só de cubos", "Tema exclusivamente religioso medieval"],
        answer: 0
      },
      {
        question: "A Arte Nouveau defendia que objetos cotidianos poderiam ser...",
        options: ["belos, planejados e artisticamente integrados", "sempre descartáveis e sem desenho", "proibidos em exposições", "copiados apenas da arte romana"],
        answer: 0
      },
      {
        question: "Em comparação com o academicismo tradicional, muitos cartazes Art Nouveau eram mais...",
        options: ["gráficos, decorativos e voltados ao público urbano", "militares e secretos", "matemáticos e sem imagem", "idênticos a afrescos renascentistas"],
        answer: 0
      },
      {
        question: "Qual recurso visual ajuda a unir figura e fundo em obras Art Nouveau?",
        options: ["Ornamentos que contornam e atravessam a composição", "Separação rígida sem relação entre partes", "Uso exclusivo de sombras realistas", "Fundo sempre vazio e branco"],
        answer: 0
      },
      {
        question: "O nome Secession, em Viena, relaciona-se a artistas que...",
        options: ["romperam com instituições artísticas tradicionais", "recusaram qualquer exposição pública", "voltaram apenas à arte egípcia", "criaram somente armas decoradas"],
        answer: 0
      },
      {
        question: "Ao analisar uma obra Art Nouveau, qual conjunto de critérios é mais adequado?",
        options: ["linha, ornamento, natureza, função e composição", "velocidade, motor, metal e combustível", "apenas preço e tamanho", "somente perspectiva linear"],
        answer: 0
      }
    ]
  }
];

let state = {
  phaseIndex: 0,
  cell: 1,
  score: 0,
  hits: 0,
  pendingMove: 0,
  rotation: 0,
  usedQuestions: [[], []]
};

document.querySelector("#startJourney").addEventListener("click", () => startPhase(0));
document.querySelector("#startPhaseTwo").addEventListener("click", () => startPhase(1));
document.querySelector("#restart").addEventListener("click", restartGame);
spinButton.addEventListener("click", spinWheel);

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("screen-active"));
  screens[name].classList.add("screen-active");
}

function startPhase(index) {
  state.phaseIndex = index;
  state.cell = 1;
  state.pendingMove = 0;
  const phase = phases[index];

  phaseNumber.textContent = phase.number;
  phaseTitle.textContent = phase.title;
  totalCellsEl.textContent = phase.cells;
  turnInfo.textContent = "Gire a roleta para receber uma pergunta.";
  questionText.textContent = index === 0 ? "Comece pela trilha dos elementos básicos." : "Agora as perguntas exigem mais análise.";
  feedback.textContent = "";
  answers.innerHTML = "";
  spinButton.disabled = false;

  renderBoard();
  updateStats();
  showScreen("game");
}

function renderBoard() {
  const phase = phases[state.phaseIndex];
  board.innerHTML = "";
  board.style.gridTemplateColumns = phase.cells === 15 ? "repeat(5, minmax(58px, 1fr))" : "";

  for (let i = 1; i <= phase.cells; i += 1) {
    const cell = document.createElement("li");
    cell.className = "cell";
    if (i < state.cell) cell.classList.add("done");
    if (i === state.cell) cell.classList.add("active");
    cell.textContent = i;
    board.appendChild(cell);
  }
}

function updateStats() {
  scoreEl.textContent = state.score;
  currentCellEl.textContent = state.cell;
  hitsEl.textContent = state.hits;
}

function spinWheel() {
  const move = Math.random() < 0.5 ? 1 : 2;
  state.pendingMove = move;
  state.rotation += 720 + (move === 1 ? 90 : 270);
  wheel.style.transform = `rotate(${state.rotation}deg)`;
  spinButton.disabled = true;
  feedback.textContent = "";
  turnInfo.textContent = `A roleta marcou avançar ${move} casa${move > 1 ? "s" : ""}. Responda para se mover.`;

  window.setTimeout(() => {
    showQuestion();
  }, 450);
}

function showQuestion() {
  const phase = phases[state.phaseIndex];
  const question = getNextQuestion();
  questionText.textContent = question.question;
  answers.innerHTML = "";

  shuffle(question.options.map((text, index) => ({ text, originalIndex: index }))).forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = option.text;
    button.addEventListener("click", () => answerQuestion(button, option.originalIndex === question.answer, phase.points));
    answers.appendChild(button);
  });
}

function getNextQuestion() {
  const index = state.phaseIndex;
  const phase = phases[index];
  if (state.usedQuestions[index].length === phase.questions.length) {
    state.usedQuestions[index] = [];
  }

  let questionIndex = Math.floor(Math.random() * phase.questions.length);
  while (state.usedQuestions[index].includes(questionIndex)) {
    questionIndex = Math.floor(Math.random() * phase.questions.length);
  }

  state.usedQuestions[index].push(questionIndex);
  return phase.questions[questionIndex];
}

function answerQuestion(selectedButton, isCorrect, points) {
  [...answers.children].forEach((button) => {
    button.disabled = true;
  });

  if (isCorrect) {
    selectedButton.classList.add("correct");
    state.score += points;
    state.hits += 1;
    state.cell = Math.min(phases[state.phaseIndex].cells, state.cell + state.pendingMove);
    feedback.textContent = `Resposta correta. Você ganhou ${points} pontos e avançou.`;
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = "Resposta incorreta. Você permanece na mesma casa.";
  }

  renderBoard();
  updateStats();

  window.setTimeout(() => {
    if (state.cell >= phases[state.phaseIndex].cells) {
      finishPhase();
      return;
    }

    spinButton.disabled = false;
    answers.innerHTML = "";
    questionText.textContent = "Gire novamente para continuar a jornada.";
    turnInfo.textContent = "Sua vez continua.";
  }, 1300);
}

function finishPhase() {
  if (state.phaseIndex === 0) {
    showScreen("phaseComplete");
    return;
  }

  const maxScore = phases.reduce((sum, phase) => sum + (phase.cells - 1) * phase.points, 0);
  const percent = Math.round((state.score / maxScore) * 100);
  finalScore.textContent = state.score;

  if (percent >= 80) {
    finalTitle.textContent = "Especialista Art Nouveau";
    finalText.textContent = `Você concluiu as duas fases com ${percent}% da pontuação estimada. Seu domínio sobre artistas, linhas curvas e artes decorativas está excelente.`;
  } else if (percent >= 55) {
    finalTitle.textContent = "Explorador da Arte Nova";
    finalText.textContent = `Você concluiu a jornada com ${percent}% da pontuação estimada. Revise artistas, técnicas de cartaz e características visuais para fortalecer sua análise.`;
  } else {
    finalTitle.textContent = "Aprendiz de Galeria";
    finalText.textContent = `Você concluiu a jornada com ${percent}% da pontuação estimada. Observe novamente a galeria inicial e tente identificar linhas curvas, ornamentos e elementos naturais.`;
  }

  showScreen("final");
}

function restartGame() {
  state = {
    phaseIndex: 0,
    cell: 1,
    score: 0,
    hits: 0,
    pendingMove: 0,
    rotation: 0,
    usedQuestions: [[], []]
  };
  wheel.style.transform = "rotate(0deg)";
  showScreen("home");
}

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
