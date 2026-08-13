class Accesorio {
    constructor(id, numSerie, tipo) {
        this.id = id;
        this.numSerie = numSerie;
        this.tipo = tipo;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getNumSerie() {
        return this.numSerie;
    }

    setNumSerie(numSerie) {
        this.numSerie = numSerie;
    }

    getTipo() {
        return this.tipo;
    }

    setTipo(tipo) {
        this.tipo = tipo;
    }

    crearAccesorio() {
        console.log("Accesorio creado correctamente.");
    }

    actualizarAccesorio() {
        console.log("Accesorio actualizado correctamente.");
    }

    conectarPlataforma(plataforma) {
        console.log(`Accesorio conectado a ${plataforma.getNombre()}.`);
    }
}

module.exports = Accesorio;