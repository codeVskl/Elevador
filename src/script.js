const elevador = document.getElementById("elevador")
const btnEmergencia = document.getElementById("emergencia")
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
let posicaoEmPixel = 55

const ApagarLeds = () => {
    btnLeds[1].classList.remove("led-aceso")
    btnLeds[0].classList.remove("led-aceso")
}


const AjudarLeds = () => {
    console.log("log do ajudar leds", posicaoEmPixel);

    if (posicaoEmPixel === 55) btnLeds[1].classList.add("led-aceso")
    if (posicaoEmPixel === 0) btnLeds[0].classList.add("led-aceso")
    if (posicaoEmPixel !== 55 && posicaoEmPixel !== 0) ApagarLeds()
}
AjudarLeds()

const LigarDesligarElevador = (onOff) => {
    if (onOff === "ligar") {
        elevadorEstaLigado = true
        console.log("ligou", elevadorEstaLigado);
    }

    if (onOff === "desligar") {
        elevadorEstaLigado = false
        elevadorEmMovimento = false
        console.log("desligou", elevadorEstaLigado);
    }
}

const MoverElevador = (direcao) => {
    if (!elevadorEstaLigado) return
    if (elevadorEmMovimento) return

    console.log("esta movendo");
    elevadorEmMovimento = true


    if (direcao === "cima") {
        console.log("esta subindo");


        function animar() {
            if (!elevadorEstaLigado) {
                console.log("elevador parou do nada");

                return
            }

            AjudarLeds()
            if (posicaoEmPixel <= 0) {
                console.log("subiu");
                posicaoElevador = "cima"
                elevadorEmMovimento = false
                return
            }
            console.log(posicaoEmPixel);

            posicaoEmPixel -= 1;
            elevador.style.top = posicaoEmPixel + '%';

            requestAnimationFrame(animar);
        }

        animar();
    }

    if (direcao === "baixo") {
        console.log("esta descendo");

        function animar() {
            if (!elevadorEstaLigado) {
                console.log("elevador parou do nada");

                return
            }

            AjudarLeds()
            if (posicaoEmPixel >= 55) {
                console.log("desceu");
                posicaoElevador = "baixo"
                elevadorEmMovimento = false
                return
            }
            console.log(posicaoEmPixel);

            posicaoEmPixel += 1;
            elevador.style.top = posicaoEmPixel + '%';

            requestAnimationFrame(animar);
        }

        animar();
    }
}

const Emergencia = () => {
    ApagarLeds()
    LigarDesligarElevador("desligar")
}



btnLigar.addEventListener("click", () => {
    LigarDesligarElevador("ligar")

    if (posicaoEmPixel === 0) AjudarLeds()
    if (posicaoEmPixel === 55) AjudarLeds()
    console.log(posicaoEmPixel);
})

btnDesligar.addEventListener("click", () => {
    LigarDesligarElevador("desligar")
})

btnDescer.addEventListener("click", () => {
    MoverElevador("baixo")

})

btnSubir.addEventListener("click", () => {
    MoverElevador("cima")

})

btnEmergencia.addEventListener("click", () => {
    Emergencia()
})