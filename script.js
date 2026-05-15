function comenzarJuego(){

let nombre=document.getElementById("nombre").value;


localStorage.setItem("jugador",nombre);


window.location="nivel1.html";

}
function verificar(){

let respuesta=document
.getElementById("respuesta")
.value;

respuesta=respuesta.toLowerCase();

if(respuesta=="teclado"){

document
.getElementById("mensaje")
.innerHTML="Correcto";

document
.getElementById("llave")
.style.display="block";

}
else{

document
.getElementById("mensaje")
.innerHTML=
"Incorrecto. Intentá otra vez";

}

}


function pasarNivel(){

window.location=
"nivel2.html";

}


function verificarCodigo(){

let codigo=
document.getElementById("codigo").value;

if(codigo=="2451"){

document
.getElementById("mensaje2")
.innerHTML="Código correcto";

document
.getElementById("puerta")
.style.display="block";

}

else{

document
.getElementById("mensaje2")
.innerHTML=
"Código incorrecto";

}

}


function correcta3(){

document
.getElementById("mensaje3")
.innerHTML=
"Correcto";

document
.getElementById("continuar")
.style.display=
"block";

}

function incorrecta3(){

document
.getElementById("mensaje3")
.innerHTML=
"Incorrecto";

}

function irNivel4(){

window.location=
"nivel4.html";

}


function correcto(){

document
.getElementById("resultado")
.innerHTML=
"Respuesta correcta";

document
.getElementById("final")
.style.display=
"block";

}


function incorrecto(){

document
.getElementById("resultado")
.innerHTML=
"Respuesta incorrecta";

}


function ganaste(){

window.location=
"final.html";

}