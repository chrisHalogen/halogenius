from random import choice
import json
from flask import Flask, jsonify, request

app = Flask(__name__)

def load():
    with open("movies.json") as file:
        return json.load(file)

def find():
    genre = request.args.get("genre", "")
    minutes = request.args.get("minutes", 999, type=int)
    found = []
    for movie in load():
        if genre in movie["genre"] and movie["minutes"] <= minutes:
            found.append(movie)
    return found

@app.get("/movies")
def list_movies():
    return jsonify(find())

@app.get("/pick")
def pick():
    found = find()
    if not found:
        return {"error": "No movie fits"}, 404
    return choice(found)

@app.post("/movies")
def add_movie():
    movie = {
        "title": request.form["title"],
        "genre": request.form["genre"],
        "minutes": int(request.form["minutes"]),
    }
    movies = load()
    movies.append(movie)
    with open("movies.json", "w") as file:
        json.dump(movies, file, indent=1)
    return movie, 201
