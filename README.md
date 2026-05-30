# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a simple backend project built with Node.js, Express.js, and MySQL.
The application uses the GitHub Public API to fetch details of any GitHub user and stores useful profile insights in a MySQL database.

This project was developed as part of a backend internship assignment to demonstrate API integration, database handling, and REST API development.

---

## Features

* Fetch public GitHub profile data using a username
* Store analyzed profile information in MySQL
* Prevent duplicate profile entries
* Retrieve all stored profiles
* Retrieve a specific profile by username
* RESTful API structure
* Error handling for invalid usernames and database operations

---

## Technologies Used

* Node.js
* Express.js
* MySQL
* GitHub Public API
* Axios
* dotenv
* cors

---

## Project Structure

```bash
github-profile-analyzer/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── githubController.js
│
├── routes/
│   └── githubRoutes.js
│
├── database/
│   └── schema.sql
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## API Endpoints

### Analyze a GitHub Profile

```http
POST /api/analyze/:username
```

Example:

```http
POST /api/analyze/octocat
```

---

### Get All Stored Profiles

```http
GET /api/profiles
```

---

### Get a Single Profile

```http
GET /api/profiles/:username
```

Example:

```http
GET /api/profiles/octocat
```

---

## Database Schema

```sql
CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE,
    name VARCHAR(255),
    followers INT,
    following_count INT,
    public_repos INT,
    bio TEXT,
    profile_url TEXT,
    avatar_url TEXT,
    created_at DATETIME,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Environment Variables

Create a `.env` file in the root directory and add the following:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=github_analyzer
```

---

## Installation & Setup

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### Install Dependencies

```bash
npm install
```

### Start the Server

```bash
npm run dev
```

The server will run on:

```bash
http://localhost:5000
```

---

## Sample API Response

```json
{
  "message": "Profile analyzed successfully",
  "data": {
    "login": "octocat",
    "followers": 22791,
    "public_repos": 8
  }
}
```

---

## Deployment

Live API URL:

```bash
ADD_YOUR_DEPLOYMENT_LINK_HERE
```

---

## Possible Improvements

* Repository language analysis
* Total stars count
* Authentication & authorization
* Pagination support
* Analytics dashboard

---

## Author

Kusuma Adari
