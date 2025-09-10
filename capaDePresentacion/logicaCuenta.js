const formCuenta = document.getElementById("formCuenta");
const tablaCuentas = document.getElementById("tablaCuentas");

formCuenta.addEventListener("submit", (e) => {
    e.preventDefault();

    const numeroCuenta = document.getElementById("numeroCuenta").value;
    const saldo = parseFloat(document.getElementById("saldo").value);
    const tipo = document.getElementById("tipo").value;
    const personaId = parseInt(document.getElementById("personaSelect").value);

    if (!personaId) {
        alert("Por favor, seleccione una persona.");
        return;
    }

    try {
        const cuenta = gestionarCuentas.registrarCuenta(numeroCuenta, saldo, tipo, personaId);

        // Mostrar en tabla
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${cuenta.numeroCuenta}</td>
            <td>$${cuenta.saldo.toFixed(2)}</td>
            <td>${cuenta.tipo}</td>
            <td>${cuenta.persona.nombre} ${cuenta.persona.apellido}</td>
            <td>${cuenta.persona.empresa.nombre}</td>
        `;
        tablaCuentas.appendChild(fila);

        actualizarEstadisticas();
        formCuenta.reset();
    } catch (error) {
        alert(error.message);
    }
});

function actualizarEstadisticas() {
    const stats = gestionarEstadisticas.calcularEstadisticas();
    
    document.getElementById("totalCuentas").textContent = stats.totalCuentas;
    document.getElementById("totalAhorros").textContent = stats.cantidadAhorros;
    document.getElementById("totalCorriente").textContent = stats.cantidadCorriente;
    document.getElementById("saldoAhorros").textContent = `$${stats.valorTotalAhorros.toFixed(2)}`;
    document.getElementById("saldoCorriente").textContent = `$${stats.valorTotalCorriente.toFixed(2)}`;
    document.getElementById("saldoPromedio").textContent = `$${stats.valorPromedio.toFixed(2)}`;
}