// Texto digitado da tela inicial
const typingText = document.getElementById("typing-text");
const text = "Oi, Viviane 💛";
let index = 0;

function type() {
    if (index < text.length) {
        typingText.textContent += text.charAt(index);
        index++;
        setTimeout(type, 120);
    }
}
type();

// Referências principais
const telaInicial = document.getElementById("tela-inicial");
const principal = document.getElementById("principal");
const btnVer = document.getElementById("btn-ver");
const musica = document.getElementById("musica");
const btnPlay = document.getElementById("btn-play");
const btnPause = document.getElementById("btn-pause");

// Ao clicar em "Quero ver"
btnVer.addEventListener("click", () => {
    telaInicial.classList.add("escondido");
    principal.classList.remove("escondido");

    // Tenta tocar a música (é permitido pq teve clique)
    musica
        .play()
        .then(() => {
            btnPlay.classList.add("escondido");
            btnPause.classList.remove("escondido");
        })
        .catch(() => {
            // Se o navegador bloquear (acontece às vezes), mostra botão de play
            btnPlay.classList.remove("escondido");
            btnPause.classList.add("escondido");
        });
});

// Controles da música
btnPlay.addEventListener("click", () => {
    musica.play();
    btnPlay.classList.add("escondido");
    btnPause.classList.remove("escondido");
});

btnPause.addEventListener("click", () => {
    musica.pause();
    btnPause.classList.add("escondido");
    btnPlay.classList.remove("escondido");
});

// Carrossel de fotos (agora com troca automática também)
const fotos = [
    {
        src: "imagens/foto1.jpg",
        legenda: "Essa é a prova de que Deus caprichou na sua beleza 😍"
    },
    {
        src: "imagens/foto2.jpg",
        legenda: "Tem gente que ilumina a foto. Você ilumina até o dia de quem vê. ✨"
    },
    {
        src: "imagens/foto3.jpg",
        legenda: "Você não tem ideia do quanto te acho incrível."
    },
    {
        src: "imagens/foto4.jpg",
        legenda: "Nem parece foto, parece quadro… porque você tá uma obra de arte. 🎨"
    },
    {
        src: "imagens/foto5.jpg",
        legenda: "De todas as coisas que eu poderia olhar, te ver assim é uma das minhas favoritas."
    }
];

let fotoAtual = 0;

const imgFoto = document.getElementById("foto-atual");
const legendaFoto = document.getElementById("legenda-foto");
const btnPrev = document.getElementById("prev-foto");
const btnNext = document.getElementById("next-foto");
const indicadoresContainer = document.getElementById("indicadores");

// Criar indicadores
fotos.forEach((_, i) => {
    const bolinha = document.createElement("div");
    bolinha.classList.add("indicador");
    if (i === 0) bolinha.classList.add("ativo");
    indicadoresContainer.appendChild(bolinha);
});

const indicadores = document.querySelectorAll(".indicador");

function atualizarFoto() {
    const foto = fotos[fotoAtual];
    imgFoto.classList.remove("animar");
    void imgFoto.offsetWidth; // truque pra reiniciar animação
    imgFoto.classList.add("animar");

    imgFoto.src = foto.src;
    legendaFoto.textContent = foto.legenda;

    indicadores.forEach((ind, index) => {
        if (index === fotoAtual) {
            ind.classList.add("ativo");
        } else {
            ind.classList.remove("ativo");
        }
    });
}

btnPrev.addEventListener("click", () => {
    fotoAtual = (fotoAtual - 1 + fotos.length) % fotos.length;
    atualizarFoto();
});

btnNext.addEventListener("click", () => {
    fotoAtual = (fotoAtual + 1) % fotos.length;
    atualizarFoto();
});

// Troca automática das fotos a cada 5 segundos
let intervaloFotos = setInterval(() => {
    fotoAtual = (fotoAtual + 1) % fotos.length;
    atualizarFoto();
}, 5000);

// Se clicar nas setas, reinicia o tempo pra não trocar logo em seguida
function resetarIntervalo() {
    clearInterval(intervaloFotos);
    intervaloFotos = setInterval(() => {
        fotoAtual = (fotoAtual + 1) % fotos.length;
        atualizarFoto();
    }, 5000);
}

btnPrev.addEventListener("click", resetarIntervalo);
btnNext.addEventListener("click", resetarIntervalo);

// Cartas surpresas
const cartas = document.querySelectorAll(".carta");
const textoCarta = document.getElementById("texto-carta");

cartas.forEach((carta) => {
    carta.addEventListener("click", () => {
        const texto = carta.getAttribute("data-texto");
        textoCarta.textContent = texto;
    });
});

// Mensagem secreta
const btnMensagem = document.getElementById("btn-mensagem");
const mensagemSecreta = document.getElementById("mensagem-secreta");

btnMensagem.addEventListener("click", () => {
    if (mensagemSecreta.classList.contains("escondido")) {
        mensagemSecreta.classList.remove("escondido");
        btnMensagem.textContent = "Esconder mensagem 🙊";
    } else {
        mensagemSecreta.classList.add("escondido");
        btnMensagem.textContent = "Ver mensagem 💌";
    }
});

// Corações flutuando
const coracoesContainer = document.getElementById("coracoes-container");

function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.textContent = "❤";

    const tamanho = Math.random() * 16 + 12; // 12px a 28px
    const posicaoX = Math.random() * window.innerWidth;
    const duracao = Math.random() * 4 + 4; // 4s a 8s

    coracao.style.left = `${posicaoX}px`;
    coracao.style.fontSize = `${tamanho}px`;
    coracao.style.animationDuration = `${duracao}s`;

    coracoesContainer.appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, duracao * 1000);
}

// Criar corações de tempo em tempo
setInterval(criarCoracao, 1200);

// Animações diferentes em cada seção ao rolar (IntersectionObserver)
const secoesAnimadas = document.querySelectorAll(
    ".fade-up, .fade-up-delay, .slide-left, .slide-right, .zoom-in, .wobble, .bounce-in"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visivel");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

secoesAnimadas.forEach((secao) => {
    observer.observe(secao);
});
