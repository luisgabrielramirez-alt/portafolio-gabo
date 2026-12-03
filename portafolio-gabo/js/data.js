// Todo el contenido del sitio vive aquí. Edita textos, enlaces y rutas de imagen sin tocar el resto.
const PERFIL = {
  bio: "Diseño deportivo, identidad visual, fotografía e ilustración desde una mirada minimalista. Trabajo como freelancer construyendo piezas visuales con carácter, ritmo y claridad para proyectos, equipos y marcas.",
  especialidades: ["Diseño deportivo", "Identidad visual", "Ilustración", "Fotografía"],
  email: "luisgabriel.ramirez@upaep.mx",
  tel: "246 131 4120",
  behance: "https://www.behance.net/gabrielramirez51"
};

const CATS = {
  deportivo:  { nombre: "Diseño deportivo", color: "#33CCD9", resumen: "Piezas visuales diseñadas para equipos y academias deportivas, con enfoque en comunicación digital, identidad de temporada y comunidad." },
  identidad:  { nombre: "Identidad gráfica", color: "#C3C3F0", resumen: "Construcción de marcas coherentes y memorables, desde el logotipo y la paleta cromática hasta sus aplicaciones y mockups, adaptadas a cada proyecto." },
  fotografia: { nombre: "Fotografía", color: "#ADF5C8", resumen: "Cobertura fotográfica de eventos y momentos clave con una mirada cercana, limpia y documental." }
};

// img: ruta de tu imagen, por ejemplo "assets/img/proyectos/louisiana-soccer.jpg". Si queda vacío, se muestra una imagen de relleno.
const PROYECTOS = [
  { cat: "deportivo", titulo: "Academia Ángel Bautista", img: "assets/img/proyectos/academia-portada.jpg",
    imgs: ["rol","entrenamiento","vs-toros","andrey","bandera","uniforme","logo"].map(k => `assets/img/proyectos/academia-${k}.jpg`),
    desc: "Serie de publicaciones para redes sociales desarrollada entre 2021 y 2026, que incluye roles de juego, identidad especial por el Mundial, esquelas y piezas para fechas conmemorativas como Día del Padre, Día de la Mujer y Día de la Bandera." },
  { cat: "deportivo", titulo: "Académicos de Tlaxcala", img: "assets/img/proyectos/academicos-portada.jpg",
    imgs: ["rol","independencia","cancer","mascotas","navidad","logo"].map(k => `assets/img/proyectos/academicos-${k}.jpg`),
    desc: "Sistema de gráficos deportivos para redes sociales tras un rediseño de identidad, abarcando posts informativos, roles de juego, boletaje para rifa y diseño de los premios de la rifa." },
  { cat: "deportivo", titulo: "Louisiana Soccer", img: "assets/img/proyectos/louisiana-portada.jpg",
    imgs: ["quienes","mision","vision","seleccion","halloween","flyer","footy","mama"].map(k => `assets/img/proyectos/louisiana-${k}.jpg`),
    desc: "Contenido visual para redes sociales de un club de fútbol en Estados Unidos, enfocado en difundir su misión y visión, dinámicas como concursos de disfraces e información de inscripciones." },
  { cat: "identidad", titulo: "DROM", img: "assets/img/proyectos/drom-portada.jpg",
    imgs: ["tablero","logo-tipografia","banner","empaque","colgante","etiqueta"].map(k => `assets/img/proyectos/drom-${k}.jpg`),
    desc: "Desarrollo de identidad gráfica y mockups para una marca de ropa." },
  { cat: "identidad", titulo: "Ángel Salón de Eventos", img: "assets/img/proyectos/angel-portada.jpg",
    imgs: ['tablero', 'logo', 'variante', 'evento'].map(k => `assets/img/proyectos/angel-${k}.jpg`),
    desc: "Diseño de logotipo e identidad visual para un salón de eventos en Tlaxcala, concebido para proyectar distinción y lujo con una imagen atractiva y fácil de recordar." },
  { cat: "identidad", titulo: "Clínica Riverdent", img: "assets/img/proyectos/riverdent-portada.jpg",
    imgs: ['tablero', 'logo', 'letrero', 'taza', 'banner'].map(k => `assets/img/proyectos/riverdent-${k}.jpg`),
    desc: "Creación de identidad visual desde cero para una clínica dental, utilizando una paleta de colores distinta a la de los consultorios convencionales para transmitir frescura y juventud acorde al perfil de su doctora." },
  { cat: "identidad", titulo: "Ulaloud", img: "assets/img/proyectos/ulaloud-portada.jpg",
    imgs: ['tablero', 'logo', 'aguila'].map(k => `assets/img/proyectos/ulaloud-${k}.jpg`),
    desc: "Diseño de identidad visual para un sitio web de programación, buscando una estética clara, actual y alineada con el entorno digital del proyecto." },
  { cat: "fotografia", titulo: "Final 3ra División", img: "assets/img/proyectos/final-portada.jpg",
    imgs: ["accion","retrato","barrera","portero","entrenador","dorsal"].map(k => `assets/img/proyectos/final-${k}.jpg`),
    desc: "Fotografía deportiva de la final de Tercera División en Tlaxcala entre la Academia de Fútbol Ángel Bautista y CRX. El concepto fue documentar la tensión del partido más que el marcador: acciones de juego, retratos en pleno esfuerzo, la barrera, el portero y el cuerpo técnico, con encuadres cerrados y fondos desenfocados que ponen la atención en cada jugador." },
  { cat: "fotografia", titulo: "Día de Reyes 2025", img: "assets/img/proyectos/reyes-rosca.jpg",
    imgs: ["rosca","reparto","plato","leche","pulgares","figura"].map(k => `assets/img/proyectos/reyes-${k}.jpg`),
    desc: "Academia de Fútbol Ángel Bautista. Registro fotográfico de la tradicional partida de roscas en México, capturando la convivencia y los momentos del equipo." },
  { cat: "fotografia", titulo: "Copa Puebla 2023", img: "assets/img/proyectos/copa-estadio.jpg",
    imgs: ["estadio","carrera","calentamiento","charla","abrazo","dupla"].map(k => `assets/img/proyectos/copa-${k}.jpg`),
    desc: "Academia de Fútbol Ángel Bautista. Selección de fotografías con los mejores momentos del equipo durante su participación en la Copa Puebla 2023." }
];
