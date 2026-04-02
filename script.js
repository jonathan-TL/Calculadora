//creando una calculadora con js

let pantalla = document.getElementById("pantalla");
let primerNumero = "";
let operacionActual = "";
let segundoNumero = "";
let esperandoSegundoNumero = false;

//funcion para agregar numeros

function agregarNumero(numero) {
    if (esperandoSegundoNumero) {
        pantalla.value = numero;
        esperandoSegundoNumero = false;
    } else {
        if (esperandoSegundoNumero) {
            pantalla.value = numero;
            esperandoSegundoNumero = false;
        } else {
            if (pantalla.value === "0") {
                pantalla.value = numero;
            } else {
                pantalla.value += numero;
            }
        }
    }
}

// funcion para agregar punto decimal

function agregarPunto() {
    if (!pantalla.value.includes(".")) {
        pantalla.value += ".";
    }
}

// Función para establecer la operación
function setOperacion(operacion) {
        if (primerNumero === '') {
                primerNumero = pantalla.value;
                operacionActual = operacion;
                esperandoSegundoNumero = true;
        } else if (!esperandoSegundoNumero) {
            // Si ya hay una operación pendiente, calcular primero
            calcular();
            primerNumero = pantalla.value;
            operacionActual = operacion;
            esperandoSegundoNumero = true;
    }
}

// Función para calcular el resultado
function calcular() {
    if (primerNumero !== '' && operacionActual !== '') {
        let num1 = parseFloat(primerNumero);
        let num2 = parseFloat(pantalla.value);
        let resultado;
                
        switch(operacionActual) {
            case '+':
                resultado = num1 + num2;
                break;
            case '-':
                resultado = num1 - num2;
                break;
            case '*':
                resultado = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    alert("Error: No se puede dividir entre cero");
                    limpiar();
                    return;
                }
                resultado = num1 / num2;
                break;
                default:
                return;
        }
                
        // Mostrar resultado
        pantalla.value = resultado;
        primerNumero = '';
        operacionActual = '';
        esperandoSegundoNumero = false;
    }
}

// Función para limpiar todo
function limpiar() {
    pantalla.value = '0';
    primerNumero = '';
    operacionActual = '';
    segundoNumero = '';
    esperandoSegundoNumero = false;
}