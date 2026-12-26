'use strict';

const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

router.get('/', async (req, res) => {
  try {
    const { branch, search } = req.query;
    const filter = {};

    if (branch && branch !== 'ALL') {
      filter.branch = branch;
    }

    if (search && String(search).trim()) {
      const regex = new RegExp(String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { rollNo: regex }, { email: regex }];
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.json({ data: student });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({ message: 'Student added', data: student });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this Roll No. already exists' });
    }
    return res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.json({ message: 'Student updated', data: updated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this Roll No. already exists' });
    }
    return res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.json({ message: 'Student deleted', data: deleted });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
