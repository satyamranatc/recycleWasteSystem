# ♻️ Recycle Waste Management System

A comprehensive full-stack web application for managing waste recycling requests, connecting users with recycling companies, and facilitating efficient waste pickup and management.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [File Structure Details](#file-structure-details)
- [Usage Guide](#usage-guide)
- [Deployment](#deployment)

---

## 🎯 Overview

The Recycle Waste Management System is a platform that enables:
- **Users** to submit recycling requests for various waste types (plastic, paper, metal, e-waste)
- **Companies** to manage and accept recycling requests, assign riders for pickup
- **Admins** to oversee the entire system, manage users, companies, and requests
- **Real-time tracking** of request status and pickup schedules
- **Invoice generation** for completed recycling transactions

---

## ✨ Features

### User Features
- 🏠 **Home Page** with attractive landing page
- 👤 **User Registration & Login** with secure authentication
- 📝 **Recycling Request Submission** with:
  - Waste type selection (Plastic, Paper, Metal, E-Waste)
  - Quantity/weight input
  - Photo upload capability
  - **📍 GPS Location Detection** - Auto-fill address from browser location
  - Pickup date/time selection
  - Additional notes
- 📊 **User Dashboard** to view request status
- 📄 **Invoice Download** for completed requests

### Company Features
- 🏢 **Company Registration & Login**
- 📋 **Request Management** - View and accept/reject user requests
- 👥 **Rider Management** - Add and manage pickup riders
- 📊 **Company Dashboard** with request statistics
- 🚚 **Pickup Assignment** - Assign riders to requests

### Admin Features
- 🔐 **Admin Login** (secure, database-based)
- 👥 **User Management** - View all users and companies
- 📊 **System Overview** - Monitor all requests and transactions
- ✅ **Request Verification** - Approve/reject requests
- 📈 **Analytics Dashboard**

### Technical Features
- 🔒 **Secure Authentication** with bcrypt password hashing
- 📍 **Geolocation API** integration for automatic address detection
- 📤 **File Upload** support for waste images
- 📄 **PDF Invoice Generation**
- 🎨 **Modern UI/UX** with responsive design
- 🔄 **Real-time Status Updates**

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI framework |
| **React Router DOM** | 7.9.5 | Client-side routing |
| **Axios** | 1.13.1 | HTTP client for API calls |
| **Lucide React** | 0.548.0 | Icon library |
| **Firebase** | 12.4.0 | Authentication (optional) |
| **CSS3** | - | Styling with modern features |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | - | Runtime environment |
| **Express.js** | 4.18.2 | Web framework |
| **MySQL2** | 3.15.3 | Primary database (SQL) |
| **Mongoose** | 7.0.0 | MongoDB ODM (for some models) |
| **bcryptjs** | 2.4.3 | Password hashing |
| **jsonwebtoken** | 9.0.0 | JWT authentication |
| **Multer** | 1.4.5 | File upload handling |
| **PDFKit** | 0.17.2 | PDF generation |
| **CORS** | 2.8.5 | Cross-origin resource sharing |
| **dotenv** | 16.0.0 | Environment variables |

### Database
- **MySQL** - Primary relational database
- **MongoDB** (optional) - For some models via Mongoose

### Development Tools
- **Nodemon** - Auto-reload for development
- **React Scripts** - Build tooling
- **Create React App** - Project scaffolding

---

## 📁 Project Structure

```
recycle-waste/
│
├── client/                          # React Frontend Application
│   ├── public/                      # Static public files
│   │   ├── index.html              # Main HTML template
│   │   ├── favicon.ico             # Site icon
│   │   └── manifest.json           # PWA manifest
│   │
│   ├── src/                        # Source code
│   │   ├── components/             # Reusable React components
│   │   │   ├── Navbar.js          # Navigation bar
│   │   │   ├── HeroSection.js     # Hero section component
│   │   │   ├── AboutSection.js    # About section
│   │   │   └── HowItWorks.js      # How it works section
│   │   │
│   │   ├── pages/                 # Page components
│   │   │   ├── Home.js            # Landing page
│   │   │   ├── Login.js           # Login page
│   │   │   ├── Register.js        # Registration page
│   │   │   ├── SelectRole.js      # Role selection page
│   │   │   ├── RecyclingForm.js   # Waste submission form
│   │   │   ├── UserDashboard.js   # User dashboard
│   │   │   ├── CompanyDashboard.js # Company dashboard
│   │   │   ├── AdminDashboard.js  # Admin dashboard
│   │   │   ├── ManageRiders.js    # Rider management
│   │   │   └── OrderSuccess.js    # Success page
│   │   │
│   │   ├── assets/                # Images and static assets
│   │   │   ├── recycle-bg.jpg     # Background image
│   │   │   └── recycle-family.png # Family image
│   │   │
│   │   ├── App.js                 # Main app component with routes
│   │   ├── index.js               # React entry point
│   │   └── index.css               # Global styles
│   │
│   ├── package.json                # Frontend dependencies
│   └── firebase.json              # Firebase configuration
│
├── server/                         # Node.js Backend Application
│   ├── config/                     # Configuration files
│   │   └── db.js                  # MySQL database connection
│   │
│   ├── middleware/                 # Express middleware
│   │   └── auth.js                # Authentication middleware
│   │
│   ├── models/                     # Database models
│   │   ├── User.js                # User model (Mongoose)
│   │   ├── Company.js              # Company model
│   │   ├── Request.js              # Request model
│   │   ├── Rider.js                # Rider model
│   │   └── Transaction.js          # Transaction model
│   │
│   ├── routes/                     # API route handlers
│   │   ├── auth.js                # Authentication routes
│   │   ├── requests.js             # Request management routes
│   │   ├── company.js              # Company routes
│   │   ├── riders.js               # Rider management routes
│   │   ├── admin.js                # Admin routes
│   │   ├── invoice.js              # Invoice generation routes
│   │   └── recycle.js               # Recycling routes
│   │
│   ├── database/                   # Database scripts
│   │   ├── schema.sql             # Main database schema
│   │   ├── migration_add_password.sql # Password migration
│   │   ├── create-default-admin.sql   # Admin creation SQL
│   │   ├── insert-admin-ready.sql     # Ready admin SQL
│   │   └── setup-database.js          # Setup script
│   │
│   ├── scripts/                    # Utility scripts
│   │   ├── create-default-admin.js   # Create admin account
│   │   ├── check-db.js               # Database verification
│   │   ├── check-admin-accounts.js   # Admin account checker
│   │   └── setup-db.sh               # Shell setup script
│   │
│   ├── docs/                       # Documentation
│   │   └── README-DATABASE.md        # Database docs
│   │
│   ├── uploads/                    # File uploads directory
│   │
│   ├── server.js                   # Main server file
│   ├── package.json                # Backend dependencies
│   └── README.md                   # Server documentation
│
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MySQL** (v8.0 or higher)
- **npm** or **yarn**

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd recycle-waste
```

### Step 2: Install Frontend Dependencies
```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies
```bash
cd ../server
npm install
```

### Step 4: Database Setup

#### Option A: Using SQL File
```bash
mysql -u root -p < server/database/schema.sql
```

#### Option B: Using Setup Script
```bash
cd server
node database/setup-database.js
```

### Step 5: Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=recycle_db
PORT=5000
ADMIN_USER=admin
ADMIN_PASS=admin123
```

### Step 6: Create Default Admin Account
```bash
cd server
npm run create-admin
```

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

⚠️ **Important:** Change the default password after first login!

### Step 7: Start the Application

#### Start Backend Server
```bash
cd server
npm start
# or for development with auto-reload
npm run dev
```

Server will run on: `http://localhost:5000`

#### Start Frontend Client
```bash
cd client
npm start
```

Client will run on: `http://localhost:3000`

---

## 🔄 How It Works

### User Flow

1. **Landing Page** → User visits the home page
2. **Role Selection** → User chooses role (User/Company/Admin)
3. **Registration/Login** → User creates account or logs in
4. **Submit Request** → User fills recycling form with:
   - Waste type selection
   - Quantity/weight
   - Photo upload (optional)
   - Location (auto-detected via GPS or manual entry)
   - Pickup date/time
5. **Request Status** → User can track request status in dashboard
6. **Invoice** → User can download invoice after completion

### Company Flow

1. **Company Registration** → Company creates account
2. **View Requests** → Company sees pending requests
3. **Accept/Reject** → Company accepts or rejects requests
4. **Assign Rider** → Company assigns rider for pickup
5. **Manage Riders** → Company can add/edit riders
6. **Track Status** → Company monitors request completion

### Admin Flow

1. **Admin Login** → Admin logs in with credentials
2. **System Overview** → Admin views all users, companies, requests
3. **Management** → Admin can verify, approve, or manage system entities
4. **Analytics** → Admin views system statistics

### Request Lifecycle

```
Pending → Accepted → In Progress → Completed
   ↓         ↓
Rejected  Cancelled
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Routes

#### Register User/Company
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "password": "password123",
  "role": "user" | "company"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "name": "John Doe",
  "password": "password123",
  "role": "user" | "company"
}
```

#### Admin Login
```http
POST /api/auth/admin/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

### Request Routes

#### Create Recycling Request
```http
POST /api/requests/create
Content-Type: multipart/form-data

FormData:
- user_id: number
- item_type: string (plastic|paper|metal|ewaste)
- quantity: string
- address: string
- pickup_date: string (YYYY-MM-DD)
- notes: string (optional)
- image: File (optional)
```

#### Get User Requests
```http
GET /api/requests/user/:userId
```

#### Get All Requests (Admin)
```http
GET /api/requests/admin/all
```

#### Update Request Status
```http
PUT /api/requests/:id/status
Content-Type: application/json

{
  "status": "accepted" | "rejected" | "completed"
}
```

### Company Routes

#### Get All Companies
```http
GET /api/company/all
```

#### Assign Company to Request
```http
POST /api/company/assign
Content-Type: application/json

{
  "request_id": number,
  "company_id": number
}
```

### Rider Routes

#### Get Company Riders
```http
GET /api/riders/:companyId
```

#### Add Rider
```http
POST /api/riders/add
Content-Type: application/json

{
  "company_id": number,
  "name": "Rider Name",
  "phone": "1234567890",
  "vehicle_no": "ABC123"
}
```

### Invoice Routes

#### Download Invoice
```http
GET /api/invoice/:requestId
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firebase_uid VARCHAR(100) UNIQUE,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  phone VARCHAR(20),
  password VARCHAR(255),
  role ENUM('user', 'admin', 'company') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Requests Table
```sql
CREATE TABLE requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  item_type VARCHAR(100) NOT NULL,
  quantity VARCHAR(100),
  address TEXT,
  pickup_date DATE,
  notes TEXT,
  image_path VARCHAR(255),
  status ENUM('pending', 'accepted', 'rejected', 'completed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Companies Table
```sql
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firebase_uid VARCHAR(100) UNIQUE,
  company_name VARCHAR(200) NOT NULL,
  owner_name VARCHAR(150),
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Riders Table
```sql
CREATE TABLE riders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  vehicle_no VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);
```

---

## 📄 File Structure Details

### Frontend Files

#### `client/src/App.js`
- Main application component
- Defines all routes using React Router
- Handles navigation between pages

#### `client/src/pages/RecyclingForm.js`
- Waste submission form
- Features:
  - GPS location detection
  - Image upload
  - Waste type selection
  - Form validation

#### `client/src/pages/UserDashboard.js`
- User's personal dashboard
- Displays all user's recycling requests
- Shows request status and allows invoice download

#### `client/src/pages/CompanyDashboard.js`
- Company management dashboard
- View and manage requests
- Rider management interface

#### `client/src/pages/AdminDashboard.js`
- Admin control panel
- System-wide overview
- User and company management

### Backend Files

#### `server/server.js`
- Main Express server file
- Configures middleware
- Mounts all routes
- Starts the server

#### `server/routes/auth.js`
- Handles authentication
- User/Company registration
- Login for all roles
- Admin login (database-based)

#### `server/routes/requests.js`
- Request CRUD operations
- File upload handling
- Status management

#### `server/config/db.js`
- MySQL database connection
- Connection pool configuration
- Environment variable handling

#### `server/database/schema.sql`
- Complete database schema
- Table definitions
- Foreign key relationships

---

## 📖 Usage Guide

### For Users

1. **Register/Login**: Create account or login
2. **Submit Request**: Fill the recycling form
3. **Use GPS Location**: Click "Use Current Location" button for auto-fill
4. **Track Status**: Check dashboard for request updates
5. **Download Invoice**: Get invoice after request completion

### For Companies

1. **Register Company**: Create company account
2. **View Requests**: See all pending requests
3. **Accept Requests**: Accept requests you can handle
4. **Add Riders**: Manage your pickup team
5. **Assign Riders**: Assign riders to accepted requests

### For Admins

1. **Login**: Use admin credentials
2. **Monitor System**: View all users, companies, requests
3. **Manage**: Approve, verify, or manage entities
4. **Analytics**: View system statistics

---

## 🚢 Deployment

### Frontend Deployment

```bash
cd client
npm run build
# Deploy the 'build' folder to your hosting service
```

### Backend Deployment

1. Set environment variables on hosting platform
2. Ensure MySQL database is accessible
3. Run database migrations
4. Start server with PM2 or similar:
```bash
pm2 start server.js
```

### Environment Variables for Production

```env
NODE_ENV=production
DB_HOST=your_production_db_host
DB_USER=your_db_user
DB_PASSWORD=your_secure_password
DB_NAME=recycle_db
PORT=5000
```

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ SQL injection prevention (parameterized queries)
- ✅ CORS configuration
- ✅ Admin account protection (no public registration)
- ✅ File upload validation
- ✅ Input sanitization

---

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database `recycle_db` exists
- Run: `node server/scripts/check-db.js`

### Admin Login Issues
- Verify admin account exists: `node server/scripts/check-admin-accounts.js`
- Create admin: `npm run create-admin`

### Port Already in Use
- Change PORT in `.env` file
- Or kill process using the port

---

## 📝 License

MIT License

---

## 👥 Contributors

- Development Team

---

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Made with ♻️ for a cleaner environment**
