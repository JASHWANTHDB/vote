// backend/src/controllers/adminController.js

const User = require('../models/User');
const Candidate = require('../models/Candidate');

exports.viewRegisteredStudents = async (req, res) => {
    try {
        const students = await User.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving students', error });
    }
};

exports.manageCandidates = async (req, res) => {
    const { action, candidateData } = req.body;

    try {
        if (action === 'add') {
            const newCandidate = new Candidate(candidateData);
            await newCandidate.save();
            res.status(201).json({ message: 'Candidate added successfully' });
        } else if (action === 'remove') {
            await Candidate.findByIdAndDelete(candidateData.id);
            res.status(200).json({ message: 'Candidate removed successfully' });
        } else {
            res.status(400).json({ message: 'Invalid action' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error managing candidates', error });
    }
};

exports.announceResults = async (req, res) => {
    try {
        const results = await Candidate.find().sort({ votes: -1 });
        res.status(200).json({ message: 'Election results', results });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving results', error });
    }
};