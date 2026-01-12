# 🗄 SQLite Database Guide

## 📍 Database Location
```
/home/ts/Desktop/Inventary_project/backend/inventory.db
```

## 🛠️ Command Line Access

### Open Database
```bash
cd /home/ts/Desktop/Inventary_project/backend
sqlite3 inventory.db
```

### Basic Commands
```sql
-- List all tables
.tables

-- Show table structure
.schema users
.schema products

-- View all data
SELECT * FROM users;
SELECT * FROM products;

-- Count records
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM products;

-- Recent products
SELECT * FROM products ORDER BY id DESC LIMIT 5;

-- Search products
SELECT * FROM products WHERE name LIKE '%search_term%';
```

### Exit SQLite
```sql
.exit
```

## 🖥️ GUI Tools

### Install SQLite Browser
```bash
sudo apt install sqlitebrowser  # Ubuntu/Debian
brew install sqlite-browser     # macOS
```

### Open with GUI
```bash
sqlitebrowser /home/ts/Desktop/Inventary_project/backend/inventory.db
```

## 📊 Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key |
| username | TEXT | Unique username |
| password | TEXT | Hashed password |
| role | TEXT | 'employee' or 'accountant' |

### Products Table  
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key |
| name | TEXT | Product name |
| price | REAL | Product price |
| quantity | INTEGER | Stock quantity |

## 🔍 Common Queries

### User Management
```sql
-- Find user by username
SELECT * FROM users WHERE username = 'parmarvansh';

-- Count users by role
SELECT role, COUNT(*) FROM users GROUP BY role;

-- Recent users
SELECT * FROM users ORDER BY id DESC LIMIT 10;
```

### Product Management
```sql
-- All products
SELECT * FROM products;

-- Low stock products
SELECT * FROM products WHERE quantity < 10;

-- High value products
SELECT * FROM products WHERE price > 100;

-- Products by name
SELECT * FROM products WHERE name LIKE '%laptop%';

-- Total inventory value
SELECT SUM(price * quantity) FROM products;
```

## 📱 Export Data

### Export to CSV
```sql
.mode csv
.headers on
.output products.csv
SELECT * FROM products;
.output stdout
```

### Export to JSON
```sql
.mode json
.output products.json  
SELECT * FROM products;
.output stdout
```
