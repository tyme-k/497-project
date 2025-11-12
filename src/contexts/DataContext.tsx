import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Game {
  id: string;
  sport: string;
  location: string;
  date: string;
  time: string;
  title: string;
  description: string;
  createdBy: string;
  attendees: string[];
  createdAt: string;
}

interface DataContextType {
  games: Game[];
  addGame: (game: Omit<Game, 'id' | 'createdAt' | 'attendees'>) => Promise<void>;
  attendGame: (gameId: string, userEmail: string) => Promise<void>;
  getGamesBySport: (sport: string) => Game[];
  getAllGames: () => Game[];
  getUserGames: (userEmail: string) => Game[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      const gamesData = await AsyncStorage.getItem('games');
      if (gamesData) {
        setGames(JSON.parse(gamesData));
      }
    } catch (error) {
      console.error('Error loading games:', error);
    }
  };

  const saveGames = async (gamesData: Game[]) => {
    try {
      await AsyncStorage.setItem('games', JSON.stringify(gamesData));
      setGames(gamesData);
    } catch (error) {
      console.error('Error saving games:', error);
    }
  };

  const addGame = async (gameData: Omit<Game, 'id' | 'createdAt' | 'attendees'>) => {
    try {
      const newGame: Game = {
        ...gameData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        attendees: [gameData.createdBy],
      };
      const updatedGames = [...games, newGame];
      await saveGames(updatedGames);
    } catch (error) {
      console.error('Error adding game:', error);
      throw error;
    }
  };

  const getGamesBySport = (sport: string) => {
    const filtered = games.filter(game => {
      const gameSport = game.sport?.trim().toLowerCase();
      const searchSport = sport?.trim().toLowerCase();
      console.log(`Comparing: "${gameSport}" === "${searchSport}"`, gameSport === searchSport);
      return gameSport === searchSport;
    });
    console.log(`Games for ${sport}:`, filtered.length);
    return filtered;
  };

  const getAllGames = () => {
    return games.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  };

  const attendGame = async (gameId: string, userEmail: string) => {
    try {
      const updatedGames = games.map(game => {
        if (game.id === gameId && !game.attendees.includes(userEmail)) {
          return {
            ...game,
            attendees: [...game.attendees, userEmail],
          };
        }
        return game;
      });
      await saveGames(updatedGames);
    } catch (error) {
      console.error('Error attending game:', error);
      throw error;
    }
  };

  const getUserGames = (userEmail: string) => {
    return games.filter(game => 
      game.createdBy === userEmail || game.attendees.includes(userEmail)
    );
  };

  return (
    <DataContext.Provider value={{ games, addGame, attendGame, getGamesBySport, getAllGames, getUserGames }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

