/**
 * Gestiona el almacenamiento en memoria de las entidades Persona.
 */
class PersonaRepository {
    constructor() {
        this.personas = [];
    }

    /** Agrega una nueva persona a la lista. */
    agregar(persona) {
        this.personas.push(persona);
    }

    /** Devuelve todas las personas registradas. */
    obtenerTodas() {
        return this.personas;
    }

    /** Busca una persona por su ID. */
    buscarPorId(id) {
        return this.personas.find(p => p.id === id);
    }

    /** Genera un ID autoincremental para una nueva persona. */
    siguienteId() {
        return this.personas.length + 1;
    }
}

// Instancia única del repositorio de personas.
const personaRepo = new PersonaRepository();