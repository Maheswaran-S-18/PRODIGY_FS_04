
const authContainer = document.getElementById("authContainer");
const chatContainer = document.getElementById("chatContainer");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const authForm = document.getElementById("authForm");
const authButton = document.getElementById("authButton");
const authMessage = document.getElementById("authMessage");

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const currentUsername = document.getElementById("currentUsername");
const logoutButton = document.getElementById("logoutButton");

const messagesContainer = document.getElementById("messages");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const roomButtons = document.querySelectorAll(".room-button");
const roomTitle = document.getElementById("roomTitle");

let isLogin = true;
let socket = null;
let currentUser = null;
let currentRoom = "general";

// Switch to Login
loginTab.addEventListener("click", () => {
    isLogin = true;

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    authButton.textContent = "Login";
    authMessage.textContent = "";
});

// Switch to Register
registerTab.addEventListener("click", () => {
    isLogin = false;

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    authButton.textContent = "Register";
    authMessage.textContent = "";
});

// Login and Registration
authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        authMessage.textContent = "Enter username and password";
        authMessage.style.color = "red";
        return;
    }

    const endpoint = isLogin ? "login" : "register";

    authButton.disabled = true;
    authMessage.textContent = "Please wait...";
    authMessage.style.color = "blue";

    try {
        const response = await fetch(`/api/auth/${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        // Safely read server response
        const responseText = await response.text();

        let data = {};

        try {
            data = responseText ? JSON.parse(responseText) : {};
        } catch (error) {
            throw new Error(
                "Server returned an invalid response. Check VS Code terminal."
            );
        }

        if (!response.ok) {
            throw new Error(
                data.message || "Registration or login failed"
            );
        }

        if (isLogin) {
            if (!data.token || !data.user) {
                throw new Error("Login response is incomplete");
            }

            localStorage.setItem("chatToken", data.token);
            localStorage.setItem(
                "chatUser",
                JSON.stringify(data.user)
            );

            currentUser = data.user;

            startChat(data.token);

        } else {
            authMessage.textContent =
                "Registration successful! Please login.";

            authMessage.style.color = "green";

            isLogin = true;

            loginTab.classList.add("active");
            registerTab.classList.remove("active");

            authButton.textContent = "Login";
            passwordInput.value = "";
        }

    } catch (error) {
        authMessage.textContent = error.message;
        authMessage.style.color = "red";

        console.log("Authentication Error:", error);

    } finally {
        authButton.disabled = false;
    }
});

// Start Chat
function startChat(token) {
    authContainer.classList.add("hidden");
    chatContainer.classList.remove("hidden");

    currentUsername.textContent = currentUser.username;

    messagesContainer.innerHTML = "";

    socket = io({
        auth: {
            token: token
        }
    });

    socket.on("connect", () => {
        console.log("Connected to chat server");

        socket.emit("join-room", currentRoom);
    });

    socket.on("connect_error", (error) => {
        console.log("Socket Error:", error.message);

        alert("Chat connection failed: " + error.message);
    });

    // Load Previous Messages
    socket.on("chat-history", (messages) => {
        messagesContainer.innerHTML = "";

        if (messages.length === 0) {
            showWelcomeMessage();
        } else {
            messages.forEach(displayMessage);
        }

        scrollToBottom();
    });

    // Receive New Messages
    socket.on("receive-message", (message) => {
        const welcome =
            messagesContainer.querySelector(".welcome-message");

        if (welcome) {
            welcome.remove();
        }

        displayMessage(message);
        scrollToBottom();
    });
}

// Display Message
function displayMessage(message) {
    const welcome =
        messagesContainer.querySelector(".welcome-message");

    if (welcome) {
        welcome.remove();
    }

    const messageElement = document.createElement("div");

    messageElement.classList.add("message");

    if (message.senderName === currentUser.username) {
        messageElement.classList.add("own-message");
    }

    const sender = document.createElement("div");
    sender.classList.add("message-info");
    sender.textContent = message.senderName;

    const text = document.createElement("div");
    text.classList.add("message-text");
    text.textContent = message.message;

    const time = document.createElement("span");
    time.classList.add("message-time");
    time.textContent = new Date(
        message.createdAt
    ).toLocaleTimeString();

    messageElement.appendChild(sender);
    messageElement.appendChild(text);
    messageElement.appendChild(time);

    messagesContainer.appendChild(messageElement);
}

// Welcome Message
function showWelcomeMessage() {
    messagesContainer.innerHTML = "";

    const welcome = document.createElement("div");

    welcome.classList.add("welcome-message");
    welcome.textContent =
        "No messages yet. Start a conversation!";

    messagesContainer.appendChild(welcome);
}

// Scroll to Latest Message
function scrollToBottom() {
    messagesContainer.scrollTop =
        messagesContainer.scrollHeight;
}

// Change Chat Room
roomButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentRoom = button.dataset.room;

        roomButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        roomTitle.textContent = "# " + currentRoom;

        messagesContainer.innerHTML = "";

        if (socket && socket.connected) {
            socket.emit("join-room", currentRoom);
        }
    });
});

// Send Message
messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (!message) {
        return;
    }

    if (!socket || !socket.connected) {
        alert("Not connected to chat server. Please try again.");
        return;
    }

    socket.emit("send-message", {
        message: message
    });

    messageInput.value = "";
});

// Logout
logoutButton.addEventListener("click", () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }

    localStorage.removeItem("chatToken");
    localStorage.removeItem("chatUser");

    currentUser = null;

    chatContainer.classList.add("hidden");
    authContainer.classList.remove("hidden");

    usernameInput.value = "";
    passwordInput.value = "";

    authMessage.textContent = "";
});

// Restore Login Session
const savedToken = localStorage.getItem("chatToken");
const savedUser = localStorage.getItem("chatUser");

if (savedToken && savedUser) {
    try {
        currentUser = JSON.parse(savedUser);

        if (currentUser && currentUser.username) {
            startChat(savedToken);
        } else {
            throw new Error("Invalid saved user");
        }

    } catch (error) {
        localStorage.removeItem("chatToken");
        localStorage.removeItem("chatUser");
    }
}
