const trips = require('../data/trips.json');

module.exports.index = (req, res) => {
  res.render('index', { trips });
};