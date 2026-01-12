# Inventory Management System

A complete full-stack inventory management system with FastAPI backend and modern web frontend.

## 🏗️ Architecture

### Backend (FastAPI)
- JWT authentication with role-based permissions
- RESTful API with SQLite database
- User roles: Employee, Accountant
- Product CRUD operations

### Frontend (HTML/CSS/JavaScript)
- Modern, responsive web interface
- Real-time product management
- Role-based UI controls
- Mobile-friendly design

## 🚀 Quick Start

### 1. Start Backend Server
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

### 2. Start Frontend Server
```bash
cd frontend
python3 -m http.server 3000
```

### 3. Access Applications
- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:8001`
- **API Docs:** `http://localhost:8001/docs`

## 📁 Project Structure

```
Inventary_project/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # FastAPI application
│   │   ├── database.py     # Database configuration
│   │   ├── models.py       # SQLAlchemy models
│   │   ├── schemas.py      # Pydantic schemas
│   │   ├── auth.py         # Authentication logic
│   │   └── routers/
│   │       └── products.py # Product endpoints
│   ├── requirements.txt     # Python dependencies
│   ├── venv/            # Virtual environment
│   └── README.md         # Backend documentation
└── frontend/              # Web frontend
    ├── index.html         # Main HTML file
    ├── css/
    │   └── style.css    # Styling
    ├── js/
    │   ├── api.js        # API integration
    │   ├── auth.js       # Authentication
    │   ├── products.js   # Product management
    │   └── main.js      # Utilities
    └── README.md        # Frontend documentation
```

## Features

- JWT-based authentication
- Role-based access control (Employee, Accountant)
- CRUD operations for products
- SQLite database
- Password hashing with bcrypt
- CORS enabled for frontend integration

## User Roles and Permissions

| Action | Employee | Accountant |
|--------|----------|------------|
| Read products | ✅ | ✅ |
| Create product | ❌ | ✅ |
| Update product | ❌ | ✅ |
| Delete product | ❌ | ✅ |

## Setup Instructions

1. **Create and activate virtual environment:**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /register` - Create a new user
- `POST /login` - Get JWT token

### Products
- `GET /products/` - List all products (Employee & Accountant)
- `POST /products/` - Create a product (Accountant only)
- `GET /products/{id}` - Get a specific product (Employee & Accountant)
- `PUT /products/{id}` - Update a product (Accountant only)
- `GET /products/{id}/after-update` - Get all products after updating a specific product (Employee & Accountant)
- `DELETE /products/{id}` - Delete a product (Accountant only)

### Other
- `GET /` - Root endpoint
- `GET /health` - Health check

## Usage Examples

### 1. Register Users

**Register an Employee:**
```bash
curl -X POST "http://localhost:8000/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "employee1",
    "password": "password123",
    "role": "employee"
  }'
```

**Register an Accountant:**
```bash
curl -X POST "http://localhost:8000/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "accountant1",
    "password": "password123",
    "role": "accountant"
  }'
```

### 2. Login and Get Token

```bash
curl -X POST "http://localhost:8000/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=accountant1&password=password123"
```

This will return a JWT token like:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### 3. Use the API with Authentication

**Get all products (Employee or Accountant):**
```bash
curl -X GET "http://localhost:8000/products/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Create a product (Accountant only):**
```bash
curl -X POST "http://localhost:8000/products/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "quantity": 10
  }'
```

**Update a product (Accountant only):**
```bash
curl -X PUT "http://localhost:8000/products/1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 899.99,
    "quantity": 15
  }'
```

**Get all products after update (Employee or Accountant):**
```bash
curl -X GET "http://localhost:8000/products/1/after-update" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Test permissions (Employee trying to create product - should fail):**
```bash
curl -X POST "http://localhost:8000/products/" \
  -H "Authorization: Bearer EMPLOYEE_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mouse",
    "price": 25.99,
    "quantity": 50
  }'
# Returns: 403 Forbidden - "Not enough permissions - accountant role required"
```

## API Documentation

Once the server is running, you can access:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## Project Structure

```
backend/
└── app/
    ├── __init__.py
    ├── main.py
    ├── database.py
    ├── models.py
    ├── schemas.py
    ├── auth.py
    └── routers/
        ├── __init__.py
        └── products.py
```

## Database Models

### User
- `id`: Integer (Primary Key)
- `username`: String (Unique)
- `password`: String (Hashed)
- `role`: Enum (employee, accountant)

### Product
- `id`: Integer (Primary Key)
- `name`: String
- `price`: Float
- `quantity`: Integer

## Security Notes

- Change the `SECRET_KEY` in `auth.py` for production
- Use environment variables for sensitive configuration
- Consider using a production database like PostgreSQL
- Add rate limiting and other security measures for production
