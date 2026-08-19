from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from rag import (
    rag_query,
    embeddings,
    collection,
    reranker,
    llm,
)


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {
        "message": "RAG backend is working!"
    }


@app.post("/api/chat")
def chat(request: ChatRequest):

    result = rag_query(
        query=request.message,
        embeddings=embeddings,
        collection=collection,
        reranker=reranker,
        llm=llm,
    )

    return {
        "answer": result["answer"]
    }