// Get the canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game dimensions and variables
let WIDTH = window.innerWidth;
let HEIGHT = window.innerHeight;
const FPS = 60;
const NAVE_SPEED = Math.min(WIDTH, HEIGHT) * 0.015; // Increased speed slightly
const ASTEROID_SPEED = Math.min(WIDTH, HEIGHT) * 0.007;
const STAR_SPEED = Math.min(WIDTH, HEIGHT) * 0.005;
const BULLET_SPEED = Math.min(WIDTH, HEIGHT) * 0.03; // Increased bullet speed for web
const BULLET_WIDTH = Math.min(WIDTH, HEIGHT) * 0.004;
const BULLET_HEIGHT = Math.min(WIDTH, HEIGHT) * 0.02;
const SHOOT_DELAY = 200; // milliseconds

let nave = { x: WIDTH / 2, y: HEIGHT - Math.min(WIDTH, HEIGHT) * 0.1, size: Math.min(WIDTH, HEIGHT) * 0.05, speedX: 0, lastShotTime: 0 }; // Added lastShotTime
let asteroides = [];
let estrelas = [];
let tiros = [];
let explosoes = [];

let score = 0;
let quiz_score = 0;
let fase = 1;
let estrelas_para_pegar = 3;
let estrelas_pegas = 0;

let gameState = 'start'; // States: 'start', 'playing', 'quiz', 'gameover', 'instructions', 'presentation'

