# Advanced AI Demand Forecasting System

Project Overview:

The Advanced AI Demand Forecasting System is a full-stack web application developed to predict future product demand using AI-based forecasting techniques.  

The system allows users to upload sales datasets, visualize analytics through interactive dashboards, generate AI forecast predictions, and download reports in PDF or Excel format.

This project helps businesses analyze sales trends, understand customer demand, and improve inventory planning using data-driven insights.

---

 # Features

- User Authentication (Login & Registration)
- Interactive Dashboard
- AI Forecast Prediction Graphs
- Monthly Sales Trend Analysis
- Top Products Analytics
- Dataset Upload Functionality
- PDF Report Export
- Excel Report Export
- Responsive UI Design
- REST API Integration
- Data Visualization using Charts

---

# Technologies Used

## Frontend
- React.js
- React Router DOM
- Axios
- Recharts
- CSS

## Backend
- FastAPI
- Python
- Pandas
- NumPy
- SQLAlchemy
- JWT Authentication

## Database
- MySQL

---

# Project Modules

## 1. Authentication Module
Handles:
- User Registration
- User Login
- JWT Token Authentication

---

## 2. Dashboard Module
Displays:
- Total Sales
- Forecast Accuracy
- Revenue Growth
- Monthly Sales Charts
- Top Products Graphs
- AI Prediction Analytics

---

## 3. Forecast Module
Provides:
- Future Demand Prediction
- Sales Forecast Charts
- Product Demand Trends
- AI-based Analytics

---

## 4. Upload Dataset Module
Allows users to:
- Upload CSV datasets
- Process sales data
- Store uploaded files

---

## 5. Reports Module
Generates:
- PDF Reports
- Excel Reports
- Forecast Summaries

---

## 6. Settings Module
Allows users to:
- Update Profile Information
- Manage Account Settings

---

# Folder Structure

```bash
frontend/
backend/
README.md
.gitignore
```

---

# Installation Steps

## Clone Repository

```bash
git clone <repository-url>
```

---

# Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# API Endpoints

## Authentication APIs

- POST /register
- POST /login

## Forecast APIs

- GET /forecast
- POST /upload-dataset

## Report APIs

- GET /reports

---

# AI Forecasting Workflow

1. Upload historical sales dataset
2. Backend processes dataset using Pandas
3. AI forecasting logic analyzes sales trends
4. Dashboard visualizes forecast analytics
5. Reports can be exported as PDF or Excel

---

# Future Enhancements

- Real-time AI forecasting
- Machine Learning model integration
- Cloud deployment
- Email notifications
- Advanced analytics dashboard

---

# Conclusion

This project demonstrates a complete AI-powered forecasting system using modern full-stack technologies.  

It combines frontend visualization, backend APIs, AI-based analytics, and report generation into a single scalable application.

---