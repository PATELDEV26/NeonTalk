const mockDb = require('../mockDb');

const sendMessage = async (req, res) => {
    try {
        const { content, fileUrl, messageType, chatId, isGroupChat } = req.body;

        if (!chatId) {
            return res.status(400).json({ message: 'Chat ID missing' });
        }

        const newMessage = {
            _id: 'msg_' + Date.now().toString(),
            sender: req.user,
            content,
            fileUrl,
            messageType,
            chatId,
            isGroupChat,
            readBy: [req.user],
            createdAt: new Date().toISOString()
        };

        mockDb.messages.push(newMessage);

        res.status(201).json(newMessage);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMessages = async (req, res) => {
    try {
        const { chatId } = req.params;

        // In mockDb, we just filter by chatId.
        // We already populate sender deeply when inserting it.
        const messages = mockDb.messages.filter(m => m.chatId === chatId);

        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const markAsRead = async (req, res) => {
    try {
        const { messageIds } = req.body;
        const userId = req.user._id;

        mockDb.messages = mockDb.messages.map(m => {
            if (messageIds.includes(m._id)) {
                // Check if already read
                const hasRead = m.readBy.some(u => u._id === userId);
                if (!hasRead) {
                    m.readBy.push(req.user);
                }
            }
            return m;
        });

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { sendMessage, getMessages, markAsRead };
