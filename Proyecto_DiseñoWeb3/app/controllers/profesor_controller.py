import os
import re
import time
from functools import wraps
from flask import (Blueprint, render_template, request, redirect, url_for,
                   flash, session, current_app)
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from app.database.db import get_db, SELECT_CLASES
from app.constantes import NIVELES, ZONAS

profesor_bp = Blueprint('profesor', __name__, url_prefix='/profesor')

EXTENSIONES_FOTO = ('png', 'jpg', 'jpeg', 'webp')
FOTO_POR_DEFECTO = 'default.svg'

# Mismas reglas que el HTML de los formularios
PATRON_WHATSAPP = re.compile(r'^[67][0-9]{7}$')            # 8 dígitos, empieza con 6 o 7
PATRON_EMAIL = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')    # algo@algo.algo


# ---------------------------------------------------------------------
# Decorador: protege las rutas que necesitan sesión iniciada
# ---------------------------------------------------------------------

def login_requerido(vista):
    """Si no hay sesión, manda al login y recuerda a dónde quería ir."""
    @wraps(vista)
    def envoltura(*args, **kwargs):
        if 'profesor_id' not in session:
            flash('Inicia sesión para continuar.', 'warning')
            return redirect(url_for('profesor.login', next=request.path))
        return vista(*args, **kwargs)
    return envoltura


# ---------------------------------------------------------------------
# Registro, inicio y cierre de sesión
# ---------------------------------------------------------------------

@profesor_bp.route('/registro', methods=['GET', 'POST'])
def registro():
    if request.method == 'POST':
        nombre = request.form.get('nombre', '').strip()
        email = request.form.get('email', '').strip().lower()
        whatsapp = request.form.get('whatsapp', '').strip()
        bio = request.form.get('bio', '').strip()
        password = request.form.get('password', '')
        confirmar = request.form.get('confirmar', '')
        archivo = request.files.get('foto')

        db = get_db()
        error = validar_perfil(nombre, email, whatsapp) or validar_password(password, confirmar) \
            or validar_foto(archivo)
        if not error and db.execute('SELECT id FROM profesores WHERE email = ?', (email,)).fetchone():
            error = 'Ese correo ya está registrado. Inicia sesión.'

        if error:
            flash(error, 'danger')
        else:
            # La foto se guarda recién cuando todo está bien (así no quedan fotos sueltas)
            foto = guardar_foto(archivo)
            cursor = db.execute(
                'INSERT INTO profesores (nombre, email, password_hash, whatsapp, bio, foto) '
                'VALUES (?, ?, ?, ?, ?, ?)',
                (nombre, email, generate_password_hash(password), whatsapp, bio, foto)
            )
            db.commit()
            # Queda con la sesión iniciada después de registrarse
            session['profesor_id'] = cursor.lastrowid
            session['profesor_nombre'] = nombre
            flash('¡Bienvenido a Nexora! Ya puedes publicar tu primera clase.', 'success')
            return redirect(url_for('profesor.panel'))

    return render_template('profesor/registro.html')


@profesor_bp.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email', '').strip().lower()
        password = request.form.get('password', '')

        db = get_db()
        profesor = db.execute('SELECT * FROM profesores WHERE email = ?', (email,)).fetchone()

        if profesor is None or not check_password_hash(profesor['password_hash'], password):
            flash('Correo o contraseña incorrectos.', 'danger')
        else:
            session['profesor_id'] = profesor['id']
            session['profesor_nombre'] = profesor['nombre']
            return redirect(pagina_siguiente())

    return render_template('profesor/login.html')


@profesor_bp.route('/logout')
def logout():
    session.clear()
    flash('Cerraste sesión.', 'info')
    return redirect(url_for('main.index'))


# ---------------------------------------------------------------------
# Panel del profesor: ver, crear, editar y eliminar sus clases
# ---------------------------------------------------------------------

@profesor_bp.route('/panel')
@login_requerido
def panel():
    db = get_db()
    profesor = buscar_profesor()
    clases = db.execute(
        SELECT_CLASES + ' WHERE c.profesor_id = ? ORDER BY c.id DESC',
        (session['profesor_id'],)
    ).fetchall()

    return render_template('profesor/panel.html', profesor=profesor, clases=clases)


