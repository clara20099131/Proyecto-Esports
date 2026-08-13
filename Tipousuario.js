class TipoUsuario {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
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

    crearTipoUsuario() {
        console.log("Tipo de usuario creado correctamente.");
    }

    actualizarTipoUsuario() {
        console.log("Tipo de usuario actualizado correctamente.");
    }
}

module.exports = TipoUsuario;