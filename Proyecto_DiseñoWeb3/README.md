# Nexora · Apoyo escolar en La Luján

Proyecto formativo de **Diseño Web I (SIS-0140)** – UPDS, Santa Cruz de la Sierra.

Nexora es un directorio web responsive donde **profesores y centros de apoyo escolar** de La Luján y alrededores publican sus clases, y los **padres de familia** las encuentran por categoría y contactan al profesor por **WhatsApp**, sin registrarse.

## Versión 3 (diseño estilo "deportivo")

- Menú y portada en turquesa (`#0f7c80` de fondo, `#27bdc2` en botones y detalles).
- Inicio con **carrusel de fotos** (según la guía de la Práctica 3): 5 diapositivas con foto, texto y botón,
  flechas, puntos indicadores, cambio automático cada 4 s con fundido y pausa con el mouse encima.
  HTML en `index.html`, estilos en `styles.css` y JavaScript propio en `static/js/carrusel.js`.
  Fotos en `static/img/carrusel/banner1.jpg` a `banner5.jpg`.
- Debajo, **Clases destacadas** en cuadrícula: las 6 clases más consultadas por WhatsApp.
- Tarjetas con franja superior del color de la categoría y contador público de consultas.
- Pie de página con 4 columnas: marca y redes, navegación, categorías (desde la base de datos) y contacto.
- Informática (`info`) se ve en violeta para no confundirse con el turquesa.
- La ventana de detalle de cada clase está en `_modal_clase.html` (se incluye una sola vez por clase).

## Área de profesores (CRUD) y administración

- **Clases** (`profesor_controller.py`): crear, ver en el panel, editar y eliminar (con ventana de confirmación).
  Un profesor solo puede tocar sus propias clases.
- **Mi perfil** (`/profesor/perfil`): editar nombre, correo, WhatsApp, biografía, foto y contraseña;
  eliminar la cuenta (pide la contraseña y borra también sus clases y su foto).
- La foto del profesor se muestra en las tarjetas y en "Ver detalle".
- `@login_requerido` protege las rutas del profesor y, tras el login, vuelve a la página pedida.
- **Administración** (`/admin`, clave `ADMIN_CLAVE` en `config.py`): leer y eliminar los mensajes de Contacto.

## Tecnologías de IA
- HTML5 semántico + CSS3 (archivo externo `app/static/css/styles.css`)
- Bootstrap 5.3 y Bootstrap Icons (CDN)
- JavaScript básico (solo modo claro/oscuro: `app/static/js/main.js`)
- Python + Flask (rutas y plantillas Jinja)
- SQLite con **SQL puro** (sin ORM)

## Cómo correrlo

Ver `pasos.txt`. En resumen:

```bash
pip install -r requirements.txt
flask --app run init-db
python run.py
```

Profesor de prueba: `maria@nexora.bo` / `nexora123`

## Estructura

```
run.py              -> arranca el sitio
config.py           -> configuración y datos de contacto de Nexora
app/
  __init__.py       -> crea la app y registra los controladores
  constantes.py     -> listas fijas: niveles, zonas, motivos de contacto
  controllers/
    main_controller.py       -> Inicio y Nosotros
    servicios_controller.py  -> Servicios, categorías, filtros y clic de WhatsApp
    contact_controller.py    -> Contacto con Nexora
    profesor_controller.py   -> registro, login, panel y CRUD de clases
  database/
    db.py           -> conexión a SQLite y comando init-db
    schema.sql      -> tablas y datos de ejemplo
  templates/        -> base.html (diseño común) + una plantilla por página
  static/           -> css, js e imágenes
```

## Base de datos (5 tablas)

`categorias` → `subcategorias` → `clases` ← `profesores` · `contactos`

Cada categoría tiene un **color de Bootstrap** (primary, success, info…) que se usa en las tarjetas, la franja de la categoría y el borde inferior del menú.

## Métrica principal

Cada botón de WhatsApp pasa por `/whatsapp/<id>`, que suma 1 a `clases.clics_whatsapp` antes de abrir WhatsApp. El profesor ve sus clics en su panel.
