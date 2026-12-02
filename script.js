const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Durante uma final de campeonato, o VAR utiliza uma nova Inteligência Artificial para marcar impedimentos milimétricos em segundos. Qual é a sua primeira reação?",
        alternativas: [
            {
                texto: "Acho incrível! A tecnologia traz mais justiça e precisão ao esporte.",
                afirmacao: "Acreditou desde o início que a IA tornaria o futebol mais justo e preciso."
            },
            {
                texto: "Fico preocupado, pois tira a emoção humana e a espontaneidade do jogo.",
                afirmacao: "Demonstrou preocupação com a perda da emoção humana diante das decisões automatizadas."
            }
        ]
    },
    {
        enunciado: "Na escola, o professor de Educação Física pede um trabalho sobre como os clubes usam IA para prevenir lesões nos jogadores. Como você realiza a pesquisa?",
        alternativas: [
            {
                texto: "Uso uma ferramenta de IA para resumir dados esportivos e depois reviso com minhas próprias palavras.",
                afirmacao: "Soube utilizar a IA como ferramenta de apoio para pesquisar dados esportivos com senso crítico."
            },
            {
                texto: "Pesquiso em artigos esportivos tradicionais e comparo com o que aprendi nas aulas.",
                afirmacao: "Preferiu buscar fontes tradicionais e análises próprias para construir seu conhecimento."
            }
        ]
    },
    {
        enunciado: "No futuro, robôs e sistemas de IA poderão atuar como técnicos na beira do campo, decidindo substituições por estatísticas em tempo real. Qual é a sua opinião?",
        alternativas: [
            {
                texto: "A IA deve apenas auxiliar o treinador humano, que entende o lado emocional do time.",
                afirmacao: "Defende que a tecnologia deve trabalhar em conjunto com a intuição e liderança humana."
            },
            {
                texto: "Sistemas baseados em dados podem tomar decisões mais frias e eficientes que humanos.",
                afirmacao: "Aposta que a análise de dados da IA pode superar a tomada de decisão humana no esporte."
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049, no mundo do futebol...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();