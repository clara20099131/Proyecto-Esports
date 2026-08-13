class EquipoJuegoService {

    constructor() {
        this.equipos = [];
    }

    crearEquipo(equipo) {
        this.equipos.push(equipo);
        console.log("Equipo creado correctamente.");
        return equipo;
    }

    buscarEquipo(id) {
        return this.equipos.find(equipo => equipo.getId() === id);
    }

    listarEquipos() {
        return this.equipos;
    }

    actualizarEquipo(id, nombre, nivel) {
        const equipo = this.buscarEquipo(id);

        if (!equipo) {
            console.log("Equipo no encontrado.");
            return null;
        }

        if (nombre !== undefined) {
            equipo.setNombre(nombre);
        }

        if (nivel !== undefined) {
            equipo.setNivel(nivel);
        }

        console.log("Equipo actualizado correctamente.");
        return equipo;
    }

    eliminarEquipo(id) {
        const posicion = this.equipos.findIndex(
            equipo => equipo.getId() === id
        );

        if (posicion === -1) {
            console.log("Equipo no encontrado.");
            return false;
        }

        this.equipos.splice(posicion, 1);
        console.log("Equipo eliminado correctamente.");
        return true;
    }
}

module.exports = EquipoJuegoService;