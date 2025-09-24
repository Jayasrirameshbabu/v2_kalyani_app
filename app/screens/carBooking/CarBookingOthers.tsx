import {
  Text,
  View,
  Image,
  SafeAreaView,
  ScrollView,
  Keyboard,
} from 'react-native';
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
import {
  MailIcon,
  PersonIcon,
  PhoneIcon,
  UsersIcon,
} from '../../constants/icons';
import {retrieveUserDetails} from '../../utils/Utils';
import {useGetProfileQuery} from '../../redux/slice/profileSlice';
import FastImage from 'react-native-fast-image';
import VerifyIdentityModal from './Component/profileVerfiyModal';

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
  const [relationship, setRelationship] = useState('');
  const [isVerfiyProfileVisible, setIsVerfiyProfileVisible] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [panNumber, setPanNumber] = useState('');
  const [profilePanNumber, setProfilePanNumber] = useState('');
  const [userId, setUserId] = useState<number>();
  const {data: profileData, isSuccess} = useGetProfileQuery(Number(userId));
  const [profileVerfied, setProfileVerfied] = useState(false);
  const [panUrl, setPanUrl] = useState('');
  const isNameValid = (text: string) => nameRegex.test(text);
  const isPhoneNumberValid = (text: string) => phoneNumberRegex.test(text);
  const isValidEmail = (text: string) => emailRegex.test(text);

  const logUserDetails = async () => {
    try {
      const userDetails = await retrieveUserDetails();
      console.log('userDetails', userDetails);
      if (userDetails != null) {
        setName(userDetails.name);
        setPhone(userDetails.number);
        setUserId(userDetails.id);
      }
    } catch (error) {
      console.log('Error retrieving user details', error);
    }
  };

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

  console.log(profileData, 'profileData');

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

  const handleContinue = () => {
    if (
      !name ||
      !email ||
      !phone ||
      !relationship ||
      !isNameValid(name) ||
      !isValidEmail(email) ||
      !isPhoneNumberValid(phone)
    ) {
      return showSnackbar('Please fill all details', theme);
    } else if (phone.length !== 10) {
      return showSnackbar('Invalid mobile number', theme);
    }

    if (profileVerfied) {
      setIsModalVisible(true);
    } else {
      setIsVerfiyProfileVisible(true);
    }
  };
  const handleValidation = (text: string) => {
    return /^[a-zA-Z ]+$/.test(text);
  };
  const handleNameChange = (text: string) => {
    if (text === '' || nameRegex.test(text)) {
      setName(text);
    }
  };
  const handleEmailChange = (text: string) => {
    setEmail(text);
  };
  const handleMobileNumberChange = (text: string) => {
    const formattedNumber = text.replace(/[^0-9]/g, '');
    setPhone(formattedNumber);
    if (formattedNumber.length === 10) {
      Keyboard.dismiss();
    }
  };
  const handleRelationShipChange = (text: string) => {
    if (text === '' || nameRegex.test(text)) {
      setRelationship(text);
    }
  };
  const {data, bookedFor} = route.params;

  const handleConfirm = () => {
    navigation.navigate('ConfirmCarBooking', {
      email: email,
      data: data,
      bookedFor: bookedFor,
      PanNumber: panNumber,
      relationship: relationship,
      panPicOthers: panUrl,
      profilePanNumber: profilePanNumber,
    });
    setIsModalVisible(false);
  };

  const handleVerfiyUser = (profilePanNumber: string) => {
    setIsVerfiyProfileVisible(false);
    setIsModalVisible(true);
    setProfilePanNumber(profilePanNumber);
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
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <View style={styles.imageContainer}>
              <FastImage
                style={styles.image}
                source={{uri: route.params.data.images[0]}}
                resizeMode={'contain'}
              />
            </View>
            <View style={{marginLeft: SizeConfig.width * 2}}>
              <Text style={styles.header}>{route.params.data.title}</Text>
              <Text style={styles.subheader}>{route.params.data.color}</Text>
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
                  onChangeText={handleNameChange}
                  validation={isNameValid}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  errorMessage="Invalid Name"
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
                  onChangeText={handleMobileNumberChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  maxLength={10}
                  validation={isPhoneNumberValid}
                  errorMessage="Invalid Phone Number"
                />
                <TextField
                  value={relationship}
                  icon={<UsersIcon color={theme.colors.inputIconColor} />}
                  placeholder="Relationship"
                  keyboardType="default"
                  onChangeText={handleRelationShipChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={[
                    styles.textFiledInputContainer,
                    {marginBottom: 0},
                  ]}
                  // maxLength={10}
                  validation={handleValidation}
                  errorMessage="Invalid Relationship"
                />
              </View>
            </View>
          </View>
        </ScrollView>
        {!keyboardVisible && (
          <View style={styles.bookingUpdateButton}>
            <Button
              text="Continue"
              style={[
                styles.button1,
                {
                  backgroundColor: '#6060EF',
                  marginBottom: SizeConfig.height * 0,
                },
              ]}
              textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
              onPress={handleContinue}
            />
          </View>
        )}
        <VerifyIdentityModal
          isVisible={isVerfiyProfileVisible}
          handleContinue={handleVerfiyUser}
          setIsVisible={setIsVerfiyProfileVisible}
          panNumber={panNumber}
          setPanNumber={setPanNumber}
          panBaseUrl={panUrl}
          setPanBaseurl={setPanUrl}
          bookingFor={bookedFor}
        />
        <UploadImageModal
          isVisible={isModalVisible}
          handleContinue={handleConfirm}
          setIsVisible={setIsModalVisible}
          panNumber={panNumber}
          setPanNumber={setPanNumber}
          panBaseUrl={panUrl}
          setPanBaseurl={setPanUrl}
          bookingFor={bookedFor}
        />
      </SafeAreaView>
    </Animated.View>
  );
};

export default CarBookingMyself;
