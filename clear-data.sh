#!/bin/bash

# Clear all app data from iOS Simulator
echo "Clearing app data from iOS Simulator..."

# Get the app's bundle identifier
BUNDLE_ID="host.exp.Exponent"

# Clear app data using xcrun
xcrun simctl privacy booted reset all $BUNDLE_ID 2>/dev/null || true

# Alternative: Delete and reinstall the app
echo "Deleting app from simulator..."
xcrun simctl uninstall booted $BUNDLE_ID 2>/dev/null || true

echo ""
echo "✅ App data cleared!"
echo "Run ./run-ios.sh to reinstall the app fresh"

