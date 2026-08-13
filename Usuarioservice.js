class UsuarioService {

    constructor() {
        this.usuarios = [];
    }

    crearUsuario(usuario) {
        this.usuarios.push(usuario);
        console.log("Usuario creado correctamente.");
        return usuario;
    }

    actualizarUsuario(id, nuevosDatos) {
        const usuario = this.usuarios.find(u => u.getId() === id);

        if (!usuario) {
            console.log("Usuario no encontrado.");
            return null;
        }

        if (nuevosDatos.nombre) {
            usuario.setPrimerNombre(nuevosDatos.nombre);
        }

        if (nuevosDatos.edad) {
            usuario.setEdad(nuevosDatos.edad);
        }

        console.log("Usuario actualizado correctamente.");
        return usuario;
    }

    buscarUsuario(id) {
        return this.usuarios.find(u => u.getId() === id);
    }

    listarUsuarios() {
        return this.usuarios;
    }

    eliminarUsuario(id) {
        const posicion = this.usuarios.findIndex(u => u.getId() === id);

        if (posicion === -1) {
            console.log("Usuario no encontrado.");
            return false;
        }

        this.usuarios.splice(posicion, 1);
        console.log("Usuario eliminado correctamente.");
        return true;
    }
}

module.exports = UsuarioService;
