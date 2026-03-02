import React, { useEffect, useState, useRef } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import ChatBubble from './ChatBubble';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';

const ChatWindow = ({ selectedChat }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const { user } = useAuth();
    const { socket, socketConnected } = useSocket();
    const messagesEndRef = useRef(null);

    const fetchMessages = async () => {
        if (!selectedChat) return;

        try {
            setLoading(true);
            const { data } = await API.get(`/messages/${selectedChat._id}`);
            setMessages(data);
            socket.emit('join_room', selectedChat._id);

            // Mark fetched messages as read
            const unreadIds = data.filter(m => !m.readBy.some(r => r._id === user._id || r === user._id)).map(m => m._id);
            if (unreadIds.length > 0) {
                await API.put('/messages/read', { messageIds: unreadIds });
                socket.emit('message_read', { messageIds: unreadIds, userId: user._id, room: selectedChat._id });
            }

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, [selectedChat]);

    useEffect(() => {
        if (!socket) return;

        // Handle incoming messages
        socket.on('receive_message', (newMessage) => {
            // If the incoming message belongs to the currently open chat
            if (selectedChat && selectedChat._id === newMessage.chatId) {
                setMessages((prev) => [...prev, newMessage]);

                // Auto mark as read if chat is open
                API.put('/messages/read', { messageIds: [newMessage._id] }).then(() => {
                    socket.emit('message_read', { messageIds: [newMessage._id], userId: user._id, room: selectedChat._id });
                });

            } else {
                // Notify (show badge or toast) conceptually handled here
                console.log('New Message Notification from', newMessage.sender.username);
            }
        });

        socket.on('typing', () => setIsTyping(true));
        socket.on('stop_typing', () => setIsTyping(false));

        // Handle Read receipt UI update realtime
        socket.on('message_read_update', ({ messageIds, userId }) => {
            setMessages(prevMessages => prevMessages.map(msg => {
                if (messageIds.includes(msg._id)) {
                    // Determine if populated Object or just ID
                    const isPopulated = msg.readBy.length > 0 && msg.readBy[0]._id;

                    // Avoid duplicates
                    const hasRead = isPopulated ? msg.readBy.some(r => r._id === userId) : msg.readBy.includes(userId);

                    if (!hasRead) {
                        return { ...msg, readBy: [...msg.readBy, userId] };
                    }
                }
                return msg;
            }));
        });

        return () => {
            socket.off('receive_message');
            socket.off('typing');
            socket.off('stop_typing');
            socket.off('message_read_update');
        };
    }, [socket, selectedChat]);

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const sendMessage = async ({ content, messageType, fileUrl = null }) => {
        try {
            const { data } = await API.post('/messages', {
                content,
                chatId: selectedChat._id,
                isGroupChat: selectedChat.isGroupChat,
                messageType,
                fileUrl
            });

            // Emit socket event
            socket.emit('send_message', data);

            // Update local state
            setMessages([...messages, data]);
        } catch (error) {
            console.error("Failed to send msg", error);
        }
    };

    const handleTyping = (isTypingEvent) => {
        if (!socketConnected) return;

        if (isTypingEvent) {
            socket.emit('typing', selectedChat._id);
        } else {
            socket.emit('stop_typing', selectedChat._id);
        }
    };

    if (!selectedChat) {
        return (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-gray-500 glass-panel">
                Initialize connection with a user or squad to begin transmission.
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-black/60 relative">

            {/* Header */}
            <div className="px-6 py-4 flex items-center gap-4 bg-black/40 border-b border-[#ff006e]/30 z-10">
                <img
                    src={selectedChat.avatar || (selectedChat.isGroupChat ? 'https://icon-library.com/images/default-group-icon/default-group-icon-10.jpg' : '')}
                    alt="avatar"
                    className="w-12 h-12 rounded-full border-2 border-[#ff006e] neon-glow-pink"
                />
                <div>
                    <h2 className="text-xl font-bold font-heading text-white">{selectedChat.isGroupChat ? selectedChat.name : selectedChat.username}</h2>
                    {!selectedChat.isGroupChat && (
                        <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                            {selectedChat.isOnline ? (
                                <><span className="w-2 h-2 bg-green-500 rounded-full neon-glow-green inline-block"></span> Online</>
                            ) : (
                                <><span className="w-2 h-2 bg-red-500 rounded-full inline-block"></span> Offline</>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col custom-scrollbar relative">

                {loading ? (
                    <div className="m-auto text-[#00d4ff] animate-pulse">Decrypting Data Streams...</div>
                ) : (
                    <>
                        {messages.map((msg, idx) => (
                            <ChatBubble
                                key={msg._id || idx}
                                message={msg}
                                isOwnMessage={msg.sender._id === user._id}
                            />
                        ))}

                        {isTyping && <TypingIndicator />}
                        <div ref={messagesEndRef} />
                    </>
                )}

            </div>

            {/* Input Area */}
            <ChatInput onSendMessage={sendMessage} onTyping={handleTyping} />

        </div>
    );
};

export default ChatWindow;
