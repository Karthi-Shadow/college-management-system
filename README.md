# College Management System

Hi! 👋

This is my College Management System project, which I developed using the MERN stack. The main idea of this project is to make college management easier by managing students, faculty, courses, and departments in one place.

I also worked on user registration, login authentication, and profile picture uploads.

## Technologies Used

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT and Bcrypt.js
- **File Upload:** Multer

## Features

- User registration and login
- Secure password storage
- User authentication using JWT
- Logout functionality
- Profile picture upload
- Student details management
- Faculty details management
- Course management
- Department management
- Protected API routes

## Project Structure

```text
college-management-system
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
├── frontend
│   ├── public
│   └── src
│       ├── assets
│       ├── services
│       ├── App.jsx
│       ├── Login.jsx
│       └── Register.jsx
│
└── README.md
```

## How to Run the Project

**1. Clone the repository**

```bash
git clone https://github.com/Karthi-Shadow/college-management-system.git
```

**2. Install backend dependencies**

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and add your MongoDB connection URL and JWT secret.

**3. Start the backend**

Run the start script configured in the backend `package.json`.

**4. Install frontend dependencies**

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

**5. Open the application**

Go to `http://localhost:5173` in your browser.

## What I Learned

While working on this project, I learned how to connect React with a Node.js backend, work with MongoDB, create APIs, implement authentication, and handle image uploads.

This project also helped me understand how frontend and backend communicate in a full-stack application.

## Developer

**Karthi-Shadow**

GitHub: [My GitHub Profile](https://github.com/Karthi-Shadow)

Thanks for checking out my project! 😊
