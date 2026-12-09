const form1 = document.getElementById("form1")
const inputNombre = document.getElementById("nombre")
const errorNombre = document.getElementById("errorNombre")

// Promesa que valida el nombre despues de 1 segundo
const validarNombre = (nombre) => {
    return new Promise((resolver, reject) => {
        setTimeout(() => {
            const limpio = nombre.trim()

            if (!limpio) {
                reject("El nombre es obligatorio.")
                return
            }
            if (limpio.length < 3) {
                reject("El nombre debe tener al menos 3 caracteres.")
                return
            }
            resolver(`Nombre valido: ${limpio}`)
        }, 1000)
    })
}

form1.addEventListener("submit", (event) => {
    event.preventDefault()

    errorNombre.textContent = "Validando..."
    errorNombre.style.color = "gray"

    validarNombre(inputNombre.value)
    .then((respuesta) => {
        errorNombre.textContent = respuesta
        errorNombre.style.color = "green"
        form1.reset()
    })
    .catch((error) => {
        errorNombre.textContent = error
        errorNombre.style.color = "red"
    })
})
