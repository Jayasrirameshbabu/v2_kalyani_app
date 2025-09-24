import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  TextInput,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';
import {SizeConfig} from '../../../../assets/size/size';
import DatePicker from 'react-native-date-picker';
import {useTheme} from '../../../../theme/ThemeContext';
import {Theme} from '../../../../theme/Theme';
import {CalendarIcon} from '../../../../constants/icons';
import {Calendar, DateData} from 'react-native-calendars';
import {Colors} from '../../../../constants/Colors';

interface DatePickerTextFieldProps {
  value: string;
  onChange: (value: string) => void;
  textStyle?: object;
  containerStyle?: object;
  icons?: any;
}

interface DatePickerProps {
  onDateSelect: (date: string) => void;
}

export const DatePickerTextField: React.FC<DatePickerTextFieldProps> = ({
  value,
  onChange,
  textStyle,
  containerStyle,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const handleDateConfirm = (selectedDate: Date) => {
    onChange(selectedDate.getFullYear().toString());
    setIsModalVisible(false);
  };

  return (
    <>
      <Pressable onPress={() => setIsModalVisible(true)}>
        <View style={[styles.pickerContainer, containerStyle]}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingRight: SizeConfig.width * 2,
              marginBottom: SizeConfig.height,
            }}>
            <Text style={[styles.pickerTitle, textStyle]}>
              Year of Registration
            </Text>
            <CalendarIcon color={theme.colors.iconColor} />
          </View>
          <View style={styles.pickerInputContainer}>
            <TextInput
              placeholder="Enter Year"
              value={value}
              editable={false}
              style={styles.pickerInput}
              placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
            />
          </View>
        </View>
      </Pressable>
      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={styles.pickerModalContainer}>
          <View style={styles.pickerModalContent}>
            <DatePicker
              date={date}
              mode="date"
              onDateChange={setDate}
              theme={'light'}
              maximumDate={new Date()}
            />
            <Pressable onPress={() => handleDateConfirm(date)}>
              <Text style={styles.pickerConfirmButton}>Confirm</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

export const SelectDatePicker: React.FC<DatePickerProps> = ({onDateSelect}) => {
  const [date, setDate] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isTodaySelectable, setIsTodaySelectable] = useState<boolean>(true);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    if (hours > 18 || (hours === 18 && minutes > 0)) {
      setIsTodaySelectable(false);
    }
  }, []);

  const handleDateSelect = (day: DateData): void => {
    setDate(day.dateString);
    onDateSelect(day.dateString);
    setModalVisible(false);
  };

  const handleIconPress = (event: GestureResponderEvent): void => {
    setModalVisible(true);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.textFieldContainer}
        onPress={handleIconPress}>
        <CalendarIcon color={theme.colors.iconColor} />
        <TextInput
          style={styles.textField}
          placeholder="Pick Date"
          value={date}
          editable={false}
          placeholderTextColor={theme.colors.textFiledPalceHolder}
        />
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={handleDateSelect}
              minDate={today}
              markedDates={{
                [date]: {
                  selected: true,
                  disableTouchEvent: true,
                },
                [today]: {
                  disabled: !isTodaySelectable,
                },
              }}
              current={date}
            />
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButton}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    pickerContainer: {
      marginBottom: SizeConfig.height * 2,
    },
    pickerTitle: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.8,
      color: '#000',
    },
    pickerInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 3,
      paddingHorizontal: SizeConfig.width * 3,
      paddingVertical: SizeConfig.height * 1,
      backgroundColor: theme.colors.textFiledBg,
    },
    pickerInput: {
      flex: 1,
      paddingVertical: SizeConfig.height * 0.8,
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    pickerIcon: {
      width: SizeConfig.width * 4,
      height: SizeConfig.width * 4,
      objectFit: 'contain',
    },
    pickerModalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    pickerModalContent: {
      width: '80%',
      backgroundColor: '#FFFFFF',
      borderRadius: SizeConfig.width * 5,
      overflow: 'hidden',
      alignItems: 'center',
      padding: 20,
    },
    pickerConfirmButton: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4.2,
      color: '#23006F',
      marginTop: SizeConfig.height * 2,
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    textFieldContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.24,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 3,
      paddingHorizontal: SizeConfig.width * 5,
      paddingVertical: SizeConfig.height * 0.3,
      backgroundColor: theme.colors.textFiledBg,
    },
    textField: {
      flex: 1,
      padding: SizeConfig.width * 1.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'center',
      fontSize: SizeConfig.width * 3.6,
    },
    icon: {
      width: SizeConfig.width * 5,
      height: SizeConfig.width * 5,
      marginLeft: SizeConfig.width * 2.5,
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    calendarContainer: {
      backgroundColor: Colors.color_white,
      borderRadius: 10,
      padding: 20,
      elevation: 5,
    },
    closeButton: {
      marginTop: 10,
      textAlign: 'center',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 4.2,
      color: '#000000',
    },
  });
