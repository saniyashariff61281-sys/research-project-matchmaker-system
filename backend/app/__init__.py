from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)

    CORS(app, resources={r"/*": {"origins": [
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ]}})

    @app.route("/")
    def home():
        return "Backend Running Successfully"

    from app.routes.projects import projects_bp
    app.register_blueprint(projects_bp)

    return app