

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
  return;

}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if(numeroSecreto === numeroDeUsuario){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos ===1) ? 'intento!' : 'intentos!'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        //el usuario no acertó
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número secreto es menor');

        }else{
            asignarTextoElemento('p', 'El número secreto es mayor');

        }
        intentos++;
        limpiarCaja();
    }


    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
    
}
function condicionesIniciales() {
 asignarTextoElemento('h1', 'Juego del número secreto!');
 asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);   
 numeroSecreto = generarNumeroSecreto();
 intentos = 1;

}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(listaNumerosSorteados);

    //si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');

    }else{


    // si el numero generado esta incluido en la lista

   if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto(); 
   }else{
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
   }
       
  }
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //indicar mensaje inicial
    condicionesIniciales();
    //deshabilitar el boton de juego nuevo
    document.querySelector('#reiniciar').setAttribute('disabled','true');


    
}
condicionesIniciales();

