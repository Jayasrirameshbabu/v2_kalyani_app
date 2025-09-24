import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Card, Icon} from 'react-native-basic-elements';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import UploadImageComponent from '../../globalComponents/UploadImageComponent';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';

import {nameRegex, panRegex} from '../../constants/regex';
import TextField from '../../globalComponents/TextField';
import {PanCardIcon, PersonIcon} from '../../constants/icons';
import {useUpdateUserPanMutation} from '../../redux/slice/profileSlice';
import {useUser} from '../../hooks/authContext';

type Verify_IdentityScreen = NativeStackScreenProps<
  RootStackParamList,
  'VerifyIdentity'
>;

const VerifyIdentity = ({navigation}: Verify_IdentityScreen) => {
  const [isDatePickerVisible, setDatePickerVisibility] =
    useState<boolean>(false);
  const {userId, userNumber, setUserDetails} = useUser();
  const [date, setDate] = useState<string>('');
  const [panNumber, setPanNumber] = useState<string>('');
  const [name, setName] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const [updateUserPan, {isLoading, isSuccess, error, isError, data}] =
    useUpdateUserPanMutation();

  const initialMount = useRef(true);

  const isNameValid = (text: string) => nameRegex.test(text);
  const isPanNumberValid = (text: string) => panRegex.test(text);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handlePanNumberChange = (text: string) => {
    const filteredText = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
    let formattedText = '';
    const lettersPart = filteredText.slice(0, 5).replace(/[^A-Z]/g, '');
    formattedText += lettersPart;

    const numbersPart = filteredText.slice(5, 9).replace(/[^0-9]/g, '');
    formattedText += numbersPart;
    const lastLetterPart = filteredText.slice(9, 10).replace(/[^A-Z]/g, '');
    formattedText += lastLetterPart;

    setPanNumber(formattedText);

    if (formattedText.length === 10) {
      Keyboard.dismiss();
    }
  };
  const handleNameChange = (text: string) => {
    setName(text);
  };

  const handleContinue = async () => {
    if (
      !name ||
      !panNumber ||
      !date ||
      !isNameValid(name) ||
      !isPanNumberValid(panNumber) ||
      !base64Image
    ) {
      showSnackbar('Please fill all details', theme);
    } else {
      try {
        await updateUserPan({
          profile_id: userId!,
          name_as_per_pan: name.toUpperCase(),
          pan_number: panNumber.toUpperCase(),
          dob: date,
          pan_image: base64Image!,
          type: 'myself',
        }).unwrap();
      } catch (error) {
        console.error('Failed to update PAN details:', error);
      }
    }
  };

  useEffect(() => {
    if (!initialMount.current) {
      if (isSuccess && data!.status === 200) {
        const panData = data!.data!.pan_data;
        if (panData && panData.valid) {
          const registeredName = panData.registered_name;
          setUserDetails(userId, registeredName, userNumber);
          navigation.navigate('Home');
        }
      } else if (isSuccess && data!.status === 400) {
        showSnackbar('Invalid PAN Number', theme);
      }
    } else {
      initialMount.current = false;
    }
  }, [isSuccess, isError, data]);

  useEffect(() => {
    if (!initialMount.current && error && 'status' in error) {
      if (error.status === 400 && error.data) {
        const apiError = error.data as {pan_status?: string[]};
        if (apiError.pan_status && apiError.pan_status.length > 0) {
          const usernameError = apiError.pan_status[0];
          console.log('error:', usernameError);
          showSnackbar('Invalid PAN Number or Name', theme);
        } else {
          showSnackbar('Something went wrong, please try again', theme);
        }
      } else {
        showSnackbar('Something went wrong, please try again', theme);
      }
    }
  }, [error]);

  const showDatePicker = (): void => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = (): void => {
    setDatePickerVisibility(false);
  };

  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      return age - 1;
    }
    return age;
  };
  const handleValidate = (text: string) => {
    return panRegex.test(text);
  };

  const formatDate = (isoDateString: string): string => {
    const dateObj = new Date(isoDateString);
    const day = dateObj.getDate().toString().padStart(2, '0');
    const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
    const year = dateObj.getFullYear().toString();
    return `${day}-${month}-${year}`;
  };
  const handleConfirm = (date: Date): void => {
    const age = calculateAge(date);
    if (age < 18) {
      setDate('');
      hideDatePicker();
      return showSnackbar(
        'Please select Age greater than or equal to 18 years',
        theme,
      );
    } else {
      const formattedDate = formatDate(date.toISOString());
      setDate(formattedDate);

      hideDatePicker();
    }
  };

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="Verify Your Identity"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
      />
      <SafeAreaView style={{flex: 1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.mainContainer}>
            <Image
              source={require('../../assets/images/details/panVerification.png')}
              style={styles.image_view}
            />
            <Text style={styles.enter_details}>Enter Details</Text>
            <View style={styles.main_card}>
              <View>
                <TextField
                  value={name}
                  icon={
                    <PersonIcon color={theme.dark ? '#8484DF' : '#00006C'} />
                  }
                  placeholder="Enter your Name"
                  keyboardType="default"
                  onChangeText={handleNameChange}
                  validation={isNameValid}
                  textStyle={styles.inputText}
                  conatinerStyle={styles.inputSectionStyle}
                  errorMessage="Invalid Name"
                />
              </View>

              <View>
                <TextField
                  value={panNumber.toUpperCase()}
                  icon={
                    <PanCardIcon color={theme.dark ? '#8484DF' : '#00006C'} />
                  }
                  placeholder="Enter PAN Number"
                  keyboardType="email-address"
                  onChangeText={handlePanNumberChange}
                  textStyle={styles.inputText}
                  conatinerStyle={styles.inputSectionStyle}
                  maxLength={10}
                  // validation={handleValidate}
                  // errorMessage="Invalid Pan Number"
                  autoCapitalize="characters"
                />
              </View>

              <TouchableOpacity onPress={showDatePicker}>
                <TextField
                  placeholder="Enter Date of Birth"
                  icon={
                    <Icon
                      name="cake-layered"
                      size={SizeConfig.width * 5}
                      color={theme.dark ? '#8484DF' : '#00006C'}
                      type="MaterialCommunityIcon"
                    />
                  }
                  value={date}
                  onChangeText={date => setDate(date)}
                  textStyle={styles.inputText}
                  conatinerStyle={styles.inputSectionStyle}
                  editable={false}
                />

                <DateTimePickerModal
                  isVisible={isDatePickerVisible}
                  mode="date"
                  onConfirm={handleConfirm}
                  onCancel={hideDatePicker}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.uploadImageContainer}>
              <UploadImageComponent
                title="Upload Image"
                titleStyles={[styles.upload_image]}
                base64ImageUrl={setBase64Image}
              />
            </View>
          </View>
          <View style={{alignItems: 'center'}}>
            <Button
              text="Continue"
              onPress={handleContinue}
              style={styles.button}
              textStyle={styles.buttonText}
              loading={isLoading}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default VerifyIdentity;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
      paddingHorizontal: SizeConfig.width * 5,
    },
    btnView: {
      borderTopRightRadius: SizeConfig.width * 6,
      borderTopLeftRadius: SizeConfig.width * 6,
      alignItems: 'center',
      paddingTop: SizeConfig.height * 1.5,
      backgroundColor: theme.colors.background,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
    },
    upload_image: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      color: theme.colors.card,
      paddingLeft: SizeConfig.width * 1.3,
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    image_view: {
      height: SizeConfig.width * 40,
      width: SizeConfig.width * 40,
      resizeMode: 'contain',
      alignSelf: 'center',
      marginTop: SizeConfig.width * 5.5,
    },
    main_card: {
      paddingHorizontal: SizeConfig.width * 4,
      borderRadius: SizeConfig.width * 4.4,
      backgroundColor: theme.dark ? theme.colors.cardBg03 : '#F0F4F9',
      paddingTop: SizeConfig.height * 2,
    },
    enter_details: {
      color: theme.colors.card,
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Medium',
      marginVertical: SizeConfig.width * 2,
      paddingHorizontal: SizeConfig.width * 1.5,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    button: {
      backgroundColor: '#6060EF',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 2,
      elevation: SizeConfig.width * 1.3,
      marginBottom: SizeConfig.height * 2.5,
      paddingHorizontal: SizeConfig.width * 4,
      width: '50%',
      alignContent: 'center',
    },
    buttonText1: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
    },
    uploadImageContainer: {
      marginVertical: SizeConfig.height * 2,
    },
    inputSectionStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.dark ? '#51556C' : '#FFFFFF',
      borderRadius: SizeConfig.height * 1.5,
      // marginVertical: SizeConfig.height * 1,
      height: SizeConfig.height * 7,
      paddingHorizontal: SizeConfig.width * 4,
    },
    inputImage: {
      height: SizeConfig.height * 2.5,
      width: SizeConfig.width * 5,
      objectFit: 'contain',
      tintColor: theme.dark ? '#8484DF' : '#00006C',
      marginLeft: SizeConfig.width * 4,
      marginRight: SizeConfig.width * 2,
    },
    inputText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
    },
  });
