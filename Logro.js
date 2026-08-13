class Logro {
    constructor(id, nombre, puntosAdquisicion, tipo) {
        this.id = id;
        this.nombre = nombre;
        this.puntosAdquisicion = puntosAdquisicion;
        this.tipo = tipo;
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

    getPuntosAdquisicion() {
        return this.puntosAdquisicion;
    }

    setPuntosAdquisicion(puntosAdquisicion) {
        this.puntosAdquisicion = puntosAdquisicion;
    }

    getTipo() {
        return this.tipo;
    }

    setTipo(tipo) {
        this.tipo = tipo;
    }

    crearLogro() {
        console.log("Logro creado correctamente.");
    }

    actualizarLogro() {
        console.log("Logro actualizado correctamente.");
    }

    asignarUsuario(usuario) {
        console.log(`Logro asignado al usuario ${usuario.getNombreCompleto()}.`);
    }

    asignarEquipo(equipo) {
        console.log(`Logro asignado al equipo ${equipo.getNombre()}.`);
    }
}

module.exports = Logro;