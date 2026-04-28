#!/bin/bash

# Start both restaurant app (Next.js) and admin app (Vite) in parallel

echo "🍽️  Starting Aureon Restaurant App (Next.js on port 3000)..."
echo "🔐 Starting Aureon Admin Panel (Vite on port 5173)..."
echo ""
echo "Restaurant: http://localhost:3000"
echo "Admin:      http://localhost:5173"
echo ""

# Start restaurant app in background
npm run dev &
RESTAURANT_PID=$!

# Wait a moment before starting admin
sleep 2

# Start admin app in background
cd apps/aureon-admin && pnpm dev &
ADMIN_PID=$!

# Handle Ctrl+C to kill both processes
trap "kill $RESTAURANT_PID $ADMIN_PID" EXIT

# Wait for both processes
wait
