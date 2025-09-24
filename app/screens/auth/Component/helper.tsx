import React, {FC} from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  TextStyle,
  ColorValue,
  Image,
  StyleProp,
  ImageBackground,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';
import {View} from 'react-native';

import {Theme} from '../../../theme/Theme';
import {useTheme} from '../../../theme/ThemeContext';
import {Button} from '../../../globalComponents/GlobalComponents';
import {ArrowRightIcon, InfoFilledIcon} from '../../../constants/icons';

interface InfoPressableTextProps {
  text: string;
  onPress?: () => void;
  style?: TextStyle;
}

interface HeaderType {
  header: string;
  subHeader?: string;
  style?: StyleProp<TextStyle>;
  subHeaderstyle?: StyleProp<TextStyle>;
}
interface info {
  navigation: any;
}
interface authButton {
  handlePress: () => void;
  text: string;
  color?: ColorValue;
  loading?: boolean;
}

export const InfoPressableText: React.FC<InfoPressableTextProps> = ({
  text,
  onPress,
  style,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable onPress={onPress}>
      <Text style={[styles.infoText, style]}>{text}</Text>
    </Pressable>
  );
};

export const FooterComponent: FC<info> = ({navigation}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.infoContainer}>
      <InfoFilledIcon size={SizeConfig.height * 3.5} color={'#6060f0'} />

      <View>
        <Text style={styles.infoTextMain}>
          By creating an account you adhere to our
        </Text>
        <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: SizeConfig.width,
          }}>
          <InfoPressableText
            text="Terms & Conditions"
            onPress={() => {
              navigation.navigate('WebViewScreen', {
                title: 'Terms and Conditions',
                uri: 'https://www.kalyani.kalyanicrm.com/Terms_and_condition.html',
              });
            }}
          />
          <InfoPressableText text="and" style={{color: theme.colors.text}} />
          <InfoPressableText
            text="Policies"
            onPress={() => {
              navigation.navigate('WebViewScreen', {
                title: 'Privacy Policy',
                uri: 'https://www.kalyani.kalyanicrm.com/Privacy_policy.html',
              });
            }}
          />
        </View>
      </View>
    </View>
  );
};

export const MainHeader: React.FC<HeaderType> = ({
  header,
  subHeader,
  style,
  subHeaderstyle,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <>
      <Text style={[styles.header, style]}>{header}</Text>
      {subHeader && (
        <Text style={[styles.subHeader, subHeaderstyle]}>{subHeader}</Text>
      )}
    </>
  );
};

export const AuthPrimaryButton: React.FC<authButton> = ({
  handlePress,
  text,
  loading,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Button
      style={styles.button}
      textStyle={styles.btnText}
      onPress={handlePress}
      text={text}
      loading={loading}
      suffixIcon={
        <ArrowRightIcon color="#FFFFFF" size={SizeConfig.width * 5.5} />
      }
    />
  );
};

export const AuthSecondaryButton: React.FC<authButton> = ({
  handlePress,
  text,
  color,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Button
      style={styles.secondaryButton}
      textStyle={[styles.secondaryBtnText, {color: color}]}
      onPress={handlePress}
      text={text}
    />
  );
};

export const LoginBackgroundImage = () => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <ImageBackground
      style={styles.backgroundImage}
      source={require('../../../assets/images/auth/backgroung-fullscreen.png')}
    />
  );
};
export const LoginBackgroundImageModal = () => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <ImageBackground
      style={styles.backgroundImageModal}
      source={require('../../../assets/images/auth/background.png')}
    />
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    infoText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: '#6060f0',
      marginHorizontal: SizeConfig.width * 1.2,
    },
    infoTextMain: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginLeft: SizeConfig.width * 2,
      textAlign: 'left',
    },
    infoContainer: {
      position: 'absolute',
      bottom: SizeConfig.height * 4,
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: SizeConfig.height * 1,
      gap: SizeConfig.width * 2,
      width: '100%',
      paddingHorizontal: SizeConfig.width * 8,
    },
    header: {
      fontSize: SizeConfig.fontSize * 7,
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      paddingTop: SizeConfig.height * 14,
      paddingBottom: SizeConfig.height * 3,
    },
    subHeader: {
      fontSize: SizeConfig.fontSize * 4.4,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      paddingBottom: SizeConfig.height,
      paddingHorizontal: SizeConfig.width,
    },
    button: {
      backgroundColor: '#6060EF',
      borderRadius: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      alignSelf: 'flex-end',
      alignItems: 'center',
      alignContent: 'center',
      paddingHorizontal: SizeConfig.width * 8,
      flexDirection: 'row',
      maxWidth: '50%',
      width: '50%',
      borderColor: '#6060EF',
      elevation: 0,
    },
    secondaryButton: {
      backgroundColor: '#EBEBEB',
      borderRadius: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      alignSelf: 'flex-end',
      alignItems: 'center',
      alignContent: 'center',
      paddingHorizontal: SizeConfig.width * 5,
      maxWidth: '50%',
      flex: 1,
    },
    btnText: {
      color: '#FFFFFF',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Regular',
      marginRight: SizeConfig.width * 4,
      fontWeight: '500',
    },
    secondaryBtnText: {
      color: '#898989',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Regular',
      marginRight: SizeConfig.width * 4,
      fontWeight: '500',
    },
    inputImage: {
      height: SizeConfig.height * 2.5,
      width: SizeConfig.width * 5,
      objectFit: 'contain',
      marginLeft: SizeConfig.width * 4,
      marginRight: SizeConfig.width * 2.5,
    },
    backgroundImage: {
      width: SizeConfig.width * 100,
      height: SizeConfig.height * 40,
      objectFit: 'contain',
      opacity: theme.dark ? 0.6 : 0.8,
      bottom: SizeConfig.height * -5,
    },
    backgroundImageModal: {
      width: SizeConfig.width * 100,
      height: SizeConfig.height * 25,
      objectFit: 'contain',
      opacity: 0.5,
    },
  });
