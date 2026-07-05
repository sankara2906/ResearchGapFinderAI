# Solution Architecture

This document maps out the system architecture and data flows of the **Research Gap Finder AI** platform.

---

## 🏗️ High-Level Component Layout

```mermaid
graph TD
    UI[Frontend Client: HTML/CSS/JS] <-->|HTTP REST / JSON| API[Spring Boot Web layer]
    API <-->|Service Orchestrator| Core[Domain Business Logic]
    Core <-->|Spring Data Repository| DB[(MongoDB Volume)]
    Core <-->|Gemini API Gateway Client| LLM[Google Gemini API]
```

### Component Details
1. **Frontend Viewport:** Client-side SPA presenting visual dashboard panels, upload modals, gap charts, and analytics report builders.
2. **Spring Boot Gateway & Controller:** Handles HTTP payloads, processes files (PDF multipart parsing), and ensures request validations.
3. **Core Engine Service:** Implements algorithms to parse paper content, build target contexts, make structural calls to Gemini, compute score values, and aggregate comparative gaps.
4. **Data Repository Layer:** Manages DB collections storing papers metadata, processing status, reports summaries, and user selections.
5. **AI API Gateway:** Interfaces with the Google Gemini API using WebClient for async non-blocking prompting streams.

---

## 🔄 Core User Flow: Paper Analysis & Gap Detection

1. **Upload:** User uploads a `.pdf` research paper via the UI dashboard.
2. **Text Processing:** Backend parses the PDF file and extracts text fragments (Title, abstract, body, introduction, bibliography).
3. **Draft Synthesis:** The system sends a structured prompt composed of the extracted text segments to the **Google Gemini API**.
4. **LLM Evaluation:** Gemini returns structured insights containing key themes, methodology flaws, limitations, and future work opportunities.
5. **Gap Generation:** The backend parses the LLM output into concrete "Research Gap" data models (assigned categories, confidence scores, details, related references).
6. **DB Record Creation:** The generated analysis and gap instances are stored in MongoDB.
7. **Interactive UI View:** The UI displays the breakdown of detected gaps with graphics (charts, category chips) and lets users save or export results.
