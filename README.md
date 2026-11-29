# AgriPro – Smart Crop Advisory System for Small and Marginal Farmers

[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB?logo=react&logoColor=black)](#)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)](#)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](#)
[![FastAPI](https://img.shields.io/badge/ML%20Microservice-FastAPI%20%2B%20PyTorch-009688?logo=fastapi&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?logo=tailwind-css&logoColor=white)](#)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#)

AgriPro is a production-grade, AI-driven agricultural advisory platform designed to help small and marginal farmers make scientific, data-driven decisions across the entire crop lifecycle.

---

## 📌 Project Overview

Over 86% of farmers in India cultivate land holdings smaller than two hectares. These farmers face volatile climatic patterns, delayed disease identification, fluctuating market prices, and limited agronomic guidance. 

**AgriPro** bridges this technological divide by providing:
1. **Intelligent Crop Selection:** Recommending optimal crops based on soil composition (N-P-K, pH) and agro-climatic forecasts.
2. **Plant Leaf Disease Detection:** Real-time foliar pathology diagnostics from smartphone leaf photos using deep Computer Vision neural networks.
3. **Preventive Disease Warnings:** Anticipating pathogen incubation risks before visual symptoms manifest by tracking sliding multi-day temperature and humidity patterns.
4. **Agentic Treatment Advisory:** Autonomous AI agents retrieving verified agronomy guidelines and translating them into regional Indian dialects (Telugu, Hindi).
5. **Crop Growth & Yield Monitoring:** Tracking biological phenology and Growing Degree Days (GDD) to project harvest yields per acre.
6. **Market Price & Sales Forecasting:** Time-series econometric models predicting APMC mandi commodity prices to identify optimal harvest sales windows.

---

## 🏗️ System Architecture

AgriPro is architected as a decoupled, multi-tier distributed application:

```
                              ┌─────────────────────────────────────────┐
                              │            React 18 + Vite              │
                              │      Tailwind CSS + Recharts UI         │
                              │           (Port: 5173)                  │
                              └────────────────────┬────────────────────┘
                                                   │
                                            HTTP REST APIs
                                                   │
                                                   ▼
                              ┌─────────────────────────────────────────┐
                              │         Node.js + Express API           │
                              │    JWT Auth + RBAC + MVC Controller     │
                              │           (Port: 5000)                  │
                              └───────┬─────────────────────────┬───────┘
                                      │                         │
                               Mongoose ODM               Internal HTTP
                                      │                         │
                                      ▼                         ▼
               ┌──────────────────────────────┐ ┌──────────────────────────────┐
               │      MongoDB Atlas Cloud     │ │  Python FastAPI Microservice │
               │  Users, Farms, Predictions   │ │    ML / Deep Learning Models │
               │                              │ │         (Port: 8000)         │
               └──────────────────────────────┘ └──────────────────────────────┘
```

---

## 📂 Project Structure

```
AgriPro/
├── client/                               # Frontend (React 18 + Vite + Tailwind CSS)
│   ├── public/
│   │   └── images/                       # High-resolution agricultural imagery
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/                   # ProtectedRoute, StatCard, PlaceholderState, Badge
│   │   │   └── layout/                   # PublicNavbar, PublicFooter, DashboardHeader, Sidebar
│   │   ├── context/                      # AuthContext (JWT session state, login, register, logout)
│   │   ├── pages/
│   │   │   ├── dashboard/                # Farmer Dashboard views (CropSelection, DiseaseDetection, etc.)
│   │   │   └── public/                   # Public views (LandingPage, AboutPage, FeaturesPage, Contact)
│   │   ├── services/                     # Centralized Axios HTTP client with Bearer interceptors
│   │   ├── App.jsx                       # Route hierarchy & Route Guards
│   │   └── main.jsx                      # Entrypoint
│   └── package.json
│
├── server/                               # Backend (Node.js + Express MVC)
│   ├── src/
│   │   ├── config/                       # MongoDB Atlas connection (DNS SRV resilient), Cloudinary
│   │   ├── controllers/                  # authController, farmController, healthController
│   │   ├── middleware/                   # JWT authMiddleware (protect, restrictTo), errorHandler
│   │   ├── models/                       # User, Farm, PredictionHistory Mongoose Schemas
│   │   ├── routes/                       # authRoutes, farmRoutes, healthRoutes
│   │   ├── utils/                        # apiResponse formatter, AppError class
│   │   ├── app.js                        # Express app (Helmet, CORS, Morgan)
│   │   └── server.js                     # Server bootstrap
│   ├── test-auth-suite.js                # 13/13 Automated integration test suite
│   └── package.json
│
├── ml-service/                           # AI/ML Inference Service (FastAPI)
│   ├── app/
│   │   ├── api/v1/endpoints/             # Crop, Disease, Preventive, and Market status routers
│   │   ├── core/config.py                # Pydantic Settings & CORS
│   │   └── main.py                       # FastAPI entrypoint
│   ├── models/                           # Directory for trained .pkl, .pt, and .h5 weights
│   └── requirements.txt                  # FastAPI, Uvicorn, Scikit-learn, PyTorch, Pandas
│
└── README.md                             # Project Documentation
```

---

## 🔐 Security & Authentication

* **Password Security:** Salted hashes generated via `bcryptjs` (10 rounds) before persisting to MongoDB Atlas. Plaintext passwords are never stored or logged.
* **Token Authentication:** Cryptographic **JSON Web Tokens (JWT)** generated on login/registration with a 7-day expiration window.
* **Role-Based Access Control (RBAC):** Distinct permissions separating `Farmer` accounts from `Admin` accounts. Privileged endpoints are gated with `restrictTo('Admin')`.
* **Frontend Route Guards:** `<ProtectedRoute>` inspects user credentials in `AuthContext` and blocks unauthenticated route traversal to the farmer dashboard.

---

## 🚀 Quickstart & Installation

### Prerequisites
* **Node.js:** v18.0.0 or higher
* **Python:** v3.10 or higher
* **MongoDB Atlas account**
* **Git**

---

### 1. Backend Setup (`server/`)
```bash
cd server
npm install
```

Create a `.env` file in `server/`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/agripro?retryWrites=true&w=majority
CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud_name>
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
ML_SERVICE_URL=http://localhost:8000
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```
API runs at **`http://localhost:5000`** (Health check: `/api/v1/health`).

---

### 2. Frontend Setup (`client/`)
```bash
cd client
npm install
```

Configure `client/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Start the Vite development server:
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

### 3. ML Inference Service Setup (`ml-service/`)
```bash
cd ml-service
python -m venv venv

# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
Interactive Swagger docs available at **`http://localhost:8000/docs`**.

---

## 🧪 Testing

The backend includes an automated end-to-end integration test suite verifying registration, validation, credential checks, JWT sessions, and RBAC restrictions against the live database:

```bash
cd server
node test-auth-suite.js
```
*Result:* **13/13 Tests Passing (0 Failures)**.

---

## 👨‍💻 Author

* **Aman Hemad** (Roll No: N210398)  
  *Department of Computer Science & Engineering*  
  *Rajiv Gandhi University of Knowledge Technologies (RGUKT Nuzvid)*  
  *GitHub:* [@AmanHemad](https://github.com/AmanHemad)

---

## 📄 License
This project is licensed under the MIT License.
