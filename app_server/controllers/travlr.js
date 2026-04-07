const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

module.exports.index = async (req, res) => {
  const trips = await Trip.find();
  res.render('index', { trips });
};