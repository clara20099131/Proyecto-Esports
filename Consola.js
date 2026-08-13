class Consola {
    constructor(id, numSerie, dirIp, dirMac, totalControles) {
        this.id = id;
        this.numSerie = numSerie;
        this.dirIp = dirIp;
        this.dirMac = dirMac;
        this.totalControles = totalControles;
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

    getDirIp() {
        return this.dirIp;
    }

    setDirIp(dirIp) {
        this.dirIp = dirIp;
    }

    getDirMac() {
        return this.dirMac;
    }

    setDirMac(dirMac) {
        this.dirMac = dirMac;
    }

    getTotalControles() {
        return this.totalControles;
    }

    setTotalControles(totalControles) {
        this.totalControles = totalControles;
    }

    crearConsola() {
        console.log("Consola creada correctamente.");
    }

    actualizarConsola() {
        console.log("Consola actualizada correctamente.");
    }

    verificarDisponibilidad() {
        return this.totalControles > 0;
    }
}

module.exports = Consola;