#!/bin/bash

# Script to run the React Native app in iOS Simulator with CACHE CLEARED
# Usage: ./run-ios-clean.sh
# Use this if you're having issues or want a fresh start

echo "🚀 Starting iOS Simulator (Clean Mode)..."
echo ""

# Navigate to project directory
cd "$(dirname "$0")"

# Clear any previous Metro bundler processes
echo "🧹 Cleaning up previous processes..."
pkill -f "expo start" || true
pkill -f "react-native start" || true

# Wait a moment for processes to clean up
sleep 1

echo ""
echo "🗑️  Clearing Expo cache..."
echo ""

# Start Expo with iOS simulator AND clear cache
npx expo start --ios --localhost --clear

echo ""
echo "✅ Done! The app should be running in the simulator."
echo "⌨️  Press Ctrl+C to stop the server when done"
echo ""