// Quiz Variables
let questions = [
    // Figuras de Linguagem
    {
      question: "Qual figura de linguagem está presente na frase 'O vento beija minhas flores'?",
      answers: ["Personificação", "Metáfora", "Hipérbole", "Antítese"],
      correct: 0
    },
    {
      question: "Leia o trecho: 'O menino correu rapidamente para o parque'. Qual a classe gramatical da palavra 'rapidamente'?",
      answers: ["Verbo", "Substantivo", "Adjetivo", "Advérbio"],
      correct: 3
    },
    {
      question: "Assinale a alternativa em que todas as palavras estão corretamente grafadas:",
      answers: ["Exceção, pesquisa, enxergar", "Exessão, pesquiza, encherga", "Eceção, pexquisa, enxerga","Exceção, pesquiza, enxergar"],
      correct: 0
    },
    {
      question: "Na frase: “Eles chegaram cedo à escola.”, o uso do acento grave em “à” indica:",
      answers: ["Verbo no pretérito", "Artigo definido", "Crase (preposição + artigo)", "Plural da palavra “a”"],
      correct: 2
    },
    {
      question: " Qual das frases abaixo apresenta erro de concordância verbal?",
      answers: ["Os alunos estudaram para a prova", "As meninas brincava na rua", "O menino chegou atrasado", "Nós viajamos nas férias"],
      correct: 1
    },
    {
      question: "A alternativa que apresenta uma figura de linguagem é:",
      answers: ["A professora explicou a matéria", "O sol sorriu para mim esta manhã", "Os alunos terminaram a lição", "Ele comprou pão na padaria"],
      correct: 1
    },
    {
      question: "Em: “Apesar da chuva, fomos ao cinema”, a conjunção “Apesar” indica:",
      answers: ["Conclusão", "Condição", "Concessão", "Causa"],
      correct: 2
    },
    {
      question: "Assinale a alternativa em que a pontuação está correta:",
      answers: ["João Maria, e Pedro foram ao mercado", "João, Maria e Pedro foram ao mercado", "João Maria e Pedro, foram ao mercado", "João, Maria e Pedro foram, ao mercado"],
      correct: 1
    },
    {
      question: "Qual das palavras abaixo está no aumentativo?",
      answers: ["Casinha", "Livraria", "Homão", "Pequenino"],
      correct: 2
    },
    {
      question: "O trecho: “O tempo passou voando” é um exemplo de:",
      answers: ["Sentido literal", "Sentido denotativo", "Sentido conotativo", "Erro de linguagem"],
      correct: 2
    },
    {
      question: "Qual alternativa apresenta erro de regência verbal?",
      answers: ["Ele gosta de música clássica", "Prefiro sorvete a chocolate", "Assisti o filme ontem", "Necessito de ajuda"],
      correct: 2
    },
    {
      question: "Qual é a principal função do gênero notícia?",
      answers: ["Divertir o leitor com histórias fictícias", "Informar sobre fatos reais e atuais", "Convencer o leitor a comprar um produto", "Ensinar como se faz alguma coisa"],
      correct: 1
    },
    {
      question: "O gênero receita culinária pertence a qual tipo textual predominante?",
      answers: ["Dissertativo-argumentativo", "Descritivo", "Narrativo", "Injuntivo"],
      correct: 3
    },
    {
      question: "Em um artigo de opinião, o autor geralmente busca:",
      answers: ["Relatar um fato imparcialmente", "Contar uma história fictícia", "Expressar seu ponto de vista e convencer o leitor", "Fornecer instruções de maneira objetiva"],
      correct: 2
    },
    {
      question: "Assinale o gênero textual que é comumente utilizado para comunicação informal e rápida:",
      answers: ["Carta pessoal", "E-mail formal", "Mensagem de texto (chat)", "Editorial"],
      correct: 2
    },
    {
      question: "O que distingue o poema de outros gêneros?",
      answers: ["Uso exclusivo da linguagem denotativa", "Estrutura em parágrafos longos", "Presença de ritmo, métrica e linguagem figurada", "Finalidade de ensinar o leitor"],
      correct: 2
    },
    {
      question: "O gênero tirinha combina:",
      answers: ["Apenas imagens descritivas", "Texto longo e descritivo", "Texto verbal e linguagem visual com humor ou crítica", "Instruções e receitas de culinária"],
      correct: 2
    },
    {
      question: "Qual gênero textual costuma trazer a previsão do tempo, índice de ações e notícias diversas?",
      answers: ["Romance", "Jornal", "Receita", "Bilhete"],
      correct: 1
    },
    {
      question: "O gênero propaganda tem como objetivo principal:", 
      answers: ["Entreter com uma história envolvente", "Informar sobre eventos históricos", "Convencer o leitor a adotar uma ideia ou consumir um produto", "Ensinar o leitor a fazer algo passo a passo"],
      correct: 2
    },
    {
      question: "Assinale a opção que contém apenas gêneros narrativos:",
      answers: ["Crônica, conto, fábula", "Receita, carta, notícia", "Propaganda, poema, bilhete", "Entrevista, e-mail, manual"],
      correct: 0
    },
    {
      question: "O gênero relato pessoal é caracterizado por:",
      answers: ["Instruções para realizar uma tarefa", "Opiniões sobre um tema social", "Narração de um fato vivido pelo autor", "Divulgação de notícias políticas"],
      correct: 2
    },
    {
      question: "O gênero manual de instruções tem como principal objetivo:",
      answers: ["Contar uma história fictícia", "Descrever objetos com riqueza de detalhes", "Ensinar como operar ou montar algo", "Narrar experiências de vida"],
      correct: 2
    },
    {
      question: "Qual das opções representa um gênero instrucional?",
      answers: ["Fábula", "Receita de bolo", "Entrevista", "Editorial"],
      correct: 1
    },
    {
      question: "O gênero cartaz geralmente é utilizado para:",
      answers: [" Expressar opinião sobre um tema", "Relatar uma história de vida", "Dar instruções detalhadas", "Divulgar ou anunciar algo de forma visual e chamativa"],
      correct: 3
    },
    {
      question: "O que caracteriza uma fábula como gênero textual?",
      answers: ["Uso de linguagem científica", "Narração com personagens animais e uma moral no final", "Estrutura argumentativa com opinião do autor", "Instruções de como fazer algo"],
      correct: 1
    },
    {
      question: "O gênero textual entrevista envolve:",
      answers: ["Um único autor contando uma história", "O diálogo entre duas ou mais pessoas, com perguntas e respostas", "A narração de um acontecimento real", "A descrição de uma paisagem"],
      correct: 1
    },
    {
      question: "Qual das características está mais associada ao gênero e-mail formal?",
      answers: ["Linguagem informal e uso de gírias", "Uso de versos e rimas", "Estrutura organizada com saudação, corpo do texto e despedida", "Narrativa com personagens fictícios"],
      correct: 2
    },
    {
      question: "Um relatório escolar pertence a qual gênero textual?", 
      answers: ["Narrativo", "Injuntivo", "Expositivo", "Publicitário"],
      correct: 2
    },
    {
      question: " A principal função de um editorial de jornal é:", 
      answers: ["Informar sobre acontecimentos recentes", "Explicar o funcionamento de um produto", "Expressar a opinião do veículo sobre um tema atual", "Contar uma história com início, meio e fim"],
      correct: 2
    },
    {
      question: "Qual dos gêneros abaixo é mais adequado para registrar lembranças pessoais?", 
      answers: ["Poema", "Diário", "Propaganda", "Reportagem"],
      correct: 1
    },
    {
      question: "O gênero bilhete se caracteriza principalmente por:", 
      answers: [" Linguagem rebuscada e poética", "Extensa argumentação com dados científicos", "Texto curto, direto e com finalidade comunicativa", "Descrição longa de sentimentos"],
      correct: 2
    },
    {
      question: "Em: 'Ele está com um coração de pedra.', identifica-se a figura de linguagem:",
      answers: ["Hipérbole", "Metonímia", "Metáfora", "Ironia"],
      correct: 2
    },
  {
    question: "Assinale a alternativa que apresenta um exemplo de personificação (prosopopeia):",
    answers: ["O carro é um foguete", "As estrelas sorriam no céu", "Choveu muito ontem", "Ele corre como um leopardo"],
    correct: 1
  },
  {
    question: "A frase “Já te falei isso mil vezes!” apresenta qual figura de linguagem?",
    answers: ["Antítese", "Hipérbole", "Metáfora", "Eufemismo"],
    correct: 1
  },
  {
    question: " A substituição de uma palavra por outra com a qual tem relação direta é chamada de:", 
    answers: ["Paradoxo", "Metáfora", "Ironia", "Metonímia"],
    correct: 3
  },
  {
    question: "Em “A morte levou meu avô para longe”, há a presença de:",
    answers: ["Eufemismo", "Hipérbole", "Ironia", "Anáfora"],
    correct: 0
  },
  {
    question: "Em: “Ele não tem um pingo de juízo”, a figura de linguagem é:",
    answers: ["Antítese", "Catacrese", "Hipérbole", "Apóstrofe"],
    correct: 2
  },
  {
    question: "A figura de linguagem em “A saudade bateu forte no meu peito” é:",
    answers: ["Eufemismo", "Metonímia", "Personificação", "Metáfora"],
    correct: 3
  }, 
  {
    question: "Quando há contradição aparente, como em “Para ganhar é preciso perder”, temos um exemplo de:",
    answers: ["Antítese", "Paradoxo", "Ironia", "Elipse"],
    correct: 1
  },
  {
    question: "Em: “O menino é um touro de forte!”, há uma:",
    answers: ["Comparação", "Metáfora", "Metonímia", "Sinestesia"],
    correct: 1
  },
  {
    question:  "A figura de linguagem usada em “Ela chorava rios de lágrimas” é:",
    answers: ["Hipérbole", "Metáfora", "Sinestesia", "Ironia"],
    correct: 0
  },  
  {
    question: "Qual é o gênero textual que apresenta orientações organizadas passo a passo sobre como realizar uma tarefa específica?",
    answers: ["Crônica", "Receita", "Fábula", "Relato"],
    correct: 1
  },
  {
    question: "Em qual gênero textual encontramos, geralmente, manchete, subtítulo e lide?",
    answers: ["Poema", "Anúncio publicitário", "Notícia", "Relatório"],
    correct: 2
  },
  {
    question: "O gênero crônica costuma apresentar qual característica principal?",
    answers: ["Descrição técnica de um objeto", "Instrução prática para execução de tarefas", "Narração breve de fatos do cotidiano com humor ou reflexão", "Apresentação de dados estatísticos sobre um tema"],
    correct: 2
  },
  {
    question: "Qual é o principal objetivo de uma resenha crítica?",
    answers: ["Narrar acontecimentos históricos", "Informar sobre o tempo e o clima", "Relatar experiências pessoais com emoção", "Analisar e opinar sobre uma obra cultural (livro, filme, peça etc.)"],
    correct: 3
  },
  {
    question: "Um anúncio publicitário geralmente busca:",
    answers: ["Informar o leitor sobre política", "Ensinar o leitor a escrever melhor", "Convencer o leitor a consumir um produto ou serviço", "Relatar fatos históricos"],
    correct: 2
  },
  {
    question: "O gênero poema é caracterizado, geralmente, por:",
    answers: ["Linguagem informal e gírias", "Texto dividido em parágrafos com dados estatísticos", "Versos, rimas e uso expressivo da linguagem", "Instruções para montagem de produtos"],
    correct: 2
  },
  {
    question: "O gênero textual mais adequado para comunicar rapidamente uma informação pessoal de maneira curta e direta é:",
    answers: ["Bilhete", "Reportagem", "Romance", "Artigo científico"],
    correct: 0
  },
  {
    question: "O texto 'Precisa-se de atendente com experiência. Enviar currículo para o e-mail abaixo' pertence a qual gênero?",
    answers: ["Editorial", "Anúncio classificado", "Artigo de opinião", "Entrevista"],
    correct: 1
  },
  {
    question: "O gênero reportagem se diferencia da notícia por:",
    answers: ["Ser completamente ficcional", "Abordar um fato com maior profundidade e entrevistas", "Usar apenas imagens, sem texto", "Ter linguagem informal e ausência de título"],
    correct: 1
  }, 
  {
    question: "O gênero texto injuntivo é usado quando o objetivo é:",
    answers: ["Relatar uma experiência", "Convencer o leitor com argumentos", "Informar sobre um tema atual", "Dar ordens, instruções ou conselhos"],
    correct: 3
  },
  {
    question: "'O professor corrigiu as provas ontem.', qual é o objeto direto da oração?",
    answers: ["O professor", "Corrigiu", "As provas", "Ontem"],
    correct: 2
  },
  {
    question: "Em 'As crianças brincavam no parque.', a expressão 'no parque' exerce a função de:",
    answers: ["Sujeito" "Objeto direto", "`Predicativo do sujeito", "Adjunto adverbial"],
    correct: 3
  },
  {
    question: "Assinale a frase em que há sujeito indeterminado:",
    answers: ["Alguém bateu na porta", "Vive-se bem aqui", "Eu comprei um presente", "Os meninos chegaram"],
    correct: 1
  },
  {
    question: "Na frase 'A música emocionou o público', o termo 'o público' é:",
    answers: ["Sujeito", "Objeto direto", "Objeto indireto", "Complemento nominal"],
    correct: 1
  },
  {
    question: "Em: 'A garota estava feliz', qual é o predicativo do sujeito?",
    answers: ["A garota", "Estava", "Feliz", "Estava Feliz"],
    correct: 2
  },
  {
    question: "Na frase 'Os alunos entregaram os trabalhos ao professor.', o termo 'ao professor' é:",
    answers: ["Objeto direto", "Objeto indireto", "Sujeito", "Adjunto adverbial"],
    correct: 1
  },
  {
    question: "Em 'Choveu muito durante a madrugada', o sujeito é",
    answers: ["Choveu", "Muito", "Inexistente", "Durante a madrugada"],
    correct: 2
  },
  {
    question: "Em 'Meus irmão comprou um carro novo', qual é o núcleo do sujeito?",
    answers: ["Meu", "Irmão", "Comprou", "Um carro novo"],
    correct: 1
  },
  {
    question: "O termo destacado exerce qual função sintática: 'A professora ELOGIOU os alunos aplicados'?",
    answers: ["Sujeito", "Verbo de ligação", "Predicado verbal", "Adjunto nominal"],
    correct: 2
  },
  {
    question: "Em 'Joana chamou a amiga de mentirosa', o termo 'de mentirosa' exerce a função de:",
    answers: ["Objeto direto", "Predicativo do objeto", "Adjunto adverbial", "Predicativo do sujeito"],
    correct: 1
  },
  {
    question: "A palavra 'coração' pode ter mais de um sentido dependendo do contexto. Isso é um exemplo de:",
    answers: ["Sinonímia", "Homonímia", "Polissemia", "Antítese"],
    correct: 2
  },
  {
    question: "Na frase 'Ela é uma flor de pessoa', temos um uso de linguagem:",
    answers: ["Denotativa", "Técnica", "Informativa", "Conotativa"],
    correct: 3
  },
  {
    question: "Assinale a alternativa em que as palavras possuem sentido oposto:",
    answers: ["Doce / amargo", "Claro / limpo", "Feliz / alegre", "Forte / vigoroso"],
    correct: 0
  },
  {
    question: " A linguagem denotativa é aquela usada:",
    answers: ["Para expressar sentimentos subjetivos", "De forma figurada e poética", "Com o sentido literal e objetivo das palavras", "Com múltiplos sentidos"],
    correct: 2
  },
  {
    question: "Em: 'O aluno deu um show na apresentação', o termo 'deu um show' tem sentido:",
    answers: ["Literal", "Técnico", "Conotativo", "Denotativo"],
    correct: 2
  },
  {
    question: "Assinale a alternativa que contém um par de sinônimos:",
    answers: [" Esperto / burro", "Calmo / tranquilo", "Alegre / triste", "Bonito / feio"],
    correct: 1
  },
  {
    question: " A palavra 'banco' pode significar tanto uma instituição financeira quanto um assento. Esse fenômeno é:",
    answers: ["Sinestesia", "Ambiguidade", "Polissemia", "Homonímia"],
    correct: 2
  },
  {
    question: "A frase 'Ela está nas nuvens desde que recebeu a notícia' apresenta um exemplo de:",
    answers: ["Linguagem denotativa", "Linguagem técnica", "Linguagem conotativa", "Antítese"],
    correct: 2
  },
  {
    question: "Quando dizemos que 'as palavras mudam de significado conforme o contexto', estamos estudando o campo da:",
    answers: ["Sintaxe", "Morfologia", "Semântica", "Fonética"],
    correct: 2
  },
  {
    question: "Assinale a frase em que a palavra 'claro' tem sentido literal:",
    answers: ["Ele tem um pensamento claro", "O dia está claro", "É claro que vou!", "Ele explicou tudo de forma clara"],
    correct: 1
  },
  
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let usedQuestionIndices = new Set();

function shuffleQuestions() {
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
}

function getNextQuestion() {
    const availableIndices = shuffledQuestions
        .map((_, index) => index)
        .filter(index => !usedQuestionIndices.has(index));

    if (availableIndices.length === 0) {
        // All questions used, reset and reshuffle
        usedQuestionIndices.clear();
        shuffleQuestions();
         const randomIndex = Math.floor(Math.random() * shuffledQuestions.length);
        usedQuestionIndices.add(randomIndex);
        return shuffledQuestions[randomIndex];

    }

    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    // Find the actual index in the original shuffledQuestions array
    const questionIndex = shuffledQuestions.findIndex(q => q === shuffledQuestions.filter((_, idx) => availableIndices.includes(idx))[randomIndex]);

    usedQuestionIndices.add(questionIndex);
    return shuffledQuestions[questionIndex];
}

// Adjust canvas size and element sizes on window resize
window.addEventListener('resize', () => {
    WIDTH = window.innerWidth;
    HEIGHT = window.innerHeight;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    // Adjust element sizes and positions based on new dimensions
    nave.size = Math.min(WIDTH, HEIGHT) * 0.05;
    nave.x = WIDTH / 2;
    nave.y = HEIGHT - Math.min(WIDTH, HEIGHT) * 0.1; // Keep a proportional distance from bottom
    // Note: Asteroid, star, bullet, explosion sizes and speeds should also be adjusted if they exist
    // For a full implementation, we'd iterate through existing elements and update their sizes/speeds
    // For simplicity here, they will be regenerated with correct sizes when they go off screen.
});

// Set initial canvas size
canvas.width = WIDTH;
canvas.height = HEIGHT;

// Drawing functions
function drawNave() {
    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.moveTo(nave.x, nave.y - nave.size / 2);
    ctx.lineTo(nave.x - nave.size / 2, nave.y + nave.size / 2);
    ctx.lineTo(nave.x + nave.size / 2, nave.y + nave.size / 2);
    ctx.closePath();
    ctx.fill();
    // Add simple details
    ctx.fillStyle = 'orange';
    ctx.beginPath();
    ctx.arc(nave.x, nave.y + nave.size / 2, nave.size * 0.2, 0, Math.PI * 2);
    ctx.fill();
}

function drawAsteroide(ast) {
    ctx.fillStyle = '#8B4513'; // SaddleBrown
    ctx.beginPath();
    // More irregular shape for asteroid
    const segments = 10; // Number of points to define the shape
    const angleIncrement = (Math.PI * 2) / segments;
    ctx.moveTo(ast.x + Math.cos(0) * (ast.size / 2 + Math.random() * ast.size * 0.3), ast.y + Math.sin(0) * (ast.size / 2 + Math.random() * ast.size * 0.3));
    for (let i = 1; i <= segments; i++) {
        const angle = i * angleIncrement;
        const radius = ast.size / 2 + Math.random() * ast.size * 0.3;
        ctx.lineTo(ast.x + Math.cos(angle) * radius, ast.y + Math.sin(angle) * radius);
    }
    ctx.closePath();
    ctx.fill();
    // Add shading/texture
    ctx.fillStyle = '#A0522D'; // Sienna
     for(let i = 0; i < 5; i++) { // More details
        ctx.beginPath();
        ctx.arc(ast.x + ast.size * (Math.random() - 0.5) * 0.8, ast.y + ast.size * (Math.random() - 0.5) * 0.8, ast.size * Math.random() * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawEstrela(estrela) {
    ctx.fillStyle = '#FFFF00'; // Yellow
    ctx.beginPath();
    // Draw a simple star shape
    const outerRadius = estrela.size / 2;
    const innerRadius = outerRadius * 0.4; // Adjust for pointiness
    const points = 5;
    for (let i = 0; i < points; i++) {
        let angle = Math.PI / 2 + (i * Math.PI * 2) / points;
        ctx.lineTo(estrela.x + Math.cos(angle) * outerRadius, estrela.y + Math.sin(angle) * outerRadius);
        angle += Math.PI / points;
        ctx.lineTo(estrela.x + Math.cos(angle) * innerRadius, estrela.y + Math.sin(angle) * innerRadius);
    }
    ctx.closePath();
    ctx.fill();
}

function drawTiro(tiro) {
    // Simple gradient for bullet
    const gradient = ctx.createLinearGradient(tiro.x, tiro.y - tiro.height, tiro.x, tiro.y);
    gradient.addColorStop(0, 'white');
    gradient.addColorStop(1, 'red');
    ctx.fillStyle = gradient;
    ctx.fillRect(tiro.x - tiro.width / 2, tiro.y - tiro.height, tiro.width, tiro.height);
}

function drawExplosao(exp) {
    // Draw multiple expanding circles for explosion effect
    const colors = ['red', 'orange', 'yellow'];
    colors.forEach((color, index) => {
        const size = exp.currentSize * (1 - index * 0.2); // Smaller circles fade faster
         ctx.fillStyle = `rgba(${color === 'red' ? 255 : color === 'orange' ? 255 : 255}, ${color === 'red' ? 0 : color === 'orange' ? 165 : 255}, ${color === 'red' ? 0 : color === 'orange' ? 0 : 0}, ${1 - exp.currentSize / exp.maxSize})`;
        ctx.beginPath();
        ctx.arc(exp.x + (Math.random() - 0.5) * size * 0.5, exp.y + (Math.random() - 0.5) * size * 0.5, size / 2 * (Math.random() * 0.5 + 0.5), 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawQuiz() {
    const question = shuffledQuestions[currentQuestionIndex];
    if (!question) return; // Should not happen if state is quiz, but safety check

    ctx.fillStyle = 'white';
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.04}px Arial`;
    ctx.textAlign = 'center';
    
    // Draw question
    ctx.fillText('PERGUNTA!', WIDTH / 2, HEIGHT * 0.15);
    // Wrap question text if too long (basic implementation)
    const maxTextWidth = WIDTH * 0.8; // 80% of screen width
    const words = question.question.split(' ');
    let line = '';
    let y = HEIGHT * 0.25; // Starting Y for question text
    const lineHeight = Math.min(WIDTH, HEIGHT) * 0.05;
    
    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxTextWidth && n > 0) {
            ctx.fillText(line.trim(), WIDTH / 2, y);
            line = words[n] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line.trim(), WIDTH / 2, y); // Draw the last line

    // Draw answers
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
    const startY = HEIGHT * 0.45;
    const answerSpacing = Math.min(WIDTH, HEIGHT) * 0.06;
    
    question.answers.forEach((answer, index) => {
        const answerText = `${index + 1}) ${answer}`;
        // Basic text wrapping for answers
        const answerWords = answerText.split(' ');
        let answerLine = '';
        let answerY = startY + index * answerSpacing;
        
         for (let n = 0; n < answerWords.length; n++) {
             const testLine = answerLine + answerWords[n] + ' ';
             const metrics = ctx.measureText(testLine);
             const testWidth = metrics.width;
             if (testWidth > maxTextWidth && n > 0) {
                 ctx.fillText(answerLine.trim(), WIDTH / 2, answerY);
                 answerLine = words[n] + ' ';
                 answerY += Math.min(WIDTH, HEIGHT) * 0.04; // Smaller line height for answers
             } else {
                 answerLine = testLine;
             }
        }
        ctx.fillText(answerLine.trim(), WIDTH / 2, answerY); // Draw the last line

        // Draw clickable area (simple rectangle behind text)
        const textMetrics = ctx.measureText(answerLine.trim());
        const textWidth = textMetrics.width;
        const clickAreaPadding = Math.min(WIDTH, HEIGHT) * 0.02;
        const clickAreaX = WIDTH / 2 - textWidth / 2 - clickAreaPadding;
        const clickAreaY = answerY - Math.min(WIDTH, HEIGHT) * 0.03; // Estimate top of text
        const clickAreaWidth = textWidth + 2 * clickAreaPadding;
        const clickAreaHeight = Math.min(WIDTH, HEIGHT) * 0.04 + clickAreaPadding; // Estimate text height + padding

         // Store clickable area coordinates for click detection
        question.answers[index].clickArea = {
            x: clickAreaX,
            y: clickAreaY,
            width: clickAreaWidth,
            height: clickAreaHeight
        };

        // Optional: Draw debug rectangles for clickable areas
        // ctx.strokeStyle = 'red';
        // ctx.strokeRect(clickAreaX, clickAreaY, clickAreaWidth, clickAreaHeight);
    });

    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.025}px Arial`;
    ctx.fillText('Clique na resposta correta ou use as teclas 1, 2, 3, 4', WIDTH / 2, HEIGHT * 0.9);
}

function drawInstructions() {
     ctx.fillStyle = 'white';
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.05}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('Como Jogar', WIDTH / 2, HEIGHT * 0.15);
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
    
    const instructionsText = [
        "Colete as estrelas azuis para avançar de fase.",
        "Cada estrela coleta te leva a uma pergunta.",
        "Responda corretamente para ganhar 500 pontos.",
        "Errar uma pergunta ou colidir com asteroides leva ao fim de jogo.",
        "Use as setas esquerda/direita ou toque na tela para mover a nave.",
        "Pressione espaço ou toque na nave para atirar.",
        "Durante o quiz, clique na resposta correta ou use as teclas 1-4.",
        "Navegue pelo universo da Língua Portuguesa!"
    ];
    
    let y = HEIGHT * 0.3;
    const lineHeight = Math.min(WIDTH, HEIGHT) * 0.04;
     const maxTextWidth = WIDTH * 0.8;
    
    instructionsText.forEach(instruction => {
        const words = instruction.split(' ');
        let line = '';
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxTextWidth && n > 0) {
                ctx.fillText(line.trim(), WIDTH / 2, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), WIDTH / 2, y);
        y += lineHeight; // Add extra space between points
    });

    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.025}px Arial`;
    ctx.fillText('Pressione qualquer tecla ou toque na tela para voltar', WIDTH / 2, HEIGHT * 0.9);
}

function drawPresentation() {
     ctx.fillStyle = 'white';
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.05}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('Apresentação', WIDTH / 2, HEIGHT * 0.15);
     ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
    
    const presentationText = [
        "Este jogo foi criado para auxiliar no aprendizado de Língua Portuguesa.",
        "Ele aborda tópicos como Figuras de Linguagem, Gramática, Ortografia, entre outros.",
        "O objetivo é tornar o estudo mais interativo e divertido.",
        "Desenvolvido por Alexandre Tolentino.",
        "Ano: 2025"
    ];
    
     let y = HEIGHT * 0.3;
    const lineHeight = Math.min(WIDTH, HEIGHT) * 0.04;
     const maxTextWidth = WIDTH * 0.8;

    presentationText.forEach(line => {
         const words = line.split(' ');
        let currentLine = '';
        for (let n = 0; n < words.length; n++) {
            const testLine = currentLine + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxTextWidth && n > 0) {
                ctx.fillText(currentLine.trim(), WIDTH / 2, y);
                currentLine = words[n] + ' ';
                y += lineHeight;
            } else {
                currentLine = testLine;
            }
        }
        ctx.fillText(currentLine.trim(), WIDTH / 2, y);
        y += lineHeight; // Add extra space between points
    });

    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.025}px Arial`;
    ctx.fillText('Pressione qualquer tecla ou toque na tela para voltar', WIDTH / 2, HEIGHT * 0.9);
}

function drawGameOver() {
     ctx.fillStyle = 'red';
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.08}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', WIDTH / 2, HEIGHT / 2 - Math.min(WIDTH, HEIGHT) * 0.08);
     ctx.fillStyle = 'white';
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.04}px Arial`;
    ctx.fillText(`Pontuação final: ${score + quiz_score}`, WIDTH / 2, HEIGHT / 2 + Math.min(WIDTH, HEIGHT) * 0.02);
    ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
    ctx.fillText('Pressione R para Reiniciar ou Q para Sair', WIDTH / 2, HEIGHT / 2 + Math.min(WIDTH, HEIGHT) * 0.1);
}

// Update functions
function updateNave() {
    nave.x += nave.speedX;
    // Keep nave within bounds
    if (nave.x < nave.size / 2) nave.x = nave.size / 2;
    if (nave.x > WIDTH - nave.size / 2) nave.x = WIDTH - nave.size / 2;
}

function updateAsteroide(ast) {
    ast.y += ast.speed;
    // Respawn if off-screen
    if (ast.y > HEIGHT + ast.size) {
        resetAsteroide(ast);
    }
}

function resetAsteroide(ast) {
    ast.size = Math.min(WIDTH, HEIGHT) * 0.04;
    ast.x = Math.random() * (WIDTH - ast.size) + ast.size / 2;
    ast.y = -ast.size;
    ast.speed = ASTEROID_SPEED + Math.random() * (ASTEROID_SPEED * 0.5);
}

function updateEstrela(estrela) {
    estrela.y += estrela.speed;
     // Respawn if off-screen
    if (estrela.y > HEIGHT + estrela.size) {
        resetEstrela(estrela);
    }
}

function updateTiros() {
    for (let i = tiros.length - 1; i >= 0; i--) {
        tiros[i].y -= tiros[i].speed;
        // Remove if off-screen
        if (tiros[i].y < 0) {
            tiros.splice(i, 1);
        }
    }
}

function updateExplosoes() {
    for (let i = explosoes.length - 1; i >= 0; i--) {
        explosoes[i].currentSize += explosoes[i].speed; // Expand explosion
        if (explosoes[i].currentSize >= explosoes[i].maxSize) {
            explosoes.splice(i, 1); // Remove if animation finished
        }
    }
}

// Initial spawning
function spawnInitialElements() {
    asteroides = [];
    estrelas = [];
    tiros = [];
    explosoes = [];
    estrelas_pegas = 0;

    for(let i = 0; i < 5; i++) { // Start with 5 asteroids
        let ast = { size: Math.min(WIDTH, HEIGHT) * 0.04 };
        resetAsteroide(ast);
        ast.y = Math.random() * HEIGHT; // Spread initial asteroids
        asteroides.push(ast);
    }
     for(let i = 0; i < estrelas_para_pegar; i++) { // Start with required stars
        let estrela = { size: Math.min(WIDTH, HEIGHT) * 0.03 };
        resetEstrela(estrela);
        estrela.y = Math.random() * HEIGHT; // Spread initial stars
        estrelas.push(estrela);
    }
}

// Collision detection (basic circle-circle collision for now)
function isColliding(obj1, obj2) {
    const dx = obj1.x - obj2.x;
    const dy = obj1.y - obj2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    // Need to adjust collision for nave (triangle) and bullet (rectangle)
    // For now, keeping it simple circle-based using a representative size
    const obj1Radius = obj1.size ? obj1.size / 2 : (obj1.width > obj1.height ? obj1.width : obj1.height) / 2; // Use size for circles, avg for rects
    const obj2Radius = obj2.size ? obj2.size / 2 : (obj2.width > obj2.height ? obj2.width : obj2.height) / 2;

    return distance < obj1Radius + obj2Radius;
}

function checkCollisions() {
    // Only check collisions if in playing state
    if (gameState !== 'playing') return;

    // Nave - Asteroides
    asteroides.forEach((ast, index) => {
        if (isColliding(nave, { x: ast.x, y: ast.y, size: ast.size })) {
            console.log("Nave hit by asteroide!");
            gameState = 'gameover'; // Game Over logic
        }
    });

    // Nave - Estrelas
     estrelas.forEach((estrela, index) => {
        if (isColliding(nave, { x: estrela.x, y: estrela.y, size: estrela.size })) {
            console.log("Nave collected star!");
            estrelas_pegas++;
            score += 100; // Stars still give 100 points
            estrelas.splice(index, 1);
            let newEstrela = { size: Math.min(WIDTH, HEIGHT) * 0.03 };
            resetEstrela(newEstrela);
            estrelas.push(newEstrela);

            // Check if enough stars collected for quiz
            if (estrelas_pegas >= estrelas_para_pegar) {
                gameState = 'quiz';
                estrelas_pegas = 0;
                 fase++;
                 const nextQ = getNextQuestion();
                 currentQuestionIndex = shuffledQuestions.indexOf(nextQ); // Get the index of the next question
            }
        }
    });

    // Tiros - Asteroides
    for (let i = tiros.length - 1; i >= 0; i--) {
        for (let j = asteroides.length - 1; j >= 0; j--) {
             if (isColliding({ x: tiros[i].x, y: tiros[i].y, size: tiros[i].width > tiros[i].height ? tiros[i].width : tiros[i].height }, { x: asteroides[j].x, y: asteroides[j].y, size: asteroides[j].size })) {
                console.log("Tiro hit asteroide!");

                let expSize = Math.min(WIDTH, HEIGHT) * 0.06;
                explosoes.push({ x: asteroides[j].x, y: asteroides[j].y, currentSize: 0, maxSize: expSize, speed: expSize / 10 });

                tiros.splice(i, 1);
                asteroides.splice(j, 1);

                let newAst = { size: Math.min(WIDTH, HEIGHT) * 0.04 };
                resetAsteroide(newAst);
                asteroides.push(newAst);
                break; // Break inner loop since tiro is removed
            }
        }
    }
}

// Quiz Logic
function handleAnswerClick(event) {
    if (gameState !== 'quiz') return;

    // Get click position relative to canvas
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    const question = shuffledQuestions[currentQuestionIndex];
    if (!question) return; // Safety check

    question.answers.forEach((answer, index) => {
        const clickArea = answer.clickArea;
        if (clickArea && clickX > clickArea.x && clickX < clickArea.x + clickArea.width && clickY > clickArea.y && clickY < clickArea.y + clickArea.height) {
             console.log('Answer clicked:', index);
             checkAnswer(index);
             return; // Stop checking other answers once one is clicked
        }
    });
}

function checkAnswer(selectedIndex) {
    const question = shuffledQuestions[currentQuestionIndex];
    if (!question) return; // Should not happen

    if (selectedIndex === question.correct) {
        // Correct answer
        console.log('Correct!');
        quiz_score += 500; // Add 500 points for correct answer
        gameState = 'playing'; // Go back to playing
         spawnInitialElements(); // Reset elements for next phase (adjust as needed for game flow)
    } else {
        // Incorrect answer
        console.log('Incorrect!');
        gameState = 'gameover'; // Go to game over screen
    }
}

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    if (gameState === 'start') {
        // Draw start screen
         ctx.fillStyle = 'white';
        ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.07}px Arial`; // Larger title
        ctx.textAlign = 'center';
        ctx.fillText('Quiz Nave', WIDTH / 2, HEIGHT * 0.3);
         ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
        ctx.fillText('Pressione J para Jogar, I para Instruções, P para Apresentação', WIDTH / 2, HEIGHT * 0.6);

    } else if (gameState === 'playing') {
        // Update game state
        updateNave();
        asteroides.forEach(updateAsteroide);
        estrelas.forEach(updateEstrela);
        updateTiros();
        updateExplosoes();

        // Check collisions
        checkCollisions();

        // Draw game elements
        drawNave();
        asteroides.forEach(drawAsteroide);
        estrelas.forEach(drawEstrela);
        tiros.forEach(drawTiro);
        explosoes.forEach(drawExplosao);

        // Draw Score and Estrelas count
        ctx.fillStyle = 'white';
        ctx.font = `${Math.min(WIDTH, HEIGHT) * 0.03}px Arial`;
        ctx.textAlign = 'left';
        ctx.fillText(`Pontos: ${score + quiz_score}`, WIDTH * 0.05, HEIGHT * 0.05);
        ctx.fillText(`Estrelas: ${estrelas_pegas}/${estrelas_para_pegar}`, WIDTH * 0.3, HEIGHT * 0.05);
         ctx.textAlign = 'center';
         ctx.fillText(`Fase: ${fase}`, WIDTH * 0.6, HEIGHT * 0.05);

    } else if (gameState === 'quiz') {
        // Draw quiz interface
        drawQuiz();

    } else if (gameState === 'gameover') {
        // Draw game over screen
        drawGameOver();

    } else if (gameState === 'instructions') {
        // Draw instructions screen
         drawInstructions();

    } else if (gameState === 'presentation') {
        // Draw presentation screen
         drawPresentation();
    }

    // Request next frame
    requestAnimationFrame(gameLoop);
}

