import React, {useEffect, useState} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useTheme} from '../../../theme/ThemeContext';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {SizeConfig} from '../../../assets/size/size';
import OTPTextInput from '../Component/OTPTextInput';
import {Theme} from '../../../theme/Theme';
import {
  AuthPrimaryButton,
  AuthSecondaryButton,
  FooterComponent,
  LoginBackgroundImage,
  MainHeader,
} from '../Component/helper';
import {EditIcon} from '../../../constants/icons';
import {
  useSendOtpMutation,
  useVerifyOtpMutation,
} from '../../../redux/slice/authSlice';
import {
  Keyboard,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import {View} from 'react-native';
import {Pressable} from 'react-native';
import {
  getHash,
  removeListener,
  startOtpListener,
} from 'react-native-otp-verify';

type OtpScreenTypes = NativeStackScreenProps<RootStackParamList, 'OTPScreen'>;

const OtpScreen = (props: OtpScreenTypes) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const styles = mainStyles(theme);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  let mobileNumber = route.params.mobileNumber;
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);

  const [sendOtp, {data: verifyId, isLoading: isSendingOtp, isSuccess}] =
    useSendOtpMutation();
  const [
    verifyOtp,
    {isLoading: isVerifyingOtp, isSuccess: isOtpVerified, data},
  ] = useVerifyOtpMutation();

  // useEffect(() => {
  //   sendOtp({mobileNumber});
  // }, [sendOtp, mobileNumber]);

  useEffect(() => {
    if (isOtpVerified) {
      navigation.navigate('SetPasswordScreen', {mobileNumber});
    }
    console.log(data, 'data');
  }, [isOtpVerified, navigation]);

  useEffect(() => {
    const startListening = async () => {
      try {
        const hash = await getHash();
        console.log(hash);
        startOtpListener(message => {
          console.log(message, 'useOtpVerify');

          const match = /(\d{6})/g.exec(message);
          if (match) {
            const otp = match[1];
            setOtp(otp);
          }
        });
      } catch (error) {
        console.error(error, 'errror');
      }
    };

    startListening();

    return () => {
      removeListener();
    };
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

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleOTPChange = (otp: string) => {
    setOtp(otp);
  };

  const handleOtpFilled = (otp: string) => {
    if (otp.length === 6) {
      Keyboard.dismiss();
    }
  };

  const handleVerifyOtp = () => {
    if (verifyId && otp.trim()) {
      verifyOtp({verify_id: verifyId, otp: otp.trim()});
    } else {
      console.error('verifyId or otp is missing');
    }
  };

  const isOtpValid = otp.length === 6;
  const formattedMobileNumber = `${mobileNumber.slice(
    0,
    4,
  )}***${mobileNumber.slice(-3)}`;

  const handleResendOtp = () => {
    setTimer(60);
    sendOtp({mobileNumber});
  };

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
              subHeader="OTP sent to"
              subHeaderstyle={{
                paddingBottom: SizeConfig.height * 0,
              }}
            />
            <View style={styles.phoneNumberContainer}>
              <Text style={styles.phoneNumber}>{formattedMobileNumber}</Text>
              <Pressable
                style={styles.changeButton}
                onPress={() => navigation.goBack()}>
                <EditIcon size={SizeConfig.width * 6} color="#6060EF" />
                <Text style={styles.changeButtonText}>Change</Text>
              </Pressable>
            </View>
            <OTPTextInput
              value={otp}
              onChange={handleOTPChange}
              onTextFilled={handleOtpFilled}
            />
            <View style={styles.buttonContainer}>
              {timer > 0 ? (
                <Text style={styles.timerText}>OTP Valid in {timer}s</Text>
              ) : (
                <AuthSecondaryButton
                  handlePress={handleResendOtp}
                  text="Resend OTP"
                  color="#898989"
                />
              )}
              {isOtpValid && (
                <AuthPrimaryButton
                  handlePress={handleVerifyOtp}
                  text="Verify OTP"
                />
              )}
            </View>
          </ScrollView>
          <View style={styles.imageContainer}>
            {!isKeyboardVisible && <LoginBackgroundImage />}
            {!isKeyboardVisible && <FooterComponent navigation={navigation} />}
          </View>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default OtpScreen;

const mainStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
      paddingHorizontal: SizeConfig.width * 8,
      height: '100%',
    },
    imageContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    phoneNumberContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: SizeConfig.height,
    },
    phoneNumber: {
      fontSize: SizeConfig.fontSize * 5.2,
      color: '#BABABA',
      fontFamily: 'Outfit-Medium',
      letterSpacing: SizeConfig.fontSize * 0.5,
      paddingHorizontal: SizeConfig.width,
    },
    changeButton: {
      alignItems: 'center',
    },
    changeButtonText: {
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: SizeConfig.height * 0.3,
      gap: SizeConfig.width * 3,
    },
    timerText: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#898989',
      fontFamily: 'Outfit-Regular',
      paddingHorizontal: SizeConfig.width,
    },
  });
