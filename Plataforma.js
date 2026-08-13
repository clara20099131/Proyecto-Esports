class Plataforma {
    constructor(id, nombre, marca, totalConsolas) {
        this.id = id;
        this.nombre = nombre;
        this.marca = marca;
        this.totalConsolas = totalConsolas;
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

    getMarca() {
        return this.marca;
    }

    setMarca(marca) {
        this.marca = marca;
    }

    getTotalConsolas() {
        return this.totalConsolas;
    }

    setTotalConsolas(totalConsolas) {
        this.totalConsolas = totalConsolas;
    }

    crearPlataforma() {
        console.log("Plataforma creada correctamente.");
    }

    actualizarPlataforma() {
        console.log("Plataforma actualizada correctamente.");
    }

    agregarJuego(juego) {
        console.log(`Juego ${juego.getNombreJuego()} agregado a la plataforma.`);
    }
}

module.exports = Plataforma;