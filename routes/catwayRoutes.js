const express = require('express');
const router = express.Router();
const catwayController = require('../controllers/catwayController');

// Route to get all catways
router.get('/', catwayController.getAllCatways);

// Route to get a specific catway by ID
router.get('/:id', catwayController.getCatwayById); 

// Route to create a new catway
router.post('/', catwayController.createCatway);    

// Route to update an existing catway by ID
router.put('/:id', catwayController.updateCatway);

// Route to delete a catway by ID
router.delete('/:id', catwayController.deleteCatway);   

module.exports = router;