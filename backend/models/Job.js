const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Company is required'],
    trim: true,
    minlength: [1, 'Company cannot be empty'],
    maxlength: [100, 'Company must be at most 100 characters']
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
    minlength: [1, 'Role cannot be empty'],
    maxlength: [100, 'Role must be at most 100 characters']
  },
  location: {
    type: String,
    default: '',
    trim: true,
    maxlength: [100, 'Location must be at most 100 characters']
  },
  status: {
    type: String,
    enum: {
      values: ['Applied', 'Interview', 'Offer', 'Rejected'],
      message: 'Status must be one of: Applied, Interview, Offer, Rejected'
    },
    default: 'Applied'
  },
  date: {
    type: Date,
    default: Date.now,
    validate: {
      validator: function (value) {
        return value instanceof Date && !Number.isNaN(value.getTime())
      },
      message: 'Date must be a valid date'
    }
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Job', jobSchema)
