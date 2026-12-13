const express = require('express')
const router = express.Router()
const Job = require('../models/Job')

// Allowed job statuses
const ALLOWED_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected']

// Fields a client is allowed to create/update
const ALLOWED_FIELDS = ['company', 'role', 'location', 'status', 'date']

// Escape regex special characters so user input is treated literally
// (prevents e.g. "C++" or "(a+)+$" from being interpreted as a pattern)
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Validate a date value; returns true when a valid date can be constructed
const isValidDate = (value) => !Number.isNaN(new Date(value).getTime())

// Build a clear, field-specific validation error message, or null when valid.
// `partial` is true for PUT (only provided fields are checked);
// false for POST (company and role are required).
const validateJobInput = (data, { partial = false } = {}) => {
  const has = (key) => Object.prototype.hasOwnProperty.call(data, key)

  if ((!partial || has('company')) &&
      (data.company === undefined || data.company === null ||
       String(data.company).trim() === '')) {
    return 'Company is required'
  }

  if ((!partial || has('role')) &&
      (data.role === undefined || data.role === null ||
       String(data.role).trim() === '')) {
    return 'Role is required'
  }

  if (has('status') && data.status !== undefined && data.status !== null &&
      data.status !== '' && !ALLOWED_STATUSES.includes(data.status)) {
    return `Status must be one of: ${ALLOWED_STATUSES.join(', ')}`
  }

  if (has('date') && data.date !== undefined && data.date !== null &&
      data.date !== '' && !isValidDate(data.date)) {
    return 'Date must be a valid date'
  }

  return null
}

// GET all jobs (supports ?search= and ?status=)
router.get('/', async (req, res) => {
  try {
    const { search, status } = req.query
    let filter = {}

    if (search !== undefined && search !== null && search !== '') {
      if (typeof search !== 'string') {
        return res.status(400).json({ message: 'Search must be a string' })
      }

      if (search.length > 100) {
        return res.status(400).json({ message: 'Search must be at most 100 characters' })
      }

      const escapedSearch = escapeRegex(search)
      filter.$or = [
        { company: { $regex: escapedSearch, $options: 'i' } },
        { role: { $regex: escapedSearch, $options: 'i' } },
        { location: { $regex: escapedSearch, $options: 'i' } }
      ]
    }

    if (status && status !== 'All') {
      if (typeof status !== 'string' || !ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Status must be one of: All, ${ALLOWED_STATUSES.join(', ')}`
        })
      }
      filter.status = status
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 })
    res.status(200).json(jobs)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch jobs' })
  }
})

// POST a new job
router.post('/', async (req, res) => {
  try {
    const { company, role, location, status, date } = req.body || {}

    if (!company || String(company).trim() === '') {
      return res.status(400).json({ message: 'Company is required' })
    }

    if (!role || String(role).trim() === '') {
      return res.status(400).json({ message: 'Role is required' })
    }

    if (status !== undefined && status !== null && status !== '' &&
        !ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of: ${ALLOWED_STATUSES.join(', ')}`
      })
    }

    if (date !== undefined && date !== null && date !== '' && !isValidDate(date)) {
      return res.status(400).json({ message: 'Date must be a valid date' })
    }

    const newJob = new Job({ company, role, location, status, date })
    const savedJob = await newJob.save()

    res.status(201).json(savedJob)
  } catch (error) {
    // Mongoose validation errors (e.g. maxlength) keep their clear message;
    // anything unexpected falls back to a generic message.
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message)
      return res.status(400).json({ message: messages.join(', ') })
    }
    res.status(400).json({ message: 'Failed to create job' })
  }
})

// UPDATE a job
router.put('/:id', async (req, res) => {
  try {
    // Allowlist: only accept known job fields, ignore everything else
    const updates = {}
    for (const field of ALLOWED_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, field)) {
        updates[field] = req.body[field]
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided to update' })
    }

    const validationError = validateJobInput(updates, { partial: true })
    if (validationError) {
      return res.status(400).json({ message: validationError })
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    if (!updatedJob) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.status(200).json(updatedJob)
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid job id' })
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message)
      return res.status(400).json({ message: messages.join(', ') })
    }
    res.status(400).json({ message: 'Failed to update job' })
  }
})

// DELETE a job
router.delete('/:id', async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id)

    if (!deletedJob) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.status(200).json({ message: 'Job deleted successfully' })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid job id' })
    }
    res.status(400).json({ message: 'Failed to delete job' })
  }
})

module.exports = router
