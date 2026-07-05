# ==============================================================================
# Multi-stage Root Dockerfile (Production Monolith Bundle Configuration)
# Packages static Frontend HTML/CSS/JS assets inside the build jar of Spring Boot.
# ==============================================================================

# --- Stage 1: Resource Bundling ---
FROM alpine:3.19 AS static_preparer
WORKDIR /app
COPY frontend/ /app/frontend/
# Prepare the static files directory for Spring Boot inclusion
RUN mkdir -p /app/static && cp -r /app/frontend/* /app/static/

# --- Stage 2: Java Backend build ---
FROM maven:3.9.6-eclipse-temurin-21-alpine AS backend_builder
WORKDIR /build

# Copy Maven descriptor files
COPY backend/pom.xml .
# Download dependencies (cached layer)
RUN mvn dependency:go-offline -B

# Copy backend source
COPY backend/src ./src
# Copy static frontend assets into backend resources so Spring Boot serves them
COPY --from=static_preparer /app/static/ ./src/main/resources/static/

# Package the final fat JAR file
RUN mvn clean package -DskipTests -B

# --- Stage 3: Runner ---
FROM eclipse-temurin:21-jre-alpine
LABEL maintainer="Research Gap Finder AI Team"
WORKDIR /opt/app

# Non-root system group & user configuration
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

# Copy jar from builder
COPY --from=backend_builder /build/target/*.jar app.jar

ENV PORT=8080
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
