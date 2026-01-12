# Inventory Management System - Complete Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Backend Architecture](#backend-architecture)
4. [Frontend Architecture](#frontend-architecture)
5. [Backend-Frontend Connection](#backend-frontend-connection)
6. [Authentication Flow](#authentication-flow)
7. [API Endpoints Documentation](#api-endpoints-documentation)
8. [Database Schema](#database-schema)
9. [Security Implementation](#security-implementation)
10. [Methods and Technologies Used](#methods-and-technologies-used)
11. [File Structure Explanation](#file-structure-explanation)
12. [Deployment Guide](#deployment-guide)

---

## 🎯 Project Overview

The Inventory Management System is a full-stack web application that provides role-based product inventory management with JWT authentication. It consists of a FastAPI backend and a modern HTML/CSS/JavaScript frontend.

### Key Features
- **User Authentication**: JWT-based login/registration system
- **Role-Based Access Control**: Employee (read-only) and Accountant (full CRUD) roles
- **Product Management**: Complete CRUD operations for inventory items
- **Real-time Updates**: Live product data synchronization
- **Responsive Design**: Mobile-friendly interface
- **Security**: CORS protection, input validation, password hashing

---

## 🏗️ System Architecture

```
┌─────────────────┐    HTTP/HTTPS     ┌─────────────────┐
│   Frontend       │ ◄──────────────► │   Backend       │
│  (Port 3000)     │                  │  (Port 8001)     │
│                 │                  │                 │
│ • HTML/CSS/JS   │                  │ • FastAPI       │
│ • JWT Auth      │                  │ • SQLAlchemy    │
│ • API Calls     │                  │ • SQLite DB     │
│ • UI Components │                  │ • JWT Tokens    │
└─────────────────┘                  └─────────────────┘
                      │
                      ▼
              ┌─────────────────┐
              │   SQLite DB     │
              │  (inventory.db) │
              │                 │
              │ • Users Table   │
              │ • Products Table│
              └─────────────────┘
```

---

## 🔧 Backend Architecture

### Technology Stack
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: ORM for database operations
- **SQLite**: Lightweight database
- **JWT**: JSON Web Tokens for authentication
- **bcrypt**: Password hashing
- **Pydantic**: Data validation and serialization
- **Uvicorn**: ASGI server

### Core Components

#### 1. **Database Layer (`database.py`)**
```python
# Database configuration and session management
- SQLAlchemy engine setup
- SessionLocal for database connections
- get_db() dependency for endpoint access
- Base class for model definitions
```

#### 2. **Models (`models.py`)**
```python
# Database table definitions
class User(Base):
    - id (Primary Key)
    - username (Unique)
    - password (Hashed)
    - role (Enum: employee/accountant)

class Product(Base):
    - id (Primary Key)
    - name (String)
    - price (Float)
    - quantity (Integer)
```

#### 3. **Schemas (`schemas.py`)**
```python
# Pydantic models for request/response validation
- UserCreate: Registration data
- UserResponse: User profile data
- Token: JWT response
- ProductCreate/Update/Response: Product operations
```

#### 4. **Authentication (`auth.py`)**
```python
# Security and authentication logic
- Password hashing/verification (bcrypt)
- JWT token generation/decoding
- Role-based access control dependencies
- User authentication functions
```

#### 5. **API Routes (`routers/products.py`)**
```python
# Product management endpoints
- GET /products/ - List all products
- POST /products/ - Create product (Accountant only)
- GET /products/{id} - Get specific product
- PUT /products/{id} - Update product (Accountant only)
- DELETE /products/{id} - Delete product (Accountant only)
- GET /products/{id}/after-update - Get all products after update
```

#### 6. **Main Application (`main.py`)**
```python
# FastAPI app configuration
- CORS middleware setup
- Router inclusion
- Authentication endpoints
- Root and health check endpoints
```

---

## 🎨 Frontend Architecture

### Technology Stack
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **Vanilla JavaScript**: No framework dependencies
- **Font Awesome**: Icons
- **Fetch API**: HTTP requests

### Core Components

#### 1. **HTML Structure (`index.html`)**
```html
# Single-page application structure
- Login/Registration sections
- Dashboard with navigation
- Product grid layout
- Modal dialogs for product operations
- Loading overlays and notifications
```

#### 2. **CSS Styling (`css/style.css`)**
```css
# Modern responsive design
- Grid and flexbox layouts
- CSS animations and transitions
- Mobile-first responsive design
- Component-based styling
- Dark/light theme support
```

#### 3. **JavaScript Modules**

##### API Layer (`js/api.js`)
```javascript
// HTTP request handling
class API {
    - request() method for all HTTP operations
    - Token management (localStorage)
    - Error handling
    - Request/response interceptors
}

// API endpoints
const authAPI = {
    login(), register()
}

const productAPI = {
    getAll(), getById(), create(), update(), delete()
}
```

##### Authentication (`js/auth.js`)
```javascript
// User authentication management
class AuthManager {
    - login() - User login with token storage
    - register() - User registration
    - logout() - Session cleanup
    - showDashboard() - UI state management
    - Role-based UI control
}
```

##### Product Management (`js/products.js`)
```javascript
// Product operations
class ProductManager {
    - loadProducts() - Fetch and display products
    - addProduct() - Create new product
    - updateProduct() - Modify existing product
    - deleteProduct() - Remove product
    - renderProducts() - UI rendering
}
```

##### Utilities (`js/main.js`)
```javascript
// Global utility functions
- showLoading()/hideLoading() - Loading states
- showToast() - Notification system
- closeModal() - Modal management
- Keyboard shortcuts
- Error handling
```

---

## 🔗 Backend-Frontend Connection

### 1. **CORS Configuration**
```python
# Backend CORS setup (main.py)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)
```

### 2. **API Communication Flow**
```
Frontend Request → API Layer → Backend Endpoint → Database → Response → Frontend Update
```

### 3. **Authentication Flow**
```
1. Frontend sends credentials to /login
2. Backend validates and returns JWT token
3. Frontend stores token in localStorage
4. Subsequent requests include Authorization header
5. Backend validates token and processes request
```

### 4. **Request/Response Pattern**
```javascript
// Frontend API call
const response = await api.post('/endpoint', data);

// Backend endpoint
@app.post("/endpoint")
async def endpoint(data: Schema, current_user: User = Depends(get_current_user)):
    # Process request
    return response_data
```

---

## 🔐 Authentication Flow

### 1. **User Registration**
```
Frontend: POST /register
├── Request Body: {username, password, role}
├── Backend: Validate input, hash password, create user
└── Response: User profile data
```

### 2. **User Login**
```
Frontend: POST /login (form data)
├── Request: username, password
├── Backend: Validate credentials, generate JWT
└── Response: {access_token, token_type}
```

### 3. **Authenticated Requests**
```
Frontend: Request with Authorization header
├── Header: Bearer <jwt_token>
├── Backend: Decode token, extract user info
├── Check role permissions
└── Process request or return 403/401
```

### 4. **Token Structure**
```json
{
  "sub": "username",
  "role": "employee|accountant", 
  "exp": 1234567890
}
```

---

## 📡 API Endpoints Documentation

### Authentication Endpoints

#### POST /register
- **Purpose**: Create new user account
- **Request Body**: `{username, password, role}`
- **Response**: `{id, username, role}`
- **Access**: Public

#### POST /login
- **Purpose**: Authenticate user and get token
- **Request**: Form data with username, password
- **Response**: `{access_token, token_type}`
- **Access**: Public

### Product Endpoints

#### GET /products/
- **Purpose**: List all products
- **Response**: `[{id, name, price, quantity}]`
- **Access**: Employee, Accountant

#### POST /products/
- **Purpose**: Create new product
- **Request Body**: `{name, price, quantity}`
- **Response**: `{id, name, price, quantity}`
- **Access**: Accountant only

#### GET /products/{id}
- **Purpose**: Get specific product
- **Response**: `{id, name, price, quantity}`
- **Access**: Employee, Accountant

#### PUT /products/{id}
- **Purpose**: Update product
- **Request Body**: `{name?, price?, quantity?}`
- **Response**: `{id, name, price, quantity}`
- **Access**: Accountant only

#### DELETE /products/{id}
- **Purpose**: Delete product
- **Response**: 204 No Content
- **Access**: Accountant only

#### GET /products/{id}/after-update
- **Purpose**: Get all products after update
- **Response**: `[{id, name, price, quantity}]`
- **Access**: Employee, Accountant

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR UNIQUE NOT NULL,
    password VARCHAR NOT NULL,
    role VARCHAR NOT NULL  -- 'employee' or 'accountant'
);
```

### Products Table
```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name VARCHAR NOT NULL,
    price REAL NOT NULL,
    quantity INTEGER NOT NULL
);
```

---

## 🛡️ Security Implementation

### 1. **Password Security**
```python
# bcrypt hashing with salt
def get_password_hash(password):
    return pwd_context.hash(password)

# Password verification
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)
```

### 2. **JWT Security**
```python
# Token generation with expiration
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
```

### 3. **Role-Based Access Control**
```python
# Dependency injection for role checking
def require_accountant(current_user: User = Depends(get_current_active_user)):
    if current_user.role != UserRole.accountant:
        raise HTTPException(status_code=403, detail="Accountant role required")
    return current_user
```

### 4. **Input Validation**
```python
# Pydantic schemas for validation
class ProductCreate(BaseModel):
    name: str
    price: float = Field(gt=0)
    quantity: int = Field(ge=0)
```

---

## 🛠️ Methods and Technologies Used

### Backend Technologies

#### FastAPI Framework
- **Purpose**: Modern, fast web framework for building APIs
- **Benefits**: Automatic documentation, type hints, async support
- **Usage**: REST API endpoints, dependency injection, middleware

#### SQLAlchemy ORM
- **Purpose**: Database toolkit and ORM
- **Benefits**: Database abstraction, relationship management
- **Usage**: Model definitions, database operations

#### JWT Authentication
- **Purpose**: Stateless authentication
- **Benefits**: Scalable, secure, no server-side session storage
- **Usage**: Token generation, validation, user identification

#### bcrypt Password Hashing
- **Purpose**: Secure password storage
- **Benefits**: Salted hashing, slow hashing algorithm
- **Usage**: Password hashing and verification

#### CORS Middleware
- **Purpose**: Cross-origin resource sharing
- **Benefits**: Secure frontend-backend communication
- **Usage**: Allow frontend on different port to access API

### Frontend Technologies

#### Modern JavaScript (ES6+)
- **Purpose**: Dynamic web functionality
- **Features**: Classes, async/await, fetch API
- **Usage**: API communication, state management, UI updates

#### CSS3 with Grid/Flexbox
- **Purpose**: Modern responsive layouts
- **Features**: Grid layouts, flexbox, animations
- **Usage**: Responsive design, component styling

#### Fetch API
- **Purpose**: HTTP requests from browser
- **Benefits**: Promise-based, modern replacement for XMLHttpRequest
- **Usage**: API calls to backend

#### Local Storage
- **Purpose**: Client-side data persistence
- **Benefits**: Session persistence, offline capability
- **Usage**: JWT token storage, user session management

---

## 📁 File Structure Explanation

### Backend Structure
```
backend/
├── app/
│   ├── __init__.py          # Package initialization
│   ├── main.py             # FastAPI app, CORS, endpoints
│   ├── database.py         # Database configuration
│   ├── models.py           # SQLAlchemy models
│   ├── schemas.py          # Pydantic schemas
│   ├── auth.py             # Authentication logic
│   └── routers/
│       ├── __init__.py     # Router package init
│       └── products.py     # Product endpoints
├── requirements.txt        # Python dependencies
├── venv/                   # Virtual environment
└── README.md              # Backend documentation
```

### Frontend Structure
```
frontend/
├── index.html             # Main HTML file (SPA)
├── css/
│   └── style.css          # Complete styling
├── js/
│   ├── api.js             # API layer, HTTP requests
│   ├── auth.js            # Authentication management
│   ├── products.js        # Product operations
│   └── main.js            # Utilities, global functions
└── README.md             # Frontend documentation
```

---

## 🚀 Deployment Guide

### Development Setup

#### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

#### 2. Frontend Setup
```bash
cd frontend
python3 -m http.server 3000
```

### Production Considerations

#### Backend Production
```bash
# Use production server
pip install gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8001

# Environment variables
export DATABASE_URL="postgresql://user:pass@localhost/db"
export SECRET_KEY="production-secret-key"
```

#### Frontend Production
```bash
# Use production web server (nginx, apache)
# Or deploy to static hosting (Vercel, Netlify)
# Update API_BASE_URL in js/api.js
```

#### Security Enhancements
- Use HTTPS in production
- Implement rate limiting
- Add input sanitization
- Use production database (PostgreSQL)
- Environment variable configuration
- Regular security updates

---

## 🔄 Data Flow Examples

### User Registration Flow
```
1. User fills registration form (Frontend)
2. Frontend validates input
3. POST /register with user data
4. Backend validates and hashes password
5. Create user in database
6. Return user profile
7. Frontend shows success message
8. Redirect to login
```

### Product Creation Flow
```
1. Accountant clicks "Add Product" (Frontend)
2. Modal opens with form
3. User fills product details
4. Frontend validates input
5. POST /products/ with product data
6. Backend validates JWT token
7. Check user role (accountant required)
8. Create product in database
9. Return created product
10. Frontend updates product grid
11. Show success notification
```

### Authentication Check Flow
```
1. User accesses protected route
2. Frontend checks for JWT token
3. Include Authorization header
4. Backend decodes JWT token
5. Extract user information
6. Validate token expiration
7. Check role permissions
8. Process request or deny access
```

---

## 🎯 Key Design Decisions

### 1. **JWT over Sessions**
- Stateless authentication
- Scalable architecture
- Mobile-friendly
- No server-side session storage

### 2. **SQLite for Development**
- Zero configuration
- Portable database
- Easy setup and testing
- Production-ready upgrade path to PostgreSQL

### 3. **Vanilla JavaScript**
- No framework dependencies
- Fast loading times
- Better understanding of core concepts
- Easier debugging and maintenance

### 4. **Role-Based Access Control**
- Clear permission model
- Easy to extend with new roles
- Database-driven permissions
- Frontend and backend validation

### 5. **CORS Configuration**
- Secure cross-origin communication
- Development-friendly setup
- Production-ready security
- Flexible origin management

---

## 📊 Performance Considerations

### Backend Optimization
- Database indexing on primary keys
- Efficient SQLAlchemy queries
- JWT token expiration management
- Connection pooling for production

### Frontend Optimization
- Lazy loading of product data
- Efficient DOM manipulation
- Minimal external dependencies
- Optimized CSS animations

### Security Performance
- bcrypt cost factor balancing
- JWT token size optimization
- Input validation efficiency
- Rate limiting implementation

---

## 🔮 Future Enhancements

### Backend Improvements
- Database migration system
- API versioning
- Advanced search and filtering
- Bulk operations
- Audit logging

### Frontend Enhancements
- Progressive Web App (PWA)
- Offline functionality
- Advanced data visualization
- Real-time notifications
- Mobile app development

### Security Enhancements
- Two-factor authentication
- API rate limiting
- Advanced input validation
- Security headers implementation
- Regular security audits

---

This documentation provides a comprehensive understanding of the Inventory Management System's architecture, implementation, and operation. The system demonstrates modern full-stack development practices with proper separation of concerns, security implementation, and user experience considerations.
