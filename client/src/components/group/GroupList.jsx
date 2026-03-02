import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import ContactCard from '../contacts/ContactCard';
import CreateGroup from './CreateGroup';

const GroupList = ({ setSelectedChat, selectedChat }) => {
    const [groups, setGroups] = useState([]);
    const [showCreate, setShowCreate] = useState(false);

    const fetchGroups = async () => {
        try {
            const { data } = await API.get('/groups');
            setGroups(data);
        } catch (error) {
            console.error('Failed to fetch groups', error);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    return (
        <div className="flex flex-col h-full relative">
            <div className="p-4 border-b border-gray-800">
                <button
                    onClick={() => setShowCreate(true)}
                    className="w-full py-2 bg-transparent border border-[#ff006e] text-[#ff006e] rounded font-bold hover:bg-[#ff006e]/10 transition-colors uppercase tracking-widest text-sm"
                >
                    + New Group
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
                {groups.map(group => (
                    <ContactCard
                        key={group._id}
                        contact={group}
                        isGroup={true}
                        isActive={selectedChat?._id === group._id}
                        onClick={() => setSelectedChat({ ...group, isGroupChat: true })}
                    />
                ))}
                {groups.length === 0 && (
                    <div className="text-gray-500 text-center mt-4 text-sm">No groups formed yet</div>
                )}
            </div>

            {showCreate && <CreateGroup onClose={() => setShowCreate(false)} fetchGroups={fetchGroups} />}
        </div>
    );
};

export default GroupList;
