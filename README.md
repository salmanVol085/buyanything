    # BuyAnything E-Commerce Platform

BuyAnything is a full-featured e-commerce application consisting of a FastAPI backend and a React (Vite) frontend.

## Features

-   **Backend**: FastAPI, SQLAlchemy (Async), Pydantic, JWT Authentication.
-   **Frontend**: React, Redux Toolkit, TailwindCSS, React Router.
-   **Database**: SQLite (Default for Dev) / MySQL (Production ready).
-   **Functionality**:
    -   User Authentication (Login/Register).
    -   Product Catalog (Search, Filter, Sort).
    -   Shopping Cart & Checkout.
    -   User Dashboard (Order History).
    -   Admin Panel (Product/Order Management).

## Prerequisites

-   Python 3.10+
-   Node.js 18+
-   Git

## Getting Started

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the development server:

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.
API Documentation: `http://localhost:8000/docs`.

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Admin Access

If you have seeded the database or want to access the admin panel:
1.  Register a new user via the frontend.
2.  Manually update the user's `is_superuser` flag to `True` in the database (or use a seed script if available).
3.  Navigate to `/admin` in the frontend.

## Project Structure

```
buyanything/
├── backend/            # FastAPI Application
│   ├── app/
│   │   ├── api/        # API Routes
│   │   ├── core/       # Config & Security
│   │   ├── models/     # Database Models
│   │   └── schemas/    # Pydantic Schemas
├── frontend/           # React Application
│   ├── src/
│   │   ├── components/ # Reusable UI Components
│   │   ├── pages/      # Route Pages
│   │   └── store/      # Redux Store
└── docker-compose.yml  # Docker Deployment Config
```
