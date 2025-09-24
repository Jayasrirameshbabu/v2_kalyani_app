import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../assets/size/size';
import {useTheme} from '../theme/ThemeContext';
import {Theme} from '../theme/Theme';

interface SharpLineProps {
  style?: ViewStyle;
}

const SharpLine: React.FC<SharpLineProps> = ({style}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <>
      {theme.dark ? (
        <View style={[styles.container, style]}>
          <LinearGradient
            colors={['transparent', '#1e2839']}
            style={styles.end}
            start={{x: 0, y: 0.5}}
            end={{x: 1, y: 0.5}}
          />

          <LinearGradient
            colors={['#1e2839', 'transparent']}
            style={styles.end}
            start={{x: 0, y: 0.5}}
            end={{x: 1, y: 0.5}}
          />
        </View>
      ) : (
        <View style={[styles.container, style]}>
          <LinearGradient
            colors={['transparent', '#f0f0f5']}
            style={styles.end}
            start={{x: 0, y: 0.5}}
            end={{x: 1, y: 0.5}}
          />

          <LinearGradient
            colors={['#f0f0f5', 'transparent']}
            style={styles.end}
            start={{x: 0, y: 0.5}}
            end={{x: 1, y: 0.5}}
          />
        </View>
      )}
    </>
  );
};

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    end: {
      height: SizeConfig.height * 0.15,
      width: '50%',
    },
    middle: {
      height: SizeConfig.height * 0.3,
      backgroundColor: theme.dark ? '#1e2839' : '#f0f0f5',
      width: '8%',
    },
    divider: {
      flex: 1,
      borderColor: theme.dark ? '#353A50' : '#ECECEC',
      height: SizeConfig.height * 1,
      width: '100%',
      borderBottomWidth: 1,
    },
  });

export default SharpLine;

export const SharpLineLight: React.FC<SharpLineProps> = ({style}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={['transparent', '#D9D9D9']}
        style={styles.end}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}
      />

      <LinearGradient
        colors={['#D9D9D9', 'transparent']}
        style={styles.end}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}
      />
    </View>
  );
};

export const DiverBar = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
      }}>
      <SharpLine
        style={{
          marginHorizontal: SizeConfig.width * 2,
          marginVertical: SizeConfig.height * 0.5,
        }}
      />
    </View>
  );
};

interface DividerLineProps {
  style?: object;
}

export const DividerLine = ({style}: DividerLineProps) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return <View style={[styles.divider, style]} />;
};
