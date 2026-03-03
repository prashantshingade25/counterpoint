# 🚀 Blog Backend (NestJS + Prisma + PostgreSQL)

This is the backend API for the Blog Platform built using **NestJS**,
**Prisma ORM**, and **PostgreSQL**.

------------------------------------------------------------------------

## 🛠 Tech Stack

-   NestJS
-   Prisma ORM
-   PostgreSQL
-   TypeScript
-   REST APIs

------------------------------------------------------------------------

## 📂 Project Structure

src/ ├── posts/ │ ├── posts.controller.ts │ ├── posts.service.ts │ ├──
prisma/ │ └── prisma.service.ts │ └── main.ts

prisma/ └── schema.prisma

------------------------------------------------------------------------

## ⚙️ Setup Instructions

### 1️⃣ Install Dependencies

npm install

### 2️⃣ Setup Environment Variables (.env)

DATABASE_URL="postgresql://username:password@localhost:5432/blogdb"
PORT=3000

### 3️⃣ Run Migration

npx prisma migrate dev --name init

### 4️⃣ Generate Prisma Client

npx prisma generate

### 5️⃣ Run Server

npm run start:dev

Server runs on: http://localhost:3000

------------------------------------------------------------------------

## 📌 API Endpoints

POST /posts GET /posts GET /posts/:slug

------------------------------------------------------------------------

## 🗄 Prisma Model

model Post { id Int @id @default(autoincrement()) title String slug
String @unique content String excerpt String publishedAt DateTime
@default(now()) tags String\[\] author String }

------------------------------------------------------------------------

## 🚀 Production Build

npm run build npm run start:prod

------------------------------------------------------------------------

## 👨‍💻 Author

Prashant Shingade\
Full Stack Developer
