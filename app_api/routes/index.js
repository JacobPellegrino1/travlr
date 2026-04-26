const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

router.get('/trips', ctrlTrips.tripsList);
router.get('/trips/:tripId', ctrlTrips.tripsFindById);
router.post('/trips', ctrlTrips.tripsCreate);
router.put('/trips/:tripId', ctrlTrips.tripsUpdate);
router.delete('/trips/:tripId', ctrlTrips.tripsDelete);

module.exports = router;

const ctrlAuth = require('../controllers/authentication');

router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);