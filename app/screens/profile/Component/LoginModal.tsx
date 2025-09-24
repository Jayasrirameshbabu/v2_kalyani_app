import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Theme} from '../../../theme/Theme';
import {useTheme} from '../../../theme/ThemeContext';
import {Button} from '../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../assets/size/size';

interface Props {
  onPress: () => void;
}

const LoginModal: React.FC<Props> = ({onPress}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.card}>
      <Image
        source={require('../../../assets/images/profile/profile_login.png')}
        style={styles.img_view}
      />
      <View style={{width: '70%'}}>
        <Text style={styles.title_text}>
          Hey , Looks like you haven't logged in yet
        </Text>
        <Button
          text="Login Now"
          style={[styles.button1, {backgroundColor: '#6060EF'}]}
          textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
          onPress={onPress}
        />
      </View>
    </View>
  );
};

export default LoginModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.card_color,
      borderRadius: SizeConfig.width * 3,
      marginHorizontal: SizeConfig.height * 0.2,
      marginTop: SizeConfig.height * 1.5,
      paddingVertical: SizeConfig.height * 1.5,
      marginBottom: SizeConfig.height * 0.5,
      flexDirection: 'row',
      paddingHorizontal: SizeConfig.width * 5,
      alignContent: 'center',
      alignItems: 'center',
      gap: SizeConfig.width * 6,
    },
    button1: {
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: SizeConfig.width * 3,
      shadowColor: '#6060EF',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.5,
      shadowRadius: 50,
      elevation: 40,
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 10,
      alignItems: 'center',
      marginTop: SizeConfig.height * 2,
      marginBottom: SizeConfig.height * 4,
    },
    btnText1: {
      color: '#1E2839',
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    title_text: {
      color: theme.dark ? '#fff' : '#000',
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      textAlign: 'center',
      alignSelf: 'center',
      marginVertical: SizeConfig.height * 2,
    },

    img_view: {
      height: SizeConfig.height * 20,
      width: SizeConfig.width * 17,
      resizeMode: 'contain',
    },
  });
