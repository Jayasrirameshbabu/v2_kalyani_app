import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Keyboard,
  StatusBar,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useTheme} from '../../../theme/ThemeContext';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {SizeConfig} from '../../../assets/size/size';

import {Theme} from '../../../theme/Theme';
import {
  AuthPrimaryButton,
  FooterComponent,
  LoginBackgroundImage,
  MainHeader,
} from '../Component/helper';
import OTPTextInput from '../Component/OTPTextInput';
import {useForgotPasswordMutation} from '../../../redux/slice/profileSlice';
import {showSnackbar} from '../../../globalComponents/GlobalComponents';

type ResetPasswordScreenTypes = NativeStackScreenProps<
  RootStackParamList,
  'ResetPasswordScreen'
>;

const ResetPasswordScreen = (props: ResetPasswordScreenTypes) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const styles = mainStyles(theme);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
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
        phone: route.params.mobileNumber,
        password: password,
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useEffect(() => {
    if (data !== undefined) {
      if (data?.status === 200) {
        navigation.navigate('EnterPasswordScreen', {
          mobileNumber: route.params.mobileNumber,
        });
      } else {
        showSnackbar('Something went wrong, please try again', theme);
      }
    }
  }, [isLoading]);
  console.log(data);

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
            <MainHeader
              header={`RESET \nPASSWORD`}
              subHeader="Set New Password"
            />

            <OTPTextInput
              value={password}
              onChange={handleChangePassword}
              onTextFilled={handlePasswordFilled}
              textContentType={'none'}
            />
            {isValidPassword && (
              <AuthPrimaryButton handlePress={handleSubmit} text="Continue" />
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

export default ResetPasswordScreen;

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
  });
