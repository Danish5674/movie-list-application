import os
from flask import Flask, jsonify
from flask_cors import CORS

MOVIES = [
    {"id": 1, "title": "Inception", "year": 2010},
    {"id": 2, "title": "Interstellar", "year": 2014},
    {"id": 3, "title": "The Matrix", "year": 1999},
]

def create_app():
    app = Flask(__name__)
    CORS(app, origins=os.getenv("FRONTEND_ORIGIN", "http://localhost:5173"))

    @app.get("/api/movies")
    def movies():
        return jsonify(MOVIES)

    @app.get("/health")
    def health():
        return jsonify({"status": "ok"})

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")))
