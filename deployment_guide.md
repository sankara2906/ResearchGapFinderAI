# Production Deployment Guide: Render & Vercel

This guide outlines the step-by-step instructions for deploying your **Research Gap Finder AI** application to production using **Render** (for the Spring Boot backend API) and **Vercel** (for the React frontend interface).

---

## 1. Deploy the Spring Boot Backend on Render

Render will host your backend Spring Boot JAR.

### Step 1: Connect GitHub Repository
1. Log into your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository containing the project.

### Step 2: Configure Web Service Settings
Configure the web service with the following settings:
* **Name**: `research-gap-finder-api` (or any unique name)
* **Root Directory**: `backend`
* **Language**: `Java`
* **Build Command**: `./mvnw clean package -DskipTests` (or `mvn clean package -DskipTests`)
* **Start Command**: `java -jar target/*.jar`
* **Instance Type**: `Free` (or any tier of your choice)

### Step 3: Add Environment Variables
Under the **Environment** tab, click **Add Environment Variable** and specify:
1. `SPRING_DATA_MONGODB_URI` = `mongodb+srv://sankara2906_db_user:<password>@researchgapfinderai.xqtixcb.mongodb.net/research_gap_finder_ai?retryWrites=true&w=majority&appName=ResearchGapFinderAI` *(replace `<password>` with your actual MongoDB Atlas password)*
2. `GEMINI_API_KEY` = `YOUR_GEMINI_API_KEY`
3. `JWT_SECRET` = `YOUR_SECURE_JWT_SECRET_STRING` *(generate a long random secure string)*
4. `PORT` = `8080`

### Step 4: Deploy
Click **Create Web Service**. Render will build and deploy your Spring Boot JAR. Note down your backend URL (e.g. `https://research-gap-finder-api.onrender.com`).

---

## 2. Deploy the React Frontend on Vercel

Vercel will host and serve your static React SPA.

### Step 1: Install Vercel CLI (Optional) or Link Repo
You can connect Vercel directly to your GitHub repository in the Vercel Web Console.

### Step 2: Configure Vercel Project
When linking the repository in the Vercel dashboard:
1. Set **Framework Preset** to `Vite`.
2. Set **Root Directory** to `frontend`.
3. Under **Build and Development Settings**, confirm:
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   * `VITE_API_URL` = `https://YOUR_RENDER_BACKEND_URL` *(without trailing `/api`, e.g. `https://research-gap-finder-api.onrender.com`)*

### Step 3: Deploy
Click **Deploy**. Vercel will build and host your frontend on a secure custom URL (e.g. `https://research-gap-finder-ai.vercel.app`).

---

## 3. Verify Integration
1. Open your whitelisted Vercel URL.
2. Register a user and upload a manuscript file.
3. Check your MongoDB Atlas collections to verify the data is writing successfully.
