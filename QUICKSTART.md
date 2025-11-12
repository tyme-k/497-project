# Quick Start Guide

Get the Sports App running in just a few steps!

## Step 1: Install Dependencies

```bash
cd /Users/tyme/Desktop/497-project
npm install
```

## Step 2: Create Asset Placeholders

You need to create placeholder images in the `assets/` directory. Here's a quick way to do it:

### Option A: Download Free Icons
1. Visit [Flaticon.com](https://www.flaticon.com/) or [Icons8.com](https://icons8.com/)
2. Download a sports-themed icon (1024x1024px)
3. Save it as `icon.png`, `splash.png`, `adaptive-icon.png`, and `favicon.png` in the `assets/` folder

### Option B: Use Simple Placeholders
Create a simple colored square using any image editor:
- **icon.png**: 1024x1024px, blue background (#4E74F9)
- **splash.png**: 1284x2778px, blue background
- **adaptive-icon.png**: 1024x1024px, blue background
- **favicon.png**: 48x48px, blue background

### Option C: Skip for Now (May cause warnings)
The app will run without these, but you'll see warnings. You can add them later.

## Step 3: Start the Development Server

```bash
npm start
```

This opens Expo DevTools in your browser with a QR code.

## Step 4: Run on Your Device or Simulator

### Physical Device (Easiest!)
1. Install **Expo Go** from App Store (iOS) or Play Store (Android)
2. Scan the QR code from Step 3:
   - **iOS**: Use Camera app
   - **Android**: Use Expo Go app
3. Wait for the app to load

### iOS Simulator (macOS only)
```bash
# Press 'i' in the terminal, or run:
npm run ios
```

### Android Emulator
```bash
# Press 'a' in the terminal, or run:
npm run android
```

## Step 5: Test the App

1. You'll start on the **Login** screen
2. Click "Sign Up" to create an account
3. Fill out the signup form
4. Complete your profile
5. Explore the **Home** screen with sports categories
6. Click "See all" to view **All Games**

## Common Issues & Fixes

### "Command not found: expo"
```bash
# Use npx instead:
npx expo start
```

### "Port 8081 already in use"
```bash
killall node
npm start
```

### "Module not found" errors
```bash
# Clear cache and reinstall:
rm -rf node_modules
npm install
npm start -- --clear
```

### Expo Go says "Unable to connect"
- Make sure your phone and computer are on the same WiFi network
- Try disabling VPN if you're using one
- Restart the dev server: `npm start`

### Assets missing warnings
- Add placeholder images to `assets/` folder (see Step 2)
- Or ignore for now - the app will still work

## Next Steps

- **Customize the UI**: Edit files in `src/screens/` and `src/components/`
- **Change colors**: Modify `src/theme/colors.ts`
- **Add new screens**: Follow the README guide
- **Connect to API**: Create `src/services/api.ts` and integrate your backend

## Development Tips

- **Hot Reload**: Save any file and the app updates automatically
- **Shake device**: Opens developer menu on physical device
- **Press 'r'**: Reload the app manually
- **Press 'd'**: Open developer menu in Expo Go
- **Console logs**: View in terminal where you ran `npm start`

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Visit [Expo Documentation](https://docs.expo.dev/)
- Check [React Native Docs](https://reactnative.dev/docs/getting-started)

Happy coding! 🚀

