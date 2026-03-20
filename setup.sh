#!/bin/bash
set -e

# Payload CMS project setup script
# Usage: ./setup.sh my-project-name

PROJECT_NAME="${1:-payload}"
DB_NAME=$(echo "$PROJECT_NAME" | tr '[:upper:]' '[:lower:]' | tr ' -' '__')

echo "Setting up project: $PROJECT_NAME (database: $DB_NAME)"

# Update package.json name
sed -i '' "s/\"name\": \"payload-template\"/\"name\": \"$PROJECT_NAME\"/" package.json

# Update docker-compose.yml database name
sed -i '' "s/POSTGRES_DB: payload/POSTGRES_DB: $DB_NAME/" docker-compose.yml

# Create .env from .env.example with correct database name
sed "s/payload\$/$DB_NAME/" .env.example > .env

# Generate a random PAYLOAD_SECRET
SECRET=$(openssl rand -hex 24)
sed -i '' "s/replace-with-random-string/$SECRET/" .env

echo ""
echo "Done! Next steps:"
echo "  1. docker compose up -d"
echo "  2. pnpm install"
echo "  3. pnpm dev"
echo "  4. Open http://localhost:3000/admin"
