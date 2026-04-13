const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

module.exports.tripsList = async (req, res) => {
  const trips = await Trip.find();
  res.status(200).json(trips);
};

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

module.exports.tripsCreate = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json(err);
  }
};

module.exports.tripsUpdate = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(
      req.params.tripId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(200).json(trip);
  } catch (err) {
    res.status(400).json(err);
  }
};

module.exports.tripsDelete = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.tripId);

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(204).json(null);
  } catch (err) {
    res.status(400).json(err);
  }
};
