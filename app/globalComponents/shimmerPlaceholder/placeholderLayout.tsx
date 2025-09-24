import {View, Text, FlatList, Animated, ScrollView} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {SizeConfig} from '../../assets/size/size';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

import {
  ShimmerLinesLayout,
  ShimmerPlaceholderLayout,
  ShimmerPlaceholderOrders,
  ShimmerSavingCornerPlaceholderOrders,
} from './placeholderCards';
import {useTheme} from '../../theme/ThemeContext';
import {shimmerColorsDark, shimmerColorsLight} from './homePlaceholderLayout';

export const StaticScreenPlaceHolder = () => {
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(10).fill(0)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      renderItem={() => <ShimmerPlaceholderLayout />}
      contentContainerStyle={{paddingVertical: SizeConfig.height * 2}}
      scrollEnabled={false}
    />
  );
};

export const OrdersScreenPlaceHolder = () => {
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(5).fill(0)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      renderItem={() => <ShimmerPlaceholderOrders />}
      contentContainerStyle={{paddingVertical: SizeConfig.height * 2}}
      scrollEnabled={false}
    />
  );
};

export const StaticLinearPlaceHolder = () => {
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(5).fill(0)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      renderItem={() => <ShimmerLinesLayout />}
      contentContainerStyle={{paddingVertical: SizeConfig.height * 2}}
      scrollEnabled={false}
    />
  );
};

export const DetailScreenPlaceHolder = () => {
  const sectionRefs = useRef<any[]>([]);
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;

  useEffect(() => {
    const animations = sectionRefs.current
      .filter(ref => ref)
      .map(ref => ref.getAnimated());
    const shimmerAnimation = Animated.stagger(300, animations);
    Animated.loop(shimmerAnimation).start();
  }, []);
  return (
    <ScrollView
      style={{padding: SizeConfig.width * 4}}
      showsVerticalScrollIndicator={false}>
      <ShimmerPlaceholder
        ref={el => el && sectionRefs.current.push(el)}
        LinearGradient={LinearGradient}
        style={{
          height: SizeConfig.height * 30,
          marginBottom: SizeConfig.height * 2,
          borderRadius: SizeConfig.width * 4.5,
          width: '100%',
        }}
        shimmerColors={shimmerColors}
      />
      <ShimmerPlaceholder
        style={{
          width: '100%',
          height: SizeConfig.height * 2,
          marginBottom: SizeConfig.height * 1.5,
          borderRadius: SizeConfig.width * 2,
        }}
        shimmerColors={shimmerColors}
      />
      <ShimmerLinesLayout />
      <ShimmerLinesLayout />
      <ShimmerLinesLayout />
      <ShimmerLinesLayout />
      <ShimmerLinesLayout />
    </ScrollView>
  );
};

export const CardsScreenPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(10).fill(0)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      scrollEnabled={false}
      numColumns={2}
      renderItem={({item, index}) => (
        <ShimmerPlaceholder
          style={{
            height: SizeConfig.height * 18,
            borderRadius: SizeConfig.width * 2.5,
            marginVertical: SizeConfig.width * 1.5,
            flex: 1,
          }}
          shimmerColors={shimmerColors}
          LinearGradient={LinearGradient}
        />
      )}
      contentContainerStyle={{
        paddingVertical: SizeConfig.height * 2,
      }}
      columnWrapperStyle={{
        justifyContent: 'space-between',
        marginHorizontal: SizeConfig.width * 2,
        gap: SizeConfig.width * 2.5,
      }}
    />
  );
};

