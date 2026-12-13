
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Message = require("./models/Message");
const authRoutes = require("./routes/auth");

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/api/auth", authRoutes);

// Health Check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Chat Server is running"
    });
});

// Authenticate Socket Connections
io.use((socket, next) => {
    try {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded;

        next();
    } catch (error) {
        next(new Error("Invalid authentication token"));
    }
});

// Real-Time Chat
io.on("connection", (socket) => {
    console.log(`${socket.user.username} connected`);

    // Join Chat Room
    socket.on("join-room", async (roomName) => {
        try {
            if (typeof roomName !== "string" || !/^[a-zA-Z0-9_-]{1,40}$/.test(roomName)) {
                return;
            }

            const previousRoom = socket.data.currentRoom;

            if (previousRoom) {
                socket.leave(previousRoom);
            }

            socket.join(roomName);
            socket.data.currentRoom = roomName;

            const messages = await Message.find({
                room: roomName,
                receiver: null
            }).sort({ createdAt: 1 }).limit(100);

            socket.emit("chat-history", messages);

            console.log(`${socket.user.username} joined ${roomName}`);
        } catch (error) {
            console.log("Room Error:", error.message);
        }
    });

    // Send Message
    socket.on("send-message", async (data) => {
        try {
            const roomName = socket.data.currentRoom;

            if (!roomName || !data.message || typeof data.message !== "string") {
                return;
            }

            const messageText = data.message.trim();

            if (!messageText || messageText.length > 2000) {
                return;
            }

            const savedMessage = await Message.create({
                sender: socket.user.id,
                senderName: socket.user.username,
                room: roomName,
                message: messageText
            });

            io.to(roomName).emit("receive-message", savedMessage);

        } catch (error) {
            console.log("Message Error:", error.message);
        }
    });

    socket.on("disconnect", () => {
        console.log(`${socket.user.username} disconnected`);
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
