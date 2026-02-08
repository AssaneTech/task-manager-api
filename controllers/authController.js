const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const { signToken } = require('../utils/jwt');
const catchAsync = require('../utils/catchAsync');

const sendToken = (user, res) => {
  const token = signToken(user._id);

  res.cookie('token', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  });

  res.json({ token });
};

exports.signup = catchAsync(async (req, res) => {
  const user = await User.create(req.body);
  sendToken(user, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new Error('Invalid credentials'));
  }

  sendToken(user, res);
});
