# Documento de reflexión: EduOnline

- **Materia:** Diseño Web I
- **Docente:** Ing. Gustavo Tantani Mamani
- **Estudiante:** [tu nombre]

> Borrador. Completa todo lo que está entre corchetes y borra esta nota antes de entregar.

## 1. Prompts utilizados

Agente de IA: Claude. La IA trabajó a partir del PDF de la consigna, que contiene los requisitos de cada componente.

**Prompt 1 (análisis de la consigna):**
"tengo que diseñar una pagina web para Venta de Cursos en Línea, puedes analizar las consignas y darme los pasos para que avanzacemos?"

**Prompt 2 (navbar, carousel, tarjetas, footer, planes, carrito y JavaScript):**
"apache esta arriba, en esta ruta estan los archivos para el proyecto
hazlo parecido al de la tienda de juegos pero para venta de cursos online
revisa todo y si esta todo ok, empieza"

**Prompt 3 (imágenes y cursos):**
"en esta carpeta te deje las imagenes para que ocupes en la pagina web, agregalas y con sus respectivas materias a enseñar"

**Prompt 4 (respuesta a la pregunta 6 y este documento):**
"se puede agregar los cursos que sean necesarios, ya que no tiene limite alguno, solo que corre localmente y no asi en un servidor con su respectivo sql para una mayor facilidad de alamacenamiento y estructura de datos
eso agregale al documento y ve creando lo"

La IA también ayudó a ordenar este documento y a redactar las partes que describen el proceso.

## 2. Ajustes manuales

| Archivo | Qué cambié | Por qué |
|---|---|---|
| [ej.: js/cursos.js] | [ej.: precio del curso de ...] | [ ] |
| [ej.: index.html, footer] | [ej.: dirección, teléfono y correo] | [ ] |
| [ej.: css/estilos.css] | [ej.: un color] | [ ] |

## 3. Decisiones de diseño

- **Estructura:** pedí que se pareciera a mi proyecto anterior, GameStore. De ahí vienen la ventana de detalle, los dos planes (Básico y Premium) y el carrito lateral.
- **Imágenes y cursos:** elegí las seis imágenes y pedí que cada una tuviera su materia. Son de terceros y se usan solo con fines académicos.
- **Colores:** la página usa fondo claro con acentos azules, como sugiere la consigna.
- **Por qué me parece adecuado y qué criterio de UX aplico:** [ ]

## 4. Dificultades encontradas

Durante el desarrollo se corrigieron estos problemas, que la IA detectó al probar la página:

- **La alerta de inscripción tapaba el total del carrito.** Ahora la alerta se borra al abrir el carrito.
- **Las flechas y los puntos del carousel tapaban parte de las fotos.** Se movieron a una barra debajo de la imagen.
- **Las imágenes tenían tamaños distintos.** Se recortaron a la misma proporción (900 x 600) para que las tarjetas se vean iguales.

Dificultad que tuve yo y cómo la resolví: [ ]

## 5. Aprendizaje

- **Qué aprendí de Bootstrap que no sabía:** [ ]
- **Componente más útil y por qué:** [ ]
- **La IA como herramienta y no como sustituto:** [ ]

## 6. Si EduOnline crece (pregunta obligatoria)

Se pueden agregar los cursos que sean necesarios, ya que la página no tiene un límite de cursos. La limitación es que hoy corre localmente y no en un servidor con su respectiva base de datos SQL, que daría mayor facilidad de almacenamiento y una mejor estructura de datos.

- **HTML: qué pasa hoy en index.html al agregar 20 tarjetas y qué mejoraría:** [ ]
- **JavaScript: cómo uso el array de objetos de js/cursos.js para las tarjetas y los filtros:** [ ]
- **Persistencia: cómo recordaría el carrito al recargar (localStorage) y en qué se diferencia de SQL:** [ ]
- **Organización de archivos (HTML, CSS, JS):** [ ]
- **Rendimiento y mantenibilidad:** [ ]