// Event Listeners (for PC keyboard and mouse for now)
document.addEventListener('keydown', (event) => {
    if (gameState === 'start') {
        if (event.key === 'j' || event.key === 'J') {
             gameState = 'playing';
            shuffleQuestions(); // Shuffle questions at the start of the game
            spawnInitialElements(); // Spawn elements for the first time
        } else if (event.key === 'i' || event.key === 'I') {
             gameState = 'instructions';
        } else if (event.key === 'p' || event.key === 'P') {
             gameState = 'presentation';
        }

    } else if (gameState === 'playing') {
        if (event.key === 'ArrowLeft') {
            nave.speedX = -NAVE_SPEED;
        } else if (event.key === 'ArrowRight') {
            nave.speedX = NAVE_SPEED;
        } else if (event.key === ' ') { // Space bar
             const now = Date.now();
             if (now - nave.lastShotTime > SHOOT_DELAY) {
                 nave.lastShotTime = now;
                 tiros.push({ x: nave.x, y: nave.y - nave.size / 2, speed: BULLET_SPEED, width: BULLET_WIDTH, height: BULLET_HEIGHT });
             }
        }
    } else if (gameState === 'quiz') {
        // Handle number key presses for quiz answers (1, 2, 3, 4)
        if (event.key >= '1' && event.key <= '4') {
            const answerIndex = parseInt(event.key) - 1;
            checkAnswer(answerIndex);
        }
    } else if (gameState === 'gameover') {
        if (event.key === 'r' || event.key === 'R') {
             location.reload(); // Simple restart for now
        } else if (event.key === 'q' || event.key === 'Q') {
             // Implement quitting or returning to a main menu if needed
             console.log("Quit game");
             // For now, just prevent further actions
        }
    } else if (gameState === 'instructions' || gameState === 'presentation') {
         // Return to start screen on any key press
         gameState = 'start';
    }
});

