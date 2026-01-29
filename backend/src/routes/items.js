const express = require('express');
const router = express.Router();
const items = require('../utils/itemsStore'); // Import the shared data store

// Route: GET /items
// Returns the list of all auction items
router.get('/', (req, res) => {
    res.json(items);
});

module.exports = router;