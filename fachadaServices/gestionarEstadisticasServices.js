class GestionarEstadisticas {
    constructor(cuentaRepo) {
        this.cuentaRepo = cuentaRepo;
    }

    calcularEstadisticas() {
        const cuentas = this.cuentaRepo.obtenerTodas();
        const totalCuentas = cuentas.length;

        if (totalCuentas === 0) {
            return {
                totalCuentas: 0,
                cantidadAhorros: 0,
                cantidadCorriente: 0,
                valorTotalAhorros: 0,
                valorTotalCorriente: 0,
                valorPromedio: 0
            };
        }

        const cuentasAhorros = cuentas.filter(c => c.tipo === 'Ahorros');
        const cuentasCorriente = cuentas.filter(c => c.tipo === 'Corriente');

        const valorTotalAhorros = cuentasAhorros.reduce((sum, cuenta) => sum + cuenta.saldo, 0);
        const valorTotalCorriente = cuentasCorriente.reduce((sum, cuenta) => sum + cuenta.saldo, 0);
        const valorTotalGeneral = valorTotalAhorros + valorTotalCorriente;

        return {
            totalCuentas: totalCuentas,
            cantidadAhorros: cuentasAhorros.length,
            cantidadCorriente: cuentasCorriente.length,
            valorTotalAhorros: valorTotalAhorros,
            valorTotalCorriente: valorTotalCorriente,
            valorPromedio: valorTotalGeneral / totalCuentas
        };
    }
}

const gestionarEstadisticas = new GestionarEstadisticas(cuentaRepo);