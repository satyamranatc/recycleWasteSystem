# Server Structure

This is the Node.js/Express backend server for the Recycle Waste Management System.

## 📁 Folder Structure

```
server/
├── config/              # Configuration files
│   └── db.js           # Database connection
│
├── middleware/          # Express middleware
│   └── auth.js          # Authentication middleware
│
├── models/              # Database models (Mongoose/MongoDB)
│   ├── Company.js
│   ├── Request.js
│   ├── Rider.js
│   ├── Transaction.js
│   └── User.js
│
├── routes/              # API route handlers
│   ├── admin.js         # Admin routes
│   ├── auth.js          # Authentication routes
│   ├── company.js       # Company routes
│   ├── invoice.js        # Invoice routes
│   ├── recycle.js        # Recycling routes
│   ├── requests.js       # Request routes
│   └── riders.js         # Rider routes
│
├── database/            # Database scripts and SQL files
│   ├── schema.sql                    # Main database schema
│   ├── migration_add_password.sql    # Password column migration
│   ├── create-default-admin.sql      # Admin creation SQL
│   ├── insert-admin-ready.sql        # Ready-to-use admin SQL
│   └── setup-database.js             # Database setup script
│
├── scripts/             # Utility scripts
│   ├── create-default-admin.js       # Create admin account
│   ├── check-db.js                   # Check database structure
│   ├── check-admin-accounts.js       # Check admin accounts
│   └── setup-db.sh                   # Shell script for setup
│
├── docs/                # Documentation
│   └── README-DATABASE.md            # Database documentation
│
├── uploads/             # File uploads directory
│
├── server.js            # Main server file
└── package.json         # Dependencies and scripts
```

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Run the database schema
mysql -u root -p recycle_db < database/schema.sql

# Or use the setup script
node database/setup-database.js
```

### 3. Create Default Admin
```bash
npm run create-admin
```

### 4. Start Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

## 📝 Available Scripts

- `npm start` - Start the server
- `npm run dev` - Start server with nodemon (auto-reload)
- `npm run create-admin` - Create default admin account

## 🔧 Configuration

Create a `.env` file in the server directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=recycle_db
PORT=5000
```

## 📚 Database Scripts

All database-related files are in the `database/` folder:
- `schema.sql` - Main database schema
- `migration_add_password.sql` - Add password column migration
- `create-default-admin.sql` - SQL to create admin
- `insert-admin-ready.sql` - Ready-to-use admin insert query

## 🛠️ Utility Scripts

All utility scripts are in the `scripts/` folder:
- `create-default-admin.js` - Create admin account (Node.js)
- `check-db.js` - Verify database structure
- `check-admin-accounts.js` - List admin accounts

## 📁 File Uploads

Uploaded files are stored in the `uploads/` directory. The server automatically creates this folder if it doesn't exist.

