class Usuario {
    constructor(
        id,
        tipo_doc,
        numero_doc,
        primer_nombre,
        segundo_nombre,
        primer_apellido,
        segundo_apellido,
        edad,
        fecha_nacimiento,
        sexo,
        comuna,
        barrio,
        direccion,
        nickname,
        clave,
        acudiente,
        direccion_correo
    ) {
        this.id = id;
        this.tipo_doc = tipo_doc;
        this.numero_doc = numero_doc;
        this.primer_nombre = primer_nombre;
        this.segundo_nombre = segundo_nombre;
        this.primer_apellido = primer_apellido;
        this.segundo_apellido = segundo_apellido;
        this.edad = edad;
        this.fecha_nacimiento = fecha_nacimiento;
        this.sexo = sexo;
        this.comuna = comuna;
        this.barrio = barrio;
        this.direccion = direccion;
        this.nickname = nickname;
        this.clave = clave;
        this.acudiente = acudiente;
        this.direccion_correo = direccion_correo;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getTipoDoc() {
        return this.tipo_doc;
    }

    setTipoDoc(tipo_doc) {
        this.tipo_doc = tipo_doc;
    }

    getNumeroDoc() {
        return this.numero_doc;
    }

    setNumeroDoc(numero_doc) {
        this.numero_doc = numero_doc;
    }

    getPrimerNombre() {
        return this.primer_nombre;
    }

    setPrimerNombre(primer_nombre) {
        this.primer_nombre = primer_nombre;
    }

    getSegundoNombre() {
        return this.segundo_nombre;
    }

    setSegundoNombre(segundo_nombre) {
        this.segundo_nombre = segundo_nombre;
    }

    getPrimerApellido() {
        return this.primer_apellido;
    }

    setPrimerApellido(primer_apellido) {
        this.primer_apellido = primer_apellido;
    }

    getSegundoApellido() {
        return this.segundo_apellido;
    }

    setSegundoApellido(segundo_apellido) {
        this.segundo_apellido = segundo_apellido;
    }

    getEdad() {
        return this.edad;
    }

    setEdad(edad) {
        this.edad = edad;
    }

    getFechaNacimiento() {
        return this.fecha_nacimiento;
    }

    setFechaNacimiento(fecha_nacimiento) {
        this.fecha_nacimiento = fecha_nacimiento;
    }

    getSexo() {
        return this.sexo;
    }

    setSexo(sexo) {
        this.sexo = sexo;
    }

    getComuna() {
        return this.comuna;
    }

    setComuna(comuna) {
        this.comuna = comuna;
    }

    getBarrio() {
        return this.barrio;
    }

    setBarrio(barrio) {
        this.barrio = barrio;
    }

    getDireccion() {
        return this.direccion;
    }

    setDireccion(direccion) {
        this.direccion = direccion;
    }

    getNickname() {
        return this.nickname;
    }

    setNickname(nickname) {
        this.nickname = nickname;
    }

    getClave() {
        return this.clave;
    }

    setClave(clave) {
        this.clave = clave;
    }

    getAcudiente() {
        return this.acudiente;
    }

    setAcudiente(acudiente) {
        this.acudiente = acudiente;
    }

    getDireccionCorreo() {
        return this.direccion_correo;
    }

    setDireccionCorreo(direccion_correo) {
        this.direccion_correo = direccion_correo;
    }

    crearUsuario() {
        console.log("Usuario creado correctamente.");
    }

    actualizarUsuario() {
        console.log("Usuario actualizado correctamente.");
    }

    asignarLogro(logro) {
        console.log(`Logro ${logro.getNombre()} asignado al usuario.`);
    }

    asociarEquipo(equipo) {
        console.log(`Usuario asociado al equipo ${equipo.getNombre()}.`);
    }
}

module.exports = Usuario;