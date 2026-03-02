const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
    {
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        content: {
            type: String,
            trim: true,
        },
        fileUrl: {
            type: String,
        },
        messageType: {
            type: String,
            enum: ['text', 'image', 'file'],
            default: 'text',
        },
        chatId: { // This could be user ID for 1-1 or group ID
            type: mongoose.Schema.Types.ObjectId,
            required: true,
        },
        isGroupChat: {
            type: Boolean,
            default: false,
        },
        readBy: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Message = mongoose.model('Message', messageSchema);
module.exports = Message;
