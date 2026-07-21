// ==========================================
// CONFIGURAÇÕES DO ESCAPE ROOM EMOCIONAL (10 FASES)
// ==========================================

const config = {
    // ================== GERAL ==================
    musicURL: "assets/audio/musica.mp3",
    finalVideoURL: "assets/videos/final-video.mp4",

    // Configurações do Vale Resgate Final
    reward: {
        title: "Vale Resgate",
        description: "Um abraço sem tempo para acabar.",
        footer: "Resgatável imediatamente quando eu voltar do Decolores."
    },

    // Easter Eggs Globais
    easterEggs: {
        starClicksText: "Você é a estrela mais brilhante do meu céu! ✨",
        moonClickText: "Até a lua fica com inveja do seu sorriso. 🌙",
        heartClickText: "Eu te amo infinitamente! ❤️"
    },

    // ================== OS 10 DESAFIOS ==================
    // IMPORTANTE: Respostas são EXATAMENTE iguais ao digitado (maiúsculas e espaços importam).
    challenges: [
        // FASE 1: Pergunta simples
        {
            type: "question",
            title: "Nossa Primeira Foto",
            description: "Em qual lugar tiramos nossa primeira foto juntos?",
            image: "assets/images/1.jpeg",
            answer: "festa sao pedro", // Deve digitar exatamente isso
            errorMsg: "Não foi aí, meu amor... Tente se lembrar do nosso começo.",
            successMsg: "Isso mesmo! Você encontrou a primeira parte.",
            hint: "Pense no nome da festa típica onde estávamos quando tiramos essa foto.",
            letterFragment: "Meu amor,\nAntes de ir para o Decolores, eu precisava te deixar algo especial..."
        },

        // FASE 2: Quebra-cabeça
        {
            type: "puzzle",
            title: "Reconstruindo Memórias",
            description: "Nossa imagem sempre se completa. Toque em duas peças para trocá-las.",
            image: "assets/images/2.jpeg", // A imagem a ser dividida
            successMsg: "Mais um pedaço para você.",
            hint: "Basta clicar em uma peça e depois em outra para trocar a posição delas até formar a imagem completa!",
            letterFragment: "Foram muitos momentos incríveis juntos, e sei que Deus tem ainda mais para nós."
        },

        // FASE 3: Cadeado
        {
            type: "padlock",
            title: "O Segredo do Cadeado",
            description: "Qual apelido só eu te chamo?",
            answer: "mor", // Exato
            errorMsg: "Hmm... acho que você esqueceu, hein?",
            successMsg: "A chave do meu coração é sua.",
            hint: "É um apelido muito carinhoso e curtinho, com apenas três letras.",
            letterFragment: "Estou indo me encontrar com Deus, mas meu coração também fica com você."
        },

        // FASE 4: Múltipla Escolha
        {
            type: "multiple_choice",
            icon: "🎁",
            title: "Nossas Escolhas",
            description: "Qual foi o primeiro presente que eu te dei?",
            options: [
                "Um Livro",
                "Flores",
                "Um Colar", // Altere
                "Uma Caneca"
            ],
            answer: "Flores", // Deve casar com o texto exato da opção acima
            errorMsg: "Tem certeza? Tente buscar na memória...",
            successMsg: "Eu sabia que você lembraria!",
            hint: "Foi algo delicado, perfumado e cheio de romantismo...",
            letterFragment: "Peço a Ele que cuide de você todos os dias enquanto eu estiver longe."
        },

        // FASE 5: Ache a Estrela (Objeto Escondido)
        {
            type: "find_star",
            title: "Olhe para o Céu",
            description: "Há uma estrela diferente no céu brilhando só para você. Encontre-a e toque nela.",
            successMsg: "Você é a estrela mais brilhante do meu céu!",
            hint: "Procure pela única estrela que parece estar 'respirando', aumentando e diminuindo seu tamanho suavemente.",
            letterFragment: "Não importa a distância, eu sempre estarei olhando para o mesmo céu que você."
        },

        // FASE 6: Pergunta de Fé
        {
            type: "question",
            icon: "📖",
            title: "Nossa Caminhada",
            description: "Qual passagem bíblica (Livro e Capítulo) que meio que nos uniu?",
            answer: "eclesiastes 3 1",
            errorMsg: "Pense na passagem que meio que nos uniu (quando começamos a conversar)",
            successMsg: "Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu.",
            hint: "Lembra daquele livro sapiencial que fala sobre o tempo determinado para todas as coisas?",
            letterFragment: "Tudo tem o seu tempo, e o nosso tempo é agora e para a eternidade."
        },

        // FASE 7: Completar a Frase
        {
            type: "question", // Usa a mesma interface de pergunta
            icon: "☁️",
            title: "Completando a Frase",
            description: "Complete a nossa frase: 'Eu amo você, daqui até o...'",
            answer: "ceu",
            errorMsg: "Ainda falta um pouquinho para chegar lá...",
            successMsg: "Vamos juntos até o céu ❤️",
            hint: "É o lugar onde as estrelas, nuvens e os anjos moram.",
            letterFragment: "Meu amor por você é tão lindo quanto o céu."
        },

        // FASE 8: O Sentimento
        {
            type: "multiple_choice",
            icon: "💭",
            title: "O que nos conecta",
            description: "Complete a frase: 'O lugar onde nos sempre nos encontramos...'",
            options: [
                "No nosso abraço",
                "No Santíssimo",
                "Na sua casa",
                "Na minha casa"
            ],
            answer: "No Santíssimo",
            errorMsg: "Tente novamente... Pense no que é mais profundo para nós.",
            successMsg: "Exatamente! Ele é o nosso refúgio.",
            hint: "É aquele lugar sagrado de oração e profunda adoração a Jesus...",
            letterFragment: "E as coisas invisíveis são as que mais nos conectam."
        },

        // FASE 9: Cadeado Final
        {
            type: "padlock",
            icon: "💕",
            title: "Quase Lá...",
            description: "Onde demos nosso primeiro beijo?",
            answer: "frente do predio",
            errorMsg: "Essa ta facil, foina frente do...",
            successMsg: "Exatamente.",
            hint: "Foi dentro do carro, logo antes de você entrar em casa...",
            letterFragment: "Nos vemos em breve. Eu te amo mais do que tudo."
        },

        // FASE 10: O Selo
        {
            type: "question",
            icon: "🔐",
            title: "O Selo de Deus",
            description: "Para destrancar toda a carta, digite a palavra que nos fortalece todos os dias.",
            answer: "fe", // Adapte como quiser
            errorMsg: "É algo que não vemos, mas acreditamos...",
            successMsg: "A carta inteira é sua.",
            hint: "Tem apenas duas letrinhas. É a base da nossa crença em Deus.",
            letterFragment: "Com todo o meu amor."
        }
    ]
};

if (typeof module !== 'undefined') {
    module.exports = config;
}
