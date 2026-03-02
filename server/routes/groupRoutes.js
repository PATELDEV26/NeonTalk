const express = require('express');
const {
    createGroup,
    getGroups,
    addMember
} = require('../controllers/groupController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createGroup);
router.get('/', protect, getGroups);
router.put('/add', protect, addMember);

module.exports = router;
