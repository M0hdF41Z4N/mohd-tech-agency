require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGODB_URI =
    process.env.MONGODB_URI || 'mongodb://localhost:27017/management-portal';

const seed = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if admin already exists
        const existing = await User.findOne({ email: 'admin@mohd.tech' });
        if (existing) {
            console.log('✅ Admin already exists:', existing.email);
            process.exit(0);
        }

        const admin = await User.create({
            name: 'Super Admin',
            email: 'admin@mohd.tech',
            password: 'Admin@1234',
            role: 'admin',
        });

        console.log('✅ Admin seeded successfully!');
        console.log('📧 Email:', admin.email);
        console.log('🔑 Password: Admin@1234');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
        process.exit(1);
    }
};

seed();
