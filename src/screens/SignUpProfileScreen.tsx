import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';

type SignUpProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignUpProfile'>;

interface Props {
  navigation: SignUpProfileScreenNavigationProp;
}

export default function SignUpProfileScreen({ navigation }: Props) {
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const { updateProfile } = useAuth();

  const handleComplete = async () => {
    setLoading(true);
    try {
      await updateProfile({ bio, location });
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.base.black} />
          </TouchableOpacity>

          <Text style={styles.title}>Complete Your Profile</Text>

          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={50} color={colors.border.gray} />
              </View>
              <TouchableOpacity style={styles.editButton}>
                <Ionicons name="camera" size={20} color={colors.base.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.avatarText}>Add Profile Picture</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Bio"
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about yourself..."
              multiline
              numberOfLines={4}
              style={{ height: 100, textAlignVertical: 'top', paddingTop: 12 }}
            />

            <Input
              label="Location"
              value={location}
              onChangeText={setLocation}
              placeholder="Ann Arbor, MI"
              icon={<Ionicons name="location-outline" size={20} color="#6B7280" />}
            />

            <Button 
              title={loading ? "Saving..." : "Complete Profile"} 
              onPress={handleComplete} 
              style={styles.completeButton} 
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.base.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 67,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 44,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.border.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.base.white,
  },
  avatarText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  form: {
    gap: 20,
  },
  completeButton: {
    marginTop: 16,
  },
});

