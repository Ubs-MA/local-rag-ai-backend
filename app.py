from flask import Flask, request, jsonify
from dotenv import load_dotenv
from google import genai

from retriever import load_documents, search

load_dotenv()

app = Flask(__name__)

# creates a connection for gemini API
client = genai.Client()

# load the documents when app run
chunks = load_documents()


@app.route("/testing")  
def testing():
    return "RAG API is running!"


@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()

    question = data.get("question")

    if not question:
        return jsonify({"error": "question is required"}), 400

    # 1. Retrieve relevant document chunks
    relevant_chunks = search(question, chunks)

    # 2. Create context
    context = "\n\n".join(relevant_chunks)

    # 3. Ask Gemini using the retrieved context
    prompt = f"""
You are a helpful assistant answering questions about company policies.

Use ONLY the information in the context below.

If the answer is not in the context, say:
"I don't know based on the provided documents."

Context:
{context}

Question:
{question}
"""

    response = client.interactions.create(
        model="gemini-3.5-flash-lite",
        input=prompt
    )

    answer = response.output_text

    return jsonify({
        "question": question,
        "answer": answer,
        "sources": relevant_chunks
    })


if __name__ == "__main__":
    app.run(debug=True)