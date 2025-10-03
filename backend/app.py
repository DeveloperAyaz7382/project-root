from flask import Flask, request
from flask_cors import CORS
from db import db
from config import Config
from routes.job_routes import job_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)

    with app.app_context():
        db.create_all()  # only for dev

    # Enable CORS for all /jobs routes
    CORS(app, resources={r"/jobs/*": {"origins": "*"}})

    # --- Middleware (optional) ---
    @app.before_request
    def log_request():
        print(f"[{request.method}] {request.path}")

    @app.after_request
    def add_headers(response):
        response.headers["X-App-Name"] = "JobBoardAPI"
        return response

    # Register routes
    app.register_blueprint(job_bp, url_prefix="/jobs")

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
