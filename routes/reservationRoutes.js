const express = require('express');
const router = express.Router();  
const reservationController = require('../controllers/reservationController');

// Route to get all reservations
router.get('/', reservationController.getAllReservations);

// Route to get a specific reservation by ID
router.get('/:id', reservationController.getReservationById);   

// Route to create a new reservation    
router.post('/', reservationController.createReservation);

// Route to update an existing reservation by ID
router.put('/:id', reservationController.updateReservation);

// Route to delete a reservation by ID
router.delete('/:id', reservationController.deleteReservation);

module.exports = router;