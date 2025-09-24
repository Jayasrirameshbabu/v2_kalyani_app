import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Text, Keyboard} from 'react-native';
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
import {nameRegex} from '../../../constants/regex';
import TextField from '../../../globalComponents/TextField';
import {PersonIcon} from '../../../constants/icons';
import DeviceInfo from 'react-native-device-info';
import {
  useCreateProfileDetailsMutation,
  useRegisterProfileMutation,
  useUserLoginMutation,
} from '../../../redux/slice/profileSlice';
import {showSnackbar} from '../../../globalComponents/GlobalComponents';
import {storeUserDetails} from '../../../utils/Utils';
import {useUser} from '../../../hooks/authContext';

interface Props {
  isVisible: boolean;
  setActiveModal: (modal: string) => void;
  onHide: () => void;
  number: string;
  onLoginSuccess: (userId: string) => void;
}

const CreatePasswordModal = ({
  isVisible,
  setActiveModal,
  onHide,
  number,
  onLoginSuccess,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {setUserDetails} = useUser();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobileNumber, setMobileNumber] = useState(number);
  const deviceVersion = DeviceInfo.getVersion();
  const isNameValid = (text: string) => nameRegex.test(text);
  const [loading, setLoading] = useState(false);
  const isValidPassword =
    password.length === 6 && isNameValid(name) && name !== '';

  const [registerProfile, {isLoading, isError, error, isSuccess, data}] =
    useRegisterProfileMutation();
  const [
    createProfileDetails,
    {
      isSuccess: createUserSuccess,
      isError: createUserError,
      data: createProfileData,
      isLoading: createUserLoading,
    },
  ] = useCreateProfileDetailsMutation();
  const [
    loginUser,
    {
      isLoading: isLoginLoading,
      isError: isLoginError,
      isSuccess: isLoginSuccess,
      error: isLoginerror,
      data: logindata,
    },
  ] = useUserLoginMutation();

  const handleChangePassword = (password: string) => {
    setPassword(password);
    if (isValidPassword) {
      Keyboard.dismiss();
    }
  };

  const handleNameChange = (text: string) => {
    setName(text);
    const nameParts = text.trim().split(' ');
    setFirstName(nameParts[0]);
    setLastName(nameParts.slice(1).join(' ') || '');
  };

  const handleSubmit = async () => {
    if (isValidPassword) {
      setLoading(true);
      try {
        await registerProfile({
          username: mobileNumber,
          password: password,
          first_name: name,
          last_name: '',
        }).unwrap();
      } catch (e) {
        console.log(e, 'error');
      }
    }
  };

  useEffect(() => {
    if (error && 'status' in error) {
      console.log(error.data);
      if (error.status === 400 && error.data) {
        const apiError = error.data as {username?: string[]};
        if (apiError.username && apiError.username.length > 0) {
          const usernameError = apiError.username[0];
          console.log('error:', usernameError);
          showSnackbar(
            'This phone number is already in use. Please enter a different phone number.',
            theme,
          );
        } else {
          showSnackbar('Something went wrong, please try again', theme);
        }
      } else {
        showSnackbar('Something went wrong, please try again', theme);
      }
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      console.log('User registered successfully:', data);
      setUserId(data);
    }
  }, [isSuccess]);

  useEffect(() => {
    const createUserProfile = async () => {
      if (userId && isSuccess) {
        try {
          await createProfileDetails({
            phone: mobileNumber,
            first_name: firstName,
            last_name: lastName,
            email: '',
            gender: '',
            year_of_birth: '',
            lat: '',
            long: '',
            user: userId,
            app_version: deviceVersion,
          }).unwrap();
        } catch (e) {
          console.log(e, 'error');
        }
      }
    };

    createUserProfile();
  }, [userId, isSuccess]);

  useEffect(() => {
    if (createUserSuccess) {
      const LoginProfile = async () => {
        try {
          await loginUser({
            phone: mobileNumber,
            password: password,
            app_version: deviceVersion,
          }).unwrap();
        } catch (e) {
          console.log(e, 'error');
        }
      };
      LoginProfile();
    }
  }, [createUserSuccess]);
  useEffect(() => {
    if (isLoginSuccess && logindata != undefined) {
      const userDetails = {
        id: logindata?.data[0].id,
        number: mobileNumber,
        name: name,
      };
      storeUserDetails(userDetails);
      setUserDetails(userDetails.id, userDetails.name, userDetails.number);
      onLoginSuccess(userDetails.id);
      onHide();
    }
  }, [isLoginSuccess, logindata]);

  useEffect(() => {
    if (isError || createUserError || isLoginError) {
      setLoading(false);
    }
  }, [isError, createUserError, isLoginError]);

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

  const handleOtpFilled = (otp: string) => {
    if (otp.length === 6) {
      Keyboard.dismiss();
    }
  };

  return (
    <ReusableBottomSheet
      isVisible={isVisible}
      onClose={() => {
        onHide();
        setActiveModal('phoneNumber');
      }}
      heightPercentage={isValidPassword && isKeyboardVisible ? '90%' : '80%'}
      onPress={Keyboard.dismiss}>
      <View style={{width: '100%', alignItems: 'center'}}>
        <View style={styles.dragIcon} />
      </View>

      <MainHeader
        header={`CREATE YOUR \nPROFILE`}
        style={{paddingTop: SizeConfig.height * 3.5}}
      />
      <TextField
        title="Name"
        icon={
          <PersonIcon
            size={SizeConfig.height * 2.5}
            color={theme.dark ? '#FFFFFF' : '#000'}
          />
        }
        placeholder="Enter your Name"
        keyboardType="default"
        onChangeText={handleNameChange}
        validation={isNameValid}
        textStyle={styles.headerText}
        conatinerStyle={styles.textFiledConatiner}
      />
      <Text style={styles.headerText}>Set new 6 digit Password</Text>

      <OTPTextInput
        value={password}
        onChange={handleChangePassword}
        onTextFilled={handleOtpFilled}
        textContentType={'none'}
      />

      {isValidPassword && (
        <AuthPrimaryButton
          handlePress={handleSubmit}
          text="Continue"
          loading={loading}
        />
      )}
    </ReusableBottomSheet>
  );
};

export default CreatePasswordModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    headerText: {
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 4.2,
      paddingHorizontal: SizeConfig.width,
    },
    dragIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
      marginTop: SizeConfig.height * 1.5,
    },
    textFiledConatiner: {
      backgroundColor: theme.colors.textFiledBg,
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.height * 2,
      height: SizeConfig.height * 7,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1,
      marginVertical: SizeConfig.height * 1,
    },
  });
