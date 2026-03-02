import React from 'react';
import { useAuth } from '../context/AuthContext';
import ContactList from './contacts/ContactList';
import GroupList from './group/GroupList';

const Sidebar = ({ setSelectedChat, selectedChat, showGroups, setShowGroups }) => {
    const { user, logout } = useAuth();

    return (
        <div className="w-80 h-full border-r border-[#00d4ff]/30 glass-panel flex flex-col shrink-0">

            {/* Header Profile */}
            <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-black/40">
                <div className="flex items-center gap-3">
                    <img src={user?.avatar} alt="Profile" className="w-10 h-10 rounded-full neon-border-blue" />
                    <h2 className="text-[#00d4ff] font-heading font-bold tracking-wider">{user?.username}</h2>
                </div>
                <button onClick={logout} className="text-gray-400 hover:text-[#ff006e] transition-colors" title="Logout">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                </button>
            </div>

            {/* Toggles */}
            <div className="flex border-b border-gray-800 p-2 gap-2 bg-black/20">
                <button
                    onClick={() => setShowGroups(false)}
                    className={`flex-1 py-1.5 rounded text-sm font-semibold transition-colors ${!showGroups ? 'bg-[#00d4ff]/20 text-[#00d4ff]' : 'text-gray-400'}`}
                >
                    Private
                </button>
                <button
                    onClick={() => setShowGroups(true)}
                    className={`flex-1 py-1.5 rounded text-sm font-semibold transition-colors ${showGroups ? 'bg-[#ff006e]/20 text-[#ff006e]' : 'text-gray-400'}`}
                >
                    Groups
                </button>
            </div>

            {/* Lists */}
            <div className="flex-1 overflow-hidden">
                {showGroups ? (
                    <GroupList setSelectedChat={setSelectedChat} selectedChat={selectedChat} />
                ) : (
                    <ContactList setSelectedChat={setSelectedChat} selectedChat={selectedChat} />
                )}
            </div>

        </div>
    );
};

export default Sidebar;
