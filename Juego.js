class Juego {
    constructor(
        id,
        nombreJuego,
        esrb,
        estudioDesarrollador,
        numeroJugadores,
        totalExistencias
    ) {
        this.id = id;
        this.nombreJuego = nombreJuego;
        this.esrb = esrb;
        this.estudioDesarrollador = estudioDesarrollador;
        this.numeroJugadores = numeroJugadores;
        this.totalExistencias = totalExistencias;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getNombreJuego() {
        return this.nombreJuego;
    }

    setNombreJuego(nombreJuego) {
        this.nombreJuego = nombreJuego;
    }

    getEsrb() {
        return this.esrb;
    }

    setEsrb(esrb) {
        this.esrb = esrb;
    }

    getEstudioDesarrollador() {
        return this.estudioDesarrollador;
    }

    setEstudioDesarrollador(estudioDesarrollador) {
        this.estudioDesarrollador = estudioDesarrollador;
    }

    getNumeroJugadores() {
        return this.numeroJugadores;
    }

    setNumeroJugadores(numeroJugadores) {
        this.numeroJugadores = numeroJugadores;
    }

    getTotalExistencias() {
        return this.totalExistencias;
    }

    setTotalExistencias(totalExistencias) {
        this.totalExistencias = totalExistencias;
    }

    crearJuego() {
        console.log("Juego creado correctamente.");
    }

    actualizarJuego() {
        console.log("Juego actualizado correctamente.");
    }

    verificarExistencias() {
        return this.totalExistencias;
    }
}

module.exports = Juego;