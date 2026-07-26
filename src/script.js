const elevador = document.getElementById("elevador")
const boxElevador = document.getElementById("box-elevador")
const selecionarVelocidade = document.getElementById("velocidade")

const btnEmergencia = document.getElementById("emergencia")
const btnDesligar = document.getElementById("desligar")
const btnLigar = document.getElementById("ligar")
const btnSubir = document.getElementById("subir")
const btnDescer = document.getElementById("descer")
const btnLeds = document.querySelectorAll(".led")
const btnControle = document.getElementById("controle")

let velocidade_elevador = +selecionarVelocidade.value

let elevadorEmMovimento = false
let elevadorEstaLigado = false
let elevadorEmEmergencia = false
let posicaoEmPixel = 0
let ultimaDirecao = ""


const ChecarTamanhoDispositivo = () => {
    let tamanhoBoxElevador = boxElevador.clientHeight
    let tamanhoDoElevador = elevador.clientHeight
    return tamanhoBoxElevador - tamanhoDoElevador
}

const ApagarLeds = () => {
    btnLeds.forEach(led => {
        led.classList.remove("led-aceso")
    });
}

const AjudarLeds = (pontoFinal) => {
    if (posicaoEmPixel !== pontoFinal && posicaoEmPixel !== 0) ApagarLeds()
    if (posicaoEmPixel >= pontoFinal - velocidade_elevador) btnLeds[1].classList.add("led-aceso")
    if (posicaoEmPixel <= 0) btnLeds[0].classList.add("led-aceso")
    console.log("ponto final", pontoFinal);

}
AjudarLeds(ChecarTamanhoDispositivo())

const LigarDesligarElevador = (onOff) => {

    if (onOff === "ligar") {
        AjudarLeds(ChecarTamanhoDispositivo())
        console.log(posicaoEmPixel);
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
    let pontoFinal = ChecarTamanhoDispositivo() 


    if (!elevadorEstaLigado) return
    if (elevadorEmMovimento) return

    selecionarVelocidade.disabled = true
    console.log(selecionarVelocidade);


    console.log("esta movendo");
    elevadorEmMovimento = true

    if (direcao === "cima") {
        console.log("esta subindo");
        ultimaDirecao = "cima"


        function animar() {
            if (!elevadorEstaLigado) {
                console.log("elevador parou do nada");
                return
            }

            AjudarLeds(pontoFinal)
            if (posicaoEmPixel <= 0) {
                console.log("subiu");
                elevadorEmMovimento = false
                selecionarVelocidade.disabled = false
                return
            }
            console.log(posicaoEmPixel);

            if (posicaoEmPixel < 4 || posicaoEmPixel > pontoFinal - 4) {
                posicaoEmPixel -= 1;
                elevador.style.top = posicaoEmPixel + 'px';
            } else {
                posicaoEmPixel -= velocidade_elevador * 2;
                elevador.style.top = posicaoEmPixel + 'px';
            }



            requestAnimationFrame(animar);
        }

        animar();
    }

    if (direcao === "baixo") {
        console.log("esta descendo");
        ultimaDirecao = "baixo"

        function animar() {
            if (!elevadorEstaLigado) {
                console.log("elevador parou do nada");

                return
            }

            AjudarLeds(pontoFinal)
            if (posicaoEmPixel >= (boxElevador.clientHeight) - (elevador.clientHeight)) {
                console.log("desceu");
                elevadorEmMovimento = false
                selecionarVelocidade.disabled = false
                return
            }
            console.log(posicaoEmPixel);

            if (posicaoEmPixel < 4 || posicaoEmPixel > pontoFinal - 4) {
                posicaoEmPixel += 1;
                elevador.style.top = posicaoEmPixel + 'px';
                console.log("caiu no velocidade reduzida");

            } else {
                posicaoEmPixel += velocidade_elevador * 2;
                elevador.style.top = posicaoEmPixel + 'px';
            }

            requestAnimationFrame(animar);
        }

        animar();
    }


}

const MoverControle = () => {
    if (!elevadorEstaLigado) return
    if (elevadorEmMovimento) return

    if (ultimaDirecao === "baixo") {
        MoverElevador("cima")
        return
    }
    if (ultimaDirecao === "cima") {
        MoverElevador("baixo")
        return
    }
}

const ChamarEmergencia = () => {
    ApagarLeds()
    LigarDesligarElevador("desligar")
}

const MudarVelocidade = (e) => {
    velocidade_elevador = +e.value
    console.log("velocidade do elevador", e.value);

}

selecionarVelocidade.addEventListener("change", (e) => {
    MudarVelocidade(e.target)
})

btnLigar.addEventListener("click", () => {
    LigarDesligarElevador("ligar")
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
    ChamarEmergencia()
})

btnControle.addEventListener("click", () => {
    MoverControle()
})