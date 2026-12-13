const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dns = require('dns')

require('dotenv').config()

dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express()

app.use(cors())
app.use(express.json())

// Job API routes
const jobRoutes = require('./routes/jobRoutes')
app.use('/api/jobs', jobRoutes)

// Test API
app.get('/', (req, res) => {
  res.send('Job Tracker Backend is Running!')
})

const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB Connection Failed:', error)
  })
