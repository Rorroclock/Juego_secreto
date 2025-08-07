let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemeto(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto)
    if (numeroDeUsuario===numeroSecreto){
        asignarTextoElemeto('p',`Acertaste el número en ${intentos} ${(intentos == 1 ) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        //el usuario no acerto
        if (numeroDeUsuario>numeroSecreto){
            asignarTextoElemeto('p','El número secreto es menor')
        } else{
            asignarTextoElemeto('p', 'el número secreto es mayor')
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(listaNumerosSorteados)
    // si ya sorteamos todos los numeor

    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemeto('p','Ya se sortearon todos los números posibles');

    }else{

        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemeto('h1','Juego del número Secreto');
    asignarTextoElemeto('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja()
    //indicar mensaje de intervalos de numeros
    //generar numero aleatorio
    // inicializar numero de intentos
    condicionesIniciales();
    //deshabilitar el boton del nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true)

}

condicionesIniciales();