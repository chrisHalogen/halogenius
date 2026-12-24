from flask import Flask, request

app = Flask(__name__)

books = {
    1: "Things Fall Apart",
    2: "Purple Hibiscus",
}

@app.get("/books")
def list_books():
    return books

@app.get("/books/<int:id>")
def get_book(id):
    if id not in books:
        return {"error": "No such book"}, 404
    return {"id": id, "title": books[id]}

@app.post("/books")
def add_book():
    id = max(books, default=0) + 1
    books[id] = request.json["title"]
    return {"id": id, "title": books[id]}, 201

@app.put("/books/<int:id>")
def change_book(id):
    if id not in books:
        return {"error": "No such book"}, 404
    books[id] = request.json["title"]
    return {"id": id, "title": books[id]}

@app.delete("/books/<int:id>")
def delete_book(id):
    if id not in books:
        return {"error": "No such book"}, 404
    del books[id]
    return "", 204
