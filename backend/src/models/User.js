const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    collegeId: {
        type: String,
        required: [true, 'College ID is required'],
        unique: true,
        minlength: [5, 'College ID must be at least 5 characters'],
        maxlength: [10, 'College ID cannot exceed 10 characters']
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
        match: [/^\d{10}$/, 'Please enter a valid 10-digit phone number']
    },
    dob: {
        type: Date,
        required: [true, 'Date of birth is required']
    }
});

const User = mongoose.model('User', userSchema);

module.exports = User;