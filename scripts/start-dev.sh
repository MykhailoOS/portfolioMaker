#!/bin/bash

echo "🚀 Starting Portfolio Maker Development Environment"
echo ""

echo "📦 Checking infrastructure..."
if ! docker ps | grep -q pm-postgres; then
  echo "Starting Docker containers..."
  docker-compose up -d
  echo "Waiting for services to be ready..."
  sleep 5
else
  echo "✓ Infrastructure already running"
fi

echo ""
echo "🏗️  Building packages..."
pnpm --filter @pm/shared-schemas build
pnpm --filter @pm/ui build

echo ""
echo "🌐 Starting apps..."
echo "Landing: http://localhost:3001"
echo "Web App: http://localhost:3000"
echo "API: http://localhost:4000"
echo ""

pnpm dev
