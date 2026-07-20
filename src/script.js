const elevador = document.getElementById("elevador")
const emergencia = document.getElementById("emergencia")
const btnDesligar = document.getElementById("desligar")
const btnLigar = document.getElementById("ligar")
const btnSubir = document.getElementById("subir")
const btnDescer = document.getElementById("descer")
const btnLeds = document.querySelectorAll(".led")

const velocidade_elevador = 0.5

let elevadorEmMovimento = false
let elevadorEstaLigado = false
let elevadorEmEmergencia = false
let posicaoElevador = "baixo"
let posicaoEmPixel = 0


const AjudarLeds = (leds) => {

    if (!elevadorEstaLigado) return

    if (leds === "baixo") {
        btnLeds[0].classList.remove("led-aceso")
        btnLeds[1].classList.add("led-aceso")
        posicaoElevador = "baixo"
    }

    if (leds === "cima") {
        btnLeds[1].classList.remove("led-aceso")
        btnLeds[0].classList.add("led-aceso")
        posicaoElevador = "cima"
    }

    if (leds === "todos") {
        btnLeds.forEach(led => {
            if (led.classList.contains("led-aceso")) {
                led.classList.remove("led-aceso")
            }
        });
    }

    if (leds === "emergencia") {
        btnLeds.forEach(led => {
            if (!led.classList.contains("led-aceso")) {
                led.classList.add("led-aceso")
            }
        });
    }
}

const LigarDesligar = (onOff) => {
    if (onOff === "desligar") {
        AjudarLeds("todos")
        elevadorEstaLigado = false
    }
    if (onOff === "ligar") {
        elevadorEstaLigado = true
        AjudarLeds(posicaoElevador)
    }
}

const MoverElevador = (direcao, posicao) => {
    if (!elevadorEstaLigado) return
    if (elevadorEmMovimento) return

    if (direcao === "baixo") {
        let posicao = 0;
        elevadorEmMovimento = true

        function animar() {
            if (elevadorEmEmergencia) return
            posicao += velocidade_elevador;
            elevador.style.top = posicao + '%';

            if (posicao >= 55 || posicao <= 0) {
                AjudarLeds("baixo")
                elevadorEmMovimento = false
                return
            };

            requestAnimationFrame(animar);
        }
        animar();
    }

    if (direcao === "cima") {
        let posicao = 55;
        elevadorEmMovimento = true

        function animar() {
            if (elevadorEmEmergencia) return
            posicao -= velocidade_elevador;
            elevador.style.top = posicao + '%';

            if (posicao >= 55 || posicao <= 0) {
                AjudarLeds("cima")
                elevadorEmMovimento = false
                return
            };

            requestAnimationFrame(animar);
        }
        animar();
    }

    if (direcao === "emergencia") {
        const velo_emergencia = (velocidade_elevador / 2)
        AjudarLeds("emergencia")

        elevadorEmMovimento = true
        function animar() {
            posicao = parseFloat(posicao)
            posicao += velo_emergencia;

            elevador.style.top = posicao + "%";

            if (posicao >= 55 || posicao <= 0) {
                elevadorEmMovimento = false
                elevadorEmEmergencia = false
                LigarDesligar("desligar")
                return
            };

            requestAnimationFrame(animar);
        }
        animar();
    }

}

const BtnEmergencia = () => {
    if (!elevadorEstaLigado || !elevadorEmMovimento) return

    elevadorEmEmergencia = true
    elevadorEmMovimento = false

    let posicaoEmPixel = elevador.style.top
    MoverElevador("emergencia", posicaoEmPixel)

}



btnLigar.addEventListener("click", () => {
    if (elevadorEstaLigado) return
    LigarDesligar("ligar")
})

btnDesligar.addEventListener("click", () => {
    if (!elevadorEstaLigado) return
    if (!elevadorEmMovimento) LigarDesligar("desligar")
    if (elevadorEmMovimento) BtnEmergencia()
})

btnDescer.addEventListener("click", () => {
    if (posicaoElevador === "baixo") return
    MoverElevador("baixo")
})

btnSubir.addEventListener("click", () => {
    if (posicaoElevador === "cima") return
    MoverElevador("cima")
})

emergencia.addEventListener("click", () => {
    if (elevadorEmEmergencia) return
    BtnEmergencia()
})