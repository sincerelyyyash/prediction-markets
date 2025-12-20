#!/bin/sh
# Migration script to run SQL migrations in order

set -e

echo "========================================="
echo "Running Database Migrations"
echo "========================================="

# Wait for database to be ready
echo "Waiting for database to be ready..."
until pg_isready -h postgres -U ${POSTGRES_USER:-predmarket}; do
  echo "Database is unavailable - sleeping"
  sleep 2
done

echo "Database is ready! Running migrations..."

# Run migrations in order
for migration in /migrations/*.sql; do
  if [ -f "$migration" ]; then
    echo "Running migration: $(basename $migration)"
    PGPASSWORD=${POSTGRES_PASSWORD:-predmarket123} psql -h postgres -U ${POSTGRES_USER:-predmarket} -d ${POSTGRES_DB:-prediction_market} -f "$migration"
    echo "✓ Completed: $(basename $migration)"
  fi
done

echo ""
echo "========================================="
echo "✓ All migrations completed successfully!"
echo "========================================="
