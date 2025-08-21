

// models/User.jsimport mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    // --- ADD THIS ROLE FIELD ---
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
     address: {
        type: String,
        default: '' // Add address field with a default empty string
    }
});

userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);