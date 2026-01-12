# 📦 Inventory Management System

A complete full-stack web application for inventory management with modern authentication and role-based permissions.

## 🚀 Features

- **🔐 JWT Authentication** - Secure user login/registration
- **👥 Role-Based Access** - Employee (read-only) & Accountant (full CRUD)
- **📦 Product Management** - Complete CRUD operations
- **🎨 Modern UI** - Responsive, mobile-friendly design
- **🔒 Security** - CORS protection, input validation
- **📚 API Documentation** - Auto-generated OpenAPI docs

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Lightweight database
- **JWT** - Stateless authentication
- **bcrypt** - Secure password hashing
- **Pydantic** - Data validation

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript ES6+** - Modern web standards
- **Fetch API** - HTTP requests
- **Font Awesome** - Icon library

## 🚀 Quick Start

### Prerequisites
- Python 3.7+
- Node.js (for frontend development)

### Installation & Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/inventory-management-system.git
   cd inventory-management-system
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   python3 -m http.server 3000
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8001
   - API Docs: http://localhost:8001/docs

## 📡 API Endpoints

### Authentication
- `POST /register` - Create new user
- `POST /login` - User authentication

### Products
- `GET /products/` - List all products
- `POST /products/` - Create product (Accountant only)
- `GET /products/{id}` - Get specific product
- `PUT /products/{id}` - Update product (Accountant only)
- `DELETE /products/{id}` - Delete product (Accountant only)
- `GET /products/{id}/after-update` - Get all products after update

## 👥 User Roles & Permissions

| Action | Employee | Accountant |
|---------|----------|------------|
| View Products | ✅ | ✅ |
| Create Product | ❌ | ✅ |
| Update Product | ❌ | ✅ |
| Delete Product | ❌ | ✅ |

## 📁 Project Structure

```
inventory-management-system/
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
├── frontend/              # Web frontend
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   └── style.css    # Styling
│   ├── js/
│   │   ├── api.js        # API integration
│   │   ├── auth.js       # Authentication
│   │   ├── products.js   # Product management
│   │   └── main.js      # Utilities
│   └── README.md        # Frontend documentation
├── PROJECT_DOCUMENTATION.md # Complete technical docs
└── README.md              # This file
```

## 🧪 Testing

### Backend Testing
```bash
# Run tests
cd backend
pytest

# Manual API testing
curl http://localhost:8001/
```

### Frontend Testing
- Open browser to http://localhost:3000
- Test registration, login, product operations
- Verify role-based permissions

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- SQL injection prevention
- Role-based access control

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make your changes
4. Add tests
5. Submit pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ using FastAPI and modern web technologies

---

**🎉 Ready to deploy and scale!**
