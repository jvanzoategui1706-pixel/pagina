from functools import wraps
from flask import (Blueprint, render_template, request, redirect, url_for,
                   flash, session, current_app)
from app.database.db import get_db

admin_bp = Blueprint('admin', __name__, url_prefix='/admin')


def admin_requerido(vista):
    """Solo entra quien escribió la clave de administrador (config.py)."""
    @wraps(vista)
    def envoltura(*args, **kwargs):
        if not session.get('admin'):
            return redirect(url_for('admin.login'))
        return vista(*args, **kwargs)
    return envoltura


@admin_bp.route('/', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        if request.form.get('clave') == current_app.config['ADMIN_CLAVE']:
            session['admin'] = True
            return redirect(url_for('admin.contactos'))
        flash('Clave incorrecta.', 'danger')
    return render_template('admin/login.html')


@admin_bp.route('/salir')
def logout():
    session.pop('admin', None)
    return redirect(url_for('main.index'))


@admin_bp.route('/contactos')
@admin_requerido
def contactos():
    """Mensajes enviados desde la página Contacto (los más nuevos primero)."""
    mensajes = get_db().execute(
        'SELECT * FROM contactos ORDER BY fecha_envio DESC, id DESC'
    ).fetchall()
    return render_template('admin/contactos.html', mensajes=mensajes)


@admin_bp.route('/contactos/<int:mensaje_id>/eliminar', methods=['POST'])
@admin_requerido
def eliminar_contacto(mensaje_id):
    db = get_db()
    cursor = db.execute('DELETE FROM contactos WHERE id = ?', (mensaje_id,))
    db.commit()
    flash('Mensaje eliminado.' if cursor.rowcount else 'No encontramos ese mensaje.',
          'info' if cursor.rowcount else 'danger')
    return redirect(url_for('admin.contactos'))
