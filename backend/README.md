# Backend Service (Spring Boot - Java 21)

This directory will contain the Spring Boot application that exposes REST APIs for paper uploads, database administration, Gemini API communication, and analytics.

---

## 🛠️ Technology Stack
* **Runtime**: Java 21 (OpenJDK / Eclipse Temurin)
* **Framework**: Spring Boot 3.3.x (or latest)
* **Build System**: Maven (or Gradle)
* **Database Driver**: Spring Data MongoDB
* **HTTP Client**: Spring WebClient (for non-blocking communication with Google Gemini API)

---

## 📂 Proposed Package Structure
Following Clean & Hexagonal Architecture guidelines:

```text
src/main/java/com/researchgap/finder/
├── domain/                  # Core Business Entities and Rules (Framework-independent)
│   ├── model/               # Core models (Paper, ResearchGap, Keyword, AnalysisReport)
│   └── exception/           # Custom domain-specific exceptions
├── port/                    # Core Ports / Interfaces
│   ├── inbound/             # Interfaces for inbound flow (Use Cases / Service interfaces)
│   └── outbound/            # Interfaces for outbound flow (Repository interfaces, Gemini service ports)
├── service/                 # Core business services implementing Inbound Ports
│   ├── GeminiAnalysisService.java
│   └── PaperManagementService.java
└── adapter/                 # Framework adapters mapping External entities to Domain Ports
    ├── inbound/web/         # REST Controllers, JSON request/response DTOs
    ├── outbound/database/   # Spring Data MongoDB Repositories and Entity converters
    └── outbound/gemini/     # WebClient adapters making HTTP requests to Gemini API
```

---

## 🚀 Future Development Steps

1. Create a `pom.xml` file defining dependencies for Spring Web, Spring Data MongoDB, Lombok, WebClient (`spring-boot-starter-webflux`), and test suites.
2. Initialize Spring Boot Application context class.
3. Configure connection parameters inside `src/main/resources/application.yml`.
4. Run locally with Maven:
   ```bash
   mvn spring-boot:run
   ```
