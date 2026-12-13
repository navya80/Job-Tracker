
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api/jobs'

function App() {
  const [applications, setApplications] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [status, setStatus] = useState('Applied')
  const [date, setDate] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch applications from MongoDB
  const fetchApplications = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(API_URL)
      setApplications(response.data)
    } catch (err) {
      setError('Unable to load applications. Check your backend.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  // Clear form
  const clearForm = () => {
    setCompany('')
    setRole('')
    setLocation('')
    setStatus('Applied')
    setDate('')
    setEditingId(null)
  }

  // Add or update application
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const jobData = {
      company: company.trim(),
      role: role.trim(),
      location: location.trim(),
      status,
      ...(date ? { date } : {})
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, jobData)
        alert('Application updated successfully!')
      } else {
        await axios.post(API_URL, jobData)
        alert('Application added successfully!')
      }

      clearForm()
      await fetchApplications()
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.')
    }
  }

  // Edit application
  const handleEdit = (job) => {
    setCompany(job.company)
    setRole(job.role)
    setLocation(job.location || '')
    setStatus(job.status)
    setDate(job.date ? job.date.substring(0, 10) : '')
    setEditingId(job._id)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) return

    try {
      await axios.delete(`${API_URL}/${id}`)
      await fetchApplications()
    } catch (err) {
      setError('Unable to delete application.')
    }
  }

  // Search and filter applications
  const filteredApplications = applications.filter((job) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      job.company.toLowerCase().includes(search) ||
      job.role.toLowerCase().includes(search) ||
      (job.location || '').toLowerCase().includes(search)

    const matchesStatus =
      filterStatus === 'All' || job.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // Dashboard statistics
  const totalApplications = applications.length
  const totalInterviews = applications.filter(
    (job) => job.status === 'Interview'
  ).length
  const totalOffers = applications.filter(
    (job) => job.status === 'Offer'
  ).length

  return (
    <div className="app">
      <header className="header">
        <h1>Job Tracker</h1>
        <p>Manage your job applications in one place</p>
      </header>

      <main className="container">
        {/* Dashboard */}
        <section className="stats">
          <div className="card">
            <h3>Total Applications</h3>
            <h2>{totalApplications}</h2>
          </div>

          <div className="card">
            <h3>Interviews</h3>
            <h2>{totalInterviews}</h2>
          </div>

          <div className="card">
            <h3>Offers</h3>
            <h2>{totalOffers}</h2>
          </div>
        </section>

        {/* Application Form */}
        <section className="form-section">
          <h2>{editingId ? 'Update Application' : 'Add Job Application'}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button type="submit">
              {editingId ? 'Update Application' : 'Add Application'}
            </button>

            {editingId && (
              <button type="button" className="cancel-btn" onClick={clearForm}>
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        {/* Search and Filter */}
        <section className="search-section">
          <h2>Search and Filter Applications</h2>

          <div className="search-controls">
            <input
              type="text"
              placeholder="Search by company, role or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <p className="results-count">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </section>

        {/* Applications List */}
        <section className="applications-section">
          <h2>Your Applications</h2>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p>Loading applications...</p>
          ) : filteredApplications.length === 0 ? (
            <p className="empty-message">No applications found.</p>
          ) : (
            <div className="application-list">
              {filteredApplications.map((job) => (
                <div className="application-card" key={job._id}>
                  <div className="job-info">
                    <h3>{job.company}</h3>
                    <p><strong>Role:</strong> {job.role}</p>
                    <p><strong>Location:</strong> {job.location || 'Not specified'}</p>
                    <p><strong>Date:</strong> {job.date ? job.date.substring(0, 10) : 'Not specified'}</p>
                    <p>
                      <strong>Status:</strong>{' '}
                      <span className={`status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </p>
                  </div>

                  <div className="actions">
                    <button onClick={() => handleEdit(job)}>Edit</button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
