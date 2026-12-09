const formCallback2 = document.getElementById("formCallback2")
const inputTarea = document.getElementById("tarea")
const selectPrioridad = document.getElementById("prioridad")
const resultadoCallback2 = document.getElementById("resultadoCallback2")

// Procesa la tarea (simula una espera) y luego ejecuta el callback
const procesarTarea = (tarea, prioridad, callback) => {
    setTimeout(() => {
        const tiempo = prioridad === "alta" ? "de inmediato" : "en la cola normal"
        callback(`Tarea "${tarea}" con prioridad ${prioridad.toUpperCase()} se atiende ${tiempo}.`)
    }, 1000)
}

formCallback2.addEventListener("submit", (event) => {
    event.preventDefault()

    const tarea = inputTarea.value.trim()

    if (!tarea) {
        resultadoCallback2.innerHTML = `<span style='color: red'>Escribe el nombre de la tarea.</span>`
        return
    }

    resultadoCallback2.innerHTML = `<span style='color: gray'>Procesando tarea...</span>`

    procesarTarea(tarea, selectPrioridad.value, (mensaje) => {
        const color = selectPrioridad.value === "alta" ? "red" : "green"
        resultadoCallback2.innerHTML = `<span style='color: ${color}'>${mensaje}</span>`
        formCallback2.reset()
    })
})
