const formCallback = document.getElementById("formCallback")
const inputPrecio = document.getElementById("precio")
const inputDescuento = document.getElementById("descuento")
const resultadoCallback = document.getElementById("resultadoCallback")

// Calcula el subtotal y, cuando termina, ejecuta el callback con el resultado
const calcularSubtotal = (precio, descuento, callback) => {
    const valorDescuento = precio * (descuento / 100)
    const subtotal = precio - valorDescuento
    callback(subtotal, valorDescuento)
}

formCallback.addEventListener("submit", (event) => {
    event.preventDefault()

    const precio = Number(inputPrecio.value)
    const descuento = Number(inputDescuento.value)

    if (!precio || precio <= 0) {
        resultadoCallback.innerHTML = `<span style='color: red'>Ingresa un precio valido.</span>`
        return
    }
    if (descuento < 0 || descuento > 100) {
        resultadoCallback.innerHTML = `<span style='color: red'>El descuento debe estar entre 0 y 100.</span>`
        return
    }

    calcularSubtotal(precio, descuento, (subtotal, valorDescuento) => {
        resultadoCallback.innerHTML = `<span style='color: green'>
            Precio: $${precio} | Descuento: $${valorDescuento} | <strong>Subtotal: $${subtotal}</strong>
        </span>`
    })
})
