/**
 * Gestiona el almacenamiento en memoria de las entidades Cuenta.
 */
class CuentaRepository {
    constructor() {
        this.cuentas = [];
    }

    /** Agrega una nueva cuenta a la lista. */
    agregar(cuenta) {
        this.cuentas.push(cuenta);
    }

    /** Devuelve todas las cuentas registradas. */
    obtenerTodas() {
        return this.cuentas;
    }
}

// Instancia única del repositorio de cuentas.
const cuentaRepo = new CuentaRepository();