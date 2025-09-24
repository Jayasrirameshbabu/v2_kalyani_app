import React, {useState} from 'react';
import {View, Text, Pressable, TouchableOpacity} from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import FastImage from 'react-native-fast-image';
import {createStyles} from '../styles';
import {useTheme} from '../../../theme/ThemeContext';
import {CategoryCardTypes} from '../types';
import {SizeConfig} from '../../../assets/size/size';

export const BannerComponent = ({images}: {images: any[]}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.homeBannerCarsole}>
      <SwiperFlatList
        autoplay
        autoplayDelay={3}
        autoplayLoop
        data={images}
        autoplayLoopKeepAnimation={true}
        renderItem={({index, item}) => (
          <View style={styles.homeBannerCarsole}>
            <FastImage
              style={styles.homeBannerImage}
              source={{uri: item}}
              resizeMode={FastImage.resizeMode.stretch}
            />
          </View>
        )}
      />
    </View>
  );
};

export const ServiceComponent = (props: CategoryCardTypes) => {
  const {id, title, image, selectedId, onSelect} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={() => {
        onSelect(id!, title);
        console.log('-----------------------------------');
      }}
      style={styles.ServicelistItem}>
      <View
        style={{
          ...styles.imageContainer,
          borderColor: selectedId === id ? '#C9C9EA' : '#EEEEEE',
          borderWidth: selectedId === id ? SizeConfig.width * 0.7 : 0,
        }}>
        <FastImage
          style={styles.serviceImage}
          source={{uri: image}}
          resizeMode="contain"
        />
      </View>
      <View style={styles.textContainer}>
        <Text numberOfLines={2} style={styles.text}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
};
