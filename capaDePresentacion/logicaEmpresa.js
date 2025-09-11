//  FORMULARIO DE EMPRESAS ---
const formEmpresa = document.getElementById("formEmpresa");
const empresaSelect = document.getElementById("empresaSelect");


// Evento que se dispara al enviar el formulario de empresa.
formEmpresa.addEventListener("submit", (e) => {
    e.preventDefault();

    // Captura de datos del formulario.
    const nit = document.getElementById("nit").value;
    const nombre = document.getElementById("nombreEmpresa").value;
    const direccion = document.getElementById("direccion").value;

    try {
        // Llama al servicio para registrar la empresa.
        const empresa = gestionarEmpresas.registrarEmpresa(nit, nombre, direccion);

        // Actualizar el select de empresas en el formulario de personas
        const option = document.createElement("option");
        option.value = empresa.nit;
        option.textContent = empresa.nombre;
        empresaSelect.appendChild(option);

        alert(`Empresa "${empresa.nombre}" registrada con éxito.`);
        formEmpresa.reset();
    } catch (error) {
        alert(error.message);
    }
});