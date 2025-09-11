/**
 * Gestiona el almacenamiento en memoria de las entidades Empresa.
 */
class EmpresaRepository {
    constructor() {
        this.empresas = [];
    }

    /** Agrega una nueva empresa a la lista. */
    agregar(empresa) {
        this.empresas.push(empresa);
    }

    /** Devuelve todas las empresas registradas. */
    obtenerTodas() {
        return this.empresas;
    }

    /** Busca una empresa por su NIT. */
    buscarPorNit(nit) {
        return this.empresas.find(e => e.nit === nit);
    }
}

// Instancia única del repositorio de empresas.
const empresaRepo = new EmpresaRepository();