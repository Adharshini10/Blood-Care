const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Hospital = require('./models/Hospital');
const Inventory = require('./models/Inventory');
const Request = require('./models/Request');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing data
        await User.deleteMany({});
        await Hospital.deleteMany({});
        await Inventory.deleteMany({});
        await Request.deleteMany({});
        console.log('Data Cleared');

        // Create Hospital
        const salt = await bcrypt.genSalt(10);
        const hospitalHash = await bcrypt.hash('password123', salt);

        const hospital = new Hospital({
            name: 'City General Hospital',
            email: 'hospital@city.com',
            password: hospitalHash,
            phone: '1234567890',
            address: '123 Hospital St, City',
            location: { latitude: 20.5937, longitude: 78.9629 }, // Center of India approx
            isVerified: true
        });
        await hospital.save();
        console.log('Hospital Created:', hospital.email);

        // Create User
        const userHash = await bcrypt.hash('password123', salt);
        const user = new User({
            name: 'John Doe',
            email: 'john@example.com',
            password: userHash,
            phone: '0987654321',
            bloodGroup: 'A+',
            location: { latitude: 20.5930, longitude: 78.9630, address: 'Nearby St' }
        });
        await user.save();
        console.log('User Created:', user.email);

        // Add Inventory
        const inventory = new Inventory({
            hospital: hospital._id,
            bloodGroup: 'A+',
            quantity: 10
        });
        await inventory.save();
        console.log('Inventory Added');

        // Create Request
        const request = new Request({
            user: user._id,
            hospital: hospital._id,
            bloodGroup: 'A+',
            quantity: 2,
            status: 'pending'
        });
        await request.save();
        console.log('Request Created');

        console.log('-----------------------------------');
        console.log('SEEDING COMPLETE');
        console.log('Login as Hospital: hospital@city.com / password123');
        console.log('Login as User: john@example.com / password123');
        console.log('-----------------------------------');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
