const mockDb = require('../mockDb');

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        // Join Personal Room based on User ID
        socket.on('setup', async (userData) => {
            if (userData && userData._id) {
                socket.join(userData._id);
                console.log(`User ${userData.username} joined personal room ${userData._id}`);
                socket.emit('connected');

                const user = mockDb.users.find(u => u._id === userData._id);
                if (user) user.isOnline = true;

                // Broadcast to all that this user is online
                socket.broadcast.emit('user_online', userData._id);
            }
        });

        // Join a Chat Room (1-1 or Group)
        socket.on('join_room', (room) => {
            socket.join(room);
            console.log(`User Joined Room: ${room}`);
        });

        // Leave a Chat Room
        socket.on('leave_room', (room) => {
            socket.leave(room);
            console.log(`User Left Room: ${room}`);
        });

        // Handle New Message
        socket.on('send_message', (newMessageRecieved) => {
            const chat = newMessageRecieved.chatId;

            if (!chat) return console.log('chatId not defined on message');
            socket.in(chat).emit('receive_message', newMessageRecieved);
        });

        // Typing Indicators
        socket.on('typing', (room) => socket.in(room).emit('typing'));
        socket.on('stop_typing', (room) => socket.in(room).emit('stop_typing'));

        // Read Receipts
        socket.on('message_read', ({ messageIds, userId, room }) => {
            socket.in(room).emit('message_read_update', { messageIds, userId });
        });

        socket.on('disconnect', async () => {
            console.log('USER DISCONNECTED');
        });

        // Custom Offline Event (Triggered by client on close)
        socket.on('user_offline', async (userId) => {
            if (userId) {
                const user = mockDb.users.find(u => u._id === userId);
                if (user) user.isOnline = false;
                socket.broadcast.emit('user_offline', userId);
            }
        })
    });
};

module.exports = socketHandler;
