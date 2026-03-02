const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        members: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        ],
        avatar: {
            type: String,
            default: 'https://icon-library.com/images/default-group-icon/default-group-icon-10.jpg',
        }
    },
    {
        timestamps: true,
    }
);

const Group = mongoose.model('Group', groupSchema);
module.exports = Group;
