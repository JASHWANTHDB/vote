const User = require('../models/User');
const jwt = require('jsonwebtoken');

// User registration
exports.register = async (req, res) => {
    const { collegeId, phoneNumber, dob } = req.body;

    // Validate input
    if (!collegeId || !phoneNumber || !dob) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ collegeId });
        if (existingUser) {
            return res.status(400).json({ message: 'College ID already registered' });
        }

        const newUser = new User({ collegeId, phoneNumber, dob });
        await newUser.save();

        // Generate JWT token
        const token = jwt.sign(
            { _id: newUser._id, collegeId: newUser.collegeId },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: newUser._id,
                collegeId: newUser.collegeId
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
};

// User login
exports.login = async (req, res) => {
    const { collegeId, dob } = req.body;

    // Validate input
    if (!collegeId || !dob) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const user = await User.findOne({ collegeId });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Compare DOB
        const dobDate = new Date(dob);
        if (dobDate.getTime() !== user.dob.getTime()) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { _id: user._id, collegeId: user.collegeId },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                collegeId: user.collegeId
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};