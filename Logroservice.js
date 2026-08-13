class LogroService {

    constructor() {
        this.logros = [];
    }

    crearLogro(logro) {
        this.logros.push(logro);
        console.log("Logro creado correctamente.");
        return logro;
    }

    buscarLogro(id) {
        return this.logros.find(logro => logro.getId() === id);
    }

    listarLogros() {
        return this.logros;
    }

    actualizarLogro(id, nombre, puntos) {
        const logro = this.buscarLogro(id);

        if (!logro) {
            console.log("Logro no encontrado.");
            return null;
        }

        if (nombre !== undefined) {
            logro.setNombre(nombre);
        }

        if (puntos !== undefined) {
            logro.setPuntosAdquisicion(puntos);
        }

        console.log("Logro actualizado correctamente.");
        return logro;
    }

    eliminarLogro(id) {
        const posicion = this.logros.findIndex(
            logro => logro.getId() === id
        );

        if (posicion === -1) {
            console.log("Logro no encontrado.");
            return false;
        }

        this.logros.splice(posicion, 1);
        console.log("Logro eliminado correctamente.");
        return true;
    }
}

module.exports = LogroService;