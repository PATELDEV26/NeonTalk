import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/chat/ChatWindow';

const ChatPage = () => {
    const [selectedChat, setSelectedChat] = useState(null);
    const [showGroups, setShowGroups] = useState(false);

    return (
        <div className="flex h-screen w-full bg-[#0d0d1a] overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00d4ff] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#ff006e] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

            <Sidebar
                selectedChat={selectedChat}
                setSelectedChat={setSelectedChat}
                showGroups={showGroups}
                setShowGroups={setShowGroups}
            />

            <ChatWindow selectedChat={selectedChat} />
        </div>
    );
};

export default ChatPage;
