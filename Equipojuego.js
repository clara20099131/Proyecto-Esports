class EquipoJuego {
    constructor(id, nombre, horasAcumuladas, nivel) {
        this.id = id;
        this.nombre = nombre;
        this.horasAcumuladas = horasAcumuladas;
        this.nivel = nivel;
        this.jugadores = [];
        this.logros = [];
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getNombre() {
        return this.nombre;
    }

    setNombre(nombre) {
        this.nombre = nombre;
    }

    getHorasAcumuladas() {
        return this.horasAcumuladas;
    }

    setHorasAcumuladas(horasAcumuladas) {
        this.horasAcumuladas = horasAcumuladas;
    }

    getNivel() {
        return this.nivel;
    }

    setNivel(nivel) {
        this.nivel = nivel;
    }

    crearEquipo() {
        console.log("Equipo creado correctamente.");
    }

    actualizarEquipo() {
        console.log("Equipo actualizado correctamente.");
    }

    agregarJugador(usuario) {
        this.jugadores.push(usuario);
        console.log("Jugador agregado al equipo.");
    }

    eliminarJugador(usuario) {
        this.jugadores = this.jugadores.filter(jugador => jugador !== usuario);
        console.log("Jugador eliminado del equipo.");
    }

    calcularNivel() {
        return this.nivel;
    }

    asignarLogro(logro) {
        this.logros.push(logro);
        console.log("Logro asignado al equipo.");
    }

    asignarExperiencia() {
        console.log("Experiencia asignada al equipo.");
    }
}

module.exports = EquipoJuego;