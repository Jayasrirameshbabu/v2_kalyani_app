import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, ScrollView, Animated} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../../assets/size/size';
import {ShimmerPlaceholderLayout} from './placeholderCards';
import {useTheme} from '../../theme/ThemeContext';
import {shimmerColorsDark, shimmerColorsLight} from './homePlaceholderLayout';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const ServicePlaceholder: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={styles.headerLogo}
        shimmerColors={shimmerColors}
      />

      <View style={styles.categories}>
        {Array(4)
          .fill(0)
          .map((_, index) => (
            <ShimmerPlaceholder
              key={index}
              style={styles.category}
              shimmerColors={shimmerColors}
            />
          ))}
      </View>

      <View style={styles.popularCars}>
        {Array(6)
          .fill(0)
          .map((_, index) => (
            <ShimmerPlaceholder
              key={index}
              style={styles.popularCar}
              shimmerColors={shimmerColors}
            />
          ))}
      </View>
    </ScrollView>
  );
};

export const ServiceDetailsPlaceholder: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={styles.headerLogo}
        shimmerColors={shimmerColors}
      />

      <View style={styles.categories}>
        <ShimmerPlaceholder
          style={styles.single_servicec}
          shimmerColors={shimmerColors}
        />
        <View>
          <ShimmerPlaceholder
            style={styles.single_text}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.single_text1}
            shimmerColors={shimmerColors}
          />
        </View>
      </View>

      <View style={styles.button_view}>
        {Array(2)
          .fill(0)
          .map((_, index) => (
            <ShimmerPlaceholder
              key={index}
              style={styles.button}
              shimmerColors={shimmerColors}
            />
          ))}
      </View>
      <View style={{marginVertical: SizeConfig.height * 4}}>
        <ShimmerPlaceholder
          style={styles.single_text}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={[styles.single_text, {marginTop: SizeConfig.height * 1}]}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.single_text1}
          shimmerColors={shimmerColors}
        />
      </View>
      <View style={{marginTop: SizeConfig.height * 7}}>
        <ShimmerPlaceholder
          style={[
            styles.single_text1,
            {marginBottom: SizeConfig.height * 2, marginLeft: 0},
          ]}
          shimmerColors={shimmerColors}
        />
        <View style={styles.similler_view}>
          {Array(4)
            .fill(0)
            .map((_, index) => (
              <ShimmerPlaceholder
                key={index}
                style={styles.variantCards}
                shimmerColors={shimmerColors}
              />
            ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SizeConfig.width * 100,
    padding: SizeConfig.width * 5,
  },

  headerLogo: {
    height: SizeConfig.height * 16,
    width: '100%',
    alignSelf: 'center',
    marginBottom: SizeConfig.height * 3,
    borderRadius: SizeConfig.width * 5,
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SizeConfig.height * 2.5,

    alignItems: 'center',
  },
  category: {
    width: SizeConfig.width * 21,
    height: SizeConfig.height * 11,
    borderRadius: SizeConfig.width * 4,
  },
  popularCars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SizeConfig.height * 2,
    flexWrap: 'wrap',
  },
  popularCar: {
    alignItems: 'center',
    marginVertical: SizeConfig.height * 1.2,
    borderRadius: SizeConfig.width * 3.5,
    width: SizeConfig.width * 43,
    height: SizeConfig.height * 18,
  },

  single_servicec: {
    height: SizeConfig.height * 13,
    width: SizeConfig.width * 28,
    borderRadius: SizeConfig.width * 3.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button_view: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
  },
  button: {
    borderRadius: SizeConfig.width * 3.5,
    height: SizeConfig.height * 8,
    width: SizeConfig.width * 42,
  },
  single_text: {
    marginLeft: SizeConfig.width * 3.1,
    width: '80%',
    borderRadius: SizeConfig.width * 2.5,
    height: SizeConfig.height * 1.5,
  },
  single_text1: {
    marginLeft: SizeConfig.width * 3.1,
    width: '50%',
    borderRadius: SizeConfig.width * 2.5,
    height: SizeConfig.height * 1.5,
    marginTop: SizeConfig.height,
  },
  about_view: {
    height: SizeConfig.height * 0.5,
  },
  about_text: {
    height: SizeConfig.height * 1,
    width: '90%',
    marginHorizontal: SizeConfig.width * 5,
    marginTop: SizeConfig.width * 2,
  },

  similler_view: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  variantCards: {
    width: SizeConfig.width * 35,
    height: SizeConfig.height * 18,
    borderRadius: SizeConfig.width * 4,
    marginRight: SizeConfig.width * 4,
  },
});
