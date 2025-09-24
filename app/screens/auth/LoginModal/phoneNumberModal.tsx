import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Text, TextInput, Image, Keyboard} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {phoneNumberRegex} from '../../../constants/regex';

import {
  AuthPrimaryButton,
  LoginBackgroundImageModal,
  MainHeader,
} from '../Component/helper';
import ReusableBottomSheet from '../Component/ReusableModal';
import {Theme} from '../../../theme/Theme';
import {useCheckUserExistsMutation} from '../../../redux/slice/profileSlice';

interface Props {
  isVisible: boolean;
  setActiveModal: (modal: string) => void;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  onHide: () => void;
}

const PhoneNumberEnterModal = ({
  isVisible,
  setActiveModal,
  setPhoneNumber,
  onHide,
}: Props) => {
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
    setPhoneNumber(mobileNumber);
  };

  useEffect(() => {
    if (data != undefined) {
      if (data?.status === 200) {
        setActiveModal('enterPassword');
      } else {
        setActiveModal('setPassword');
      }
    }
  }, [data]);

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
        header={`LET’S GET \nSTARTED`}
        subHeader={'Mobile Number'}
        style={{paddingTop: SizeConfig.height * 3.5}}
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
          // cursorColor={'#000'}
          placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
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

      {!isKeyboardVisible && (
        <Text
          style={{
            fontSize: SizeConfig.fontSize * 3.2,
            color: theme.colors.text,
            fontFamily: 'Outfit-Regular',
            paddingTop: SizeConfig.height * 4,
            textAlign: 'left',
          }}>
          We’ll text you a code to verify our Phone Number.{'\n'}Message and
          Data rates may apply.
        </Text>
      )}
    </ReusableBottomSheet>
  );
};

export default PhoneNumberEnterModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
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
    inputSectionStyle: {
      flex: 1,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      color: theme.colors.text,
      letterSpacing: 1,
      fontSize: SizeConfig.fontSize * 4.2,
    },
    inputSectionPlaceHolderStyle: {
      flex: 1,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 3.7,
    },
    inputImage: {
      height: SizeConfig.height * 2.5,
      width: SizeConfig.width * 5,
      objectFit: 'contain',
      marginLeft: SizeConfig.width * 4,
      marginRight: SizeConfig.width * 2.5,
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
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    dragIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
      marginTop: SizeConfig.height * 1.5,
    },
  });
