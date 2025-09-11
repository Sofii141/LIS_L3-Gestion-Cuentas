/**
 * Contiene la lógica de negocio para la gestión de empresas.
 */
class GestionarEmpresas {
    constructor(repo) {
        this.repo = repo;
    }

    /** Registra una nueva empresa validando que el NIT no exista. */
    registrarEmpresa(nit, nombre, direccion) {
        if (this.repo.buscarPorNit(nit)) {
            throw new Error("Ya existe una empresa con ese NIT.");
        }
        const nuevaEmpresa = new Empresa(nit, nombre, direccion);
        this.repo.agregar(nuevaEmpresa);
        return nuevaEmpresa;
    }

     /** Busca una empresa por su NIT o lanza un error si no la encuentra. */
    buscarEmpresaPorNit(nit) {
        const empresa = this.repo.buscarPorNit(nit);
        if (!empresa) {
            throw new Error("Empresa no encontrada.");
        }
        return empresa;
    }
}

// Instancia única del servicio de empresas.
const gestionarEmpresas = new GestionarEmpresas(empresaRepo);