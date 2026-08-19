# 🧠 Local RAG AI — Backend

> **A local Retrieval-Augmented Generation backend for building private, document-aware AI assistants.**

The **Local RAG AI Backend** provides the API and retrieval pipeline behind the Local RAG AI application.

It is designed to process a local knowledge base, retrieve relevant information, and provide that context to an AI model to generate grounded responses.

The backend can be used independently or together with the companion frontend:

**Frontend:**
https://github.com/Ubs-MA/local-rag-ai-frontend

---

## ✨ Features

|    | Feature                  | Description                                                     |
| -- | ------------------------ | --------------------------------------------------------------- |
| 🧠 | **RAG Pipeline**         | Retrieve relevant knowledge before generating an AI response    |
| 🔎 | **Semantic Retrieval**   | Find information relevant to a user's natural-language question |
| 📚 | **Local Knowledge Base** | Work with your own documents and data                           |
| 🔐 | **Privacy-Oriented**     | Designed for local/private AI workflows                         |
| ⚡  | **Python Backend**       | Lightweight backend built with Python                           |
| 🔌 | **API Ready**            | Designed to serve the frontend through an HTTP API              |
| 🐳 | **Docker Support**       | Includes Docker configuration for containerized deployment      |
| ⚙️ | **Configurable**         | Environment-based configuration through `.env`                  |

---

# 🧩 Architecture

The backend is the core intelligence layer of the Local RAG AI system.

```text
                         USER
                           │
                           ▼
                ┌────────────────────┐
                │   React Frontend   │
                │                    │
                │   Chat Interface   │
                └─────────┬──────────┘
                          │
                          │ HTTP API
                          ▼
                ┌────────────────────┐
                │   Python Backend   │
                │                    │
                │     app.py         │
                └─────────┬──────────┘
                          │
                          ▼
                ┌────────────────────┐
                │    RAG Pipeline    │
                │                    │
                │     rag.py         │
                └─────────┬──────────┘
                          │
                          ▼
                ┌────────────────────┐
                │     Retriever      │
                │                    │
                │   retriever.py     │
                └─────────┬──────────┘
                          │
                          ▼
                ┌────────────────────┐
                │  Local Knowledge   │
                │      Base          │
                │                    │
                │      data/         │
                └────────────────────┘
```

### Request flow

```text
Question
   │
   ▼
API Endpoint
   │
   ▼
Query Processing
   │
   ▼
Document Retrieval
   │
   ▼
Relevant Context
   │
   ▼
LLM
   │
   ▼
Grounded Response
```

---

# 🧠 What is Retrieval-Augmented Generation?

**Retrieval-Augmented Generation (RAG)** allows an AI system to answer questions using information retrieved from an external knowledge source.

Instead of relying only on information encoded in the language model, the system follows a process similar to:

```text
User Question
      │
      ▼
Search Knowledge Base
      │
      ▼
Retrieve Relevant Documents
      │
      ▼
Build Context
      │
      ▼
Send Context + Question to LLM
      │
      ▼
Generate Answer
```

This is particularly useful when working with:

* Company documentation
* Training material
* Technical documentation
* Research papers
* Internal knowledge bases
* Personal documents
* Frequently changing information

---

# 🛠️ Tech Stack

### Backend

* **Python**
* **FastAPI / ASGI-compatible application**
* Retrieval-based AI pipeline
* Environment-based configuration

### Infrastructure

* **Docker**
* Local development environment
* Local knowledge/data storage

### Frontend

The backend is designed to work with:

**Local RAG AI Frontend**

https://github.com/Ubs-MA/local-rag-ai-frontend

---

# 📁 Project Structure

```text
local-rag-ai-backend/
│
├── data/
│   └── ...                  # Local knowledge/data
│
├── docker/
│   └── ...                  # Docker configuration
│
├── src/
│   └── ...                  # Supporting source code
│
├── app.py                  # API application
├── main.py                 # Application entry point
├── rag.py                  # RAG pipeline
├── retriever.py            # Retrieval logic
│
├── .env.example            # Environment configuration template
├── .gitignore              # Git ignore rules
├── package.json            # Node-related configuration
├── package-lock.json       # Node dependency lockfile
├── requirements.txt        # Python dependencies
└── tsconfig.json            # TypeScript configuration
```

---

# 🚀 Getting Started

## Prerequisites

Make sure you have:

* **Python 3.10+**
* **pip**
* **Git**

For Docker-based development:

* **Docker**
* **Docker Compose**

---

## 1. Clone the Repository

```bash
git clone https://github.com/Ubs-MA/local-rag-ai-backend.git

cd local-rag-ai-backend
```

---

## 2. Create a Virtual Environment

### Windows

```powershell
python -m venv .venv

.venv\Scripts\activate
```

### macOS / Linux

