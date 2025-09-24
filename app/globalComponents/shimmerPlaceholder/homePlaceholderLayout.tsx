import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, ScrollView, Animated} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
export const shimmerColorsLight = ['#f2f2f2', '#e0e0e0', '#f2f2f2'];
export const shimmerColorsDark = ['#3b3b3b', '#4a4a4a', '#3b3b3b'];

const CarListingShimmer: React.FC = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.mainBackground},
      ]}>
     <View style={{flexDirection: 'row', gap: SizeConfig.width * 3}}>
        <ShimmerPlaceholder
          style={styles.headerLogo}
          shimmerColors={shimmerColors}
        /> 
        <ShimmerPlaceholder
          style={styles.headerLogo}
          shimmerColors={shimmerColors}
        />
      </View>
      <ShimmerPlaceholder
        style={styles.searchBar}
        shimmerColors={shimmerColors}
      />
      <View style={styles.categories}>
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <ShimmerPlaceholder
              key={index}
              style={styles.category}
              shimmerColors={shimmerColors}
            />
          ))}
      </View>
      <View style={styles.carListings}>
        <ShimmerPlaceholder
          style={styles.carItem}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.carItem}
          shimmerColors={shimmerColors}
        />
      </View>
      <View style={styles.grid}>
        {Array(9)
          .fill('')
          .map((_, index) => (
            <ShimmerPlaceholder
              key={index}
              shimmerColors={shimmerColors}
              style={styles.popularCar}
            />
          ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SizeConfig.width * 3.5,
  },
  headerLogo: {
    height: SizeConfig.height * 3.4,
    marginBottom: SizeConfig.height * 2,
    borderRadius: SizeConfig.width * 2,
    flex: 1,
  },
  searchBar: {
    height: SizeConfig.height * 18,
    marginBottom: SizeConfig.height * 2,
    width: '100%',
    borderRadius: SizeConfig.width * 2.5,
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SizeConfig.height * 2,
  },
  category: {
    width: SizeConfig.width * 14,
    height: SizeConfig.width * 14,
    borderRadius: SizeConfig.width * 14,
  },

  popularCar: {
    height: SizeConfig.height * 15,
    borderRadius: SizeConfig.width * 2.5,
    width: '32%',
    marginBottom: SizeConfig.height,
  },
  carListings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SizeConfig.width * 3,
  },
  carItem: {
    height: SizeConfig.height * 16,
    borderRadius: SizeConfig.width * 2.5,
    marginBottom: SizeConfig.height * 2,
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SizeConfig.height * 2,
  },
});

export default CarListingShimmer;
