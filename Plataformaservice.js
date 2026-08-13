class PlataformaService {

    constructor() {
        this.plataformas = [];
    }

    crearPlataforma(plataforma) {
        this.plataformas.push(plataforma);
        console.log("Plataforma creada correctamente.");
        return plataforma;
    }

    buscarPlataforma(id) {
        return this.plataformas.find(
            plataforma => plataforma.getId() === id
        );
    }

    listarPlataformas() {
        return this.plataformas;
    }

    actualizarPlataforma(id, nombre, marca) {
        const plataforma = this.buscarPlataforma(id);

        if (!plataforma) {
            console.log("Plataforma no encontrada.");
            return null;
        }

        if (nombre !== undefined) {
            plataforma.setNombre(nombre);
        }

        if (marca !== undefined) {
            plataforma.setMarca(marca);
        }

        console.log("Plataforma actualizada correctamente.");
        return plataforma;
    }

    eliminarPlataforma(id) {
        const posicion = this.plataformas.findIndex(
            plataforma => plataforma.getId() === id
        );

        if (posicion === -1) {
            console.log("Plataforma no encontrada.");
            return false;
        }

        this.plataformas.splice(posicion, 1);
        console.log("Plataforma eliminada correctamente.");
        return true;
    }
}

module.exports = PlataformaService;