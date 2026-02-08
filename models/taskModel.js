const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: String,
  owner: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('Task', taskSchema);
