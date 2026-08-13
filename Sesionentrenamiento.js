class SesionEntrenamiento {
    constructor(id, fechaInicio, fechaFin) {
        this.id = id;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estado = "Agendada";
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getFechaInicio() {
        return this.fechaInicio;
    }

    setFechaInicio(fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    getFechaFin() {
        return this.fechaFin;
    }

    setFechaFin(fechaFin) {
        this.fechaFin = fechaFin;
    }

    agendar() {
        this.estado = "Agendada";
        console.log("Sesión agendada correctamente.");
    }

    cancelar() {
        this.estado = "Cancelada";
        console.log("Sesión cancelada.");
    }

    cerrar() {
        this.estado = "Cerrada";
        console.log("Sesión cerrada.");
    }

    calcularHoras() {
        const inicio = new Date(this.fechaInicio);
        const fin = new Date(this.fechaFin);

        const diferencia = fin - inicio;

        return diferencia / (1000 * 60 * 60);
    }

    asignarExperiencia() {
        const horas = this.calcularHoras();
        const experiencia = horas * 10;

        console.log(`Experiencia asignada: ${experiencia} puntos.`);
        return experiencia;
    }
}

module.exports = SesionEntrenamiento;