import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import ContactCard from './ContactCard';

const ContactList = ({ setSelectedChat, selectedChat }) => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');

    const fetchUsers = async () => {
        try {
            const { data } = await API.get(`/auth/search?search=${search}`);
            setUsers(data);
        } catch (error) {
            console.error('Failed to search users', error);
        }
    };

    useEffect(() => {
        // Debounce search
        const timer = setTimeout(() => {
            fetchUsers();
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-800">
                <input
                    type="text"
                    placeholder="Search Users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/50 border border-gray-700 text-white rounded p-2 outline-none focus:border-[#00d4ff] transition-colors"
                />
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
                {users.map(user => (
                    <ContactCard
                        key={user._id}
                        contact={user}
                        isActive={selectedChat?._id === user._id}
                        onClick={() => setSelectedChat({ ...user, isGroupChat: false })}
                    />
                ))}
                {users.length === 0 && (
                    <div className="text-gray-500 text-center mt-4">No users found</div>
                )}
            </div>
        </div>
    );
};

export default ContactList;