@profesor_bp.route('/clase/nueva', methods=['GET', 'POST'])
@login_requerido
def nueva_clase():
    if request.method == 'POST':
        datos, error = leer_formulario_clase()
        if error:
            flash(error, 'danger')
        else:
            db = get_db()
            db.execute(
                'INSERT INTO clases (profesor_id, subcategoria_id, nivel, zona, horario, '
                'precio, descripcion, logros) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                (session['profesor_id'],) + datos
            )
            db.commit()
            flash('¡Clase publicada! Ya aparece en Servicios.', 'success')
            return redirect(url_for('profesor.panel'))

    return render_template('profesor/form_clase.html', clase=None,
                           subcategorias=listar_subcategorias(),
                           niveles=NIVELES, zonas=ZONAS)


@profesor_bp.route('/clase/<int:clase_id>/editar', methods=['GET', 'POST'])
@login_requerido
def editar_clase(clase_id):
    db = get_db()
    # "AND profesor_id = ?" evita que un profesor edite clases de otro
    clase = db.execute('SELECT * FROM clases WHERE id = ? AND profesor_id = ?',
                       (clase_id, session['profesor_id'])).fetchone()
    if clase is None:
        flash('No encontramos esa clase.', 'danger')
        return redirect(url_for('profesor.panel'))

    if request.method == 'POST':
        datos, error = leer_formulario_clase()
        if error:
            flash(error, 'danger')
        else:
            db.execute(
                'UPDATE clases SET subcategoria_id = ?, nivel = ?, zona = ?, horario = ?, '
                'precio = ?, descripcion = ?, logros = ? '
                'WHERE id = ? AND profesor_id = ?',
                datos + (clase_id, session['profesor_id'])
            )
            db.commit()
            flash('Clase actualizada.', 'success')
            return redirect(url_for('profesor.panel'))

    return render_template('profesor/form_clase.html', clase=clase,
                           subcategorias=listar_subcategorias(),
                           niveles=NIVELES, zonas=ZONAS)


@profesor_bp.route('/clase/<int:clase_id>/eliminar', methods=['POST'])
@login_requerido
def eliminar_clase(clase_id):
    db = get_db()
    cursor = db.execute('DELETE FROM clases WHERE id = ? AND profesor_id = ?',
                        (clase_id, session['profesor_id']))
    db.commit()
    # rowcount = filas borradas. 0 significa que la clase no era suya o no existe
    if cursor.rowcount:
        flash('Clase eliminada.', 'info')
    else:
        flash('No encontramos esa clase.', 'danger')
    return redirect(url_for('profesor.panel'))


# ---------------------------------------------------------------------
# Mi perfil: ver y editar los datos del profesor, o eliminar la cuenta
# ---------------------------------------------------------------------

@profesor_bp.route('/perfil', methods=['GET', 'POST'])
@login_requerido
def perfil():
    db = get_db()
    profesor = buscar_profesor()

    if request.method == 'POST':
        nombre = request.form.get('nombre', '').strip()
        email = request.form.get('email', '').strip().lower()
        whatsapp = request.form.get('whatsapp', '').strip()
        bio = request.form.get('bio', '').strip()
        archivo = request.files.get('foto')
        nueva = request.form.get('password_nueva', '')
        confirmar = request.form.get('confirmar', '')
        actual = request.form.get('password_actual', '')

        error = validar_perfil(nombre, email, whatsapp) or validar_foto(archivo)
        if not error and db.execute('SELECT id FROM profesores WHERE email = ? AND id != ?',
                                    (email, profesor['id'])).fetchone():
            error = 'Ese correo ya lo usa otra cuenta.'
        # Cambiar la contraseña es opcional: solo si escribió una nueva
        if not error and nueva:
            if not check_password_hash(profesor['password_hash'], actual):
                error = 'Tu contraseña actual no es correcta.'
            else:
                error = validar_password(nueva, confirmar)

        if error:
            flash(error, 'danger')
        else:
            foto = profesor['foto']
            if archivo and archivo.filename:
                foto = guardar_foto(archivo)
                borrar_foto(profesor['foto'])   # la foto anterior ya no se usa
            password_hash = generate_password_hash(nueva) if nueva else profesor['password_hash']

            db.execute(
                'UPDATE profesores SET nombre = ?, email = ?, whatsapp = ?, bio = ?, foto = ?, '
                'password_hash = ? WHERE id = ?',
                (nombre, email, whatsapp, bio, foto, password_hash, profesor['id'])
            )
            db.commit()
            session['profesor_nombre'] = nombre
            flash('Tus datos se actualizaron. Tus clases ya muestran la información nueva.', 'success')
            return redirect(url_for('profesor.panel'))

    return render_template('profesor/perfil.html', profesor=profesor)


