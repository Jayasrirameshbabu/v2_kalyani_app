import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {AppBarComponent, Button} from '../../globalComponents/GlobalComponents';
import {StackNavigationProp} from '@react-navigation/stack';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'VerificationStatus'>;
  route: any;
}

const VerificationStatus = ({navigation, route}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const {isProfileVerified} = route.params;

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent text="Verification Status" />

      <SafeAreaView style={styles.mainContainer}>
        {isProfileVerified ? (
          <View style={[styles.container, {flex: 1}]}>
            <Image
              source={require('../../assets/images/profile/profileActive.png')}
              style={styles.image}
            />
            <Text
              style={{
                ...styles.text,
                color: theme.colors.card,
                marginTop: SizeConfig.height,
              }}>
              {'Your Profile is already \n Verified.'}
            </Text>

            <View style={{alignItems: 'center'}}>
              <Button
                text="Explore Products"
                onPress={() => navigation.navigate('Home')}
                style={styles.button}
                textStyle={styles.buttonText}
              />
            </View>
          </View>
        ) : (
          <View>
            <View style={styles.container}>
              <Text numberOfLines={3} style={styles.text}>
                To access features and offers, kindly undergo a verification
                process to authenticate your identity
              </Text>
            </View>
            <View style={styles.img_view}>
              <Image
                source={require('../../assets/images/profile/not-verified.png')}
                style={styles.unVerfiedImage}
              />
            </View>
            <Text style={{...styles.text, color: theme.colors.card}}>
              {'Oh! \n Your Profile hasn’t been \n Verified.'}
            </Text>

            <View style={{alignItems: 'center'}}>
              <Button
                text="Verify Now"
                onPress={() => navigation.navigate('VerifyIdentity')}
                style={[
                  styles.button,
                  {paddingHorizontal: SizeConfig.width * 10},
                ]}
                textStyle={styles.buttonText}
              />
            </View>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

export default VerificationStatus;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.backgroundColor03,
    },
    container: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: theme.dark ? '#fff' : '#8A8A8A',
      fontSize: SizeConfig.fontSize * 3.7,
      fontFamily: 'Outfit-Regular',
      maxWidth: '70%',
      alignSelf: 'center',
      marginTop: SizeConfig.height * 6.8,
      textAlign: 'center',
    },
    img_view: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: SizeConfig.height * 7.5,
    },
    button: {
      paddingVertical: SizeConfig.width * 4,
      paddingHorizontal: SizeConfig.width * 6.5,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: SizeConfig.width * 7,
      backgroundColor: '#6060EF',
      elevation: 0,
      borderColor: theme.colors.secondaryborder,
      flexDirection: 'row',
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    image: {
      height: SizeConfig.height * 30,
      width: SizeConfig.width * 50,
      objectFit: 'contain',
    },
    unVerfiedImage: {
      height: SizeConfig.width * 40,
      width: SizeConfig.width * 40,
      objectFit: 'contain',
    },
  });
