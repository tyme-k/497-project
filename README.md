# Sports Pickup Game App 🏀⚽🏈

A React Native mobile app for creating and joining local sports pickup games.

## Quick Start

### Option 1: Run Script (Recommended)
```bash
./run-ios.sh
```

If you have issues, use the clean version:
```bash
./run-ios-clean.sh
```

### Option 2: NPM Commands
```bash
# Normal start
npm run ios

# With cache cleared (if having issues)
npm run ios:clean
```

### Option 3: Manual Steps
1. Navigate to project directory:
   ```bash
   cd /Users/tyme/Desktop/497-project
   ```

2. Start the development server:
   ```bash
   npx expo start --ios --localhost
   ```

3. The iOS Simulator will open automatically

4. To stop: Press `Ctrl+C` in the terminal

## Features

- User authentication (signup/login)
- Create sports games (Basketball, Football, Soccer, etc.)
- Select date, time, and location
- View and join upcoming games
- Track games you're hosting vs attending
- Filter games by sport category
- User profile with event history

## Tech Stack

- React Native with Expo
- TypeScript
- React Navigation
- AsyncStorage for data persistence
- React Context for state management

## Project Structure

```
497-project/
├── App.tsx                          # Root component
├── src/
│   ├── components/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── BottomNav.tsx
│   ├── contexts/                    # React Context providers
│   │   ├── AuthContext.tsx         # Authentication state
│   │   └── DataContext.tsx         # Game data management
│   ├── screens/                     # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── CreateGameScreen.tsx
│   │   ├── GameDetailsScreen.tsx
│   │   ├── AllGamesScreen.tsx
│   │   ├── SportGamesScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── theme/                       # Design system
│   │   └── colors.ts
│   └── types/                       # TypeScript types
│       └── navigation.ts
├── run-ios.sh                       # Quick start script
└── run-ios-clean.sh                # Clean start script
```

## Troubleshooting

### App won't load
Try the clean script:
```bash
./run-ios-clean.sh
```

### Simulator not opening
Make sure Xcode is installed and run:
```bash
xcode-select --install
```

### Port already in use
Kill existing processes:
```bash
pkill -f "expo start"
```

## Development

The app uses AsyncStorage to persist data locally, so your created games and user accounts will remain even after closing the app (in the simulator).

To reset all data, you can delete the app from the simulator or clear the app's storage.
