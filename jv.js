// ====== VARIABLES ======
let nombre = "Juan";         // variable que puede cambiar
const edad = 25;             // constante (no cambia)
var ciudad = "Bogotá";       // forma antigua de declarar

// ====== FUNCIONES ======
// Función normal
function mostrarSaludo() {
  document.getElementById("parrafo").innerText =
    "Hola " + nombre + ", tienes " + edad + " años y vives en " + ciudad;
}

// Función con parámetros y return
function sumar(a, b) {
  return a + b;
}

// Usamos la función al hacer clic en el botón
function sumarNumeros() {
  let resultado = sumar(5, 7);
  document.getElementById("parrafo").innerText = "La suma de 5 + 7 es: " + resultado;
}

// ====== CLASES ======
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse() {
    return "Hola, soy " + this.nombre + " y tengo " + this.edad + " años.";
  }
}

function crearPersona() {
  let persona1 = new Persona("María", 30);
  document.getElementById("parrafo").innerText = persona1.presentarse();
}

// ====== OBJETOS ======
let carro = {
  marca: "Toyota",
  modelo: "Corolla",
  encender: function () {
    return "El carro " + this.marca + " " + this.modelo + " está encendido.";
  },
};

// Mostramos el objeto en consola
console.log(carro.encender());


// ====== ARREGLOS ======

let personas = {
    nombre: "Ana",
    apellido: "García",
    edad: 28,
    jobs: []
};
console.log(personas.nombre, personas.apellido, personas.edad);
personas.nombre = "María";
console.log(personas.nombre, personas.apellido, personas.edad);
