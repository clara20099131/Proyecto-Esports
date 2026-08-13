class RedSocial {
    constructor(id, nombre, url) {
        this.id = id;
        this.nombre = nombre;
        this.url = url;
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

    getUrl() {
        return this.url;
    }

    setUrl(url) {
        this.url = url;
    }

    crearRedSocial() {
        console.log("Red social creada correctamente.");
    }

    actualizarRedSocial() {
        console.log("Red social actualizada correctamente.");
    }
}

module.exports = RedSocial;