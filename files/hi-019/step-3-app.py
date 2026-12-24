import json
from flask import Flask, jsonify

app = Flask(__name__)

def load():
    with open("movies.json") as file:
        return json.load(file)

@app.get("/movies")
def list_movies():
    return jsonify(load())
