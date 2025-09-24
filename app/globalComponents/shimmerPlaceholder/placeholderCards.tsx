import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../../assets/size/size';
import {shimmerColorsDark, shimmerColorsLight} from './homePlaceholderLayout';
import {useTheme} from '../../theme/ThemeContext';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const ShimmerPlaceholderLayout: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <View
      style={{
        paddingHorizontal: SizeConfig.width * 4,
        paddingVertical: SizeConfig.height,
        alignContent: 'center',
      }}>
      <View style={styles.row}>
        <ShimmerPlaceholder
          style={styles.avatar}
          shimmerColors={shimmerColors}
        />
        <View style={styles.textContainer}>
          <ShimmerPlaceholder
            style={[styles.line, {width: '40%'}]}
            LinearGradient={LinearGradient}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceholder
            style={[styles.line, {width: '80%'}]}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceholder
            style={[styles.line, {width: '100%'}]}
            shimmerColors={shimmerColors}
          />
        </View>
      </View>
    </View>
  );
};

export const ShimmerLinesLayout: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <View
      style={{
        marginVertical: SizeConfig.height,
        paddingTop: SizeConfig.height * 0.5,
      }}>
      <ShimmerPlaceholder
        style={[styles.line, {width: '40%'}]}
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColors}
      />
      <ShimmerPlaceholder
        style={[styles.line, {width: '80%'}]}
        shimmerColors={shimmerColors}
      />
      <ShimmerPlaceholder
        style={[styles.line, {width: '100%'}]}
        shimmerColors={shimmerColors}
      />
    </View>
  );
};

export const ShimmerPlaceholderOrders: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <View style={styles.container}>
      <ShimmerPlaceholder
        style={styles.avatar1}
        shimmerColors={shimmerColors}
        LinearGradient={LinearGradient}
      />
    </View>
  );
};

export const ShimmerSavingCornerPlaceholderOrders: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <View style={{paddingVertical: SizeConfig.height * 0.8}}>
      <ShimmerPlaceholder
        style={styles.avatar2}
        shimmerColors={shimmerColors}
        LinearGradient={LinearGradient}
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SizeConfig.width * 4,
    paddingVertical: SizeConfig.height * 0.8,
    alignItems: 'center',
  },
  card: {
    marginBottom: SizeConfig.height * 1.5,
    borderRadius: SizeConfig.width * 4.5,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  avatar: {
    height: SizeConfig.width * 24,
    width: SizeConfig.width * 24,
    borderRadius: SizeConfig.width * 2.5,
    marginRight: SizeConfig.width * 3,
  },
  avatar1: {
    height: SizeConfig.width * 40,
    width: '100%',
    borderRadius: SizeConfig.width * 3,
  },
  avatar2: {
    height: SizeConfig.width * 30,
    width: '100%',
    borderRadius: SizeConfig.width * 3,
  },
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: SizeConfig.height,
    flex: 1,
  },
  line: {
    height: SizeConfig.height * 2,
    marginBottom: SizeConfig.height * 1.5,
    borderRadius: SizeConfig.width * 2,
  },
});
