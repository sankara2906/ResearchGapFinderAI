# OpenAPI Spec Schema Draft

This outlines the endpoints to be implemented within the Spring Boot Web layer.

---

## 📂 REST endpoints

### 📦 1. Research Papers Management

#### 📤 Upload Research Paper
* **HTTP Method:** `POST`
* **Path:** `/api/v1/papers`
* **Request Content-Type:** `multipart/form-data`
* **Response:**
  ```json
  {
    "id": "64efc928421d0a514d7a718c",
    "filename": "deep_reinforcement_learning_review.pdf",
    "title": "A Survey of Deep Reinforcement Learning",
    "author": "M. Sullivan et al.",
    "status": "PROCESSING",
    "uploadedAt": "2026-07-03T10:47:00Z"
  }
  ```

#### 🔍 List Uploaded Papers
* **HTTP Method:** `GET`
* **Path:** `/api/v1/papers`
* **Response:**
  ```json
  [
    {
      "id": "64efc928421d0a514d7a718c",
      "title": "A Survey of Deep Reinforcement Learning",
      "status": "COMPLETED",
      "uploadedAt": "2026-07-03T10:47:00Z"
    }
  ]
  ```

---

### 🧠 2. Gap Identification & Analysis

#### ⚡ Trigger Gap Analysis
* **HTTP Method:** `POST`
* **Path:** `/api/v1/papers/{id}/analyze`
* **Description:** Initiates text processing and issues prompt context to the Gemini API.
* **Response:**
  ```json
  {
    "paperId": "64efc928421d0a514d7a718c",
    "status": "ANALYZED",
    "score": 8.5
  }
  ```

#### 📊 Get Analysis Summary & Gaps
* **HTTP Method:** `GET`
* **Path:** `/api/v1/papers/{id}/gaps`
* **Response:**
  ```json
  {
    "paperId": "64efc928421d0a514d7a718c",
    "gapsList": [
      {
        "id": "gap_8819283",
        "category": "METHODOLOGICAL",
        "title": "Lack of Multi-agent Validation",
        "description": "The authors evaluated coordination algorithms only on 2 agents, ignoring behavior in dense multi-agent configurations.",
        "confidenceScore": 0.89,
        "proposedSolution": "Benchmark with OpenAI Gym environment using 10+ autonomous players."
      }
    ]
  }
  ```
