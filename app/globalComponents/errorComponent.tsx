import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {FC} from 'react';
import {SizeConfig} from '../assets/size/size';
import LottieView from 'lottie-react-native';
import {useTheme} from '../theme/ThemeContext';
import {Button} from './GlobalComponents';
import {Theme} from '../theme/Theme';

interface loginComponent {
  onPress?: () => void;
}

export const ErrorComponent: FC<loginComponent> = ({onPress}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <SafeAreaView style={styles.errorContiner}>
      <Text style={styles.errorMainText}>Oops</Text>
      <Image
        source={require('../assets/images/global/somethingwentwrong.png')}
        style={styles.errorImage}
      />
      <Text
        style={
          styles.errorSubText
        }>{`Something went wrong \nPlease try again later`}</Text>
      <Button
        text="Retry"
        style={styles.buttonStyle}
        textStyle={styles.butonText}
        onPress={onPress}
      />
    </SafeAreaView>
  );
};

export const NetworkErrorComponent: FC<loginComponent> = ({onPress}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <SafeAreaView style={styles.errorContiner}>
      <Text style={styles.errorMainText}>Oops</Text>
      <Image
        source={require('../assets/images/global/networkError.png')}
        style={styles.errorImage}
      />
      <Text
        style={[
          styles.errorMainText,
          {fontSize: SizeConfig.fontSize * 4.4},
        ]}>{`No Internet connection`}</Text>
      <Text
        style={
          styles.networkSubText
        }>{`Please check your network connectivity and \ntry again`}</Text>
      {/* <Button
        text="Retry"
        style={styles.buttonStyle}
        textStyle={styles.butonText}
        onPress={onPress}
      /> */}
    </SafeAreaView>
  );
};

export const LoginErrorComponent: FC<loginComponent> = ({onPress}) => {
  const {theme} = useTheme();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        backgroundColor: theme.colors.backgroundColor03,
        justifyContent: 'center',
      }}>
      <Image
        source={require('../assets/images/global/login_component.png')}
        style={{
          height: SizeConfig.width * 40,
          width: SizeConfig.width * 40,
        }}
      />
      <Text
        style={{
          textAlign: 'center',
          fontSize: SizeConfig.width * 3.7,
          color: theme.colors.text,
          fontFamily: 'Outfit-Medium',
        }}>
        {`Looks like you have not logged in yet. \nUnlock all features now.`}
      </Text>
      <Button
        text="Login"
        style={{
          width: '40%',
          paddingVertical: SizeConfig.height * 2.2,
          marginVertical: SizeConfig.height * 2.5,
          elevation: theme.dark ? 0 : 5,
          shadowColor: '#6060EF',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.4,
          shadowRadius: 10,
        }}
        textStyle={{
          fontFamily: 'Outfit-Medium',
          fontWeight: '500',
          fontSize: SizeConfig.fontSize * 4,
        }}
        onPress={onPress}
      />
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    errorContiner: {
      flex: 1,
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.mainBackground,
    },
    errorMainText: {
      fontSize: SizeConfig.fontSize * 5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    errorImage: {
      width: SizeConfig.width * 35,
      height: SizeConfig.width * 35,
      resizeMode: 'contain',
      marginVertical: SizeConfig.height,
    },
    errorSubText: {
      paddingTop: SizeConfig.height * 1.5,
      textAlign: 'center',
      fontSize: SizeConfig.width * 3.8,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
    },
    buttonStyle: {
      paddingVertical: SizeConfig.height * 2,
      width: SizeConfig.width * 40,
      marginTop: SizeConfig.height * 2,
    },
    butonText: {
      textAlign: 'center',
      fontSize: SizeConfig.width * 3.8,
      color: '#fff',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    networkSubText: {
      paddingTop: SizeConfig.height * 1.5,
      textAlign: 'center',
      fontSize: SizeConfig.width * 3.4,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
  });
