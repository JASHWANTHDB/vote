const Vote = require('../models/Vote');
const User = require('../models/User');

// Function to submit a vote
exports.submitVote = async (req, res) => {
    const { votes } = req.body;
    const userId = req.user.id;

    try {
        // Check if the user has already voted
        const existingVote = await Vote.findOne({ userId });
        if (existingVote) {
            return res.status(400).json({ message: 'You have already voted.' });
        }

        // Create a new vote with multiple positions
        const newVote = new Vote({
            userId,
            votes: votes // Array of {position, candidateId}
        });
        await newVote.save();

        return res.status(201).json({ message: 'Vote submitted successfully.' });
    } catch (error) {
        return res.status(500).json({ message: 'Error submitting vote.', error });
    }
};

// Function to check voting eligibility
exports.checkEligibility = async (req, res) => {
    const userId = req.user.id;

    try {
        const vote = await Vote.findOne({ userId });
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        return res.status(200).json({
            eligible: !vote, // eligible if hasn't voted yet
            hasVoted: !!vote
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error checking eligibility.', error });
    }
};