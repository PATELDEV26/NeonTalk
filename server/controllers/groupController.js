const mockDb = require('../mockDb');

const createGroup = async (req, res) => {
    try {
        const { name, members, avatar } = req.body;

        if (!name || !members) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        const membersListIds = JSON.parse(members);
        if (!membersListIds.includes(req.user._id)) {
            membersListIds.push(req.user._id);
        }

        if (membersListIds.length < 2) {
            return res.status(400).json({ message: 'More than 1 user is required' });
        }

        const membersPopulated = membersListIds
            .map(id => mockDb.users.find(u => u._id === id))
            .filter(Boolean);

        const group = {
            _id: 'grp_' + Date.now().toString(),
            name,
            members: membersPopulated,
            admin: req.user,
            avatar: avatar || 'https://icon-library.com/images/default-group-icon/default-group-icon-10.jpg',
            isGroupChat: true,
            updatedAt: new Date().toISOString()
        };

        mockDb.groups.push(group);

        res.status(200).json(group);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getGroups = async (req, res) => {
    try {
        const groups = mockDb.groups.filter(g =>
            g.members.some(m => m._id === req.user._id)
        );

        res.status(200).json(groups);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addMember = async (req, res) => {
    try {
        res.status(500).json({ message: 'addMember not fully implemented in mock DB mode yet.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createGroup, getGroups, addMember };
