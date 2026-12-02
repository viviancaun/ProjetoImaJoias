
// CARROSSEL AUTOMÁTICO DE COLEÇÕES

const carrossel = document.getElementById("collectionCarousel");

let intervalo;
const tempo = 1500;

// Iniciar o carrossel
function iniciarCarrossel() {

    // Evita criar vários intervalos
    clearInterval(intervalo);

    intervalo = setInterval(() => {

        const primeiroCard = carrossel.querySelector(".collection-card");

        if (!primeiroCard) {
            return;
        }

        // Largura de cada card
        const larguraCard = primeiroCard.offsetWidth;

        // Espaço entre os cards
        const estilos = getComputedStyle(carrossel);
        const espaco = parseFloat(estilos.gap) || 0;

        // Distância que será percorrida
        const movimento = larguraCard + espaco;

        // Limite máximo da rolagem
        const limite = carrossel.scrollWidth - carrossel.clientWidth;

        // Verifica se chegou ao final
        if (carrossel.scrollLeft >= limite - 5) {

            // Volta para o início
            carrossel.scrollTo({
                left: 0,
                behavior: "smooth"
            });

        } else {

            // Avança para a próxima imagem
            carrossel.scrollBy({
                left: movimento,
                behavior: "smooth"
            });

        }

    }, tempo);
}

// Parar o carrossel
function pararCarrossel() {
    clearInterval(intervalo);
}

// Iniciar automaticamente
if (carrossel) {

    iniciarCarrossel();

    // Pausar quando passar o mouse
    carrossel.addEventListener("mouseenter", pararCarrossel);

    // Continuar quando retirar o mouse
    carrossel.addEventListener("mouseleave", iniciarCarrossel);

    // Pausar durante a interação por toque
    carrossel.addEventListener("touchstart", pararCarrossel);

    carrossel.addEventListener("touchend", iniciarCarrossel);

    // Pausar quando a página estiver em outra aba
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            pararCarrossel();
        } else {
            iniciarCarrossel();
        }

    });

}
