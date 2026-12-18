# Expense Tracker

A full-stack expense tracking application built with modern web technologies. Track, manage, and analyze your expenses with an intuitive user interface and secure backend.

## Features

- **User Authentication**: Secure login and registration with JWT-based authentication
- **Expense Management**: Create, read, update, and delete expense records
- **Dashboard**: View expense summary and analytics
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant UI updates when expenses are modified
- **Docker Support**: Easy deployment with Docker Compose

## Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL
- **Authentication**: JWT with Python-Jose
- **ORM**: SQLAlchemy
- **Server**: Uvicorn

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Routing**: React Router v7
- **Styling**: CSS

## Project Structure

```
expense-tracker/
├── backend/                    # Python FastAPI backend
│   ├── app.py                 # Main application entry
│   ├── auth.py                # Authentication logic
│   ├── database.py            # Database configuration
│   ├── models.py              # SQLAlchemy models
│   ├── requirements.txt        # Python dependencies
│   ├── Dockerfile             # Backend container config
│   └── routes/
│       ├── auth.py            # Auth endpoints
│       └── expense.py          # Expense endpoints
│
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── main.jsx           # Entry point
│   │   ├── App.jsx            # Root component
│   │   ├── index.css          # Global styles
│   │   ├── components/        # Reusable components
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── ExpenseList.jsx
│   │   │   └── SummaryCard.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   └── services/
│   │       └── api.js         # API client configuration
│   ├── package.json           # Node.js dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── eslint.config.js       # ESLint configuration
│   ├── Dockerfile             # Frontend container config
│   └── index.html             # HTML template
│
└── docker-compose.yml         # Docker orchestration
```

## Prerequisites

- **Node.js** (v16 or higher) - for frontend development
- **Python** (v3.9 or higher) - for backend development
- **PostgreSQL** (v14 or higher) - for database
- **Docker & Docker Compose** (optional) - for containerized deployment

## Installation

### Option 1: Local Development

#### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables (create `.env` file in backend directory):
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/expense_tracker
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

5. Create database and tables:
```bash
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
```

6. Run the backend server:
```bash
uvicorn app:app --reload
```

The backend will be available at `http://localhost:8000`

#### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in frontend directory:
```env
VITE_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Option 2: Docker Compose

1. Ensure Docker and Docker Compose are installed

2. Create a `.env` file in the project root:
```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
DATABASE_URL=postgresql://postgres:postgres@expense_db:5432/expense_tracker
SECRET_KEY=your-secret-key-here
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000`
   - API Docs: `http://localhost:8000/docs`

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
uvicorn app:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout

### Expenses
- `GET /api/expenses` - Get all expenses (requires authentication)
- `POST /api/expenses` - Create a new expense (requires authentication)
- `GET /api/expenses/{id}` - Get expense details
- `PUT /api/expenses/{id}` - Update an expense
- `DELETE /api/expenses/{id}` - Delete an expense

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend
- `uvicorn app:app --reload` - Start with auto-reload
- `uvicorn app:app` - Start production server

## Environment Variables

### Backend (.env)
```
DATABASE_URL          # PostgreSQL connection string
SECRET_KEY            # JWT secret key
ALGORITHM             # JWT algorithm (default: HS256)
ACCESS_TOKEN_EXPIRE_MINUTES  # Token expiration time
```

### Frontend (.env)
```
VITE_API_URL          # Backend API URL
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify `DATABASE_URL` is correctly set
- Check database credentials in `.env`

### CORS Errors
- Verify backend is running on the correct port
- Check API URL configuration in frontend `.env`

### Port Already in Use
- Change the port in the respective configuration
- Frontend: `npm run dev -- --port 5174`
- Backend: `uvicorn app:app --port 8001`

## Future Enhancements

- [ ] Expense categories and tags
- [ ] Data export (CSV, PDF)
- [ ] Budget tracking and alerts
- [ ] Multi-currency support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reporting
- [ ] User profile customization
- [ ] Social sharing features

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues or questions, please open an issue on the repository.

---

**Happy Expense Tracking! 💰**
