from flask import Flask, request, jsonify
from flask_cors import CORS
from model import classify, get_answer

app = Flask(__name__)
CORS(app)

@app.route("/ask", methods=["POST"])
def ask():
    data = request.json
    q = data["question"]

    category = classify(q)
    answer = get_answer(q)

    return jsonify({
        "answer": answer,
        "category": category
    })

if __name__ == "__main__":
    app.run(debug=True)