document.addEventListener('keyup', (event) => {
    if (gameState === 'playing') {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            nave.speedX = 0;
        }
    }
});

canvas.addEventListener('click', handleAnswerClick); // Add click listener for quiz answers

// Mobile Touch Controls
let touchStartX = null;
let touchStartY = null;
let touchMoveX = null;
let touchMoveY = null;
let touchTimer = null; // Timer to detect long press for shooting

canvas.addEventListener('touchstart', (event) => {
    if (gameState === 'playing') {
        const touch = event.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchMoveX = touch.clientX;
        touchMoveY = touch.clientY;

        // Start timer for potential shoot (long press)
        touchTimer = setTimeout(() => {
            const now = Date.now();
            if (now - nave.lastShotTime > SHOOT_DELAY) {
                nave.lastShotTime = now;
                tiros.push({ x: nave.x, y: nave.y - nave.size / 2, speed: BULLET_SPEED, width: BULLET_WIDTH, height: BULLET_HEIGHT });
            }
             // Clear the timer as shoot was triggered
            if (touchTimer) {
                 clearTimeout(touchTimer);
                 touchTimer = null;
            }
        }, 300); // 300ms long press to shoot
    } else if (gameState === 'start' || gameState === 'instructions' || gameState === 'presentation') {
        // Transition to playing or back to start on touch
        if (gameState === 'start') {
             gameState = 'playing';
             shuffleQuestions(); // Shuffle questions at the start of the game
            spawnInitialElements(); // Spawn elements for the first time
        } else {
             gameState = 'start';
        }
    } else if (gameState === 'gameover') {
         // Restart on touch
        location.reload();
    }
});

canvas.addEventListener('touchmove', (event) => {
    if (gameState === 'playing') {
        const touch = event.touches[0];
        touchMoveX = touch.clientX;
        touchMoveY = touch.clientY;

        // Update nave speed based on touch movement
        const deltaX = touchMoveX - touchStartX;
        // We only care about horizontal movement for nave
        nave.speedX = deltaX * 0.1; // Adjust multiplier for sensitivity
    }
});

canvas.addEventListener('touchend', (event) => {
    if (gameState === 'playing') {
        // Stop nave movement when touch ends
        nave.speedX = 0;

         // If timer is still active, it was a tap (not a long press), handle as movement only
        if (touchTimer) {
            clearTimeout(touchTimer);
            touchTimer = null;
        }
    }
});

// Initial setup
// No need to call gameLoop here, it's called recursively by requestAnimationFrame in the first call to gameLoop

// Start the game loop implicitly via requestAnimationFrame in the first call to gameLoop
gameLoop(); 