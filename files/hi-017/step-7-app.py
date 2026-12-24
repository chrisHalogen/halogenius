from random import choice
from datetime import date
from flask import Flask, render_template

app = Flask(__name__)

quotes = [
    "Practice makes perfect.",
    "Well begun is half done.",
    "Slow and steady wins the race.",
    "Many hands make light work.",
    "Where there is a will, there is a way.",
]

@app.route("/")
def home():
    n = date.today().toordinal() % len(quotes)
    return render_template("index.html", quote=quotes[n])

@app.route("/random")
def surprise():
    return render_template("index.html", quote=choice(quotes))
