# Database Setup Instructions

## Error: Table 'recycle_db.users' doesn't exist

Your database is connected but the tables haven't been created yet.

## Solution: Create the tables

### Option 1: Using MySQL command line (Recommended)

1. Open terminal and run:
```bash
mysql -u root -p
```

2. Enter your MySQL password when prompted

3. Run the schema file:
```sql
source /Users/satyamrana/Downloads/recycle-waste/server/schema.sql
```

Or copy-paste the contents of `schema.sql` directly into MySQL.

### Option 2: Using MySQL command line (one line)

```bash
mysql -u root -p recycle_db < /Users/satyamrana/Downloads/recycle-waste/server/schema.sql
```

### Option 3: Update database password

If your MySQL password is different from `_lakshita_003`:

1. Create a `.env` file in the `server` directory:
```bash
cd /Users/satyamrana/Downloads/recycle-waste/server
touch .env
```

2. Add your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=recycle_db
```

3. Then run the setup script:
```bash
node setup-database.js
```

## Verify tables were created

After running the schema, verify with:
```sql
USE recycle_db;
SHOW TABLES;
```

You should see:
- users
- requests
- companies
- riders
- admin_users

