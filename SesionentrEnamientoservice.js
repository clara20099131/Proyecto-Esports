class SesionEntrenamientoService {

    constructor() {
        this.sesiones = [];
    }

    agendarSesion(sesion) {
        this.sesiones.push(sesion);
        sesion.agendar();

        console.log("Sesión agendada correctamente.");
        return sesion;
    }

    buscarSesion(id) {
        return this.sesiones.find(
            sesion => sesion.getId() === id
        );
    }

    listarSesiones() {
        return this.sesiones;
    }

    cancelarSesion(id) {
        const sesion = this.buscarSesion(id);

        if (!sesion) {
            console.log("Sesión no encontrada.");
            return false;
        }

        sesion.cancelar();
        return true;
    }

    cerrarSesion(id) {
        const sesion = this.buscarSesion(id);

        if (!sesion) {
            console.log("Sesión no encontrada.");
            return false;
        }

        sesion.cerrar();
        return true;
    }

    calcularExperiencia(id) {
        const sesion = this.buscarSesion(id);

        if (!sesion) {
            console.log("Sesión no encontrada.");
            return 0;
        }

        return sesion.asignarExperiencia();
    }
}

module.exports = SesionEntrenamientoService;