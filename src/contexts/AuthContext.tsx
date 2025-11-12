import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  name: string;
  email: string;
  mobile: string;
  location: string;
  bio: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: { name: string; email: string; mobile: string; password: string }) => Promise<void>;
  updateProfile: (profileData: { bio: string; location: string }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUserEmail = await AsyncStorage.getItem('currentUser');
      if (currentUserEmail) {
        const userData = await AsyncStorage.getItem(`user_${currentUserEmail}`);
        if (userData) {
          setUser(JSON.parse(userData));
          setIsAuthenticated(true);
        }
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const signup = async (userData: { name: string; email: string; mobile: string; password: string }) => {
    try {
      // Save user credentials
      await AsyncStorage.setItem(`user_${userData.email}`, JSON.stringify({
        name: userData.name,
        email: userData.email,
        mobile: userData.mobile,
        location: '',
        bio: '',
      }));
      await AsyncStorage.setItem(`password_${userData.email}`, userData.password);
      
      // Set as current user
      await AsyncStorage.setItem('currentUser', userData.email);
      setUser({
        name: userData.name,
        email: userData.email,
        mobile: userData.mobile,
        location: '',
        bio: '',
      });
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error during signup:', error);
      throw error;
    }
  };

  const updateProfile = async (profileData: { bio: string; location: string }) => {
    try {
      if (user) {
        const updatedUser = { ...user, ...profileData };
        await AsyncStorage.setItem(`user_${user.email}`, JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const storedPassword = await AsyncStorage.getItem(`password_${email}`);
      if (storedPassword === password) {
        const userData = await AsyncStorage.getItem(`user_${email}`);
        if (userData) {
          await AsyncStorage.setItem('currentUser', email);
          setUser(JSON.parse(userData));
          setIsAuthenticated(true);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error during login:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('currentUser');
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

