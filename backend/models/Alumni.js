const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  batch:   { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  role:    { type: String, default: '', trim: true },
  email:   { type: String, default: '', trim: true },
  phone:   { type: String, default: '', trim: true },
  city:    { type: String, default: '', trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Alumni', alumniSchema);
