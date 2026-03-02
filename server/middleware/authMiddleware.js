const mockDb = require('../mockDb');

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // In our mock logic, the token is simply the user's _id
            req.user = mockDb.users.find(u => u._id === token);

            if (req.user) {
                return next();
            } else {
                throw new Error('User not found');
            }

        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };
