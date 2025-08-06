const User = require('../models/User');
const bcrypt = require('bcrypt');
const validator = require('validator');
const { generateToken } = require('../utils/jwtUtils');

const register = async (req, res) => {
    const { username, fullname, email, password } = req.body;

    if (!username || !fullname || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    // const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,16}$/;
    // if (!regex.test(password)) {
    //     return res.status(400).json({ error: 'Password must be 8-16 characters long and include uppercase, lowercase, number, and special character.' });
    // }
    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email: email }, { username: username }] });
    if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
    }
    try {
        const newUser = new User({ username, fullname, email, password });
        // Hash the password before saving
        newUser.password = await bcrypt.hash(password, 10);
        // Save the user to the database
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const user = await User.findOne({ email }).select('password');
        if (!user) {
            return res.status(404).json({ error: 'Invalid Email' });
        }
        // Here you would normally compare the password with a hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // Generate JWT token
        const token = generateToken(user);
        // Set token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        });        // Send response
        res.status(200).json({
            success: true,
            message: "Welcome",
            user: user,
            token: token
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
const logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production" // only over HTTPS in production
    });

    res.status(200).json({
        success: true,
        message: "You have been logged out."
    });
};

module.exports = {
    register,
    login,
    logout
};