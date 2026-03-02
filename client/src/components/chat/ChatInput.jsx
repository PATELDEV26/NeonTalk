import React, { useState, useRef, useEffect } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { uploadToCloudinary } from '../../services/cloudinary';

const ChatInput = ({ onSendMessage, onTyping }) => {
    const [content, setContent] = useState('');
    const [showEmoji, setShowEmoji] = useState(false);
    const [uploading, setUploading] = useState(false);
    const emojiRef = useRef(null);

    // Close emoji picker when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (emojiRef.current && !emojiRef.current.contains(event.target)) {
                setShowEmoji(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleChange = (e) => {
        setContent(e.target.value);
        onTyping(true);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (content.trim()) {
            onSendMessage({ content, messageType: 'text' });
            setContent('');
            onTyping(false);
            setShowEmoji(false);
        }
    };

    const onEmojiClick = (emojiObject) => {
        setContent(prev => prev + emojiObject.emoji);
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            setUploading(true);
            const fileUrl = await uploadToCloudinary(file);

            let messageType = 'file';
            if (file.type.startsWith('image/')) {
                messageType = 'image';
            }

            onSendMessage({ content: file.name, messageType, fileUrl });
        } catch (error) {
            alert('Upload failed');
        } finally {
            setUploading(false);
        }
    }

    return (
        <div className="p-4 border-t border-gray-800 bg-black/40 relative">

            {/* Emoji Picker Popup */}
            {showEmoji && (
                <div ref={emojiRef} className="absolute bottom-20 left-4 z-50 shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                    <EmojiPicker
                        onEmojiClick={onEmojiClick}
                        theme="dark"
                        searchDisabled={true}
                        skinTonesDisabled={true}
                    />
                </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-end gap-2">

                {/* File Attachments */}
                <div className="flex gap-2 pb-2">
                    <button type="button" onClick={() => setShowEmoji(!showEmoji)} className="text-gray-400 hover:text-[#00d4ff] transition-colors p-2">
                        😀
                    </button>

                    <label className={`cursor-pointer transition-colors p-2 ${uploading ? 'text-gray-600' : 'text-gray-400 hover:text-[#ff006e]'}`}>
                        {uploading ? '⏳' : '📁'}
                        <input type="file" className="hidden" disabled={uploading} onChange={(e) => handleFileChange(e)} />
                    </label>
                </div>

                {/* Input Area */}
                <textarea
                    value={content}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Transmit message..."
                    className="flex-1 bg-black/50 border border-gray-700 text-white rounded-xl p-3 outline-none focus:border-[#00d4ff] resize-none h-12 max-h-32 custom-scrollbar transition-colors"
                    rows={1}
                />

                {/* Send Button */}
                <button
                    type="submit"
                    disabled={!content.trim()}
                    className="bg-[#00d4ff] text-black w-12 h-12 rounded-xl flex items-center justify-center neon-glow-blue disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                >
                    <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </button>

            </form>
        </div>
    );
};

export default ChatInput;