export const BuyUsedCardPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(10)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      scrollEnabled={false}
      numColumns={2}
      renderItem={({item, index}) => (
        <ShimmerPlaceholder
          style={{
            width: '48%',
            height: SizeConfig.height * 14,
            borderRadius: SizeConfig.width * 3,
            backgroundColor: '#ebebeb',
            marginVertical: SizeConfig.width * 2,
          }}
          shimmerColors={
            theme.dark ? ['#1A1A2E', '#16213E', '#0F3460'] : shimmerColorsLight
          }
          LinearGradient={LinearGradient}
        />
      )}
      contentContainerStyle={{
        paddingVertical: SizeConfig.height * 2,
      }}
      columnWrapperStyle={{
        justifyContent: 'space-between',
        marginHorizontal: SizeConfig.width * 2,
        gap: SizeConfig.width * 3,
      }}
    />
  );
};
export const BuyUsedCardModalPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(4)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      scrollEnabled={false}
      renderItem={({item, index}) => (
        <ShimmerPlaceholder
          style={{
            width: '100%',
            height: SizeConfig.height * 6.5,
            borderRadius: SizeConfig.width * 2,
            marginVertical: SizeConfig.width * 1.5,
          }}
          shimmerColors={
            theme.dark ? ['#1A1A2E', '#16213E', '#0F3460'] : shimmerColorsLight
          }
          LinearGradient={LinearGradient}
        />
      )}
      contentContainerStyle={{
        paddingVertical: SizeConfig.height * 2,
      }}
    />
  );
};

export const SellUsedCardModalPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(4)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      scrollEnabled={false}
      numColumns={2}
      renderItem={({item, index}) => (
        <ShimmerPlaceholder
          style={{
            width: '48%',
            height: SizeConfig.height * 6.5,
            borderRadius: SizeConfig.width * 2,
            marginVertical: SizeConfig.width * 1,
          }}
          shimmerColors={
            theme.dark ? ['#1A1A2E', '#16213E', '#0F3460'] : shimmerColorsLight
          }
          LinearGradient={LinearGradient}
        />
      )}
      columnWrapperStyle={{gap: SizeConfig.width * 2}}
    />
  );
};
export const VariantScreenPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={Array(10).fill(0)}
      keyExtractor={(_, index) => `shimmer-${index}`}
      scrollEnabled={false}
      renderItem={({item, index}) => (
        <ShimmerPlaceholder
          style={{
            height: SizeConfig.height * 12,
            borderRadius: SizeConfig.width * 2.5,
            marginVertical: SizeConfig.width * 1.5,
            flex: 1,
            width: '100%',
          }}
          shimmerColors={shimmerColors}
          LinearGradient={LinearGradient}
        />
      )}
      contentContainerStyle={{
        paddingVertical: SizeConfig.height * 2,
        paddingHorizontal: SizeConfig.width * 5,
      }}
    />
  );
};

export const RewardPointsPlaceHolder = () => {
  return (
    <ShimmerPlaceholder
      style={{
        width: '100%',
        marginTop: SizeConfig.width * 5.5,
        borderRadius: SizeConfig.width * 4.4,
        height: SizeConfig.height * 13,
      }}
      shimmerColors={['#D2C0F4', '#A7C8FA', '#D2C0F4']}
      LinearGradient={LinearGradient}
    />
  );
};

export const SavingsCornerScreenPlaceHolder = () => {
  const {theme} = useTheme();
  const shimmerColors = theme.dark ? shimmerColorsDark : shimmerColorsLight;

  return (
    <View style={{flex: 1, padding: SizeConfig.width * 3}}>
      <View style={{flexDirection: 'row', gap: SizeConfig.width * 3}}>
        <ShimmerPlaceholder
          style={{
            height: SizeConfig.height * 3.4,
            marginBottom: SizeConfig.height,
            borderRadius: SizeConfig.width * 2,
            flex: 1,
          }}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceholder
          style={{
            height: SizeConfig.height * 3.4,
            marginBottom: SizeConfig.height,
            borderRadius: SizeConfig.width * 2,
            flex: 1,
          }}
          shimmerColors={shimmerColors}
        />
      </View>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={Array(5).fill(0)}
        keyExtractor={(_, index) => `shimmer-${index}`}
        renderItem={() => <ShimmerSavingCornerPlaceholderOrders />}
        contentContainerStyle={{paddingVertical: SizeConfig.height}}
        scrollEnabled={false}
      />
    </View>
  );
};
