const Usuario = require("../Usuario.js");
const TipoUsuario = require("../TipoUsuario");
const EquipoJuego = require("../EquipoJuego");
const Juego = require("../Juego");
const Logro = require("../Logro");
const Plataforma = require("../Plataforma");
const SesionEntrenamiento = require("../Sesionentrenamiento");

const UsuarioService = require("../servicios/UsuarioService.js");
const EquipoJuegoService = require("../servicios/EquipoJuegoService.js");
const JuegoService = require("../servicios/JuegoService.js");
const LogroService = require("../servicios/LogroService.js");
const PlataformaService = require("../servicios/PlataformaService.js");
const SesionEntrenamientoService = require("../servicios/SesionentrEnamientoservice.js");

console.log("===== SISTEMA E-SPORTS =====");

// ==========================
// CREAR SERVICIOS
// ==========================

const usuarioService = new UsuarioService();
const equipoService = new EquipoJuegoService();
const juegoService = new JuegoService();
const logroService = new LogroService();
const plataformaService = new PlataformaService();
const sesionService = new SesionEntrenamientoService();


// ==========================
// CREAR DATOS
// ==========================

const tipoUsuario = new TipoUsuario(1, "Atleta");

const usuario = new Usuario(
    1,
    "CC",
    "1.098.765.432",
    "Aurora",
    "Maria",
    "Gomez",
    "Rivero",
    18,
    "2008-05-10",
    "femenino",
    "10",
    "El Poblado",
    "Ciudad del Rio",
    "AuroraG",
    "1234",
    "No aplica",
    "MariaG@email.com"
);

const equipo = new EquipoJuego(
    1,
    "Fuego y pasión",
    20,
    5
);

const juego = new Juego(
    1,
    "Valorant",
    "T",
    "Riot Games",
    10,
    5
);

const logro = new Logro(
    1,
    "Primer torneo",
    100,
    "Jugador"
);

const plataforma = new Plataforma(
    1,
    "PC",
    "Microsoft",
    10
);

const sesion = new SesionEntrenamiento(
    1,
    "2026-08-11T14:00:00",
    "2026-08-11T16:00:00"
);


// ==========================
// USAR SERVICIOS
// ==========================

console.log("\n--- USUARIO ---");

usuarioService.crearUsuario(usuario);

console.log("Usuario:", usuario.getPrimerNombre());
console.log("Nickname:", usuario.getNickname());

usuario.setEdad(18);

console.log("Nueva edad:", usuario.getEdad());

console.log("\n--- EQUIPO ---");

equipoService.crearEquipo(equipo);

equipo.agregarJugador(usuario);
usuario.asociarEquipo(equipo);

console.log("Equipo:", equipo.getNombre());

console.log("\n--- JUEGO ---");

juegoService.crearJuego(juego);

console.log("Juego:", juego.getNombreJuego());
console.log("Existencias:", juego.getTotalExistencias());

console.log("\n--- LOGRO ---");

logroService.crearLogro(logro);

usuario.asignarLogro(logro);
equipo.asignarLogro(logro);

console.log("Logro:", logro.getNombre());
console.log("Puntos:", logro.getPuntosAdquisicion());

console.log("\n--- PLATAFORMA ---");

plataformaService.crearPlataforma(plataforma);

console.log("Plataforma:", plataforma.getNombre());
console.log("Marca:", plataforma.getMarca());

console.log("\n--- SESIÓN DE ENTRENAMIENTO ---");

sesionService.agendarSesion(sesion);

console.log("Horas entrenadas:", sesion.calcularHoras());

sesionService.calcularExperiencia(1);

console.log("\n--- CERRAR SESIÓN ---");

sesionService.cerrarSesion(1);

console.log("\n===== PRUEBA FINALIZADA =====");