```bash
python3 -m venv .venv

source .venv/bin/activate
```

---

## 3. Install Python Dependencies

```bash
pip install -r requirements.txt
```

---

# ⚙️ Environment Configuration

Create your local environment file from the example:

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### macOS / Linux

```bash
cp .env.example .env
```

Then open `.env` and configure the required values.

Example:

```env
# Add your project-specific configuration here
```

> **Never commit `.env` to Git.**
> Keep API keys, credentials, and machine-specific configuration private.

---

# 📚 Knowledge Base

The `data/` directory is used by the RAG system as its local knowledge/data source.

A typical workflow looks like:

```text
Documents
    │
    ▼
Data Processing
    │
    ▼
Knowledge Representation
    │
    ▼
Retriever
    │
    ▼
Relevant Context
    │
    ▼
LLM
```

You can adapt the data ingestion and retrieval pipeline to support your own document formats and knowledge sources.

---

# ▶️ Running the Backend

Start the API using the project's Python entry point.

For an ASGI application, a typical development command is:

```bash
uvicorn app:app --reload
```

The API will normally be available at:

```text
http://localhost:8000
```

Interactive API documentation is typically available at:

```text
http://localhost:8000/docs
```

> The exact command and available endpoints depend on the current implementation of `app.py`.

---

# 🐳 Docker

The repository includes a `docker/` directory for containerized deployment.

A typical Docker workflow is:

```bash
docker compose up --build
```

To stop the services:

```bash
docker compose down
```

To run in the background:

```bash
docker compose up -d --build
```

---

# 🔌 Frontend Integration

The backend can be paired with the Local RAG AI frontend:

**Frontend Repository**

https://github.com/Ubs-MA/local-rag-ai-frontend

The overall system becomes:

```text
┌──────────────────────────────┐
│        LOCAL RAG AI          │
│                              │
│          Frontend            │
│     React + TypeScript       │
└──────────────┬───────────────┘
               │
               │ HTTP
               ▼
┌──────────────────────────────┐
│          Backend             │
│                              │
│       Python + RAG           │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│      Knowledge Base          │
│                              │
│     Local Documents/Data     │
└──────────────────────────────┘
```

---

# 🔐 Privacy & Local AI

One of the main goals of this project is to support **local and privacy-conscious AI workflows**.

A local RAG architecture can be useful when your knowledge base contains information that you don't want to upload to an external knowledge-management service.

Potential applications include:

* 🏢 Internal company documentation
* 🎓 Training and educational material
* 📖 Research collections
* 🛠️ Engineering documentation
* 📑 Business documents
* 🧑‍💻 Developer knowledge bases

> **Privacy depends on the complete deployment.** If your application sends prompts or retrieved documents to an external model provider, those requests may leave your local machine. Review your model and infrastructure configuration before processing sensitive information.

---

# 🧪 Development

Activate your virtual environment first:

```bash
# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the development server:

```bash
uvicorn app:app --reload
```

---

# 🗺️ Roadmap

Potential future improvements:

* [ ] Streaming responses
* [ ] Improved document ingestion
* [ ] Multiple document formats
* [ ] Source citations
* [ ] Retrieval scoring and visualization
* [ ] Conversation memory
* [ ] Document management API
* [ ] Authentication
* [ ] Multi-user support
* [ ] Configurable LLM providers
* [ ] Configurable embedding providers
* [ ] Automated tests
* [ ] CI/CD pipeline
* [ ] Production Docker configuration
* [ ] Monitoring and observability

---

# 🤝 Contributing

Contributions and improvements are welcome.

### Fork the repository

```bash
git fork https://github.com/Ubs-MA/local-rag-ai-backend
```

### Create a feature branch

```bash
git checkout -b feature/my-feature
```

### Make your changes

Implement your feature or fix.

### Commit

```bash
git add .

git commit -m "feat: add my feature"
```

### Push

```bash
git push origin feature/my-feature
```

Then open a Pull Request on GitHub.

---

# 🛡️ Security

Please do not commit:

```text
.env
API keys
Access tokens
Passwords
Private credentials
Private datasets
Generated secrets
```

Use `.env.example` to document required environment variables without exposing their values.

If you discover a security issue, please avoid posting sensitive details publicly in an issue.

---

# 📄 License

This project currently does not specify an open-source license.

If you intend to distribute the project publicly, add an appropriate `LICENSE` file and update this section.

---

# 🔗 Related Projects

### Frontend

https://github.com/Ubs-MA/local-rag-ai-frontend

### Backend

https://github.com/Ubs-MA/local-rag-ai-backend

---

<div align="center">

## 🧠 Local RAG AI

**Your knowledge. Your documents. Your AI.**

Built with ❤️ using Python and modern AI technologies.

⭐ If you find this project useful, consider giving it a star.

</div>
