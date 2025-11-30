# 🌱 Recycle Waste System - Setup & Installation Guide

This guide will help you set up and run the Recycle Waste System project after downloading it as a ZIP file from GitHub.

---

## 📋 Prerequisites

Before you begin, make sure you have the following installed on your computer:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - To check if installed, open terminal/command prompt and type: `node --version`

2. **MySQL** (version 5.7 or higher)
   - Download from: https://www.mysql.com/downloads/
   - Or use XAMPP/WAMP which includes MySQL

3. **Text Editor/IDE** (optional but recommended)
   - VS Code: https://code.visualstudio.com/
   - Or any editor of your choice

---

## 🚀 Installation Steps

### Step 1: Extract the ZIP File

1. Download the project ZIP file from GitHub
2. Extract it to a location on your computer (e.g., `Downloads` folder)
3. You should see a folder named `recycleWasteSystem-main`

### Step 2: Set Up the Database

1. **Start MySQL Server**
   - If using XAMPP/WAMP: Start Apache and MySQL from the control panel
   - If using standalone MySQL: Ensure the MySQL service is running

2. **Create Database**
   - Open MySQL Workbench or phpMyAdmin
   - Create a new database named `recycle_waste_db`
   - Or use command line:
     ```sql
     CREATE DATABASE recycle_waste_db;
     ```

3. **Import Database Schema**
   - Navigate to `server/database/` folder in the project
   - Find the SQL file (if available) and import it
   - Or the tables will be created automatically when you run the server

### Step 3: Configure the Backend (Server)

1. **Open Terminal/Command Prompt**
   - Navigate to the server folder:
     ```bash
     cd path/to/recycleWasteSystem-main/server
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This will install all required packages (Express, MySQL, etc.)

3. **Configure Database Connection**
   - Open the `.env` file in the `server` folder
   - Update the database credentials:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=recycle_waste_db
     PORT=5000
     ```
   - Replace `your_mysql_password` with your actual MySQL password

4. **Start the Backend Server**
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   nodemon server.js
   ```
   
   You should see: `✅ Server running on port 5000`

### Step 4: Configure the Frontend (Client)

1. **Open a NEW Terminal/Command Prompt**
   - Navigate to the client folder:
     ```bash
     cd path/to/recycleWasteSystem-main/client
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This will install React and all required packages

3. **Start the Frontend**
   ```bash
   npm start
   ```
   
   The application will automatically open in your browser at `http://localhost:3000`

---

## 🎯 How to Use the Application

### For Users (General Public)

1. **Register an Account**
   - Click "Get Started" or "Register"
   - Select role: "User"
   - Fill in your details (name, email, password, phone)
   - Click "Register"

2. **Login**
   - Enter your email and password
   - Click "Login"

3. **Submit a Recycling Request**
   - Click "Submit Request" or navigate to the Recycling Form
   - Select waste type (Plastic, Paper, Metal, or E-Waste)
   - Enter quantity/weight
   - Upload a photo (optional)
   - **Use Location Detection**:
     - Click "📍 Use Current Location" button
     - Allow location access when browser prompts
     - Your address will be filled automatically
   - Choose pickup date and time
   - Add any special instructions in notes
   - Click "Submit Request"

4. **Track Your Requests**
   - Go to "User Dashboard"
   - View all your recycling requests
   - Check pickup status
   - See your environmental impact

5. **Chat with EcoBot**
   - Click the green floating button (♻️) in the bottom-right corner
   - Ask questions about recycling, waste types, or how to use the app
   - Example questions:
     - "What can I recycle?"
     - "How do I schedule a pickup?"
     - "Give me recycling tips"

### For Companies (Recycling Companies)

1. **Register as Company**
   - Select role: "Company"
   - Provide company details
   - Register and login

2. **View Requests**
   - Access Company Dashboard
   - See all recycling requests in your area
   - Accept or manage requests

### For Admins

