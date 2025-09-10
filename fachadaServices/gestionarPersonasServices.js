class GestionarPersonas {
    constructor(repo, gestionarEmpresasService) {
        this.repo = repo;
        this.gestionarEmpresas = gestionarEmpresasService;
    }

    registrarPersona(nombre, apellido, empresaId) {
        const empresa = this.gestionarEmpresas.buscarEmpresaPorNit(empresaId);
        const id = this.repo.siguienteId();
        const persona = new Persona(id, nombre, apellido, empresa); // Se pasa el objeto empresa
        this.repo.agregar(persona);
        return persona;
    }

    listarPersonas() {
        return this.repo.obtenerTodas();
    }

    buscarPersona(id) {
        return this.repo.buscarPorId(id);
    }
}

const gestionarPersonas = new GestionarPersonas(personaRepo, gestionarEmpresas);