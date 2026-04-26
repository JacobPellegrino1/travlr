const mongoose = require('mongoose');
const User = mongoose.model('User');
const jwt = require('jsonwebtoken');

const jwtSecret = 'MY_SECRET_KEY';

module.exports.register = async (req, res) => {
  const user = new User();
  user.email = req.body.email;
  user.setPassword(req.body.password);

  try {
    await user.save();
    res.status(201).json({ message: 'User created' });
  } catch (err) {
    res.status(400).json(err);
  }
};

module.exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user || !user.validPassword(req.body.password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { email: user.email, _id: user._id },
    jwtSecret
  );

  res.status(200).json({ token });
};