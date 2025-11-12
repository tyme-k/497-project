#!/bin/bash

# Script to run the React Native app in iOS Simulator
# Usage: ./run-ios.sh

echo "Starting iOS Simulator..."
echo ""

# Navigate to project directory (in case script is run from elsewhere)
cd "$(dirname "$0")"

# Clear any previous Metro bundler processes
echo "Cleaning up previous processes..."
pkill -f "expo start" || true
pkill -f "react-native start" || true

# Wait a moment for processes to clean up
sleep 1

echo ""
echo "Launching Expo with iOS Simulator..."
echo "This will open the Simulator automatically"
echo ""
echo "Press Ctrl+C to stop the server when done"
echo ""

# Start Expo with iOS simulator (--ios flag opens simulator automatically)
npx expo start --ios --localhost

# Note: Use --clear flag if you need to clear cache
# npx expo start --ios --localhost --clear

