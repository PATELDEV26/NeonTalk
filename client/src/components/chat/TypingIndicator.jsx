import React from 'react';

const TypingIndicator = () => {
    return (
        <div className="flex items-center gap-1 p-2 bg-black/40 rounded-2xl w-fit ml-2 mb-4 border border-[#00d4ff]/20">
            <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-bounce" style={{ animationDelay: '300ms' }}></div>
            <span className="text-xs text-[#00d4ff] ml-2 font-mono tracking-widest uppercase">Incoming...</span>
        </div>
    );
};

export default TypingIndicator;
