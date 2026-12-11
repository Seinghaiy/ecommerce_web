# MyShop - E-commerce Website

Frontend: HTML, CSS, JavaScript. Backend: Node.js + Express. Database: MySQL.

## Requirements
- Node.js 18.11 or newer
- Docker Desktop (recommended), or MySQL 8 installed on your computer

## Start (with Docker)
Run in the `ecommerce-website` folder:

    docker compose up -d
    cd backend
    npm install
    npm start

Open http://localhost:3000

If `backend/.env` is missing, copy `backend/.env.example` to `backend/.env`.

## Start (without Docker, MySQL installed)
1. In MySQL Workbench, sign in as root and run:

        CREATE DATABASE myshop CHARACTER SET utf8mb4;
        CREATE USER 'myshop'@'localhost' IDENTIFIED BY 'myshop123';
        GRANT ALL PRIVILEGES ON myshop.* TO 'myshop'@'localhost';

2. Select the `myshop` database, then run `backend/database/schema.sql` and `seed.sql`.
3. In `backend/.env` set `DB_PORT=3306`.
4. In `backend`: `npm install`, then `npm start`.

## API
| Method | Address | Login needed |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | no |
| GET | /api/products, /api/products/:id | no |
| GET, POST | /api/cart | yes |
| PUT, DELETE | /api/cart/:productId | yes |
| GET, POST | /api/orders | yes |
| GET, PUT | /api/users/me | yes |

## Reset the database (deletes all data)
    docker compose down -v
    docker compose up -d

## Note
Practice project: the passwords in these files are for your own computer only. Change them
and JWT_SECRET before putting it online. There is no real payment.
