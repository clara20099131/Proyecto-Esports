class JuegoService {

    constructor() {
        this.juegos = [];
    }

    crearJuego(juego) {
        this.juegos.push(juego);
        console.log("Juego creado correctamente.");
        return juego;
    }

    buscarJuego(id) {
        return this.juegos.find(juego => juego.getId() === id);
    }

    listarJuegos() {
        return this.juegos;
    }

    actualizarJuego(id, nombre, existencias) {
        const juego = this.buscarJuego(id);

        if (!juego) {
            console.log("Juego no encontrado.");
            return null;
        }

        if (nombre !== undefined) {
            juego.setNombreJuego(nombre);
        }

        if (existencias !== undefined) {
            juego.setTotalExistencias(existencias);
        }

        console.log("Juego actualizado correctamente.");
        return juego;
    }

    eliminarJuego(id) {
        const posicion = this.juegos.findIndex(
            juego => juego.getId() === id
        );

        if (posicion === -1) {
            console.log("Juego no encontrado.");
            return false;
        }

        this.juegos.splice(posicion, 1);
        console.log("Juego eliminado correctamente.");
        return true;
    }
}

module.exports = JuegoService;