const form = document.querySelector("form")
const inputNombre = document.querySelector(".inputForm")
const errorNombre = document.getElementById("errorNombre")

// Funcion flecha que valida el nombre y devuelve un mensaje de error (o "" si es valido)
const validarNombre = (nombre) => {
    const limpio = nombre.trim()
    if (!limpio) return "El nombre es obligatorio."
    if (limpio.length < 3) return "El nombre debe tener al menos 3 caracteres."
    return ""
}

form.addEventListener("submit", (event) => {
    event.preventDefault()

    const error = validarNombre(inputNombre.value)

    if (error) {
        errorNombre.textContent = error
        errorNombre.style.color = "red"
    } else {
        errorNombre.textContent = `Bienvenido, ${inputNombre.value.trim()}!`
        errorNombre.style.color = "green"
        form.reset()
    }
})
