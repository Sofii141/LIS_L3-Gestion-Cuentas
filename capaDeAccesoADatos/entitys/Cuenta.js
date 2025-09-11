/**
 * Representa una Cuenta bancaria asociada a una Persona.
 */
class Cuenta {
    constructor(numeroCuenta, saldo, tipo, persona) {
        this.numeroCuenta = numeroCuenta;
        this.saldo = saldo;
        this.tipo = tipo;
        this.persona = persona;
    }
}