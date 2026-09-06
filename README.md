# Supplier Risk Dashboard

A full-stack supplier risk management platform designed to help organizations evaluate, monitor, and manage supplier risks through centralized data management, risk scoring, and interactive analytics.

## Overview

The Supplier Risk Dashboard provides a centralized interface for managing suppliers, evaluating potential risks, monitoring supplier performance, and maintaining operational transparency.

Built with React, Django REST Framework, and MySQL, the platform combines a modern frontend with a secure REST API backend.

## Key Features

- **Supplier Management:** Create, view, update, and delete supplier records.
- **Risk Scoring:** Evaluate supplier risks using risk-scoring functionality.
- **Dashboard Analytics:** Visualize supplier data and risk metrics through interactive charts.
- **Top-Risk Suppliers:** Identify suppliers requiring additional attention.
- **Search and Filtering:** Quickly locate and categorize supplier records.
- **Authentication:** Secure JWT-based user authentication.
- **Role-Based Access Control:** Manage application access based on user roles.
- **User Management:** Manage application users.
- **Audit Logs:** Maintain records of important system activities.
- **Activity Feed:** Monitor recent application activities.

## Technology Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- React Router DOM
- Recharts

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- RESTful API architecture

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git and GitHub
- Python Virtual Environment
- npm

## System Architecture

The application follows a frontend-backend architecture:

1. **Frontend:** React provides the user interface, dashboard, analytics, and application navigation.
2. **Backend:** Django REST Framework handles business logic, authentication, authorization, and API operations.
3. **Database:** MySQL stores supplier information, user records, and application data.
4. **Communication:** Axios communicates with the backend through REST APIs.

## Project Structure

The project is organized into frontend and backend components. Refer to the actual repository folders for the complete implementation.

```text
Supplier-Risk-Dashboard/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── manage.py
│   └── [Django application files]
│
├── README.md
└── .gitignore
```

## Prerequisites

Install the following before running the application:

- Python 3.x
- Node.js and npm
- MySQL Server
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Supplier-Risk-Dashboard
```

### 2. Backend Setup

Open a terminal:

```powershell
cd backend

python -m venv venv

.\venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

Configure your MySQL database and Django environment variables according to your backend configuration.

Run database migrations:

```powershell
python manage.py makemigrations
python manage.py migrate
```

Start the backend:

```powershell
python manage.py runserver
```

### 3. Frontend Setup

Open another terminal:

```powershell
cd frontend

npm install

npm run dev
```

The frontend and backend addresses depend on your local configuration.

## Security

The application incorporates:

- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Protected application functionality.
- Backend-managed authorization.

Never commit passwords, API keys, database credentials, or other sensitive configuration values to GitHub.

## Future Enhancements

Potential areas for further development include:

- Advanced AI-powered supplier risk prediction.
- Enhanced contract lifecycle management.
- Supplier location and shipment monitoring.
- Automated notifications and reporting.
- Advanced risk intelligence and analytics.

## Project Purpose

This project demonstrates the development of a full-stack enterprise-style application combining supplier data management, risk assessment, secure authentication, database integration, and interactive business intelligence dashboards.

## Author

**A. Aniruth**

Full Stack Developer

- GitHub: [@aniruth2311](https://github.com/aniruth2311)

---

Developed as a full-stack software project using React, Django REST Framework, and MySQL.