1. **Login as Admin**
   - Use admin credentials
   - Access Admin Dashboard

2. **Manage System**
   - View all users, companies, and requests
   - Monitor system activity
   - Manage riders and assignments

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. "npm: command not found"
**Problem:** Node.js is not installed or not in PATH  
**Solution:** 
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

#### 2. "Cannot connect to database"
**Problem:** MySQL is not running or wrong credentials  
**Solution:**
- Start MySQL service
- Check `.env` file for correct database credentials
- Ensure database `recycle_waste_db` exists

#### 3. "Port 3000 is already in use"
**Problem:** Another application is using port 3000  
**Solution:**
- Stop the other application
- Or change the port in `client/package.json`

#### 4. "Module not found" errors
**Problem:** Dependencies not installed properly  
**Solution:**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

#### 5. Location detection not working
**Problem:** Browser blocking location access  
**Solution:**
- Click the location icon in browser address bar
- Allow location access for localhost
- Ensure device location services are enabled

#### 6. Chatbot not appearing
**Problem:** Component not loaded or CSS issue  
**Solution:**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors (F12)

---

## 📁 Project Structure

```
recycleWasteSystem-main/
│
├── client/                    # Frontend (React)
│   ├── public/               # Static files
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.js    # Navigation bar
│   │   │   ├── Chatbot.js   # EcoBot chatbot
│   │   │   └── Chatbot.css  # Chatbot styles
│   │   ├── pages/           # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── RecyclingForm.js  # Main form with location detection
│   │   │   ├── UserDashboard.js
│   │   │   ├── CompanyDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   └── package.json         # Frontend dependencies
│
├── server/                   # Backend (Node.js + Express)
│   ├── config/              # Configuration files
│   ├── database/            # Database schemas
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── server.js            # Server entry point
│   ├── .env                 # Environment variables (DATABASE CONFIG)
│   └── package.json         # Backend dependencies
│
└── README.md                # Project documentation
```

---

## 🌟 Key Features

### 1. Enhanced Location Detection
- **GPS Accuracy**: Uses high-accuracy GPS mode
- **Proper Street Address**: Formats address as: Building Number, Street, Area, City, State, Postal Code
- **Visual Coordinates**: Shows exact latitude/longitude below address
- **Smart Error Handling**: Provides step-by-step instructions if location access fails

### 2. EcoBot - AI Chatbot
- **24/7 Availability**: Always ready to help
- **Comprehensive Knowledge**: Answers questions about:
  - Waste types (Plastic, Paper, Metal, E-Waste)
  - How to schedule pickups
  - Recycling tips and best practices
  - Environmental benefits
  - App usage and features
- **Natural Language**: Understands various question formats
- **Global Access**: Available on every page

### 3. User-Friendly Interface
- Clean, modern design
- Responsive (works on mobile, tablet, desktop)
- Eco-friendly green color scheme
- Smooth animations

---

## 🔐 Default Credentials (If Seeded)

If the database comes with sample data:

**Admin:**
- Email: admin@recyclewaste.com
- Password: admin123

**User:**
- Email: user@example.com
- Password: user123

**Company:**
- Email: company@example.com
- Password: company123

> **Note:** Change these passwords after first login!

---

## 🛠️ Development Commands

### Backend (Server)
```bash
cd server
npm install          # Install dependencies
npm start           # Start server (production)
nodemon server.js   # Start with auto-reload (development)
```

### Frontend (Client)
```bash
cd client
npm install         # Install dependencies
npm start          # Start development server
npm run build      # Build for production
```

---

## 📞 Support

If you encounter any issues:

1. Check the **Troubleshooting** section above
2. Review the browser console for errors (Press F12)
3. Check the server terminal for error messages
4. Ensure all prerequisites are installed correctly

---

## 🎉 You're All Set!

Your Recycle Waste System should now be running at:
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000

Start by registering a user account and submitting your first recycling request!

**Happy Recycling! 🌍♻️**
