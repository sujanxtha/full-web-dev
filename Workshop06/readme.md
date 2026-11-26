# Workshop06 - Full Stack Blog Application

## Overview

A full-stack blog application developed using React, Node.js,
Express and MongoDB. The application allows users to create,
view, edit and delete blog posts.

## Technologies Used

- React
- Vite
- React Router
- Axios
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- CSS
- Thunder Client

## Features

- Display all blog posts
- View individual blog posts
- Create new blog posts
- Edit existing blog posts
- Delete blog posts
- Reusable post form
- Required field validation
- Responsive user interface
- REST API with JSON responses

## Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Created a .env file containing:



Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:3000

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| GET | /api/posts/:id | Get a single post |
| POST | /api/posts | Create a post |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |

## Testing

I tested all CRUD operations using Thunder Client
and the React user interface.

I also successfully completed the frontend production
build and ESLint checks without any errors.

## Learning Outcomes

Through this workshop, I learned how to connect a React
frontend to an Express backend, perform CRUD operations
with MongoDB, implement React Router and develop reusable
React components.