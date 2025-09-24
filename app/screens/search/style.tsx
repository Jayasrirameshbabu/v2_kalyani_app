import {StyleSheet} from 'react-native';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';
import {Colors} from '../../constants/Colors';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingBottom: SizeConfig.height * 2,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      borderRadius: SizeConfig.width * 3.5,
      paddingHorizontal: SizeConfig.width * 3,
      borderColor: theme.dark ? theme.colors.background : '#D5D1D1',
      borderWidth: SizeConfig.width * 0.3,
      marginBottom: SizeConfig.height * 2,
    },
    searchInput: {
      paddingVertical: SizeConfig.height * 1.5,
      color: theme.colors.searchScreenText,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.5,
      paddingHorizontal: SizeConfig.width * 3,
      flex: 1,
    },
    inputFiledText: {
      color: theme.colors.searchScreenText,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.8,
    },
    chipCards: {
      borderRadius: SizeConfig.width * 5,
      borderWidth: SizeConfig.height * 0.2,
      paddingHorizontal: SizeConfig.width * 5,
      paddingVertical: SizeConfig.height,
      backgroundColor: '#eee',
      borderColor: '#eee',
      marginRight: SizeConfig.width * 2,
    },
    typeCategoryCircle: {
      alignItems: 'center',
      width: SizeConfig.width * 16,
      height: SizeConfig.width * 16,
      borderRadius: SizeConfig.width * 16,
      backgroundColor: theme.dark ? '#D1D1E7' : '#D7D7FF',
      alignContent: 'center',
      justifyContent: 'center',
      marginBottom: SizeConfig.height * 0.7,
      marginTop: SizeConfig.height,
    },
    categoryImage: {
      width: SizeConfig.width * 7,
      height: SizeConfig.width * 7,
    },
    smallCategoryImage: {
      width: SizeConfig.width * 10,
      height: SizeConfig.width * 10,
    },

    typeSubText: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3,
    },
    typeCategoryContainer: {
      alignItems: 'center',
      marginBottom: SizeConfig.height * 1,
      marginRight: SizeConfig.width * 3,
      alignContent: 'center',
      justifyContent: 'center',
    },

    row: {
      flex: 1,
      justifyContent: 'space-between',
      paddingVertical: SizeConfig.height * 1,
    },

    noResultsText: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'center',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 5.5,
    },
    noResultsSubText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'center',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 3.8,
    },
    subCardsContainer: {
      borderRadius: SizeConfig.width * 3,
      paddingTop: SizeConfig.height * 2.5,
      paddingBottom: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 2,
      borderColor: theme.colors.border,
      borderWidth: SizeConfig.width * 0.3,
      alignItems: 'center',
      backgroundColor: theme.colors.cardbg,
      flex: 1,
      maxWidth: '48%',
    },
    subCardHeader: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.3,
      textAlign: 'center',
      paddingTop: SizeConfig.height * 1,
      paddingHorizontal: SizeConfig.width * 1,
    },
    subCardsImage: {
      resizeMode: 'contain',
      aspectRatio: 20 / 12,
      width: '100%',
    },
    bodyConatiner: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 2,
      paddingVertical: SizeConfig.height * 2,
    },
    chipContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginVertical: SizeConfig.height,
    },
    chipCard: {
      borderRadius: SizeConfig.width * 5,
      borderWidth: SizeConfig.height * 0.2,
      paddingHorizontal: SizeConfig.width * 5,
      paddingVertical: SizeConfig.height,
      backgroundColor: theme.dark ? theme.colors.background : '#eee',
      borderColor: theme.dark ? theme.colors.background : '#eee',
      marginRight: SizeConfig.width * 2,
      marginBottom: SizeConfig.height,
    },
    chipText: {
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },

    voiceReorder: {
      height: SizeConfig.width * 50,
      width: SizeConfig.width * 50,
    },

    listeningText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    errorContainer: {
      paddingHorizontal: SizeConfig.width * 4.5,
      marginTop: SizeConfig.height,
      marginBottom: -SizeConfig.height * 2,
    },
    errorText: {
      color: 'red',
      fontSize: SizeConfig.fontSize * 3.5,
      textAlign: 'center',
    },

    stopButton: {
      padding: SizeConfig.width * 2.5,
      backgroundColor: Colors.color_red,
      borderRadius: 8,
    },
    stopButtonText: {
      color: Colors.color_white,
      fontSize: SizeConfig.width * 3.5,
    },
    notFoundText: {
      color: '000',
      fontSize: SizeConfig.width * 4,
      textAlign: 'center',
      marginTop: SizeConfig.height * 2,
    },
  });
