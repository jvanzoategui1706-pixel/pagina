// =========================================================
// EduOnline - DATOS de los cursos (array de objetos)
// >>> PRECIOS: cámbialos SOLO aquí. La tarjeta, el modal y el carrito se actualizan solos.
// =========================================================

// Lo que incluye cada plan es igual para todos los cursos
const planes = {
  basico: {
    nombre: "Plan Básico",
    incluye: ["Videos grabados", "Ejercicios prácticos", "Certificado digital"]
  },
  premium: {
    nombre: "Plan Premium",
    incluye: ["Todo lo del Plan Básico", "Clases en vivo", "Asesoría individual", "Revisión de tu proyecto final"]
  }
};

const cursos = [
  {
    id: "web",
    nombre: "Desarrollo web",
    imagen: "img/desarrollo-web.jpg",
    categoria: "Programación",
    nivel: "Principiante",
    duracion: "40 horas",
    requisitos: "Ninguno",
    proyecto: "Página web de un negocio",
    descripcion: "Empiezas con HTML y CSS, agregas interacción con JavaScript y terminas publicando un sitio que se ve bien en celular y computadora.",
    temas: ["Estructura con HTML5", "Estilos con CSS3", "Interacción con JavaScript", "Diseño responsive con Bootstrap"],
    precios: { basico: 300, premium: 650 }
  },
  {
    id: "datos",
    nombre: "Análisis de datos",
    imagen: "img/analisis-datos.jpg",
    categoria: "Datos",
    nivel: "Intermedio",
    duracion: "48 horas",
    requisitos: "Manejo básico de Excel",
    proyecto: "Tablero de ventas",
    descripcion: "Aprendes a consultar, limpiar y presentar datos con las herramientas que más se usan en las empresas.",
    temas: ["Excel y consultas SQL", "Limpieza de datos con Python", "Tableros en Power BI", "Visualización con Tableau"],
    precios: { basico: 420, premium: 700 }
  },
  {
    id: "office",
    nombre: "Microsoft Office",
    imagen: "img/office.jpg",
    categoria: "Ofimática",
    nivel: "Principiante",
    duracion: "24 horas",
    requisitos: "Ninguno",
    proyecto: "Informe, planilla y presentación",
    descripcion: "Redacta documentos ordenados, haz cálculos con fórmulas y prepara presentaciones claras.",
    temas: ["Documentos en Word", "Fórmulas y tablas en Excel", "Presentaciones en PowerPoint", "Trabajo integrado entre programas"],
    precios: { basico: 220, premium: 370 }
  },
  {
    id: "apps",
    nombre: "Desarrollo de apps móviles",
    imagen: "img/apps-moviles.jpg",
    categoria: "Programación",
    nivel: "Avanzado",
    duracion: "60 horas",
    requisitos: "Bases de programación",
    proyecto: "App móvil funcional",
    descripcion: "Pasa de una idea a una app instalada en tu celular: diseño de pantallas, programación y pruebas.",
    temas: ["Diseño de pantallas", "Programación de la app", "Conexión con datos", "Pruebas y publicación"],
    precios: { basico: 420, premium: 570 }
  },
  {
    id: "marketing",
    nombre: "Marketing digital",
    imagen: "img/marketing-digital.jpg",
    categoria: "Marketing",
    nivel: "Principiante",
    duracion: "30 horas",
    requisitos: "Ninguno",
    proyecto: "Campaña para una marca",
    descripcion: "Define a tu público, crea contenido y anuncios, y mide qué publicaciones traen clientes de verdad.",
    temas: ["Público objetivo", "Contenido para redes", "Anuncios pagados", "Medición de resultados"],
    precios: { basico: 300, premium: 450 }
  },
  {
    id: "algebra",
    nombre: "Álgebra lineal",
    imagen: "img/algebra-lineal.jpg",
    categoria: "Matemáticas",
    nivel: "Intermedio",
    duracion: "36 horas",
    requisitos: "Álgebra básica",
    proyecto: "Resolución de un caso con matrices",
    descripcion: "Resuelve ejercicios explicados desde cero, ideal para estudiantes de ingeniería y carreras técnicas.",
    temas: ["Matrices y operaciones", "Determinantes", "Sistemas de ecuaciones", "Vectores y transformaciones"],
    precios: { basico: 250, premium: 400 }
  }
];
