import {Text, View, SafeAreaView, ScrollView, Keyboard} from 'react-native';
import React, {useState, useEffect} from 'react';
import Animated from 'react-native-reanimated';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {StackNavigationProp} from '@react-navigation/stack';
import {StatusBar} from 'react-native-basic-elements';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../assets/size/size';
import UploadImageModal from './Component/UploadImageModal';
import {createStyles} from './styles';
import {emailRegex, nameRegex, phoneNumberRegex} from '../../constants/regex';
import {DiverBar} from '../../globalComponents/dividerLine';
import TextField from '../../globalComponents/TextField';
import {MailIcon, PersonIcon, PhoneIcon} from '../../constants/icons';
import {retrieveUserDetails} from '../../utils/Utils';
import {useGetProfileQuery} from '../../redux/slice/profileSlice';
import FastImage from 'react-native-fast-image';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'CarBookingMyself'>;
  route: any;
}

const CarBookingMyself = (props: Props) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [userId, setUserId] = useState<number>();
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [panNumber, setPanNumber] = useState('');
  const [profilePanNumber, setProfilePanNumber] = useState('');
  const [profileVerfied, setProfileVerfied] = useState(false);
  const isNameValid = (text: string) => nameRegex.test(text);
  const isPhoneNumberValid = (text: string) => phoneNumberRegex.test(text);
  const isValidEmail = (text: string) => emailRegex.test(text);

  const logUserDetails = async () => {
    try {
      const userDetails = await retrieveUserDetails();
      console.log('userDetails', userDetails);
      if (userDetails != null) {
        setName(userDetails.name.toUpperCase());
        setPhone(userDetails.number);
        setUserId(userDetails.id);
      }
    } catch (error) {
      console.log('Error retrieving user details', error);
    }
  };
  useEffect(() => {
    logUserDetails();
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

  const {data: profileData, isSuccess} = useGetProfileQuery(Number(userId));
  console.log('profile', profileData?.data[0].pan_number);
  useEffect(() => {
    if (isSuccess && profileData && profileData.data.length > 0) {
      if (profileData.data[0].verified_profile) {
        setProfileVerfied(true);
        setProfilePanNumber(profileData.data[0].pan_number!);
      } else {
        setProfileVerfied(false);
      }
    } else {
      setProfileVerfied(false);
    }
  }, [isSuccess, profileData]);
  const handleContinue = () => {
    if (
      !name ||
      !email ||
      !phone ||
      !isNameValid(name) ||
      !isValidEmail(email) ||
      !isPhoneNumberValid(phone)
    ) {
      return showSnackbar('Please fill all details', theme);
    } else if (phone.length !== 10) {
      return showSnackbar('Invalid mobile number', theme);
    }
    if (profileVerfied) {
      handleConfirm();
    } else {
      setIsModalVisible(true);
    }
  };

  const {data, bookedFor} = route.params;

  const handleConfirm = () => {
    navigation.navigate('ConfirmCarBooking', {
      email: email,
      data: data,
      bookedFor: bookedFor,
      PanNumber: panNumber,
      relationship: '',
      panPicOthers: null,
      profilePanNumber: profilePanNumber,
    });
    setIsModalVisible(false);
  };

  const handleEmailChange = (text: string) => {
    // if (emailRegex.test(text)) {
    setEmail(text);
    // }
  };
  const handleNameChange = (text: string) => {
    if (text === '' || nameRegex.test(text)) {
      setName(text);
    }
  };
  const handleMobileNumberChange = (text: string) => {
    const formattedNumber = text.replace(/[^0-9]/g, '');
    setPhone(formattedNumber);
    if (formattedNumber.length === 10) {
      Keyboard.dismiss();
    }
  };

  return (
    <Animated.View style={{flex: 1}}>
      <StatusBar
        backgroundColor={theme.colors.background}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}></StatusBar>
      <AppBarComponent text="E-Booking" />
      <SafeAreaView
        style={[
          GlobalStyles.container,
          {
            backgroundColor: theme.colors.secondaryBackground01,
          },
        ]}>
        <ScrollView>
          <>
            <View style={styles.container}>
              <View style={styles.imageContainer}>
                <FastImage
                  style={styles.image}
                  source={{uri: data.images[0]}}
                  resizeMode={FastImage.resizeMode.contain}
                />
              </View>
              <View style={{marginLeft: SizeConfig.width * 2}}>
                <Text style={styles.header}>{data.title}</Text>
                <Text style={styles.subheader}>{data.color}</Text>
              </View>

              <View style={{marginVertical: SizeConfig.height}}>
                <DiverBar />
              </View>
              <Text
                style={[
                  styles.title,
                  {
                    color: theme.dark ? '#8484DF' : '#23006F',
                    marginHorizontal: SizeConfig.width * 2,
                    marginVertical: SizeConfig.height * 1,
                  },
                ]}>
                Personal Details
              </Text>
              <View style={styles.personalDetailsSection}>
                <View>
                  <TextField
                    value={name}
                    icon={<PersonIcon color={theme.colors.inputIconColor} />}
                    placeholder="Enter your Name"
                    keyboardType="default"
                    validation={isNameValid}
                    textStyle={styles.textFiledtitle}
                    conatinerStyle={styles.textFiledInputContainer}
                    errorMessage="Invalid Name"
                    onChangeText={handleNameChange}
                    autoCapitalize="characters"
                  />
                </View>
                <View>
                  <TextField
                    value={email}
                    icon={<MailIcon color={theme.colors.inputIconColor} />}
                    placeholder="E Mail ID"
                    keyboardType="default"
                    onChangeText={handleEmailChange}
                    textStyle={styles.textFiledtitle}
                    conatinerStyle={styles.textFiledInputContainer}
                    validation={isValidEmail}
                    errorMessage="Invalid Email Id"
                  />
                </View>
                <View>
                  <TextField
                    value={phone}
                    icon={<PhoneIcon color={theme.colors.inputIconColor} />}
                    placeholder="Phone Number"
                    keyboardType="number-pad"
                    textStyle={styles.textFiledtitle}
                    conatinerStyle={styles.textFiledInputContainer}
                    maxLength={10}
                    validation={isPhoneNumberValid}
                    errorMessage="Invalid Phone Number"
                    onChangeText={handleMobileNumberChange}
                  />
                </View>
              </View>
            </View>
          </>
        </ScrollView>
        {!keyboardVisible && (
          <View style={{paddingHorizontal: SizeConfig.height * 2}}>
            <Button
              text="Continue"
              style={[styles.button1, {backgroundColor: '#6060EF'}]}
              textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
              onPress={handleContinue}
            />
          </View>
        )}
        <UploadImageModal
          isVisible={isModalVisible}
          handleContinue={handleConfirm}
          setIsVisible={setIsModalVisible}
          panNumber={panNumber}
          setPanNumber={setPanNumber}
          bookingFor={bookedFor}
        />
      </SafeAreaView>
    </Animated.View>
  );
};

export default CarBookingMyself;
