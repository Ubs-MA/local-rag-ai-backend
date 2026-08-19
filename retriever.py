from pathlib import Path
from pypdf import PdfReader
from sklearn.feature_extraction.text import TfidfVectorizer


def load_documents():
    path = Path("data/NIST.AI.100-2e2023.pdf")

    reader = PdfReader(path)

    text = ""

    for page in reader.pages:
        page_text = page.extract_text()

        if page_text:
            text += page_text + "\n\n"

    chunks = [
        chunk.strip()
        for chunk in text.split("\n\n")
        if chunk.strip()
    ]

    return chunks


def search(query, chunks, top_k=3):
    vectorizer = TfidfVectorizer()

    documents = chunks + [query]

    vectors = vectorizer.fit_transform(documents)

    query_vector = vectors[-1]
    document_vectors = vectors[:-1]

    scores = (document_vectors @ query_vector.T).toarray().flatten()

    top_indices = scores.argsort()[-top_k:][::-1]

    return [
        chunks[i]
        for i in top_indices
        if scores[i] > 0
    ]