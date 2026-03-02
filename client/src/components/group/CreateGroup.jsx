import React, { useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import ContactCard from '../contacts/ContactCard';

const CreateGroup = ({ onClose, fetchGroups }) => {
    const [name, setName] = useState('');
    const [search, setSearch] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleSearch = async (query) => {
        setSearch(query);
        if (!query) return setSearchResults([]);

        try {
            const { data } = await API.get(`/auth/search?search=${query}`);
            setSearchResults(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleGroup = (userToAdd) => {
        if (selectedUsers.includes(userToAdd)) return;
        setSelectedUsers([...selectedUsers, userToAdd]);
    };

    const handleDelete = (delUser) => {
        setSelectedUsers(selectedUsers.filter((sel) => sel._id !== delUser._id));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !selectedUsers.length) {
            return alert('Please fill all fields and select members');
        }

        try {
            setLoading(true);
            await API.post('/groups', {
                name: name,
                members: JSON.stringify(selectedUsers.map((u) => u._id)),
            });
            fetchGroups();
            onClose();
        } catch (error) {
            alert('Failed to Create Group');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="glass-panel w-full max-w-md p-6 rounded-2xl neon-border-blue relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-[#ff006e]"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold font-heading text-[#00d4ff] mb-4">Create Cyber Group</h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Group Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-black/50 border border-gray-700 text-white p-3 outline-none focus:border-[#00d4ff] rounded"
                    />

                    <input
                        type="text"
                        placeholder="Add Users eg: John, Jane"
                        onChange={(e) => handleSearch(e.target.value)}
                        className="bg-black/50 border border-gray-700 text-white p-3 outline-none focus:border-[#ff006e] rounded mt-2"
                    />

                    {/* Selected Users Badges */}
                    <div className="flex flex-wrap gap-2">
                        {selectedUsers.map(u => (
                            <span key={u._id} className="bg-[#ff006e]/20 text-[#ff006e] px-2 py-1 rounded-full text-xs border border-[#ff006e]/50 flex items-center gap-1">
                                {u.username}
                                <button type="button" onClick={() => handleDelete(u)} className="hover:text-white">✕</button>
                            </span>
                        ))}
                    </div>

                    {/* Search Results */}
                    {search && (
                        <div className="max-h-40 overflow-y-auto custom-scrollbar border border-gray-800 rounded mt-2 p-1 bg-black/60">
                            {searchResults.slice(0, 4).map(userRes => (
                                <div key={userRes._id} onClick={() => handleGroup(userRes)}>
                                    <ContactCard contact={userRes} />
                                </div>
                            ))}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#00d4ff] text-black font-bold py-3 mt-4 rounded neon-glow-blue tracking-wider hover:opacity-90 disabled:opacity-50"
                    >
                        INITIALIZE SQUAD
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateGroup;