@profesor_bp.route('/perfil/eliminar', methods=['POST'])
@login_requerido
def eliminar_cuenta():
    db = get_db()
    profesor = buscar_profesor()

    # Se pide la contraseña para que nadie borre la cuenta por accidente
    if not check_password_hash(profesor['password_hash'], request.form.get('password', '')):
        flash('La contraseña no es correcta. Tu cuenta no se eliminó.', 'danger')
        return redirect(url_for('profesor.perfil'))

    # Primero sus clases (dependen del profesor) y después el profesor
    db.execute('DELETE FROM clases WHERE profesor_id = ?', (profesor['id'],))
    db.execute('DELETE FROM profesores WHERE id = ?', (profesor['id'],))
    db.commit()
    borrar_foto(profesor['foto'])

    session.clear()
    flash('Tu cuenta y tus clases se eliminaron de Nexora.', 'info')
    return redirect(url_for('main.index'))


# ---------------------------------------------------------------------
# Funciones de apoyo
# ---------------------------------------------------------------------

def buscar_profesor():
    """Datos del profesor con sesión iniciada."""
    return get_db().execute('SELECT * FROM profesores WHERE id = ?',
                            (session['profesor_id'],)).fetchone()


def pagina_siguiente():
    """Después del login vuelve a la página que pedía (solo rutas internas)."""
    destino = request.args.get('next', '')
    if destino.startswith('/') and not destino.startswith('//'):
        return destino
    return url_for('profesor.panel')


def validar_perfil(nombre, email, whatsapp):
    """Devuelve un mensaje de error, o None si todo está bien."""
    if len(nombre) < 3:
        return 'Escribe tu nombre o el de tu centro (mínimo 3 letras).'
    if not PATRON_EMAIL.match(email):
        return 'Escribe un correo válido, por ejemplo nombre@gmail.com.'
    if not PATRON_WHATSAPP.match(whatsapp):
        return 'El WhatsApp debe tener 8 dígitos y empezar con 6 o 7, por ejemplo 71234567.'
    return None


def validar_password(password, confirmar):
    if len(password) < 6:
        return 'La contraseña debe tener al menos 6 caracteres.'
    if password != confirmar:
        return 'Las contraseñas no coinciden.'
    return None


def validar_foto(archivo):
    """La foto es opcional, pero si se sube debe ser una imagen permitida."""
    if not archivo or archivo.filename == '':
        return None
    extension = archivo.filename.rsplit('.', 1)[-1].lower()
    if extension not in EXTENSIONES_FOTO:
        return 'La foto debe ser PNG, JPG o WEBP.'
    return None


def leer_formulario_clase():
    """Lee el formulario de clase. Devuelve (datos, error)."""
    subcategoria_id = request.form.get('subcategoria_id', type=int)
    nivel = request.form.get('nivel', '')
    zona = request.form.get('zona', '')
    horario = request.form.get('horario', '').strip()
    precio = request.form.get('precio', type=float)
    descripcion = request.form.get('descripcion', '').strip()
    logros = request.form.get('logros', '').strip() or None

    if not subcategoria_id or not horario or not descripcion:
        return None, 'Completa todos los campos obligatorios.'
    if nivel not in NIVELES or zona not in ZONAS:
        return None, 'Elige un nivel y una zona de la lista.'
    if precio is None or precio < 0:
        return None, 'Escribe un precio válido.'

    return (subcategoria_id, nivel, zona, horario, precio, descripcion, logros), None


def listar_subcategorias():
    """Subcategorías con el nombre de su categoría (para el <select> con <optgroup>)."""
    return get_db().execute('''
        SELECT s.id, s.nombre, cat.nombre AS categoria
        FROM subcategorias s
        JOIN categorias cat ON cat.id = s.categoria_id
        ORDER BY cat.id, s.nombre
    ''').fetchall()


def guardar_foto(archivo):
    """Guarda la foto subida y devuelve su nombre. Sin foto -> 'default.svg'."""
    if not archivo or archivo.filename == '':
        return FOTO_POR_DEFECTO

    # Se agrega la hora al nombre para que dos fotos no se pisen
    nombre = f'{int(time.time())}_{secure_filename(archivo.filename)}'
    os.makedirs(current_app.config['CARPETA_FOTOS'], exist_ok=True)
    archivo.save(os.path.join(current_app.config['CARPETA_FOTOS'], nombre))
    return nombre


def borrar_foto(nombre):
    """Borra una foto de perfil del disco (nunca la foto por defecto)."""
    if nombre and nombre != FOTO_POR_DEFECTO:
        ruta = os.path.join(current_app.config['CARPETA_FOTOS'], nombre)
        if os.path.exists(ruta):
            os.remove(ruta)
