from flask import Flask, flash, redirect, request
from config import Config


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Base de datos (conexión y comando init-db)
    from app.database import db
    db.init_app(app)

    # Controladores (cada uno agrupa las rutas de una parte del sitio)
    from app.controllers.main_controller import main_bp
    from app.controllers.servicios_controller import servicios_bp
    from app.controllers.contact_controller import contact_bp
    from app.controllers.profesor_controller import profesor_bp
    from app.controllers.admin_controller import admin_bp

    app.register_blueprint(main_bp)
    app.register_blueprint(servicios_bp)
    app.register_blueprint(contact_bp)
    app.register_blueprint(profesor_bp)
    app.register_blueprint(admin_bp)

    # Archivo demasiado grande (más de MAX_CONTENT_LENGTH): mensaje en español
    @app.errorhandler(413)
    def archivo_muy_grande(error):
        flash('La foto pesa más de 2 MB. Elige una imagen más liviana.', 'danger')
        return redirect(request.path)

    # Variables disponibles en TODAS las plantillas
    @app.context_processor
    def datos_globales():
        # Las categorías se muestran en el pie de página de todas las páginas
        categorias_pie = db.get_db().execute(
            'SELECT id, nombre FROM categorias ORDER BY id'
        ).fetchall()
        return {'nexora': app.config['NEXORA'], 'categorias_pie': categorias_pie}

    return app
