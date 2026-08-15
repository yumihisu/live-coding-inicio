// Vamos a construir la interactividad paso a paso durante la clase.
console.log("Introducción a Javascript");

console.log("Segundo mensaje");

const botonMostrarSaludo = document.querySelector("#boton-saludo");
const mensajeBienvenida = document.querySelector("#mensaje")
const miNombre = "Melania";
const temaOscuro = document.querySelector("#boton-tema");

console.log(botonMostrarSaludo);

//Eventos

botonMostrarSaludo.addEventListener("click",function(){

    console.log("Hiciste click!");
    mensajeBienvenida.textContent = "Hola " + miNombre;

});

temaOscuro.addEventListener("click",function(){
    (document.body.classList.toggle("tema-oscuro"));
});
