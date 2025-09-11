/**
 * Contiene la lógica de negocio para la gestión de cuentas.
*/
class GestionarCuentas {
    constructor(repo, gestionarPersonasService) {
        this.repo = repo;
        this.gestionarPersonas = gestionarPersonasService;
    }
    
    /** Registra una nueva cuenta y la asocia a una persona existente. */
    registrarCuenta(numeroCuenta, saldo, tipo, personaId) {
        const persona = this.gestionarPersonas.buscarPersona(personaId);
        if (!persona) {
            throw new Error("Persona no encontrada");
        }
        const cuenta = new Cuenta(numeroCuenta, saldo, tipo, persona);
        this.repo.agregar(cuenta);
        return cuenta;
    }

    /** Devuelve una lista de todas las cuentas. */
    listarCuentas() {
        return this.repo.obtenerTodas();
    }
}

// Instancia única del servicio de cuentas.
const gestionarCuentas = new GestionarCuentas(cuentaRepo, gestionarPersonas);