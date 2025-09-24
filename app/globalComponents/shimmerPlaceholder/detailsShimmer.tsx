import React from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {shimmerColorsDark, shimmerColorsLight} from './homePlaceholderLayout';
import {Theme} from 'react-native-basic-elements';

const DetailsSkeleton = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <ScrollView style={[styles.container]} showsVerticalScrollIndicator={false}>
      <View style={styles.headerContainer}>
        <ShimmerPlaceholder
          style={styles.headerBackIcon}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.headerTitle}
          shimmerColors={shimmerColors}
        />
      </View>

      <ShimmerPlaceholder style={styles.image} shimmerColors={shimmerColors} />
      <ShimmerPlaceholder style={styles.title} shimmerColors={shimmerColors} />
      <ShimmerPlaceholder
        style={styles.subtitle}
        shimmerColors={shimmerColors}
      />

      <View style={styles.priceContainer}>
        <ShimmerPlaceholder
          style={styles.price}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.button}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.button}
          shimmerColors={shimmerColors}
        />
      </View>

      <ShimmerPlaceholder
        style={styles.aboutTitle}
        shimmerColors={shimmerColors}
      />
      <ShimmerPlaceholder
        style={styles.aboutText}
        shimmerColors={shimmerColors}
      />

      <ShimmerPlaceholder style={styles.video} shimmerColors={shimmerColors} />

      <ShimmerPlaceholder
        style={styles.specificationsTitle}
        shimmerColors={shimmerColors}
      />
      <View
        style={{
          flexDirection: 'row',
          gap: SizeConfig.width * 2,
          paddingVertical: SizeConfig.height,
        }}>
        <ShimmerPlaceholder
          style={styles.specifications}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.specifications}
          shimmerColors={shimmerColors}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          gap: SizeConfig.width * 2,
          paddingBottom: SizeConfig.height,
        }}>
        <ShimmerPlaceholder
          style={styles.specifications}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.specifications}
          shimmerColors={shimmerColors}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeConfig.width * 4,
    paddingTop: SizeConfig.height * 2,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SizeConfig.height * 2,
  },
  headerBackIcon: {
    width: SizeConfig.width * 10,
    height: SizeConfig.height * 4,
    borderRadius: SizeConfig.width * 6,
    marginRight: SizeConfig.width * 2,
  },
  headerTitle: {
    width: SizeConfig.width * 70,
    height: SizeConfig.height * 4,
    borderRadius: SizeConfig.width * 2,
  },
  image: {
    width: '100%',
    height: SizeConfig.height * 20,
    borderRadius: SizeConfig.width * 4,
    marginBottom: SizeConfig.height * 2,
  },
  title: {
    width: '60%',
    height: SizeConfig.height * 3,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height,
  },
  subtitle: {
    width: '40%',
    height: SizeConfig.height * 2,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height * 2,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SizeConfig.height * 2,
  },
  price: {
    width: '30%',
    height: SizeConfig.height * 4,
    borderRadius: 4,
  },
  button: {
    width: '30%',
    height: SizeConfig.height * 4,
    borderRadius: 20,
  },
  aboutTitle: {
    width: '50%',
    height: SizeConfig.height * 3,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height,
  },
  aboutText: {
    width: '100%',
    height: SizeConfig.height * 8,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height * 2,
  },
  video: {
    width: '100%',
    height: SizeConfig.height * 20,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height * 2,
  },
  brochureButton: {
    width: '50%',
    height: SizeConfig.height * 4,
    borderRadius: SizeConfig.width * 4,
    marginBottom: SizeConfig.height * 2,
  },
  specificationsTitle: {
    width: '50%',
    height: SizeConfig.height * 3,
    borderRadius: SizeConfig.width * 2,
    marginBottom: SizeConfig.height,
  },
  specifications: {
    flex: 1,
    height: SizeConfig.height * 10,
    borderRadius: SizeConfig.width * 2,
  },
});

export default DetailsSkeleton;
