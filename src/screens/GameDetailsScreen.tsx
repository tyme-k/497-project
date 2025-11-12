import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type GameDetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'GameDetails'>;
type GameDetailsScreenRouteProp = RouteProp<RootStackParamList, 'GameDetails'>;

interface Props {
  navigation: GameDetailsScreenNavigationProp;
  route: GameDetailsScreenRouteProp;
}

export default function GameDetailsScreen({ navigation, route }: Props) {
  const { gameId } = route.params;
  const { user } = useAuth();
  const { games, attendGame } = useData();
  
  const game = games.find(g => g.id === gameId);
  const [loading, setLoading] = useState(false);

  if (!game) {
    return (
      <View style={styles.container}>
        <Text>Game not found</Text>
      </View>
    );
  }

  const isHost = user?.email === game.createdBy;
  const isAttending = game.attendees.includes(user?.email || '');
  const otherAttendeesCount = game.attendees.length - 1;

  const handleAttend = async () => {
    if (!user) {
      Alert.alert('Error', 'You must be logged in to attend');
      return;
    }

    if (isAttending) {
      Alert.alert('Already Attending', 'You are already attending this event');
      return;
    }

    setLoading(true);
    try {
      await attendGame(gameId, user.email);
      Alert.alert('Success', 'You are now attending this event!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to join event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.headerImage}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800' }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.base.white} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Attendees Badge */}
          <View style={styles.badge}>
            <Ionicons name="people" size={16} color={colors.primary.blue} />
            <Text style={styles.badgeText}>+{otherAttendeesCount} Going</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{game.title}</Text>

          {/* Details */}
          <View style={styles.detailsSection}>
            {/* Date & Time */}
            <View style={styles.detailRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="calendar" size={24} color={colors.primary.blue} />
              </View>
              <View style={styles.detailText}>
                <Text style={styles.detailTitle}>{game.date}</Text>
                <Text style={styles.detailSubtitle}>{game.time}</Text>
              </View>
            </View>

            {/* Location */}
            <View style={styles.detailRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="location" size={24} color={colors.primary.blue} />
              </View>
              <View style={styles.detailText}>
                <Text style={styles.detailTitle}>{game.location}</Text>
                <Text style={styles.detailSubtitle}>Ann Arbor, MI</Text>
              </View>
            </View>

            {/* Organizer */}
            <View style={styles.detailRow}>
              <View style={styles.avatarCircle}>
                <Ionicons name="person" size={20} color="#B8B8D8" />
              </View>
              <View style={styles.detailText}>
                <Text style={styles.detailTitle}>{isHost ? 'You' : game.createdBy.split('@')[0]}</Text>
                <Text style={styles.detailSubtitle}>Organizer</Text>
              </View>
            </View>
          </View>

          {/* About Event */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutTitle}>About Event</Text>
            <Text style={styles.aboutText}>
              {game.description || 'No description provided'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {isHost ? (
          <View style={styles.hostBadge}>
            <Ionicons name="star" size={20} color={colors.primary.blue} />
            <Text style={styles.hostText}>You are the host</Text>
          </View>
        ) : isAttending ? (
          <View style={styles.attendingBadge}>
            <Ionicons name="checkmark-circle" size={20} color="#10B981" />
            <Text style={styles.attendingText}>You're attending</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.attendButton}
            onPress={handleAttend}
            disabled={loading}
          >
            <Text style={styles.attendButtonText}>
              {loading ? 'JOINING...' : 'ATTEND'}
            </Text>
            <Ionicons name="arrow-forward" size={20} color={colors.base.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.base.white,
  },
  scrollView: {
    flex: 1,
  },
  headerImage: {
    width: '100%',
    height: 240,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 24,
    paddingBottom: 120,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
    gap: 6,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary.blue,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 24,
  },
  detailsSection: {
    gap: 20,
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8E8F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailText: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.base.black,
    marginBottom: 2,
  },
  detailSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  aboutSection: {
    marginTop: 8,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 16,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: colors.base.white,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  attendButton: {
    backgroundColor: colors.primary.blue,
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  attendButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.base.white,
    letterSpacing: 1,
  },
  hostBadge: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    gap: 8,
    backgroundColor: '#E8F0FE',
    borderRadius: 12,
  },
  hostText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary.blue,
  },
  attendingBadge: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    gap: 8,
    backgroundColor: '#ECFDF5',
    borderRadius: 12,
  },
  attendingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
  },
});

