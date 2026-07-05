# Research Gap Finder AI 🔬🤖

A premium, commercial-grade AI-powered SaaS platform designed to ingest academic research papers, extract structural text segments, and execute advanced prompt-engineering pipelines via **Google Gemini Pro** to automatically map summaries, methodologies, limitations, key contributions, future directions, novel project concepts, and critical literature gaps.

---

## 🏗️ Architecture & Processing Flow

The system employs a decoupled, multi-container architecture using Spring Boot, React, and MongoDB:

```mermaid
graph TD
    A[React Client UI] -->|1. Drag & Drop PDF| B[Spring Boot REST Controller]
    B -->|2. Buffer Stream| C[Apache PDFBox Service]
    C -->|3. Sentence Reconstruction| B
    B -->|4. Structured Prompts| D[Google Gemini API]
    D -->|5. Structured JSON Response| B
    B -->|6. Jackson DTO Validation| E[MongoDB Persistence]
    E -->|7. Auto-History Logging| F[(MongoDB Collections)]
    B -->|8. Visual Insight Cards| A
    A -->|9. Export PDF Download| G[PDFBox Document Renderer]
```

---

## 🚀 Key Features

* **Drag-and-Drop Manuscript Workspace**: Visually engaging dropzone validating files (PDF, DOCX, TXT up to 25 MB) showing estimates of page counts.
* **Apple-Inspired Design System**: Clean glassmorphism cards, fluid animated icons, light/dark responsive theme toggles, and mesh glows.
* **Keyword Highlighting Findings**: Live client-side search indexing that highlights matches (e.g., "Blockchain", "Federated Learning") inside summaries, methodology text, and limits cards.
* **Interactive AI Score Indicators**: Radial progress circles measuring Research Quality, Innovation, Novelty, and AI Confidence.
* **Paginated History Archive**: Sorting, searching, and visual status management displaying user logs in cards of 6 items per page.
* **Professional PDF Exporter**: Native multi-page PDF generator complete with Cover page, Table of Contents, page-break margins, and header/footer templates.
* **Single-Command Docker Deployments**: Instantly compose MongoDB, Spring Boot API, and Nginx-Vite frontend containers.

---

## 🛠️ Tech Stack

* **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons
* **Backend**: Spring Boot 3.x (Java 21), Apache PDFBox 3.x, Jackson JSON Tools
* **Database**: MongoDB
* **AI Provider**: Google Gemini Pro API

---

## 📋 Environment Variables

A `.env.example` file is included in the project root. Before running, create a `.env` file containing:

```env
# Google AI Studio API Token Credentials
GEMINI_API_KEY=your_gemini_api_key_here

# MongoDB Connection Target
MONGODB_URI=mongodb://localhost:27017/research_gap

# Secure JWT Token Secret Key
JWT_SECRET=your_secure_jwt_token_secret_signature_key_here

# Server Port Mapping (Default: 8080)
SERVER_PORT=8080

# Client Application Location Url
FRONTEND_URL=http://localhost:3000
```

---

## 🐳 Docker Production Setup

Start the entire MongoDB database, Spring Boot API, and React frontend ecosystem using a single command:

```bash
docker compose up --build
```

### Port Assignments:
* **React SPA (Served via Nginx)**: [http://localhost:80](http://localhost:80)
* **Spring Boot REST Endpoint**: [http://localhost:8080](http://localhost:8080)
* **MongoDB Instance**: [http://localhost:27017](http://localhost:27017)

---

## 💻 Local Development Setup

If running without Docker:

### 1. MongoDB Database
Ensure MongoDB is running locally on port `27017`.

### 2. Spring Boot Backend API
Configure database links and Gemini keys inside `backend/src/main/resources/application.properties` or set them as shell exports, then start the server:
```bash
cd backend
mvn spring-boot:run
```

### 3. React Frontend Client
Install modules and boot the Vite development server:
```bash
cd frontend
npm install
npm run dev -- --port 3000
```
Open your browser at [http://localhost:3000](http://localhost:3000).

---

## 📖 API Documentation

### Authentication Routes
* `POST /api/auth/register` - Create user profile
* `POST /api/auth/login` - Retrieve access tokens

### Academic Extractors & Analysis
* `POST /api/pdf/extract` - Extracts Unicode normalized text lines from uploaded PDF files
* `POST /api/analyze` - Parses text files and prompts Gemini AI to compile structured JSON responses

### Report & Archive Actions
* `POST /api/report/save` - Automatically persists analysis DTOs and registers history logs
* `GET /api/report/{id}` - Retrieve stored reports by ID
* `DELETE /api/report/{id}` - Remove reports and clean history records
* `GET /api/history` - Retrieve all history entries for the authenticated user
* `GET /api/report/download/{id}` - Streams professionally generated PDF exports
* `GET /api/health` - Verifies backend status and MongoDB socket health

---

## ☁️ Cloud Deployment Guidelines

### 1. AWS EC2
* Launch an Amazon Linux 2 or Ubuntu instance with Docker installed.
* Clone the repository, copy `.env.example` to `.env`, replace secrets, and run `docker compose up -d`.

### 2. Render / Railway
* Map the `frontend/` directory to static Nginx-configured web apps.
* Map the `backend/` directory to Spring Boot Web Services.
* Bind a managed MongoDB Database Instance.
* Set environment variables (`GEMINI_API_KEY`, `MONGODB_URI`, `JWT_SECRET`) inside the platform management console.

---

## 📄 License
Licensed under the MIT License - see the LICENSE file for details.
