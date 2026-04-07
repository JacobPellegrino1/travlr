const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

// GET all trips
module.exports.tripsList = async (req, res) => {
  const trips = await Trip.find();
  res.status(200).json(trips);
};

// GET one trip
module.exports.tripsFindById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json(err);
  }
};
