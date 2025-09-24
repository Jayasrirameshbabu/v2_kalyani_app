import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Text, Keyboard, Pressable} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';

import {
  AuthPrimaryButton,
  AuthSecondaryButton,
  LoginBackgroundImageModal,
  MainHeader,
} from '../Component/helper';
import ReusableBottomSheet from '../Component/ReusableModal';
import {Theme} from '../../../theme/Theme';

import OTPTextInput from '../Component/OTPTextInput';
import {EditIcon} from '../../../constants/icons';
import {
  useSendOtpMutation,
  useVerifyOtpMutation,
} from '../../../redux/slice/authSlice';
import {
  getHash,
  removeListener,
  startOtpListener,
} from 'react-native-otp-verify';

interface Props {
  isVisible: boolean;
  setActiveModal: (modal: string) => void;
  number: string;
  onHide: () => void;
}

const OtpEnterModal = ({isVisible, setActiveModal, number, onHide}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [mobileNumber, setMobileNumber] = useState(number);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);

  const [sendOtp, {data: verifyId, isLoading: isSendingOtp, isSuccess}] =
    useSendOtpMutation();
  const [
    verifyOtp,
    {isLoading: isVerifyingOtp, isSuccess: isOtpVerified, data},
  ] = useVerifyOtpMutation();

  useEffect(() => {
    sendOtp({mobileNumber});
  }, [sendOtp, mobileNumber]);

  useEffect(() => {
    if (isOtpVerified) {
      setActiveModal('setPassword');
    }
    console.log(data, 'data');
  }, [isOtpVerified]);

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
  }, [isSuccess]);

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
  const formattedMobileNumber = `${number.slice(0, 4)}***${number.slice(-3)}`;

  const handleResendOtp = () => {
    setTimer(60);
    sendOtp({mobileNumber});
  };
  return (
    <ReusableBottomSheet
      isVisible={isVisible}
      onClose={() => {
        onHide();
        setActiveModal('phoneNumber');
      }}
      heightPercentage={'70%'}
      onPress={Keyboard.dismiss}>
      <View style={{width: '100%', alignItems: 'center'}}>
        <View style={styles.dragIcon} />
      </View>
      <MainHeader
        header={`VERIFY OTP`}
        subHeader={'OTP sent to'}
        style={{paddingTop: SizeConfig.height * 3.5}}
      />
      <View style={styles.phoneNumberContainer}>
        <Text style={styles.phoneNumber}>{formattedMobileNumber}</Text>
        <Pressable
          style={styles.changeButton}
          onPress={() => {
            setActiveModal('phoneNumber');
          }}>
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
          <AuthPrimaryButton handlePress={handleVerifyOtp} text="Verify OTP" />
        )}
      </View>
    </ReusableBottomSheet>
  );
};

export default OtpEnterModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    phoneNumberContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    phoneNumber: {
      fontSize: SizeConfig.fontSize * 5.5,
      color: '#BABABA',
      fontFamily: 'Outfit-Medium',
      letterSpacing: SizeConfig.fontSize * 0.5,
    },
    changeButton: {
      alignItems: 'center',
    },
    changeButtonText: {
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Regular',
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: SizeConfig.height * 0.3,
    },
    timerText: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#898989',
      fontFamily: 'Outfit-Regular',
      paddingHorizontal: SizeConfig.width,
    },
    dragIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
      marginTop: SizeConfig.height * 1.5,
    },
  });
