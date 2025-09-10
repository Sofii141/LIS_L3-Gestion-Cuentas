class GestionarEmpresas {
    constructor(repo) {
        this.repo = repo;
    }

    registrarEmpresa(nit, nombre, direccion) {
        if (this.repo.buscarPorNit(nit)) {
            throw new Error("Ya existe una empresa con ese NIT.");
        }
        const nuevaEmpresa = new Empresa(nit, nombre, direccion);
        this.repo.agregar(nuevaEmpresa);
        return nuevaEmpresa;
    }

    buscarEmpresaPorNit(nit) {
        const empresa = this.repo.buscarPorNit(nit);
        if (!empresa) {
            throw new Error("Empresa no encontrada.");
        }
        return empresa;
    }
}

const gestionarEmpresas = new GestionarEmpresas(empresaRepo);