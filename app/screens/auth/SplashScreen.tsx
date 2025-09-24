import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import React, {useEffect} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {retrieveUserDetails} from '../../utils/Utils';

type SplashScreenTypes = NativeStackScreenProps<
  RootStackParamList,
  'SplashScreen'
>;

const SplashScreen = (props: SplashScreenTypes) => {
  const {navigation} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const user = await retrieveUserDetails();
        if (user && user.id && user.name && user.number) {
          navigation.navigate('BottomTabBar');
        } else {
          navigation.navigate('WelcomeScreen');
        }
      } catch (error) {
        console.log('Error checking auth status:', error);
        navigation.navigate('WelcomeScreen');
      }
    };

    const timeoutId = setTimeout(checkAuthStatus, 5000);
    return () => clearTimeout(timeoutId);
  }, [navigation]);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.mainBackground}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.outerImageContainer}>
          <Image
            style={styles.outerImage}
            source={require('../../assets/images/auth/Group-357.png')}
          />
          <View style={styles.innerImageContainer}>
            <Image
              style={styles.innerImage}
              source={require('../../assets/images/auth/Group-356.png')}
            />
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Please wait as we bring to you </Text>
          <Text style={styles.text}>the best car buying experience</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default SplashScreen;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.mainBackground,
    },
    outerImageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    outerImage: {
      width: SizeConfig.width * 50,
      height: SizeConfig.height * 25,
      resizeMode: 'contain',
    },
    innerImageContainer: {
      position: 'absolute',
      top: '20%',
      left: SizeConfig.width * -3,
      width: '60%',
      height: '60%',
      justifyContent: 'center',
      alignItems: 'center',
      right: 0,
    },
    innerImage: {
      width: SizeConfig.width * 25,
      height: SizeConfig.width * 25,
      resizeMode: 'contain',
    },
    textContainer: {
      marginTop: SizeConfig.height * 5,
      alignItems: 'center',
    },
    text: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'center',
    },
  });
