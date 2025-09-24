import {
  SafeAreaView,
  StyleSheet,
  View,
  Image,
  StatusBar,
  Animated,
  Text,
  Pressable,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/RouteTypes';

import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {Button} from '../../globalComponents/GlobalComponents';
import {Icon} from 'react-native-basic-elements';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image';

type WelcomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'WelcomeScreen'
>;

type Slide = {
  image: any;
  title: string;
};

const WelcomeScreen = (props: WelcomeScreenProps) => {
  const {navigation} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const isFocused = useIsFocused();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [nextIndex, setNextIndex] = useState<number>(1);
  const fadeAnim1 = useRef(new Animated.Value(1)).current;
  const fadeAnim2 = useRef(new Animated.Value(0)).current;

  const slides: Slide[] = [
    {
      image: require('../../assets/images/auth/intro1.png'),
      title: 'book a \nnew car',
    },
    {
      image: require('../../assets/images/auth/intro2.png'),
      title: 'get your car \nserviced',
    },
    {
      image: require('../../assets/images/auth/intro3.png'),
      title: 'PAY & EARN \nREWARDS',
    },
    {
      image: require('../../assets/images/auth/intro4.png'),
      title: 'BEST OFFERS \n& DISCOUNTS.',
    },
    {
      image: require('../../assets/images/auth/intro5.png'),
      title: 'BEST OFFERS \n& DISCOUNTS.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.parallel([
        Animated.timing(fadeAnim1, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim2, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentIndex(nextIndex);
        setNextIndex((nextIndex + 1) % slides.length);
        fadeAnim1.setValue(1);
        fadeAnim2.setValue(0);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [fadeAnim1, fadeAnim2, nextIndex, slides.length]);

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar animated backgroundColor={'#000'} barStyle={'light-content'} />
      <View style={styles.container}>
        <View style={styles.backgroundContainer}>
          <Animated.View style={[styles.slideContainer]}>
            <FastImage
              source={slides[currentIndex].image}
              style={styles.backgroundImage}
              resizeMode="cover"
            />
          </Animated.View>
          <Animated.View style={[styles.slideContainer]}>
            <FastImage
              source={slides[nextIndex].image}
              style={styles.backgroundImage}
              resizeMode="cover"
            />
          </Animated.View>
        </View>
        <View style={styles.overlayContainer}>
          <FastImage
            style={{
              width: SizeConfig.width * 30,
              height: SizeConfig.width * 30,
              opacity: 0.9,
              top: 0,
            }}
            resizeMode="contain"
            source={require('../../assets/images/global/kalyani_dark.png')}
          />
          <View style={styles.btnContainer}>
            <Button
              text="Sign in with Phone Number"
              icon={
                <Icon
                  name="phone-android"
                  size={SizeConfig.fontSize * 5}
                  color={'#FFFFFF'}
                  type="MaterialIcon"
                />
              }
              onPress={() => navigation.navigate('LoginScreen')}
              style={styles.phoneBtnComponent}
              textStyle={styles.phoneBtnText}
            />
            <LinearGradient
              locations={[0, 1]}
              colors={['rgba(217, 217, 217, 0.4)', 'rgba(115, 115, 115, 0.4)']}
              useAngle={true}
              angle={90}
              style={[
                styles.phoneBtnComponent,
                {
                  backgroundColor: 'transparent',
                  overflow: 'hidden',
                },
              ]}
              start={{x: 0, y: 0.5}}
              end={{x: 1, y: 0.5}}>
              <Pressable
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  alignItems: 'center',
                  alignContent: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => navigation.navigate('BottomTabBar')}>
                <Icon
                  name="arrow-right-circle"
                  size={SizeConfig.fontSize * 5.5}
                  color={'#fff'}
                  type="Feather"
                />
                <Text style={[styles.phoneBtnText]}>Skip and Continue</Text>
              </Pressable>
            </LinearGradient>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    carouselImage: {
      width: SizeConfig.deviceWidth,
      height: SizeConfig.deviceHeight,
      objectFit: 'contain',
      position: 'absolute',
    },
    textContainer: {
      position: 'absolute',
      top: '20%',
      width: '100%',
      alignItems: 'flex-start',
    },
    text: {
      color: '#FFFFFF',
      fontSize: SizeConfig.fontSize * 7.5,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'left',
    },
    btnContainer: {
      position: 'absolute',
      bottom: '8%',
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    phoneBtnComponent: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#6060EF',
      width: '100%',
      borderRadius: SizeConfig.width * 4,
      marginBottom: SizeConfig.height * 2,
      paddingVertical: SizeConfig.height * 2.5,
    },
    phoneBtnText: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Regular',
      marginLeft: SizeConfig.width * 3.5,
      fontWeight: '500',
    },
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    backgroundContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
    },
    backgroundImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    overlayContainer: {
      flex: 1,
      width: '100%',
      zIndex: 1,
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 10,
    },
    slideContainer: {
      flex: 1,
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
  });
