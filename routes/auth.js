const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Hospital = require('../models/Hospital');
const auth = require('../middleware/auth');

// @route   POST api/auth/register
// @desc    Register user (patient)
// @access  Public
router.post('/register', async (req, res) => {
    const { name, email, password, phone, bloodGroup, location, address } = req.body;

    try {
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({
            name,
            email,
            password,
            phone,
            bloodGroup,
            location: {
                latitude: location?.latitude,
                longitude: location?.longitude,
                address
            }
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = {
            user: {
                id: user.id,
                role: 'user'
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/register/hospital
// @desc    Register hospital
// @access  Public
router.post('/register/hospital', async (req, res) => {
    const { name, email, password, phone, address, location } = req.body;

    try {
        let hospital = await Hospital.findOne({ email });

        if (hospital) {
            return res.status(400).json({ msg: 'Hospital already exists' });
        }

        hospital = new Hospital({
            name,
            email,
            password,
            phone,
            address,
            location
        });

        const salt = await bcrypt.genSalt(10);
        hospital.password = await bcrypt.hash(password, salt);

        await hospital.save();

        const payload = {
            user: {
                id: hospital.id,
                role: 'hospital'
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password, role } = req.body; // role: 'user' or 'hospital'

    try {
        let user;
        if (role === 'hospital') {
            user = await Hospital.findOne({ email });
        } else {
            user = await User.findOne({ email });
        }

        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            user: {
                id: user.id,
                role: role || 'user'
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) throw err;
                res.json({ token, user: { id: user.id, name: user.name, role: role || 'user' } });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/auth/user
// @desc    Get logged in user
// @access  Private
router.get('/user', auth, async (req, res) => {
    try {
        let user;
        if (req.user.role === 'hospital') {
            user = await Hospital.findById(req.user.id).select('-password');
        } else {
            user = await User.findById(req.user.id).select('-password');
        }
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
