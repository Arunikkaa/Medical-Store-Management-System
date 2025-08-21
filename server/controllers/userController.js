// backend/controllers/userController.js
import User from '../models/User.js';

export const updateUserDetails = async (req, res) => {
    try {
        const { name, phone, address } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ msg: 'User not found.' });
        }

        user.name = name || user.name;
        user.phone = phone || user.phone;
        user.address = address || user.address;
        
        await user.save();
        res.json({ msg: 'User details updated successfully!', user });

    } catch (error) {
        console.error('Error updating user details:', error);
        res.status(500).json({ msg: 'Server error: ' + error.message });
    }
};