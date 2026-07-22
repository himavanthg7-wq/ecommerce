# E-Commerce Product Catalog (Basic Level, MySQL)

A simple product catalog app with search, category filtering, price
filtering, and pagination — built with React on the frontend and
Node.js/Express/MySQL on the backend.

## Features

- Product listing with search (by name/description), category filter, and
  min/max price filter
- Backend pagination (page + limit query params)
- Add and delete products from the UI
- Relational database design: `products` table with a foreign key to a
  `categories` table
- Server-side input validation (name required, price/stock must be valid
  non-negative numbers)
- SQL queries using parameterized statements (prevents SQL injection) with
  a JOIN between products and categories
- Clean separation of config, models, controllers, routes, and middleware

## Project Structure

```
ecommerce-catalog/
├── backend/
│   ├── config/db.js         # MySQL connection pool
│   ├── controllers/          # Request handling logic
│   ├── middleware/            # Validation + error handler
│   ├── models/                 # Raw SQL query functions
│   ├── routes/                 # Express routes
│   ├── sql/schema.sql          # Database + tables + sample data
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/                # Axios instance
    │   ├── components/          # ProductCard, FiltersBar, AddProductForm
    │   ├── App.jsx
    │   └── main.jsx
    └── index.html
```

## Setup Instructions

### 1. Create the database

Make sure MySQL is installed and running locally, then run the schema
file, which creates the database, tables, and inserts some sample data:

```bash
mysql -u root -p < backend/sql/schema.sql
```

(Enter your MySQL root password when prompted.)

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your MySQL credentials:

```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecommerce_catalog
```

Start the server:

```bash
npm run dev
```

You should see `MySQL connected successfully` and `Server running on port 5000`.

### 3. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:3000`).

## API Endpoints

| Method | Endpoint             | Description                              |
|--------|-----------------------|--------------------------------------------|
| GET    | /api/products          | List products (search/filter/paginate)      |
| GET    | /api/products/:id      | Get a single product                          |
| POST   | /api/products          | Create a product                              |
| PUT    | /api/products/:id      | Update a product                              |
| DELETE | /api/products/:id      | Delete a product                              |
| GET    | /api/categories        | List all categories                            |
| POST   | /api/categories        | Create a category                              |

Query params supported on `GET /api/products`: `search`, `categoryId`,
`minPrice`, `maxPrice`, `page`, `limit`.

## Notes

- Kept intentionally basic: no ORM (queries are written directly with the
  `mysql2` driver using parameterized queries), no TypeScript, minimal UI.
- If you get an "ER_ACCESS_DENIED" error, double-check your `DB_USER` and
  `DB_PASSWORD` in `.env` match your local MySQL setup.
- If you get "ECONNREFUSED", make sure the MySQL server/service is running.
