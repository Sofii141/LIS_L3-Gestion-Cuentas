const formEmpresa = document.getElementById("formEmpresa");
const empresaSelect = document.getElementById("empresaSelect");

formEmpresa.addEventListener("submit", (e) => {
    e.preventDefault();

    const nit = document.getElementById("nit").value;
    const nombre = document.getElementById("nombreEmpresa").value;
    const direccion = document.getElementById("direccion").value;

    try {
        const empresa = gestionarEmpresas.registrarEmpresa(nit, nombre, direccion);

        // Actualizar el select de empresas en el formulario de persona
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