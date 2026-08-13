class PerfilSocial {
    constructor(redSocialId, usuarioId, urlPerfil) {
        this.redSocialId = redSocialId;
        this.usuarioId = usuarioId;
        this.urlPerfil = urlPerfil;
    }

    getRedSocialId() {
        return this.redSocialId;
    }

    setRedSocialId(redSocialId) {
        this.redSocialId = redSocialId;
    }

    getUsuarioId() {
        return this.usuarioId;
    }

    setUsuarioId(usuarioId) {
        this.usuarioId = usuarioId;
    }

    getUrlPerfil() {
        return this.urlPerfil;
    }

    setUrlPerfil(urlPerfil) {
        this.urlPerfil = urlPerfil;
    }

    agregarPerfil() {
        console.log("Perfil social agregado correctamente.");
    }

    actualizarPerfil() {
        console.log("Perfil social actualizado correctamente.");
    }

    eliminarPerfil() {
        console.log("Perfil social eliminado correctamente.");
    }
}

module.exports = PerfilSocial;