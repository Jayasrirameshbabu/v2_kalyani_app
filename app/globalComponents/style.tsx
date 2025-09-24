import {StyleSheet} from 'react-native';
import {SizeConfig} from '../assets/size/size';
import {Theme} from '../theme/Theme';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      backgroundColor: '#6060EF',
      paddingVertical: SizeConfig.height * 3,
      paddingHorizontal: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
    },
    buttonText: {
      color: '#FFFFFF',
      fontFamily: 'Outfit-Bold',
      fontWeight: '900',
      fontSize: SizeConfig.width * 3.8,
    },
    appBarText: {
      fontSize: SizeConfig.width * 4.3,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'center',
      color: theme.colors.text,
      marginHorizontal: SizeConfig.width * 5,
    },
    appBarConatiner: {
      flexDirection: 'row',
      paddingBottom: SizeConfig.height * 2,
      backgroundColor: theme.colors.background,
      paddingHorizontal: SizeConfig.width * 5,
      paddingTop: SizeConfig.height * 2,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 2,
    },
  });
