from flask import Flask, jsonify
app = Flask(__name__)

hotels = [
    {"id": 1, "name": "Taj Palace", "city": "Delhi"},
    {"id": 2, "name": "Marriott", "city": "Dubai"}
]

@app.route("/hotels")
def get_hotels():
    return jsonify(hotels)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=4102)
