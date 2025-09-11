// FORMULARIO DE PERSONAS 

const formPersona = document.getElementById("formPersona");
const personaSelect = document.getElementById("personaSelect");

// Evento que se dispara al enviar el formulario de persona.
formPersona.addEventListener("submit", (e) => {
    e.preventDefault();

    // Captura de datos del formulario.
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const empresaId = document.getElementById("empresaSelect").value;

    if (!empresaId) {
        alert("Por favor, seleccione una empresa.");
        return;
    }

    try {
        // Llama al servicio para registrar la persona.
        const persona = gestionarPersonas.registrarPersona(nombre, apellido, empresaId);

        // Actualizar el select de personas en el formulario de cuentas
        const option = document.createElement("option");
        option.value = persona.id;
        option.textContent = `${persona.nombre} ${persona.apellido}`;
        personaSelect.appendChild(option);
        
        formPersona.reset();

    } catch (error) {
        alert(error.message);
    }
});