import React from 'react';

const ChatBubble = ({ message, isOwnMessage }) => {
    return (
        <div className={`flex flex-col mb-4 ${isOwnMessage ? 'items-end' : 'items-start'}`}>

            {/* Sender Name (if not own message) */}
            {!isOwnMessage && message.sender && (
                <span className="text-xs text-gray-400 mb-1 ml-1">{message.sender.username}</span>
            )}

            {/* The Bubble */}
            <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl relative ${isOwnMessage
                        ? 'bg-[#00d4ff]/20 text-white rounded-tr-sm border border-[#00d4ff]/50 neon-glow-blue'
                        : 'bg-black/60 text-gray-200 rounded-tl-sm border border-gray-700'
                    }`}
            >
                {/* Render text or image based on type */}
                {message.messageType === 'image' && message.fileUrl ? (
                    <img src={message.fileUrl} alt="chat-img" className="max-w-full rounded mb-2 max-h-60 object-contain" />
                ) : message.messageType === 'file' && message.fileUrl ? (
                    <a href={message.fileUrl} target="_blank" rel="noopener noreferrer" className="text-[#ff006e] underline flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                        Download File
                    </a>
                ) : (
                    <p className="break-words">{message.content}</p>
                )}

                {/* Timestamp & Read Status (only for own messages) */}
                <div className={`text-[10px] mt-1 flex items-center justify-end gap-1 ${isOwnMessage ? 'text-[#00d4ff]' : 'text-gray-500'}`}>
                    {new Date(message.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}

                    {isOwnMessage && (
                        <span>
                            {/* If readBy length > 1 (meaning someone else besides sender read it), show double tick */}
                            {(message.readBy && message.readBy.length > 1) ? '✓✓' : '✓'}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatBubble;
