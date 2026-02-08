const Task = require('../models/taskModel');
const catchAsync = require('../utils/catchAsync');

exports.createTask = catchAsync(async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    owner: req.user._id
  });

  res.json(task);
});

exports.getTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find({ owner: req.user._id });
  res.json(tasks);
});

exports.deleteTask = catchAsync(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id
  });

  res.json(task);
});
