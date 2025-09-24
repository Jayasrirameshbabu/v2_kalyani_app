import React, {useState, useEffect} from 'react';
import {
  ScrollView,
  View,
  StatusBar,
  StyleSheet,
  Alert,
  Text,
  Image,
  Keyboard,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {SizeConfig} from '../../../assets/size/size';
import SimCardsManagerModule from 'react-native-sim-cards-manager';
import {
  AuthPrimaryButton,
  FooterComponent,
  LoginBackgroundImage,
  MainHeader,
} from '../Component/helper';
import {phoneNumberRegex} from '../../../constants/regex';
import {useCheckUserExistsMutation} from '../../../redux/slice/profileSlice';

type LoginTypes = NativeStackScreenProps<RootStackParamList, 'LoginScreen'>;

const LoginScreen: React.FC<LoginTypes> = props => {
  const {navigation} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValidMobileNumber, setIsValidMobileNumber] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [error, setError] = useState('');
  const [checkUserExist, {isLoading, isError, isSuccess, data}] =
    useCheckUserExistsMutation();

  const handleMobileNumber = (text: string) => {
    if (phoneNumberRegex.test(text)) {
      setMobileNumber(text);
      if (text.length === 10) {
        setError('');
        Keyboard.dismiss();
        setIsValidMobileNumber(true);
      } else {
        setIsValidMobileNumber(false);
        setError('');
      }
    } else {
      setError('Phone number must contain only numbers');
      setIsValidMobileNumber(false);
    }
  };

  useEffect(() => {
    const getSimInfo = async () => {
      try {
        const simData = await SimCardsManagerModule.getSimCards();
        if (simData.length > 0) {
          const phoneNumbers = simData.map(sim => {
            let phoneNumber = sim.phoneNumber;

            if (phoneNumber.length > 10) {
              if (phoneNumber.startsWith('+91')) {
                phoneNumber = phoneNumber.slice(3);
              } else if (phoneNumber.startsWith('91')) {
                phoneNumber = phoneNumber.slice(2);
              }
              return phoneNumber;
            }
          });

          if (phoneNumbers.length > 1) {
            Alert.alert(
              'Select Phone Number',
              'Please select a phone number to use:',
              phoneNumbers.map(number => ({
                text: number,
                onPress: () => {
                  setMobileNumber(number);
                  setIsValidMobileNumber(number.length === 10);
                },
              })),
              {cancelable: true},
            );
          } else {
            const phoneNumber = phoneNumbers[0];
            setMobileNumber(phoneNumber);
            setIsValidMobileNumber(phoneNumber.length === 10);
          }
        }
      } catch (error) {
        console.log('Error getting SIM card info:', error);
      }
    };

    getSimInfo();
  }, []);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true),
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false),
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handlePress = async () => {
    await checkUserExist({phone: mobileNumber});
  };

  useEffect(() => {
    if (data != undefined) {
      if (data?.status === 200) {
        navigation.navigate('EnterPasswordScreen', {mobileNumber});
      } else {
        navigation.navigate('SetPasswordScreen', {mobileNumber});
      }
    }
  }, [data]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={GlobalStyles.container}>
        <StatusBar
          animated
          backgroundColor={theme.colors.mainBackground}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <MainHeader
              header={`LET’S GET \nSTARTED`}
              subHeader={'Mobile Number'}
            />
            <View style={styles.inputContainer}>
              <Image
                source={require('../../../assets/images/auth/flag.png')}
                style={styles.inputImage}
              />
              <Text style={styles.prefix}>+91</Text>
              <View style={styles.verticalLine} />
              <TextInput
                style={[
                  mobileNumber
                    ? styles.inputSectionStyle
                    : styles.inputSectionPlaceHolderStyle,
                  {color: theme.colors.text},
                ]}
                keyboardType="number-pad"
                value={mobileNumber}
                onChangeText={handleMobileNumber}
                placeholder="Enter PhoneNumber"
                maxLength={10}
                editable
                cursorColor={'#000'}
                placeholderTextColor={'#BABABA'}
              />
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            {isValidMobileNumber && (
              <AuthPrimaryButton
                handlePress={handlePress}
                text="Proceed"
                loading={isLoading}
              />
            )}
          </ScrollView>
          <View
            style={[
              styles.imageContainer,
              {opacity: isKeyboardVisible ? 0.5 : 1},
            ]}>
            {!isKeyboardVisible && <LoginBackgroundImage />}
            {!isKeyboardVisible && <FooterComponent navigation={navigation} />}
          </View>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default LoginScreen;

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
      paddingHorizontal: SizeConfig.width * 8,
      height: '100%',
    },
    inputImage: {
      height: SizeConfig.height * 2.5,
      width: SizeConfig.width * 5,
      objectFit: 'contain',
      marginLeft: SizeConfig.width * 4,
      marginRight: SizeConfig.width * 2.5,
    },
    inputSectionStyle: {
      flex: 1,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      letterSpacing: 1,
      fontSize: SizeConfig.fontSize * 4.2,
    },
    inputSectionPlaceHolderStyle: {
      flex: 1,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 3.8,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.textFiledBg,
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.height * 1.5,
      marginVertical: SizeConfig.height * 1.3,
      height: SizeConfig.height * 7,
      marginBottom: SizeConfig.height * 2,
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    prefix: {
      fontSize: SizeConfig.fontSize * 4.2,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginRight: SizeConfig.width * 1.5,
    },
    verticalLine: {
      width: SizeConfig.width * 0.18,
      height: '70%',
      backgroundColor: '#ccc',
      marginHorizontal: SizeConfig.width * 1.2,
    },
    imageContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    infoContainer: {
      position: 'absolute',
      bottom: SizeConfig.height * 4,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      paddingVertical: SizeConfig.height * 1,
      gap: SizeConfig.width * 2,
      width: '100%',
      paddingHorizontal: SizeConfig.width * 8,
    },
    infoText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginLeft: SizeConfig.width * 2,
      textAlign: 'left',
    },
  });
