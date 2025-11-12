import { NativeStackNavigationProp } from '@react-navigation/native-stack';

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

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

