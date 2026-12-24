from pathlib import Path
from flask import Flask
from flask import render_template
from flask import redirect, request

app = Flask(__name__)
file = Path("notes.txt")
file.touch()

@app.route("/")
def home():
    notes = file.read_text().splitlines()
    return render_template("index.html", notes=notes)

@app.post("/add")
def add():
    with file.open("a") as f:
        f.write(request.form["note"] + "\n")
    return redirect("/")
