# API REST – ExpressJS + Prisma + MySQL
A simple RESTful API built with Express.js, Prisma ORM, and MySQL.
This project demonstrates a basic user management system with CRUD operations.

## 🚀 Features
  - Express.js server
  - Prisma ORM integration with MySQL
  - User & Post models
  - Structured project with routes, models, and Prisma schema

## 📂 Project Structure
.
├── bin/
├── generated/            # Prisma client output (if custom)
├── node_modules/
├── prisma/
│   └── schema.prisma     # Prisma schema
├── routes/
│   └── users.js          # User routes
├── public/
├── app.js                # Express app
├── .env                  # Environment variables
├── package.json
└── README.md

## ⚙️ Installation & Setup
  ### 1️⃣ Clone the repository
  ```bash
  git clone https://github.com/<your-username>/<your-repo>.git
  cd <your-repo>
  ```
  ### 2️⃣ Install dependencies
  ```bash
    npm install
  ```
  ### 3️⃣ Configure environment variables
  ```bash
    DATABASE_URL="mysql://user:password@localhost:3306/dbname"
    PORT=3000
  ```
  ### 4️⃣ Prisma setup
  ```bash
    npx prisma migrate dev --name init
    npx prisma generate
  ```
  ### 5️⃣ Start the server
  ```bash
    npm start
    or
    npm run dev
  ```
  
## 📖 Tech Stack
  - Express.js
  - Prisma ORM
  - MySQL
  - Nodemon (for development)