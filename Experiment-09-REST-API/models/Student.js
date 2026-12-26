'use strict';

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    rollNo: {
      type: String,
      trim: true,
      default: '',
    },
    age: {
      type: Number,
      required: [true, 'Student age is required'],
      min: [15, 'Age must be at least 15'],
      max: [100, 'Age must be at most 100'],
    },
    branch: {
      type: String,
      required: [true, 'Branch is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Student', studentSchema, 'students');
