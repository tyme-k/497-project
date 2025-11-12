import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './src/contexts/AuthContext';
import { DataProvider } from './src/contexts/DataContext';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import SignUpProfileScreen from './src/screens/SignUpProfileScreen';
import HomeScreen from './src/screens/HomeScreen';
import AllGamesScreen from './src/screens/AllGamesScreen';
import CreateGameScreen from './src/screens/CreateGameScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SportGamesScreen from './src/screens/SportGamesScreen';
import GameDetailsScreen from './src/screens/GameDetailsScreen';

export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  SignUpProfile: undefined;
  Home: undefined;
  AllGames: undefined;
  CreateGame: undefined;
  Profile: undefined;
  SportGames: { sport: string };
  GameDetails: { gameId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <DataProvider>
          <SafeAreaProvider>
            <NavigationContainer>
              <StatusBar style="auto" />
              <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: '#F5F5F5' },
                }}
              >
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="SignUp" component={SignUpScreen} />
                <Stack.Screen name="SignUpProfile" component={SignUpProfileScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="AllGames" component={AllGamesScreen} />
                <Stack.Screen name="CreateGame" component={CreateGameScreen} />
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen name="SportGames" component={SportGamesScreen} />
                <Stack.Screen name="GameDetails" component={GameDetailsScreen} />
              </Stack.Navigator>
            </NavigationContainer>
          </SafeAreaProvider>
        </DataProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

