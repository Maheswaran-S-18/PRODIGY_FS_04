# ChatWave – Real-Time Chat Application

## 1. Project Overview

ChatWave is a full-stack real-time chat application developed as part of the Prodigy Infotech Full Stack Web Development Internship (Task 04).

The application allows users to create accounts, log in securely, join different chat rooms, and exchange messages instantly with other connected users.

It uses Node.js and Express.js for the backend, MongoDB for database storage, and Socket.IO for real-time communication.

## 2. Objectives

- Develop a real-time messaging application.
- Implement user registration and login.
- Provide secure user authentication.
- Enable communication between multiple users.
- Store chat messages in a database.
- Create a simple and responsive user interface.

## 3. Features

### User Authentication
- User registration.
- User login and logout.
- Password hashing using bcryptjs.
- JWT-based authentication.

### Real-Time Chat
- Instant message sending and receiving.
- Multiple users can communicate simultaneously.
- Messages are saved in MongoDB.
- Previous messages can be loaded when joining a room.

### Chat Rooms
The application includes four chat rooms:

- General
- Technology
- Gaming
- Education

### User Interface
- Simple and user-friendly design.
- Responsive layout.
- Login and registration forms.
- Chat dashboard and message area.

## 4. Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- Socket.IO

### Database
- MongoDB
- Mongoose

### Authentication and Security
- bcryptjs
- JSON Web Token (JWT)
- dotenv

## 5. Project Folder Structure

```text
realtime-chat-app/
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Message.js
│   │
│   ├── routes/
│   │   └── auth.js
│   │
│   └── server.js
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   └── index.html
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 6. Installation and Setup

### Step 1: Download the Project

Clone the repository or download the project files from GitHub.

### Step 2: Open the Project

Open the project folder in Visual Studio Code.

### Step 3: Install Dependencies

Open the VS Code terminal and run:

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the main project directory.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own MongoDB connection string and a private JWT secret.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### Step 5: Start the Application

Run the following command in the terminal:

```bash
npm run dev
```

The backend server will start on port 5000 after a successful database connection.

### Step 6: Open in Browser

Visit:

```text
http://localhost:5000
```

The ChatWave application will be displayed in your browser.

## 7. How to Use the Application

1. Open the ChatWave application.
2. Create a new account using the registration form.
3. Log in with your username and password.
4. Enter the chat dashboard.
5. Select a chat room.
6. Type a message and click the Send button.
7. Messages will appear in real time for other users in the same room.
8. Use the Logout option to exit your account.

## 8. Database Description

MongoDB is used to store application data.

### Users Collection

Stores registered user information, including:
- Username
- Hashed password

### Messages Collection

Stores chat messages, including:
- Sender information
- Sender username
- Chat room
- Receiver information, when applicable
- Message content
- Creation timestamp

## 9. Authentication and Security

The application includes basic security features:

- Passwords are hashed using bcryptjs before storage.
- JWT is used to authenticate users.
- Environment variables are used for sensitive configuration.
- Protected Socket.IO connections require valid authentication.
- Message content is rendered safely on the frontend.

## 10. API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

## 11. Socket.IO Functionality

Socket.IO provides real-time communication between connected users.

Main functionality includes:

- Establishing authenticated socket connections.
- Joining chat rooms.
- Loading previous room messages.
- Sending and receiving messages.
- Broadcasting messages to users in the same room.

## 12. Testing

The following functionalities were tested:

- User registration.
- User login.
- Password hashing.
- MongoDB database connection.
- Joining chat rooms.
- Sending and receiving messages.
- Real-time communication between two browser sessions.
- Message storage in MongoDB.
- Logout functionality.

## 13. Learning Outcomes

Through this project, I learned:

- Full-stack web application development.
- Backend development using Node.js and Express.js.
- MongoDB database integration.
- User authentication using JWT.
- Password security using bcryptjs.
- Real-time communication using Socket.IO.
- Frontend and backend integration.
- Testing and debugging a web application.

## 14. Future Enhancements

- Private one-to-one messaging.
- Online and offline user status.
- Image and file sharing.
- Message notifications.
- User profile management.
- Message search functionality.

## 15. Author

**Developed by:** Maheswaran

**Internship:** Prodigy Infotech – Full Stack Web Development

**Task:** Task 04 – Real-Time Chat Application

## 16. License

This project is developed for educational and internship purposes.
