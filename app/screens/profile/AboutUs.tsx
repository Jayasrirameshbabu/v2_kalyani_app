import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import React from 'react';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';
import DeviceInfo from 'react-native-device-info';

const AboutUs = () => {
  const {theme} = useTheme();
  const styles = creatStyles(theme);
  const version = DeviceInfo.getVersion();

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="About Us"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : SizeConfig.height * 0.1,
          elevation: 2,
        }}
      />

      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.container}>
          <Image
            style={styles.image}
            source={
              theme.dark
                ? require('../../assets/images/global/kalyani_dark.png')
                : require('../../assets/images/global/kalyani_light.png')
            }
          />
          <Text
            style={[
              styles.text,
              {
                paddingBottom: SizeConfig.fontSize * 2.5,
                fontSize: SizeConfig.fontSize * 3.5,
              },
            ]}>
            App Version : {version}
          </Text>
          <Text style={styles.boldText}>Kalyani Motors Pvt. Ltd.</Text>
          <Text style={styles.text}>@ 2024 All Rights Reserved</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default AboutUs;

const creatStyles = (theme: Theme) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.backgroundColor03,
    },
    container: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
      justifyContent: 'center',
      alignItems: 'center',
    },
    image: {
      width: SizeConfig.width * 40,
      height: SizeConfig.width * 20,
      objectFit: 'contain',
    },
    text: {
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 2.8,
      fontWeight: '400',
    },
    boldText: {
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 4.2,
      fontWeight: '500',
    },
  });
