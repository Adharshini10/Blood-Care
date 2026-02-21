const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Request = require('../models/Request');
const Inventory = require('../models/Inventory');

// @route   GET api/requests/hospital
// @desc    Get all requests for a hospital
// @access  Private (Hospital only)
router.get('/hospital', auth, async (req, res) => {
    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        const requests = await Request.find({ hospital: req.user.id })
            .populate('user', 'name email phone bloodGroup')
            .sort({ requestDate: -1 });

        res.json(requests);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/requests
// @desc    Create a new blood request (User)
// @access  Private (User only)
router.post('/', auth, async (req, res) => {
    const { hospitalId, bloodGroup, quantity } = req.body;

    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        const newRequest = new Request({
            user: req.user.id,
            hospital: hospitalId,
            bloodGroup,
            quantity
        });

        const request = await newRequest.save();
        res.json(request);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   GET api/requests/user
// @desc    Get all requests for a user
// @access  Private (User only)
router.get('/user', auth, async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ msg: 'Access denied' });
        }
        const requests = await Request.find({ user: req.user.id })
            .populate('hospital', 'name address phone location')
            .sort({ requestDate: -1 });
        res.json(requests);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   PUT api/requests/:id/status
// @desc    Update request status (Hospital)
// @access  Private (Hospital only)
router.put('/:id/status', auth, async (req, res) => {
    const { status } = req.body; // accepted, rejected, completed

    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        let request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({ msg: 'Request not found' });
        }

        if (request.hospital.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        // Logic to update inventory if completed/accepted
        // Assuming 'completed' means blood is given.
        if (status === 'completed' && request.status !== 'completed') {
            const inventory = await Inventory.findOne({
                hospital: req.user.id,
                bloodGroup: request.bloodGroup
            });

            if (inventory) {
                if (inventory.quantity < request.quantity) {
                    return res.status(400).json({ msg: 'Insufficient inventory' });
                }
                inventory.quantity -= request.quantity;
                await inventory.save();
            } else {
                return res.status(400).json({ msg: 'Inventory item not found' });
            }
        }

        request.status = status;
        request.updatedAt = Date.now();

        await request.save();
        res.json(request);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
