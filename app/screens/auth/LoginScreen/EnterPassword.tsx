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

import {Button, showSnackbar} from '../../../globalComponents/GlobalComponents';
import {
  FooterComponent,
  LoginBackgroundImage,
  MainHeader,
} from '../Component/helper';
import OTPTextInput from '../Component/OTPTextInput';
import {ArrowRightIcon} from '../../../constants/icons';
import {useUserLoginMutation} from '../../../redux/slice/profileSlice';
import DeviceInfo from 'react-native-device-info';
import {storeUserDetails} from '../../../utils/Utils';
import {useUser} from '../../../hooks/authContext';

type EnterPasswordScreenTypes = NativeStackScreenProps<
  RootStackParamList,
  'EnterPasswordScreen'
>;

const EnterPasswordScreen = (props: EnterPasswordScreenTypes) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const {setUserDetails} = useUser();
  const styles = mainStyles(theme);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [password, setPassword] = useState('');
  const deviceVersion = DeviceInfo.getVersion();
  const [loginUser, {isLoading, isError, isSuccess, data, error}] =
    useUserLoginMutation();

  const handleChangePassword = async (password: string) => {
    setPassword(password);
  };

  const isValidPassword = password.length === 6;
  const handlePasswordFilled = () => {
    if (isValidPassword) {
      Keyboard.dismiss();
    }
  };

  const handleSubmit = async () => {
    try {
      await loginUser({
        phone: route.params.mobileNumber,
        password: password,
        app_version: deviceVersion,
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useEffect(() => {
    if (data !== undefined) {
      if (data?.status === 200) {
        const userDetails = {
          id: data?.data[0].id,
          number: data?.data[0].user.username,
          name: `${data?.data[0].user.first_name} ${data?.data[0].user.last_name}`,
        };
        storeUserDetails(userDetails);
        setUserDetails(userDetails.id, userDetails.name, userDetails.number);
        navigation.navigate('BottomTabBar');
      } else {
        showSnackbar('Invalid password Enterd, please try again.', theme);
      }
    } else {
      // showSnackbar('Something went wrong, please try again', theme);
    }
  }, [isLoading]);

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
              header={`ENTER \nPASSWORD`}
              subHeader="Enter Login Password"
            />
            <OTPTextInput
              value={password}
              onChange={handleChangePassword}
              onTextFilled={handlePasswordFilled}
              textContentType={'none'}
            />
            <View style={styles.buttonContainer}>
              <Button
                style={[
                  styles.secondaryButton,
                  {paddingVertical: SizeConfig.height * 2.2},
                ]}
                textStyle={[
                  styles.secondaryBtnText,
                  {
                    fontSize: isValidPassword
                      ? SizeConfig.fontSize * 3.2
                      : SizeConfig.fontSize * 3.4,
                  },
                ]}
                text={'Forgot Password?'}
                onPress={() => {
                  navigation.navigate('ResetPasswordScreen', {
                    mobileNumber: route.params.mobileNumber,
                  });
                }}
              />
              {isValidPassword && (
                <Button
                  style={[styles.secondaryButton, {backgroundColor: '#6060EF'}]}
                  textStyle={[styles.secondaryBtnText, {color: '#FFFFFF'}]}
                  onPress={handleSubmit}
                  text={'Continue'}
                  loading={isLoading}
                  suffixIcon={
                    <ArrowRightIcon
                      color="#FFFFFF"
                      size={SizeConfig.width * 5}
                    />
                  }
                />
              )}
            </View>
          </ScrollView>
          <View
            style={[
              styles.imageContainer,
              {opacity: isKeyboardVisible ? 0.6 : 1},
            ]}>
            {!isKeyboardVisible && <LoginBackgroundImage />}
            {!isKeyboardVisible && <FooterComponent navigation={navigation} />}
          </View>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default EnterPasswordScreen;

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
      gap: SizeConfig.width * 3,
    },

    secondaryButton: {
      backgroundColor: theme.dark ? '#FFFFFF' : '#EBEBEB',
      borderRadius: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      alignItems: 'center',
      alignContent: 'center',
      flex: 1,
      flexDirection: 'row',
      maxWidth: '50%',
    },
    secondaryBtnText: {
      color: '#6060EF',
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Regular',
      marginRight: SizeConfig.width * 4,
      fontWeight: '500',
    },
  });
