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
    challenges: [
        // FASE 1
        {
            type: "multiple_choice",
            icon: "📸",
            title: "Nossa Primeira Foto",
            description: "Em qual lugar tiramos nossa primeira foto juntos?",
            image: "assets/images/1.jpeg",
            options: [
                { icon: "⛪", text: "Festa de São Pedro" },
                { icon: "🍦", text: "Na sorveteria" },
                { icon: "🌳", text: "Na praça central" },
                { icon: "🍕", text: "Na pizzaria" }
            ],
            correctAnswer: "Festa de São Pedro",
            errorMsg: "Não foi aí, meu amor... Tente se lembrar do nosso começo.",
            successMsg: "Isso mesmo! Você encontrou a primeira parte.",
            hint: "Pense na festa típica religiosa onde estávamos quando tiramos essa foto!",
            letterFragment: "Meu amor,\nAntes de ir para o Decolores, eu precisava te deixar algo especial..."
        },

        // FASE 2: Quebra-cabeça (Interativo)
        {
            type: "puzzle",
            title: "Reconstruindo Memórias",
            description: "Nossa imagem sempre se completa. Toque em duas peças para trocá-las.",
            image: "assets/images/2.jpeg",
            successMsg: "Mais um pedaço para você.",
            hint: "Basta clicar em uma peça e depois em outra para trocar a posição delas até formar a imagem completa!",
            letterFragment: "Foram muitos momentos incríveis juntos, e sei que Deus tem ainda mais para nós."
        },

        // FASE 3
        {
            type: "multiple_choice",
            icon: "🔒",
            title: "O Segredo do Cadeado",
            description: "Qual apelido só eu te chamo?",
            options: [
                { icon: "❤️", text: "Mor" },
                { icon: "👑", text: "Princesa" },
                { icon: "✨", text: "Amorzinho" },
                { icon: "🌸", text: "Linda" }
            ],
            correctAnswer: "Mor",
            errorMsg: "Hmm... acho que você esqueceu, hein?",
            successMsg: "A chave do meu coração é sua.",
            hint: "É um apelido muito carinhoso e curtinho, com apenas três letras.",
            letterFragment: "Estou indo me encontrar com Deus, mas meu coração também fica com você."
        },

        // FASE 4
        {
            type: "multiple_choice",
            icon: "🎁",
            title: "Nossas Escolhas",
            description: "Qual foi o primeiro presente que eu te dei?",
            options: [
                { icon: "🌹", text: "Flores" },
                { icon: "📖", text: "Um Livro" },
                { icon: "📿", text: "Um Colar" },
                { icon: "☕", text: "Uma Caneca" }
            ],
            correctAnswer: "Flores",
            errorMsg: "Tem certeza? Tente buscar na memória...",
            successMsg: "Eu sabia que você lembraria!",
            hint: "Foi algo delicado, perfumado e cheio de romantismo...",
            letterFragment: "Peço a Ele que cuide de você todos os dias enquanto eu estiver longe."
        },

        // FASE 5: Ache a Estrela (Interativo)
        {
            type: "find_star",
            title: "Olhe para o Céu",
            description: "Há uma estrela diferente no céu brilhando só para você. Encontre-a e toque nela.",
            successMsg: "Você é a estrela mais brilhante do meu céu!",
            hint: "Procure pela única estrela que parece estar 'respirando', aumentando e diminuindo seu tamanho suavemente.",
            letterFragment: "Não importa a distância, eu sempre estarei olhando para o mesmo céu que você."
        },

        // FASE 6
        {
            type: "multiple_choice",
            icon: "📖",
            title: "Nossa Caminhada",
            description: "Qual passagem bíblica que marcou o início da nossa história?",
            options: [
                { icon: "⌛", text: "Eclesiastes 3" },
                { icon: "🕊️", text: "1 Coríntios 13" },
                { icon: "📜", text: "Salmo 23" },
                { icon: "✝️", text: "Filipenses 4" }
            ],
            correctAnswer: "Eclesiastes 3",
            errorMsg: "Pense na passagem sobre o tempo de todas as coisas...",
            successMsg: "Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu.",
            hint: "Lembra daquele livro sapiencial que fala sobre o tempo determinado para todas as coisas?",
            letterFragment: "Tudo tem o seu tempo, e o nosso tempo é agora e para a eternidade."
        },

        // FASE 7
        {
            type: "multiple_choice",
            icon: "☁️",
            title: "Completando a Frase",
            description: "Complete a nossa frase: 'Eu amo você, daqui até o...'",
            options: [
                { icon: "✨", text: "Céu" },
                { icon: "🌙", text: "Infinito" },
                { icon: "☀️", text: "Sol" },
                { icon: "🌌", text: "Fim do mundo" }
            ],
            correctAnswer: "Céu",
            errorMsg: "Ainda falta um pouquinho para chegar lá...",
            successMsg: "Vamos juntos até o céu ❤️",
            hint: "É o lugar onde as estrelas, nuvens e os anjos moram.",
            letterFragment: "Meu amor por você é tão lindo quanto o céu."
        },

        // FASE 8
        {
            type: "multiple_choice",
            icon: "💭",
            title: "O que nos conecta",
            description: "Complete a frase: 'O lugar onde nós sempre nos encontramos...'",
            options: [
                { icon: "📍", text: "No Santíssimo" },
                { icon: "🌳", text: "Na praça" },
                { icon: "🏠", text: "Na minha casa" },
                { icon: "🏢", text: "Na frente do prédio" }
            ],
            correctAnswer: "No Santíssimo",
            errorMsg: "Tente novamente... Pense no que é mais profundo para nós.",
            successMsg: "Exatamente! Ele é o nosso refúgio.",
            hint: "É aquele lugar sagrado de oração e profunda adoração a Jesus...",
            letterFragment: "E as coisas invisíveis são as que mais nos conectam."
        },

        // FASE 9
        {
            type: "multiple_choice",
            icon: "💕",
            title: "Quase Lá...",
            description: "Onde demos nosso primeiro beijo?",
            options: [
                { icon: "🚗", text: "Na frente do prédio" },
                { icon: "🎬", text: "No cinema" },
                { icon: "🍦", text: "Na sorveteria" },
                { icon: "🌊", text: "Na praia" }
            ],
            correctAnswer: "Na frente do prédio",
            errorMsg: "Essa tá fácil... Foi dentro do carro, na...",
            successMsg: "Exatamente! Aquele momento inesquecível.",
            hint: "Foi dentro do carro, logo antes de você entrar em casa...",
            letterFragment: "Nos vemos em breve. Eu te amo mais do que tudo."
        },

        // FASE 10
        {
            type: "multiple_choice",
            icon: "🔐",
            title: "O Selo de Deus",
            description: "Para destrancar toda a carta, qual é o sentimento que fortalece nossa união todos os dias?",
            options: [
                { icon: "✝️", text: "Fé" },
                { icon: "🕊️", text: "Esperança" },
                { icon: "⭐", text: "Sorte" },
                { icon: "⏳", text: "Paciência" }
            ],
            correctAnswer: "Fé",
            errorMsg: "É algo que não vemos, mas sentimos e vivemos com Deus...",
            successMsg: "A carta inteira é sua.",
            hint: "Tem apenas duas letrinhas. É a base da nossa crença em Deus.",
            letterFragment: "Com todo o meu amor."
        }
    ]
};

if (typeof module !== 'undefined') {
    module.exports = config;
}
