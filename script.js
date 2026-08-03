// Array contendo os objetos de perguntas da missão
const perguntas = [
    {
        enunciado: "Você encontra uma IA em desenvolvimento que pode prever falhas no sistema. O que você faz?",
        alternativas: [
            { texto: "Ajudo a programar novos módulos de segurança.", afirmacao: "Você escolheu o caminho técnico e ajudou a fortalecer a segurança da IA." },
            { texto: "Fico com medo e desligo o servidor.", afirmacao: "Você optou pela cautela extrema, interrompendo o avanço tecnológico por segurança." }
        ]
    },
    {
        enunciado: "A IA propõe uma solução que resolve o problema, mas ninguém entende como ela chegou lá (Caixa Preta). Você:",
        alternativas: [
            { texto: "Aceita a solução imediatamente.", afirmacao: "Você confia plenamente nas decisões automatizadas." },
            { texto: "Recusa até conseguir auditar as decisões da IA.", afirmacao: "Você prioriza a transparência e a governança ética dos dados." }
        ]
    }
];

// Seleção dos elementos do HTML usando o DOM
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

// Função para iniciar e atualizar a exibição da pergunta atual
function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = ""; // Limpa alternativas antigas
    mostraAlternativas();
}

// Função para gerar os botões de escolha na tela
function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

// Função executada quando o usuário clica em uma alternativa
function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

// Função final para exibir o desfecho da missão com base nas escolhas
function mostraResultado() {
    caixaPerguntas.textContent = "Missão Concluída!";
    caixaAlternativas.textContent = "";
    caixaResultado.classList.remove("escondido");
    textoResultado.textContent = historiaFinal;
}

// Execução inicial para rodar o código pela primeira vez
mostraPergunta();
