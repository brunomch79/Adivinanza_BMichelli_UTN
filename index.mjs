import {input} from "./utils.mjs"

const letras = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"]
const letraSecreta = letras[Math.floor(Math.random() * letras.length)]

let intentos = 0
const maxIntentos = 15
let adivinado = false

console.log("A ver si adivinas master")
console.log("Tenes hasta 15 intentos\n")

while (intentos < maxIntentos && !adivinado) {
    const respuesta = await input(`Intento ${intentos + 1}: `)

    if (respuesta.length !== 1 || !letras.includes(respuesta)) {
        console.log("Ingresa una letra valida\n")
        continue
    }

    if (respuesta === letraSecreta) {
        adivinado = true
        break
    }

    intentos++
}

let puntaje = 0

if (adivinado) {
    puntaje = Math.round(((maxIntentos - intentos) / maxIntentos) * 100)
    console.log(`\n¡Adivinaste la letra secreta '${letraSecreta}'!`)
    console.log(`Intentos usados: ${intentos + 1}`)
    console.log(`Puntaje: ${puntaje}`)
} else {
    console.log(`\nNo adivinaste. La letra era '${letraSecreta}'`)
}

console.log("\nResultado:")

if (puntaje >= 80) {
    console.log("Adivinador Nato")
} else if (puntaje >= 60) {
    console.log("Adivinador Experto")
} else if (puntaje >= 40) {
    console.log("Adivinador Novato")
} else if (puntaje >= 1) {
    console.log("Adivinador Amateur")
} else {
    console.log("No adivinador")
}
