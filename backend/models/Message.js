
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    senderName: {
        type: String,
        required: true
    },
    room: {
        type: String,
        default: "general"
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    message: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);
