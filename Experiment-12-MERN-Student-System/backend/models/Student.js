'use strict';

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    rollNo: { type: String, required: [true, 'Roll No. is required'], trim: true, unique: true },
    age: { type: Number, required: [true, 'Age is required'], min: 15, max: 100 },
    branch: { type: String, required: [true, 'Branch is required'], trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema, 'students');
