import {StyleSheet} from 'react-native';
import {SizeConfig} from '../assets/size/size';

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  arrow_back: {
    objectFit: 'contain',
    width: SizeConfig.width * 6,
    height: SizeConfig.width * 6,
  },
  arrow_back_dark: {
    objectFit: 'contain',
    width: SizeConfig.width * 4,
    height: SizeConfig.width * 4,
  },
  divder: {
    width: '100%',
    height: SizeConfig.height * 0.1,
    backgroundColor: '#D9D9D9',
    marginTop: SizeConfig.height * 2,
    marginBottom: SizeConfig.height * 2,
  },
});

// export const getGlobalStyles = (theme: Theme) => {
//   return StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: theme.colors.background,
//     },
//     arrow_back: {
//       objectFit: 'contain',
//       width: SizeConfig.width * 6,
//       height: SizeConfig.height * 3,
//       tintColor: theme.colors.text,
//     },
//     text: {
//       color: theme.colors.text,
//     },
//   });
// };
// const styles = getGlobalStyles(theme);
