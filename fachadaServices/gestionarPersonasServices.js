/**
 * Contiene la lógica de negocio para la gestión de personas.
 */
class GestionarPersonas {
    constructor(repo, gestionarEmpresasService) {
        this.repo = repo;
        this.gestionarEmpresas = gestionarEmpresasService;
    }

    /** Registra una nueva persona y la asocia a una empresa existente. */
    registrarPersona(nombre, apellido, empresaId) {
        const empresa = this.gestionarEmpresas.buscarEmpresaPorNit(empresaId);
        const id = this.repo.siguienteId();
        const persona = new Persona(id, nombre, apellido, empresa);
        return persona;
    }

    /** Devuelve una lista de todas las personas. */
    listarPersonas() {
        return this.repo.obtenerTodas();
    }

    /** Busca una persona por su ID. */
    buscarPersona(id) {
        return this.repo.buscarPorId(id);
    }
}

// Instancia única del servicio de personas.
const gestionarPersonas = new GestionarPersonas(personaRepo, gestionarEmpresas);