const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    votes: [{
        position: {
            type: String,
            required: true,
            enum: ['President', 'Vice President', 'Secretary', 'Joint Secretary', 'Treasurer', 'Cultural Coordinator', 'Media']
        },
        candidateId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Candidate',
            required: true
        }
    }],
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Ensure one vote per user
voteSchema.index({ userId: 1 }, { unique: true });

const Vote = mongoose.model('Vote', voteSchema);

module.exports = Vote;