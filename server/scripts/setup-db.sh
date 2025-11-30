#!/bin/bash
# Database setup script

echo "🔧 Setting up database..."

# Read database credentials from config or use defaults
DB_USER="${DB_USER:-root}"
DB_PASSWORD="${DB_PASSWORD:-_lakshita_003}"
DB_NAME="${DB_NAME:-recycle_db}"

echo "📊 Creating database and tables..."

# Run the schema file
mysql -u "$DB_USER" -p"$DB_PASSWORD" < schema.sql

if [ $? -eq 0 ]; then
    echo "✅ Database setup completed successfully!"
else
    echo "❌ Database setup failed. Please check your MySQL credentials."
    echo ""
    echo "You can also run manually:"
    echo "  mysql -u root -p < schema.sql"
fi

