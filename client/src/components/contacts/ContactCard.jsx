import React from 'react';

const ContactCard = ({ contact, isGroup = false, isActive = false, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-300 ${isActive ? 'bg-[#00d4ff]/20 neon-border-blue' : 'hover:bg-white/5 border border-transparent'}`}
        >
            <div className="relative">
                <img
                    src={isGroup ? contact.avatar || 'https://icon-library.com/images/default-group-icon/default-group-icon-10.jpg' : contact.avatar}
                    alt={contact.name || contact.username}
                    className="w-12 h-12 rounded-full object-cover border-2 border-transparent"
                />
                {!isGroup && contact.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0d0d1a] neon-glow-green"></span>
                )}
                {!isGroup && !contact.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0d0d1a]"></span>
                )}
            </div>
            <div className="flex-1 overflow-hidden">
                <h4 className="text-white font-medium truncate">{isGroup ? contact.name : contact.username}</h4>
            </div>
        </div>
    );
};

export default ContactCard;
