````markdown
# 🚀 Startup Incubator Platform

A full-stack web application to manage **startups, investors, founders, events, and news**.  
Built with **FastAPI (Python)** on the backend and **Next.js (TypeScript + Tailwind)** on the frontend.  
Deployment-ready with **Docker** and **Caddy**.

---

## 📂 Tech Stack

### 🔹 Backend
- **Python 3.11+**
- **FastAPI** (high-performance async API)
- **PostgreSQL** (database)
- **SQLAlchemy** + Alembic (ORM + migrations)
- **JWT Authentication** (secure login/register)
- **httpx** (API fetching)
- **Docker** (backend containerization)

### 🔹 Frontend
- **Next.js** (React framework, TypeScript)
- **Tailwind CSS** (UI styling)
- **React Query / Axios** (API requests)
- **Docker** (frontend containerization)

### 🔹 Infrastructure
- **Docker Compose** (multi-service orchestration)
- **Caddy** (reverse proxy + HTTPS)

---

## ⚡ Features

- 🔐 **User Authentication** (Register + Login with JWT)  
- 👩‍💼 **Role management** (User, Founder, Investor, Admin)  
- 📰 **Content ingestion** from external APIs (news, startups, investors, partners, events)  
- 📊 **Database models** for users, founders, investors, startups, events, partners, news  
- 🎨 **Modern frontend** built with Next.js + Tailwind CSS  
- 🐳 **Containerized setup** with Docker + Caddy (production-ready)

---

## 🛠️ Installation (Dev)

### 1. Clone the repo
```bash
git clone https://github.com/<your-org>/<your-repo>.git
cd <your-repo>
````

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate      # (Windows)

pip install -r requirements.txt
```

Set up `.env`:

```env
POSTGRES_USER=myuser
POSTGRES_PASSWORD=mypassword
POSTGRES_DB=mydatabase
DATABASE_URL=postgresql://myuser:mypassword@db:5432/mydatabase
API_KEY=your-api-key-here
JWT_SECRET=your-secret-key
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=60
```

Run backend:

```bash
uvicorn backend.main:app --reload --port 8000
```

Backend docs available at:
👉 [http://localhost:8000/docs](http://localhost:8000/docs)

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend available at:
👉 [http://localhost:3000](http://localhost:3000)

---

## 🐳 Running with Docker

```bash
docker-compose up --build
```

* Backend: `http://localhost:8000/api`
* Frontend: `http://localhost:3000`
* Caddy handles reverse proxy + HTTPS (production mode).

---

## 🔑 API Routes (Backend)

| Method | Endpoint             | Description             |
| ------ | -------------------- | ----------------------- |
| POST   | `/api/auth/register` | Register new user       |
| POST   | `/api/auth/login`    | Login user (JWT token)  |
| GET    | `/api/health`        | Health check            |
| GET    | `/api/users` (CRUD)  | Example user list (TBD) |

Full docs: [Swagger UI](http://localhost:8000/docs)

---

## 📦 Project Structure

```
.
├── backend
│   ├── main.py          # FastAPI entrypoint
│   ├── models.py        # SQLAlchemy models
│   ├── database.py      # DB connection
│   ├── routes/          # API routes (auth, users, ...)
│   ├── schema.py        # Pydantic schemas
│   ├── jwt_auth.py      # JWT utilities
│   └── ingest.py        # Data ingestion
│
├── frontend
│   ├── pages/           # Next.js pages
│   ├── components/      # React components
│   ├── styles/          # Tailwind setup
│   └── package.json
│
├── docker-compose.yml
├── Dockerfile
└── Caddyfile
```

---

## 🚀 Deployment

1. Set up your server with Docker + Docker Compose.
2. Configure `.env` variables in backend.
3. Run:

   ```bash
   docker-compose up -d
   ```
4. Caddy automatically provisions HTTPS (Let’s Encrypt).

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit changes (`git commit -m 'feat: add my feature'`)
4. Push branch (`git push origin feature/my-feature`)
5. Create Pull Request

---

## 📜 License

MIT License © 2025

---

## ✨ Authors

* Backend: Python + FastAPI → \[Your Name]
* Frontend: Next.js + Tailwind → \[Teammate Name]

```

---

