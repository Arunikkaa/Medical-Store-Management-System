
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const signup = async (req, res) => {
    try {
        const u = new User(req.body);
        await u.save();
        res.status(201).json({ msg: 'User created' });
    } catch (err) {
        if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
            return res.status(400).json({ msg: 'Email already exists' });
        }
        res.status(400).json({ msg: 'Invalid user data or server error' });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    const u = await User.findOne({ email });

    if (!u || !(await u.comparePassword(password))) {
        return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // --- INCLUDE THE USER'S ROLE IN THE TOKEN ---
    const token = jwt.sign(
        { userId: u._id, role: u.role }, 
        process.env.JWT_SECRET, 
        { expiresIn: '1h' }
    );
    res.json({ token });
};