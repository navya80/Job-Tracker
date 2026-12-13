 Job Tracker – MERN Stack Application

A full-stack Job Application Management System built using the MERN stack. This application helps users organize, manage, and track their job applications through a simple and responsive dashboard.

## 1. Project Description

Job Tracker is a web application developed to simplify the job application tracking process.

Users can maintain their job application records, update application statuses, search for opportunities, and monitor their progress through dashboard statistics.

The application uses React for the frontend, Node.js and Express.js for the backend, and MongoDB for database storage.

## 2. Features and Functionality

- **Dashboard:** Displays total job applications, interviews, and offers.
- **Add Application:** Add a new job application with company name, role, location, status, and date.
- **Edit Application:** Update existing job application details.
- **Delete Application:** Remove an application from the tracker.
- **Search Applications:** Search by company name, job role, and location.
- **Status Filtering:** Filter applications by Applied, Interview, Offer, and Rejected.
- **Form Validation:** Required company and role fields are checked before submission.
- **Database Persistence:** Application records are stored in MongoDB Atlas.
- **Responsive UI:** Provides a clean dashboard interface for different screen sizes.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | HTML5, CSS3 |
| API Integration | Axios, REST APIs |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Development | Visual Studio Code |
| Version Control | Git and GitHub |
| AI Development Assistant | Code0 |

## 4. Application Architecture

The application follows a client-server architecture.

### Architecture Flow

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               v
            AXIOS
               |
               v
       REST API REQUESTS
               |
               v
       NODE.JS + EXPRESS
               |
               v
           MONGOOSE
               |
               v
          MONGODB ATLAS
```

### Project Folder Structure

```text
JOB TRACKER/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 5. Setup and Installation Instructions

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/navya80/Job-Tracker.git
```

Navigate to the project directory:

```bash
cd Job-Tracker
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string.

Do not upload your actual `.env` file or database password to GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal in the project directory and run:

```bash
cd frontend
npm install
```

## 6. Instructions to Run the Application

The frontend and backend must run separately.

### Start the Backend

Open the first terminal:

```bash
cd backend
npm run dev
```

Expected backend messages:

```text
MongoDB Connected Successfully!
Server is running on port 5000
```

Backend URL:

http://localhost:5000

### Start the Frontend

Open a second terminal:

```bash
cd frontend
npm run dev
```

Open the local frontend URL displayed by Vite, normally:

http://localhost:5173

## 7. Screenshots and Demonstration

The following screenshots demonstrate the application's main functionality.

### Dashboard

Add your dashboard screenshot here.

![Job Tracker Dashboard](screenshots/dashboard.png)

### Add and Manage Applications

Add your application form screenshot here.

![Add Application](screenshots/add-application.png)

### Search and Status Filtering

Add your search and filtering screenshot here.

![Search and Filter](screenshots/search-filter.png)

### Edit and Delete Applications

Add a screenshot showing the application management functionality here.

![Edit and Delete](screenshots/edit-delete.png)

### Demonstration Links

- GitHub Repository: https://github.com/navya80/Job-Tracker
- Live Application: Not deployed yet.
- Demo Video: Add your demonstration video link if recorded.

## 8. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development and review of this project.

It helped with repository exploration, code review, identifying potential bugs, and suggesting improvements to the frontend and backend implementation.

The suggestions provided by Code0 were reviewed before accepting changes. I independently checked the application by running the frontend and backend and testing its functionality.

AI assistance was used to support development and problem-solving while maintaining an understanding of the code and application workflow.

## 9. Specific Tasks Performed Using Code0

### Activity 1: Complete Project Review

**Task:** Asked Code0 to analyze the complete MERN stack repository, including frontend, backend, MongoDB model, REST API routes, and Axios integration.

**Purpose:** Identify existing bugs, missing validations, security issues, code quality improvements, and missing assessment requirements.

**Outcome:** Code0 generated a detailed project review. It identified frontend search safety issues, backend validation gaps, wildcard CORS, API improvements, and missing documentation. No files were modified during this review.

### Activity 2: Backend Validation and API Review

**Task:** Review backend routes and validation for job application creation and updates.

**Purpose:** Identify invalid input handling, unsafe update fields, and search input issues.

**Outcome:** Add the actual Code0 findings, changes and API test results after completing this activity.

### Activity 3: Frontend Code Review

**Task:** Review React application state management, Axios requests, search, filtering, dashboard counts, and form submission.

**Purpose:** Identify frontend bugs and improve reliability.

**Outcome:** Add the actual changes and independent test results after completing this activity.

### Activity 4: Error Handling and Security Review

**Task:** Review backend error handling, CORS configuration, environment variables, and API safety.

**Purpose:** Identify security and error-handling improvements.

**Outcome:** Add the actual findings and verified changes after completing this activity.

### Activity 5: Documentation Assistance

**Task:** Use Code0 to assist with reviewing project structure and preparing technical documentation.

**Purpose:** Improve project documentation, setup instructions, API documentation, and maintainability.

**Outcome:** Record the actual Code0 contribution after completing and reviewing this activity.

> Note: Only completed and genuinely verified Code0 activities are claimed. The outcomes for pending activities must be updated before final submission.

## 10. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all job applications |
| POST | `/api/jobs` | Create a new job application |
| PUT | `/api/jobs/:id` | Update an existing application |
| DELETE | `/api/jobs/:id` | Delete an application |

## 11. Testing

The following application features should be verified before submission:

- Add a new job application.
- Edit an existing application.
- Delete an application.
- Search using company name and role.
- Filter by application status.
- Verify dashboard statistics.
- Refresh the page and verify MongoDB persistence.
- Verify form validation and error handling.

Document actual test results before submission.

## 12. Future Enhancements

- User authentication and authorization.
- Pagination and sorting.
- Advanced dashboard analytics.
- Automated frontend and backend testing.
- Deployment to cloud hosting platforms.

## 13. Author

Developed as a MERN Stack Software Developer Internship Assessment Project.

**GitHub Repository:**  
https://github.com/navya80/Job-Tracker
