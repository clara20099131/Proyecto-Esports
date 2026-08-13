class InventarioJuego {
    constructor(plataformaId, juegoId, total) {
        this.plataformaId = plataformaId;
        this.juegoId = juegoId;
        this.total = total;
    }

    getPlataformaId() {
        return this.plataformaId;
    }

    setPlataformaId(plataformaId) {
        this.plataformaId = plataformaId;
    }

    getJuegoId() {
        return this.juegoId;
    }

    setJuegoId(juegoId) {
        this.juegoId = juegoId;
    }

    getTotal() {
        return this.total;
    }

    setTotal(total) {
        this.total = total;
    }

    actualizarInventario() {
        console.log("Inventario actualizado correctamente.");
    }

    consultarExistencias() {
        return this.total;
    }
}

module.exports = InventarioJuego;