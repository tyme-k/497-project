import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type CreateGameScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateGame'>;

interface Props {
  navigation: CreateGameScreenNavigationProp;
}

const sports = [
  { name: 'Basketball', games: 20, icon: 'basketball' as const, color: '#2C3E50' },
  { name: 'Football', games: 20, icon: 'american-football' as const, color: '#F39C12' },
  { name: 'Soccer', games: 20, icon: 'football' as const, color: '#95A5A6' },
  { name: 'Spikeball', games: 20, icon: 'tennisball' as const, color: '#3498DB' },
  { name: 'Volleyball', games: 20, icon: 'tennisball' as const, color: '#E74C3C' },
  { name: 'Pickleball', games: 20, icon: 'tennisball' as const, color: '#9B59B6' },
];

export default function CreateGameScreen({ navigation }: Props) {
  const [step, setStep] = useState<'sport' | 'location' | 'datetime' | 'details'>('sport');
  const [selectedSport, setSelectedSport] = useState('');
  const [location, setLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<Date | undefined>(undefined);
  const [tempDate, setTempDate] = useState<Date>(new Date());
  const [tempTime, setTempTime] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { addGame } = useData();

  const handleSportSelect = (sportName: string) => {
    console.log('Sport selected:', sportName);
    setSelectedSport(sportName);
    setStep('location');
  };

  const handleLocationContinue = () => {
    setStep('datetime');
  };

  const handleDateTimeContinue = () => {
    setStep('details');
  };

  const handleDateChange = (event: any, date?: Date) => {
    if (date) {
      setTempDate(date);
    }
  };

  const handleTimeChange = (event: any, time?: Date) => {
    if (time) {
      setTempTime(time);
    }
  };

  const openDatePicker = () => {
    setShowTimePicker(false);
    setTempDate(selectedDate || new Date());
    setShowDatePicker(true);
  };

  const openTimePicker = () => {
    setShowDatePicker(false);
    setTempTime(selectedTime || new Date());
    setShowTimePicker(true);
  };

  const confirmDate = () => {
    setSelectedDate(tempDate);
    setShowDatePicker(false);
  };

  const confirmTime = () => {
    setSelectedTime(tempTime);
    setShowTimePicker(false);
  };

  const cancelDatePicker = () => {
    setShowDatePicker(false);
  };

  const cancelTimePicker = () => {
    setShowTimePicker(false);
  };

  const formatDate = (date?: Date) => {
    if (!date) return 'Select';
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  };

  const formatTime = (time?: Date) => {
    if (!time) return 'Select';
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  };

  const handleFinalContinue = async () => {
    if (!title || !location || !selectedDate || !selectedTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'You must be logged in to create a game');
      return;
    }

    setLoading(true);
    try {
      const gameData = {
        sport: selectedSport,
        location,
        date: formatDate(selectedDate),
        time: formatTime(selectedTime),
        title,
        description,
        createdBy: user.email,
      };
      console.log('Creating game with data:', gameData);
      await addGame(gameData);
      Alert.alert('Success', `${selectedSport} game created successfully!`);
      
      // Reset form
      setSelectedSport('');
      setLocation('');
      setSelectedDate(undefined);
      setSelectedTime(undefined);
      setTitle('');
      setDescription('');
      setStep('sport');
      
      navigation.navigate('Home');
    } catch (error) {
      console.error('Error creating game:', error);
      Alert.alert('Error', 'Failed to create game');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step === 'details') {
      setStep('datetime');
    } else if (step === 'datetime') {
      setStep('location');
    } else if (step === 'location') {
      setStep('sport');
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      {step === 'sport' ? (
        // Step 1: Sport Selection
        <>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={28} color={colors.base.black} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>Create New Game</Text>
                <TouchableOpacity style={styles.newSportButton}>
                  <Text style={styles.newSportText}>New Sport</Text>
                  <Ionicons name="add" size={20} color={colors.base.black} />
                </TouchableOpacity>
              </View>

              {/* Sports Grid */}
              <View style={styles.grid}>
                {sports.map((sport) => (
                  <TouchableOpacity
                    key={sport.name}
                    style={styles.sportCard}
                    activeOpacity={0.7}
                    onPress={() => handleSportSelect(sport.name)}
                  >
                    <View style={[styles.sportIconContainer, { backgroundColor: sport.color }]}>
                      <Ionicons name={sport.icon} size={60} color={colors.base.white} />
                    </View>
                    <Text style={styles.sportName}>{sport.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        </>
      ) : step === 'location' ? (
        // Step 2: Location Input
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={28} color={colors.base.black} />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Create New Game</Text>

            {/* Location Input */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder="Enter Location"
                placeholderTextColor="#9CA3AF"
                autoFocus
              />
            </View>
          </View>

          {/* Continue Button */}
          <View style={styles.buttonContainer}>
            <Button title="Continue" onPress={handleLocationContinue} />
          </View>
        </KeyboardAvoidingView>
      ) : step === 'datetime' ? (
        // Step 3: Date & Time
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={28} color={colors.base.black} />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Create New Game</Text>

            {/* Date Input */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Date</Text>
              <TouchableOpacity
                style={styles.iconInputWrapper}
                onPress={openDatePicker}
              >
                <Ionicons name="calendar-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <View style={[styles.input, styles.inputWithIcon, styles.pickerInput]}>
                  <Text style={selectedDate ? styles.selectedText : styles.placeholderText}>
                    {formatDate(selectedDate)}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Time Input */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Time</Text>
              <TouchableOpacity
                style={styles.iconInputWrapper}
                onPress={openTimePicker}
              >
                <Ionicons name="time-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <View style={[styles.input, styles.inputWithIcon, styles.pickerInput]}>
                  <Text style={selectedTime ? styles.selectedText : styles.placeholderText}>
                    {formatTime(selectedTime)}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Date Picker Modal */}
            <Modal
              visible={showDatePicker}
              transparent
              animationType="slide"
            >
              <View style={styles.modalOverlay}>
                <View style={styles.pickerContainer}>
                  <View style={styles.pickerHeader}>
                    <TouchableOpacity onPress={cancelDatePicker}>
                      <Text style={styles.pickerCancelButton}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={confirmDate}>
                      <Text style={styles.pickerDoneButton}>Done</Text>
                    </TouchableOpacity>
                  </View>
                  <DateTimePicker
                    value={tempDate}
                    mode="date"
                    display="spinner"
                    onChange={handleDateChange}
                    minimumDate={new Date()}
                    textColor={colors.base.black}
                  />
                </View>
              </View>
            </Modal>

            {/* Time Picker Modal */}
            <Modal
              visible={showTimePicker}
              transparent
              animationType="slide"
            >
              <View style={styles.modalOverlay}>
                <View style={styles.pickerContainer}>
                  <View style={styles.pickerHeader}>
                    <TouchableOpacity onPress={cancelTimePicker}>
                      <Text style={styles.pickerCancelButton}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={confirmTime}>
                      <Text style={styles.pickerDoneButton}>Done</Text>
                    </TouchableOpacity>
                  </View>
                  <DateTimePicker
                    value={tempTime}
                    mode="time"
                    display="spinner"
                    onChange={handleTimeChange}
                    textColor={colors.base.black}
                  />
                </View>
              </View>
            </Modal>
          </View>

          {/* Continue Button */}
          <View style={styles.buttonContainer}>
            <Button title="Continue" onPress={handleDateTimeContinue} />
          </View>
        </View>
      ) : (
        // Step 4: Event Details
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                <Ionicons name="arrow-back" size={28} color={colors.base.black} />
              </TouchableOpacity>
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>Event Details</Text>

              {/* Title Input */}
              <View style={styles.inputSection}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                  style={styles.input}
                  value={title}
                  onChangeText={setTitle}
                  placeholder=""
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              {/* Description Input */}
              <View style={styles.inputSection}>
                <Text style={styles.label}>Short Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={description}
                  onChangeText={setDescription}
                  placeholder=""
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              {/* Banner Upload */}
              <TouchableOpacity style={styles.bannerUpload} activeOpacity={0.7}>
                <Ionicons name="image-outline" size={48} color="#C0C0C0" />
                <Text style={styles.bannerUploadText}>Upload event banner</Text>
              </TouchableOpacity>
            </View>

            {/* Continue Button */}
            <View style={styles.buttonContainer}>
              <Button 
                title={loading ? "Creating..." : "Continue"} 
                onPress={handleFinalContinue} 
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.base.white,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.base.black,
    flex: 1,
  },
  newSportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: 8,
  },
  newSportText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.base.black,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  sportCard: {
    width: '47%',
    backgroundColor: colors.base.white,
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  sportIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  sportName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.base.black,
  },
  inputSection: {
    marginTop: 40,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.base.black,
    marginBottom: 12,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: colors.base.white,
    color: colors.base.black,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  iconInputWrapper: {
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: 18,
    zIndex: 1,
  },
  inputWithIcon: {
    paddingLeft: 48,
  },
  textArea: {
    height: 100,
    paddingTop: 16,
  },
  bannerUpload: {
    width: '100%',
    height: 220,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  bannerUploadText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 12,
  },
  pickerInput: {
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  selectedText: {
    fontSize: 16,
    color: colors.base.black,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  pickerContainer: {
    backgroundColor: colors.base.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  pickerCancelButton: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  pickerDoneButton: {
    fontSize: 16,
    color: colors.primary.blue,
    fontWeight: '600',
  },
});

