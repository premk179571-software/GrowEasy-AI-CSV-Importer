# AI CSV Importer

An AI-powered CSV importing application that allows users to upload CSV files, preview data, map columns using AI, and import the data into a database.

---

## Features

- Upload CSV files
- Preview uploaded data
- AI-powered column mapping
- Import CSV data into the database
- Responsive and user-friendly interface

---

## Tech Stack

### Frontend
- Next.js
- React
- Tailwind CSS

### Backend
- FastAPI
- SQLAlchemy
- PostgreSQL

### AI
- OpenAI API

---

## Project Structure

```
csv_importer/
├── frontend/
├── backend/
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone <your-github-repository-url>
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend

Create a `.env` file:

```env
DATABASE_URL=your_database_url
OPENAI_API_KEY=your_openai_api_key
FRONTEND_ORIGIN=https://grow-easy-ai-csv-importer-mu.vercel.app
```

### Frontend

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://your-render-backend.onrender.com
```

---

## Live Demo

Frontend:

https://grow-easy-ai-csv-importer-mu.vercel.app

Backend:

https://groweasy-ai-csv-importer-pho2.onrender.com/

---

## GitHub Repository

https://github.com/premk179571-software/GrowEasy-AI-CSV-Importer.

---

## Author

Prem Kumar