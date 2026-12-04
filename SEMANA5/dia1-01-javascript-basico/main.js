console.log("Hola javascript desde main.js");
// comentario de una linea 
/*comentarios
de
multiples
lineas*/
//algortmo

//¿como llegar a mi casa?
// 1. timar el bus
// 2. pagar mi pasaje
// 3. elijo mi asiento
// 4. espero llegar a mi direccion
// 5. me bajo del bus
// 6. no dirijo a mi casa

//¿como preparar ceviche?
// 1. comprar pescado y limones
// 2. limpiar el pescado
// 3. cortar el pescado en trozos
// 4. exprimir los limones
// 5. cortar la cebolla en tiras
// 6. mezclar el pescado con el jugo de limon
// 7. agregar sal y pimienta al gusto
// 8. mezclar todo y dejar reposar por 10 minutos


// variables
// sirve para guardar valores (numeros, nombres, estado, civil, fechas, etc)
// crear una variable con let y const

const nombre = "luis";
const apellido = "huanca";
const edad = 23;

// edad = 24; // error porque edad es const

let puntos = 0;
console.log(puntos);

puntos = 10;
console.log(puntos);

puntos = puntos + 5;
console.log(puntos);
// regla: simpre usa en const al principio y luego let cuando se requiera cambiar el valor de la variable

// variables sin valores

let contenido
console.log(contenido); // undefined

// como nombrasrlas: buenos nombres

//reglas 
//1 . simpre enpiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90
// 2. No deben contener espacio ni guiones
// const precio total = 222 // ❌
// const precio-total = 222 // ❌
// 3. No debemos usar palabras resevadas
// const let = 999 // ❌
// const const = 999 // ❌
// const class = 999 // ❌
// const void = '0aa'
// 4. Sí distingue mayúsculas y minúsculas
const miedad = 90;
const Miedad = 80;

// TIP: Por convención, los nombres de variables se escriben en camelCase (la primera palabra va en minúscula y las demás empeizan con máyuscula) Ejemplo: precioConDescuento o nombreCompleto

// CONSEJO: Eviten poner nombres muy cortos que no expliquen para que sirve la variable
const x = 3.1415  // PI
const p = 34.78   // precioUnitario



//const producto = "Bicicleta";
//const precio = 500;
//let stock = 10;
//stock = stock - 3;

//console.log(producto);
//console.log(precio);
//console.log(stock);

//tipos de datos 
//tipos de datos  primitivos
// number de numeros 
// ejemplos :123. 34.59; -g7

console.log(20)
console.log(typeof 20)
console.log(123)
console.log(typeof 123)
console.log(34.59)
console.log(typeof 34.59)
console.log(-67)
console.log(typeof -67)
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER) 

// 2 string de cadenas de texto

console.log("luis")
console.log(typeof "luis")
console.log("luis")
console.log(typeof "luis")
console.log('luis')
console.log(typeof 'luis')

// 3. boolean de verdadero o falso
console.log(true)
console.log(typeof true)
console.log(false)
console.log(typeof false)

// 4. undefined de indefinido no tiene valor  y lo difine el motor de js
let z // stoy declarando la variable z pero no le estoy asignando ningun valor
console.log(z)

//5. null intencionalmente esta vacio

let miVariable = null
console.log(miVariable)

// 6. bigint de numeros enteros muy grandes
const numeroGrande = 123456789012345670n;
console.log(numeroGrande)

// 7. symbol de identificadores unicos
const id = Symbol("id");
const otroid = Symbol("id");
console.log(id === otroid) // false

// cambiar el tipo de dato de una variable
const cantidad = "3";
const preciounitario = 20;

