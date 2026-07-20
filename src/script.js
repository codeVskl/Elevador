const elevador = document.getElementById("container")
const leds = document.querySelectorAll(".led")
const btnLigar = document.getElementById("ligar")
const btnDesligar = document.getElementById("desligar")
const btnSubir = document.getElementById("subir")
const btnDescer = document.getElementById("descer")
const btnEmergencia = document.getElementById("emergencia")

let elevadorLigado = false
let elevadorEmMovimento = false
let posicaoElevador = "abaixo"
let emergencia = false


const velocidadeDoElevador = 2

const Emergencia = () => {
    if (elevadorLigado === true && elevadorEmMovimento === true) {

        let posicao = window.getComputedStyle(elevador).top
        emergencia = true
        elevador.style.animation = "none"
        elevadorLigado = false
        elevadorEmMovimento = true

        function animar() {
            posicao = parseInt(posicao) + 1;
            elevador.style.top = posicao + 'px';



            if (posicao >= 450) {
                elevadorEmMovimento = false
                emergencia = false
                return
            }

            requestAnimationFrame(animar);
        }

        animar();
    }
}

const DescerElevador = () => {
    elevador.style.animation = `descer ${velocidadeDoElevador}s linear forwards`
}

const SubirElevador = () => {
    elevador.style.animation = `subir ${velocidadeDoElevador}s linear forwards`
}

btnLigar.addEventListener("click", () => {
    if (elevadorLigado !== true && emergencia === false) {
        elevadorLigado = true
        if (posicaoElevador === "abaixo") {
            leds[1].style.backgroundColor = "rgb(0, 255, 0)"
        } if (posicaoElevador === "acima") {
            leds[0].style.backgroundColor = "rgb(0, 255, 0)"
        }
    }
})

btnDesligar.addEventListener("click", () => {
    
    if (elevadorLigado === true && elevadorEmMovimento === true) {
        Emergencia()
        leds.forEach(led => {
            led.style.backgroundColor = "rgba(0, 255, 0, 0.301)"
        });
    }

    if (elevadorLigado === true && elevadorEmMovimento === false) {
        elevadorLigado = false
        leds.forEach(led => {
            led.style.backgroundColor = "rgba(0, 255, 0, 0.301)"
        });
    }
})



btnSubir.addEventListener("click", () => {
    if (elevadorLigado === true && elevadorEmMovimento === false) {
        SubirElevador()
        leds[1].style.backgroundColor = "rgba(0, 255, 0, 0.301)"
        elevadorEmMovimento = true
        setTimeout(() => {
            if (elevadorLigado) {
                elevadorEmMovimento = false
                posicaoElevador = "acima"
                leds[0].style.backgroundColor = "rgb(0, 255, 0)"
            }
        }, velocidadeDoElevador * 1000)
    }
})

btnDescer.addEventListener("click", () => {
    if (elevadorLigado === true && elevadorEmMovimento === false) {
        DescerElevador()
        leds[0].style.backgroundColor = "rgba(0, 255, 0, 0.301)"
        elevadorEmMovimento = true
        setTimeout(() => {
            if (elevadorLigado) {
                elevadorEmMovimento = false
                posicaoElevador = "abaixo"
                leds[1].style.backgroundColor = "rgb(0, 255, 0)"
            }
        }, velocidadeDoElevador * 1000)
    }
})

btnEmergencia.addEventListener("click", () => {
    Emergencia()
})

