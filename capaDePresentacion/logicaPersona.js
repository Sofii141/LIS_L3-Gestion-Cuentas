const formPersona = document.getElementById("formPersona");
const personaSelect = document.getElementById("personaSelect");

formPersona.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const empresaId = document.getElementById("empresaSelect").value;

    if (!empresaId) {
        alert("Por favor, seleccione una empresa.");
        return;
    }

    try {
        const persona = gestionarPersonas.registrarPersona(nombre, apellido, empresaId);

        // Actualizar el select de personas en el formulario de cuenta
        const option = document.createElement("option");
        option.value = persona.id;
        option.textContent = `${persona.nombre} ${persona.apellido}`;
        personaSelect.appendChild(option);
        
        formPersona.reset();

    } catch (error) {
        alert(error.message);
    }
});