console.log(cantidad + preciounitario) // 60
console.log(cantidad + preciounitario) // 320
console.log(Number(cantidad) + Number(preciounitario))
console.log(Number(333))
console.log(typeof Number(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - not a number

//operaciones matematicas

console.log(10 + 5)
console.log(10 - 5)
console.log(10 * 5)
console.log(10 / 5)
console.log(10 % 3) // residuo
console.log(10 ** 2) // exponente
console.log(2 ** 4) // exponente
console.log(Math.pow(2, 4)) // exponente

// ejercicio

let a = 10;
let b = 5;
 
let resultado = a % b;

console.log(resultado);

// Comprar : === y no ==

//Para saber si dos valores son iguales y del mismo tipo de dato se usa ===

// === (igualdad estricta) compara el valor y el tipo de dato
// == (igualdad) compara solo el valor y no el tipo de dato

console.log(5 === 5) // true
console.log(5 === "5") // false

console.log(5 == 5) // true
console.log(5 == "5") // true

const cadena = "jose";
console.log(cadena === "jose") // true

//ejerscio

const nota1 = "14";
const nota2 = "17";

console.log((Number(nota1) + Number(nota2)) / 2)

// ejesicio



// consiciones if else

 let numero = 4

 if (true) {
    console.log("se cumple la condicion")
 }

 if (numero % 2 === 0) {  // si es verdadero la condicon se aplica se ejecuta el bloqueo entre las llaves 
    console.log("es par")
 }

 let nota = 11

 if (nota >= 11) {
    console.log("aprobado")
 }  else {
    console.log("desaprobado")
 }

 let hero = 'Spiderman'

if (hero === 'Batman') {
  console.log('Hola soy Bruce')
} else if (hero === 'Spiderman') {
  console.log('Hola soy Peter')
} else if (hero === 'Ironman') {
  console.log('Hola soy Tony')
} else {
  console.log('No soy un heroe 🤪')
}

// TODO: Investiguen la estructura switch (mdn)

// ESTRUCTURAS REPETITIVAS (for, while, do while)

// for (Sirve para repetir una o varias instrucciones)

// Ejercicio: imprimir en consola los números del 0 al 9

// console.log(0)
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)
// console.log(7)
// console.log(8)
// console.log(9)

console.log('FOR')

for (let i = 0; i < 10; i++) { // i++ <> i = i + 1
  console.log(i)
}

// while

console.log('WHILE')

let j = 0

while (j < 10) {
  console.log(j)

  j++
}

// do while

// TODO: investiguen la diferencia con while

// EJERCICIOS

// 1. Dado un número, mostrar "par y mayor a 10", "par y menor o igual a 10", "Impar"

// 2. Dado un número entero, escribe un programa que:
// - Muestre "fizzbuzz" si el número es divisible entre 3 y 5.
// - Muestre "fizz" si el número es divisible solo entre 3.
// - Muestre "buzz" si el número es divisible solo entre 5.
// - En cualquier otro caso, debe mostrar el mismo número.

// 10. Funciones
    
console.log('FUNCIONES------')
// 10. una función es un bloque de código que se puede reutilizar y ejecutar cuando sea necesario. Se define con la palabra clave `function`, seguida del nombre de la función, paréntesis y llaves.

// entrada > logica > salida con el resultado

function saludar() {
   // logica de la funcion
  console.log(`Hola a las funciones`)
}

console.log('hola')

saludar() // invocando la funcion
saludar() // invocando la funcion
saludar() // invocando la funcion 

// funciones con parametros

function saludarConNombre(nombre) {
  console.log(`Hola ` + nombre)
}

saludarConNombre('Luis')
saludarConNombre()

// funciones con parametros y retorno de valor

function sumar(a, b) {
  //return a + b   // devuelve el resultado de la suma de a y b
  const suma = a + b

  return suma
}

console.log(sumar(2, 3)) // 5

function esPar(numero) {
  if (numero % 2 === 0) {
    return numero % 2 === 0     
  }
}

  console.log(esPar(4))
  console.log(esPar(7))

   //ejercicios
// 1. Crear una función que reciba un número y devuelva el doble de ese número por consola
function doble(numero) {
  return numero * 2
}

console.log(doble(8))
console.log(doble(389))

// 2. Crear una función que reciba dos números y devuelva el mayor por consola

function encontrarElMayor(numero1, numero2) {
  if (numero1 > numero2) {
    return numero1
  } else if (numero2 > numero1) {
    return numero2
  } else {
    return "Los números son iguales"
  }
}

console.log(encontrarElMayor(10, 20)) //20
console.log(encontrarElMayor(78, 8))
console.log(encontrarElMayor(66 > 66))
// 3. Reutilizar el ejercicio de fizzBuzz usando funciones de tal forma que puedan llamarlo de la siguiente manera. Ej. fizzBuzz(15) -> fizzbuzz

// metodos de cadenas de texto

// Propiedad .length

console.log("Hola".length) // 4

// Acceder a caracteres, cada letra tiene una posición (empieza con 0)

let miNombre = 'Victor'

console.log(miNombre)
console.log(miNombre[0])
console.log(miNombre[1])
console.log(miNombre[2])

// Métodos importantes de las cadenas de texto

console.log(miNombre.toLowerCase())
console.log(miNombre.toUpperCase())
console.log(miNombre.includes('to')) // true
console.log(miNombre.includes('hola')) // false

// TODO: EJERCICIOS

// 1. Dado un string, crear una función llamada evaluarTexto que devuelva: "Largo" si tiene más de 10 caracteres y "Corto" si tiene 10 o menos.

function evaluarTexto(texto) {
  if (texto.length > 10) {
    return "Largo"
  } else {
    return "Corto"
  }
}

console.log(evaluarTexto("Hola mundo")) // Corto
console.log(evaluarTexto("Jvascript me gusta mucho")) // Largo

// 2. Dado un string, crear una función llamada invertirTexto que devuelve el texto invertido. Ej. hola -> aloh

function invertirTextoV1(texto) {
  return texto.split("").reverse().join("")
}

function invertirTextoV2(texto) {
  let textoInvertido = ""

  for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido = textoInvertido + texto[i]
  }

  return textoInvertido
}

console.log(invertirTextoV2('hola')) // aloh
console.log(invertirTextoV2('rodrigo')) // ogirdor