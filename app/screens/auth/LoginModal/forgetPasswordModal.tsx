import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Keyboard} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {
  AuthPrimaryButton,
  LoginBackgroundImageModal,
  MainHeader,
} from '../Component/helper';
import ReusableBottomSheet from '../Component/ReusableModal';
import {Theme} from '../../../theme/Theme';
import OTPTextInput from '../Component/OTPTextInput';
import {useForgotPasswordMutation} from '../../../redux/slice/profileSlice';
import {showSnackbar} from '../../../globalComponents/GlobalComponents';

interface Props {
  isVisible: boolean;
  setActiveModal: (modal: string) => void;
  onHide: () => void;
  number: string;
  onLoginSuccess: (userId: string) => void;
}

const ForgetPasswordEnterModal = ({
  isVisible,
  setActiveModal,
  onHide,
  number,
  onLoginSuccess,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [password, setPassword] = useState('');
  const [forgotPassword, {isLoading, isError, isSuccess, data, error}] =
    useForgotPasswordMutation();

  const handleChangePassword = async (password: string) => {
    setPassword(password);
    if (isValidPassword) {
      Keyboard.dismiss();
    }
  };

  const handlePasswordFilled = () => {
    if (isValidPassword) {
      Keyboard.dismiss();
    }
  };
  const isValidPassword = password.length === 6;

  const handleSubmit = async () => {
    try {
      await forgotPassword({
        phone: number,
        password: password,
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useEffect(() => {
    if (data !== undefined) {
      if (data?.status === 200) {
        setActiveModal('enterPassword');
      } else {
        showSnackbar('Something went wrong, please try again', theme);
      }
    }
  }, [isLoading]);
  console.log(data);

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
        header={`RESET \nPASSWORD`}
        subHeader="Set New Password"
        style={{paddingTop: SizeConfig.height * 3.5}}
      />
      <OTPTextInput
        value={password}
        onChange={handleChangePassword}
        onTextFilled={handlePasswordFilled}
        textContentType={'none'}
      />
      {isValidPassword && (
        <AuthPrimaryButton
          handlePress={handleSubmit}
          text="Continue"
          loading={isLoading}
        />
      )}
    </ReusableBottomSheet>
  );
};

export default ForgetPasswordEnterModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    dragIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
      marginTop: SizeConfig.height * 1.5,
    },
  });
