const elevador = document.getElementById("elevador")
const boxElevador = document.getElementById("box-elevador")
const selecionarVelocidade = document.getElementById("velocidade")
const selecionarModo = document.getElementById("modos")

const btnEmergencia = document.getElementById("emergencia")
const btnDesligar = document.getElementById("desligar")
const btnLigar = document.getElementById("ligar")
const btnSubir = document.getElementById("subir")
const btnDescer = document.getElementById("descer")
const btnLeds = document.querySelectorAll(".led")
const btnControle = document.getElementById("controle")

let velocidade_elevador = +selecionarVelocidade.value
let modo_elevador = selecionarModo.value

let elevadorEmMovimento = false
let elevadorEstaLigado = false
let elevadorEmEmergencia = false
let posicaoEmPixel = 0
let ultimaDirecao = "cima"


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

const ApagarLedsEmergencia = () => {
    ApagarLeds()
    btnLeds[0].classList.add("led-emergencia")
}

const AjudarLeds = (pontoFinal) => {
    if (posicaoEmPixel !== pontoFinal && posicaoEmPixel !== 0) ApagarLeds()
    if (posicaoEmPixel >= pontoFinal - velocidade_elevador) btnLeds[2].classList.add("led-aceso")
    if (posicaoEmPixel <= 0) btnLeds[1].classList.add("led-aceso")
    if (elevadorEstaLigado){
        btnLeds[0].classList.add("led-aceso")
        if(btnLeds[0].classList.contains("led-emergencia")) btnLeds[0].classList.remove("led-emergencia")
    }else if (!elevadorEstaLigado) {
        btnLeds[0].classList.remove("led-aceso")
    }
    console.log("ponto final", pontoFinal);

}
AjudarLeds(ChecarTamanhoDispositivo())

const LigarDesligarElevador = (onOff) => {

    if (onOff === "ligar" && !elevadorEstaLigado) {
        elevadorEstaLigado = true
        AjudarLeds(ChecarTamanhoDispositivo())
        console.log(posicaoEmPixel);
        console.log("ligou", elevadorEstaLigado);
    }

    if (onOff === "desligar" && elevadorEstaLigado) {
        elevadorEstaLigado = false
        elevadorEmMovimento = false
        AjudarLeds(ChecarTamanhoDispositivo())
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
            if (!elevadorEstaLigado || !elevadorEmMovimento) {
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
                console.log("caiu no velocidade reduzida");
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
            if (!elevadorEstaLigado  || !elevadorEmMovimento) {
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
    ApagarLedsEmergencia()
    elevadorEstaLigado = false
    elevadorEmMovimento = false
    console.log("desligou por emergencia", elevadorEstaLigado);
}

const MudarVelocidade = (e) => {
    velocidade_elevador = +e.value
    console.log("velocidade do elevador", e.value);

}

const MudarModo = (e) => {
    modo_elevador = e.value
    console.log("modo do elevador", e.value);

}

selecionarVelocidade.addEventListener("change", (e) => {
    MudarVelocidade(e.target)
})

selecionarModo.addEventListener("change", (e) => {
    MudarModo(e.target)
})

btnLigar.addEventListener("click", () => {
    LigarDesligarElevador("ligar")
})

btnDesligar.addEventListener("click", () => {
    LigarDesligarElevador("desligar")
})

btnEmergencia.addEventListener("click", () => {
    ChamarEmergencia()
})

btnControle.addEventListener("click", () => {
    console.log(modo_elevador);
    
    if (modo_elevador === "click") {
        MoverControle()
    }
})

btnControle.addEventListener("mousedown", () => {
    console.log("mousedown",modo_elevador);
    if (modo_elevador === "segurar") {
        MoverControle()
    }
})

btnControle.addEventListener("mouseup", () => {
    console.log("mouseup",modo_elevador);
    if (modo_elevador === "segurar") {
        elevadorEmMovimento = false
    }
})

btnControle.addEventListener('touchstart', (e) => {
    if (modo_elevador === "segurar") {
        e.preventDefault();
        console.log("touchstart",modo_elevador);
        MoverControle();
    }
}, { passive: false });

btnControle.addEventListener('touchend', (e) => {
    if (modo_elevador === "segurar") {
        e.preventDefault();
        console.log("touchend",modo_elevador);
        elevadorEmMovimento = false
    }
}, { passive: false });