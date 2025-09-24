import {StyleSheet} from 'react-native';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    imageContainer: {
      width: '100%',
      height: SizeConfig.height * 26,
      alignItems: 'center',
      backgroundColor: theme.dark ? '#1E2839' : '#FAFAFA',
      borderWidth: SizeConfig.width * 0.2,
      borderColor: theme.dark ? '#1E2839' : '#DBDBDB',
      borderRadius: SizeConfig.width * 4,
      marginVertical: SizeConfig.width * 2,
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain',
      borderRadius: SizeConfig.width * 4,
      overflow: 'hidden',
      borderColor: theme.colors.cardbg,
      borderWidth: SizeConfig.width * 0.3,
      backgroundColor: theme.colors.cardbg,
    },
    container: {
      marginTop: SizeConfig.height * 1,
      marginBottom: SizeConfig.height * 2,
      marginLeft: SizeConfig.width * 5,
      marginRight: SizeConfig.width * 5,
    },

    header: {
      fontSize: SizeConfig.width * 4,
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      paddingTop: SizeConfig.height * 1.5,
    },
    subheader: {
      fontSize: SizeConfig.width * 3.8,
      color: theme.colors.subHeaderText,
      fontFamily: 'Outfit-Regular',
      paddingTop: SizeConfig.height * 0.5,
    },

    title: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      color: theme.colors.text,
      marginBottom: SizeConfig.width * 2,
    },
    personalDetailsSection: {
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 2.5,

      backgroundColor: theme.dark ? theme.colors.background : '#F1F1F7',
      borderRadius: SizeConfig.width * 4,
      paddingBottom: SizeConfig.height,
      justifyContent: 'center',
    },

    inputImage: {
      tintColor: theme.dark ? '#8484DF' : '#6060EF',
      marginLeft: SizeConfig.width * 4,
      marginRight: SizeConfig.width * 2,
    },
    inputText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      alignSelf: 'center',
    },
    inputSectionStyle: {
      flexDirection: 'row',

      alignItems: 'center',
      backgroundColor: theme.dark ? '#51556C' : '#fff',
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.dark ? '#51556C' : '#DBDBDB',
      borderRadius: SizeConfig.height * 1.5,
      marginVertical: SizeConfig.height * 1,
      height: SizeConfig.height * 7,
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    button1: {
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: '#E1E1FF',
      borderRadius: SizeConfig.width * 4,
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 50,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
      paddingVertical: SizeConfig.height,
      marginBottom: SizeConfig.height * 2,
    },
    btnText1: {
      color: '#1E2839',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    textFiledtitle: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
      paddingTop: SizeConfig.height * 1,
      color: theme.colors.text,
      marginBottom: SizeConfig.height,
    },
    textFiledInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 3,
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 0.8,
      backgroundColor: theme.colors.textFiledBg,
      // marginVertical: 2,
    },
    bookingUpdateButton: {
      borderTopRightRadius: SizeConfig.width * 5.5,
      borderTopLeftRadius: SizeConfig.width * 5.5,
      alignItems: 'center',
      paddingVertical: SizeConfig.height * 1.4,
      backgroundColor: theme.colors.background,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
    },
  });
