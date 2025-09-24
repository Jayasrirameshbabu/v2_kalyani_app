import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Keyboard,
  StatusBar,
  TouchableWithoutFeedback,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useTheme} from '../../../theme/ThemeContext';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {SizeConfig} from '../../../assets/size/size';
import OTPTextInput from '../Component/OTPTextInput';
import {Theme} from '../../../theme/Theme';
import {
  AuthPrimaryButton,
  FooterComponent,
  LoginBackgroundImage,
  MainHeader,
} from '../Component/helper';
import TextField from '../../../globalComponents/TextField';
import {nameRegex} from '../../../constants/regex';
import {PersonIcon} from '../../../constants/icons';
import {
  useCreateProfileDetailsMutation,
  useRegisterProfileMutation,
  useUserLoginMutation,
} from '../../../redux/slice/profileSlice';
import {showSnackbar} from '../../../globalComponents/GlobalComponents';
import DeviceInfo from 'react-native-device-info';
import {storeUserDetails} from '../../../utils/Utils';
import {useUser} from '../../../hooks/authContext';

type SetPasswordScreenTypes = NativeStackScreenProps<
  RootStackParamList,
  'SetPasswordScreen'
>;

const CreatePasswordScreen = (props: SetPasswordScreenTypes) => {
  const {navigation, route} = props;
  let mobileNumber = route.params.mobileNumber;
  const {theme} = useTheme();
  const styles = mainStyles(theme);
  const {setUserDetails, userId: profileText} = useUser();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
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
      error: createUserError,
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

  console.log(data, error, 'register');
  console.log(createUserError, createProfileData, 'crete');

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
      navigation.navigate('BottomTabBar');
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
            <MainHeader header={`CREATE YOUR \nPROFILE`} />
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
              conatinerStyle={{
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
              }}
            />
            <Text style={styles.headerText}>Set new 6 digit Password</Text>
            <OTPTextInput
              value={password}
              onChange={handleChangePassword}
              onTextFilled={Keyboard.dismiss}
              textContentType={'none'}
            />

            {isValidPassword && (
              <AuthPrimaryButton
                handlePress={handleSubmit}
                text={'Continue'}
                loading={isLoading || isLoginLoading || createUserLoading}
              />
            )}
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

export default CreatePasswordScreen;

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
    secondaryButton: {
      backgroundColor: '#EBEBEB',
      borderRadius: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      alignItems: 'center',
      alignContent: 'center',
      paddingHorizontal: SizeConfig.width * 4.2,
      flexDirection: 'row',
    },
    secondaryBtnText: {
      color: '#6060EF',
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Regular',
      marginRight: SizeConfig.width * 4,
      fontWeight: '500',
    },
    headerText: {
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 4.2,
      paddingHorizontal: SizeConfig.width,
    },
    errorContainer: {
      marginTop: SizeConfig.height * 1,
      alignItems: 'center',
    },
    errorText: {
      color: 'red',
      fontSize: SizeConfig.fontSize * 3.8,
      textAlign: 'center',
    },
  });
