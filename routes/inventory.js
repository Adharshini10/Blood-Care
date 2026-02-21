const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Inventory = require('../models/Inventory');

// @route   GET api/inventory/search
// @desc    Search for blood inventory
// @access  Private (User/Hospital)
router.get('/search', auth, async (req, res) => {
    const { bloodGroup, latitude, longitude } = req.query;

    try {
        const query = {};
        if (bloodGroup) {
            query.bloodGroup = bloodGroup;
        }

        // Only show items with quantity > 0
        query.quantity = { $gt: 0 };

        let inventory = await Inventory.find(query).populate('hospital', 'name address location phone email');

        // If location is provided, we could sort by distance here
        // For now, just return all matches
        res.json(inventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/inventory
// @desc    Get current hospital's inventory
// @access  Private (Hospital only)
router.get('/', auth, async (req, res) => {
    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }
        const inventory = await Inventory.find({ hospital: req.user.id });
        res.json(inventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/inventory
// @desc    Add or Update inventory item
// @access  Private (Hospital only)
router.post('/', auth, async (req, res) => {
    const { bloodGroup, quantity } = req.body;

    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        let inventoryItem = await Inventory.findOne({
            hospital: req.user.id,
            bloodGroup
        });

        if (inventoryItem) {
            // Update existing
            inventoryItem.quantity += parseInt(quantity);
            inventoryItem.lastUpdated = Date.now();
            await inventoryItem.save();
            return res.json(inventoryItem);
        }

        // Create new
        const newInventory = new Inventory({
            hospital: req.user.id,
            bloodGroup,
            quantity
        });

        const inventory = await newInventory.save();
        res.json(inventory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/inventory/:id
// @desc    Update specific inventory item quantity
// @access  Private (Hospital only)
router.put('/:id', auth, async (req, res) => {
    const { quantity } = req.body;

    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        let inventoryItem = await Inventory.findById(req.params.id);

        if (!inventoryItem) {
            return res.status(404).json({ msg: 'Item not found' });
        }

        // Make sure hospital owns item
        if (inventoryItem.hospital.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        inventoryItem.quantity = quantity;
        inventoryItem.lastUpdated = Date.now();

        await inventoryItem.save();
        res.json(inventoryItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/inventory/:id
// @desc    Delete inventory item
// @access  Private (Hospital only)
router.delete('/:id', auth, async (req, res) => {
    try {
        if (req.user.role !== 'hospital') {
            return res.status(403).json({ msg: 'Access denied' });
        }

        let inventoryItem = await Inventory.findById(req.params.id);

        if (!inventoryItem) {
            return res.status(404).json({ msg: 'Item not found' });
        }

        if (inventoryItem.hospital.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await Inventory.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Item removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
