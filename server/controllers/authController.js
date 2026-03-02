const mockDb = require('../mockDb');

const registerUser = async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({ message: 'Please enter a username' });
        }

        let user = mockDb.users.find(u => u.username.toLowerCase() === username.toLowerCase());

        if (!user) {
            user = {
                _id: Date.now().toString(),
                username,
                email: `${username}@neontalk.local`,
                avatar: 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg',
                isOnline: true
            };
            mockDb.users.push(user);
        }

        // Since we're skipping JWTs and bcrypt, we'll just use the user ID as a token
        res.status(201).json({
            ...user,
            token: user._id
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const loginUser = registerUser; // Simply route login to the same logic

const getMe = async (req, res) => {
    res.json(req.user);
};

const searchUsers = async (req, res) => {
    try {
        const keyword = req.query.search ? req.query.search.toLowerCase() : '';
        const users = mockDb.users.filter(u =>
            u._id !== req.user._id &&
            u.username.toLowerCase().includes(keyword)
        );
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser, getMe, searchUsers };
