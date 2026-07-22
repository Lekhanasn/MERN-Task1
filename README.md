# 🛍️ MERN Product Catalog

A clean, modern, and lightweight **full-stack Product Catalog** application built using the **MERN Stack (MongoDB, Express.js, React, and Node.js)**. The application allows users to manage products through a responsive React frontend connected to a RESTful Express API with MongoDB for persistent data storage.

---

## 🚀 Features

* ➕ Add new products
* 📋 View all products
* ✏️ Update existing products
* ❌ Delete products
* 🔄 Full CRUD functionality
* ⚛️ Dynamic React frontend
* 🌐 RESTful API integration
* 💾 MongoDB database with Mongoose
* 🔒 Environment variable support using Dotenv
* 🌍 CORS enabled for frontend-backend communication
* 📱 Clean and responsive user interface

---

## 🛠️ Tech Stack

### Frontend

* React.js (v19)
* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Tools

* Nodemon
* Dotenv
* Git
* GitHub

---

## 📁 Project Structure

```text
MERN-Task1/
│
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Card.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

* Node.js (v16 or later)
* MongoDB (Local or MongoDB Atlas)
* Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/MERN-Task1.git
cd MERN-Task1
```

---

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the **backend** folder and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

or

```bash
node server.js
```

---

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The application will open at:

```
http://localhost:3000
```

---

## 🔌 REST API Endpoints

| Method | Endpoint        | Description           |
| ------ | --------------- | --------------------- |
| GET    | `/products`     | Retrieve all products |
| POST   | `/products`     | Add a new product     |
| PUT    | `/products/:id` | Update a product      |
| DELETE | `/products/:id` | Delete a product      |

---

## 📦 Product Schema

```javascript
{
  name: String,
  price: Number
}
```

---

## 🔄 Application Workflow

```text
React Frontend
       │
       ▼
REST API Requests
       │
       ▼
Express.js Server
       │
       ▼
Mongoose
       │
       ▼
MongoDB Database
```

---

## 📚 Key Concepts Used

* MERN Stack Architecture
* React Components
* React Hooks
* RESTful APIs
* Express Routing
* MongoDB Integration
* Mongoose Models
* CRUD Operations
* Environment Variables
* CORS Configuration
* Git & GitHub

---

## 🎯 Learning Outcomes

This project helped in understanding:

* Full-stack web development using MERN
* Building REST APIs with Express.js
* Connecting React with Node.js backend
* MongoDB database operations using Mongoose
* CRUD application development
* API communication between frontend and backend
* Project structure and version control using GitHub

---

## 🚀 Future Improvements

* Product image upload
* Product categories
* Search and filter functionality
* Product sorting
* User authentication (JWT)
* Pagination
* Responsive dashboard
* Cloud deployment (Render, Vercel, MongoDB Atlas)

---

## 👩‍💻 Author

**Lekhana S N**

* GitHub: https://github.com/Lekhanasn

---

## 📄 License

This project is created for educational and learning purposes as part of a MERN Stack assignment.
