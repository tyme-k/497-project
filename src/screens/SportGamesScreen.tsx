import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type SportGamesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SportGames'>;
type SportGamesScreenRouteProp = RouteProp<RootStackParamList, 'SportGames'>;

interface Props {
  navigation: SportGamesScreenNavigationProp;
  route: SportGamesScreenRouteProp;
}

const sportColors: { [key: string]: string } = {
  Basketball: '#FF8A65',
  Football: '#BA68C8',
  Soccer: '#4DD0E1',
  Spikeball: '#FFD54F',
  Volleyball: '#81C784',
  Pickleball: '#F06292',
};

export default function SportGamesScreen({ navigation, route }: Props) {
  const { sport } = route.params;
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'profile'>('home');
  const { user } = useAuth();
  const { getGamesBySport } = useData();
  
  const games = getGamesBySport(sport);
  const sportColor = sportColors[sport] || colors.primary.blue;

  const handleTabPress = (tab: 'home' | 'add' | 'profile') => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigation.navigate('Home');
    } else if (tab === 'add') {
      navigation.navigate('CreateGame');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: sportColor }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.base.white} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>{user?.name || 'User'}</Text>
            <Text style={styles.location}>📍 {user?.location || 'Ann Arbor, MI'}</Text>
          </View>
        </View>
        
        <View style={styles.titleSection}>
          <Ionicons name="arrow-back" size={24} color={colors.base.black} />
          <Text style={styles.sportTitle}>{sport} Games</Text>
          <TouchableOpacity>
            <Text style={styles.friendMode}>Friend Mode</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Games List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {games.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="basketball-outline" size={64} color={colors.border.gray} />
            <Text style={styles.emptyText}>No {sport.toLowerCase()} games yet</Text>
            <Text style={styles.emptySubtext}>Create one to get started!</Text>
          </View>
        ) : (
          games.map((game) => (
            <TouchableOpacity
              key={game.id}
              style={styles.gameCard}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('GameDetails', { gameId: game.id })}
            >
              <View style={[styles.gameImage, { backgroundColor: sportColor }]}>
                <Ionicons name="basketball" size={40} color={colors.base.white} />
              </View>
              <View style={styles.gameContent}>
                <View style={styles.gameDateSection}>
                  <Text style={styles.gameDate}>{game.date}</Text>
                  <Text style={styles.gameTime}>{game.time}</Text>
                </View>
                <Text style={styles.gameTitle}>{game.title}</Text>
                <View style={styles.gameMetaRow}>
                  <View style={styles.locationRow}>
                    <Ionicons name="location" size={14} color={colors.text.secondary} />
                    <Text style={styles.locationText}>{game.location}</Text>
                  </View>
                </View>
                <Text style={styles.sportLabel}>{game.sport}</Text>
                <View style={styles.attendeesRow}>
                  <Ionicons name="people" size={14} color={colors.text.secondary} />
                  <Text style={styles.attendeesText}>
                    {game.attendees.length} {game.attendees.length === 1 ? 'Other' : 'Others'}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.base.white,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.base.white,
    lineHeight: 32,
  },
  name: {
    fontSize: 20,
    color: colors.base.white,
    lineHeight: 26,
    marginTop: 2,
  },
  location: {
    fontSize: 13,
    color: colors.base.white,
    lineHeight: 17,
    marginTop: 4,
  },
  titleSection: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sportTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.base.black,
    flex: 1,
    marginLeft: 12,
  },
  friendMode: {
    fontSize: 12,
    color: colors.base.black,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 120,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.base.black,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 8,
  },
  gameCard: {
    backgroundColor: colors.base.white,
    borderRadius: 15,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  gameImage: {
    width: '100%',
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameContent: {
    padding: 16,
  },
  gameDateSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  gameDate: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.link,
  },
  gameTime: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.link,
    marginLeft: 4,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 12,
  },
  gameMetaRow: {
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: colors.text.secondary,
    marginLeft: 6,
  },
  sportLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 8,
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeesText: {
    fontSize: 12,
    color: colors.text.secondary,
    marginLeft: 6,
  },
});

