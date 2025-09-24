import React, {FC, useEffect, useState} from 'react';

import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../style';
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';

import {getFrequentlySearchedItems} from './frequently_searched';
import {Icon} from 'react-native-basic-elements';
import LottieView from 'lottie-react-native';
import {SearchItems} from '../../../redux/types/searchType';
import {
  BannerData,
  CategoryItem,
  CategoryItemResponse,
} from '../../../redux/types/homeType';
import FastImage from 'react-native-fast-image';
import {BaseUrl} from '../../../redux/api';

type Props = {
  TypeCategoryList: CategoryItemResponse;
  navigation: any;
  images: BannerData;
  nexaData: any;
  arenaData: any;
};
interface GridCardProps {
  onPress: () => void;
  item: SearchItems;
}

interface storedItem {
  onItemPress: (item: string) => void;
}

export const CategoryComponentSearch: FC<Props> = ({
  TypeCategoryList,
  navigation,
  nexaData,
  arenaData,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [sortedData, setSortedData] = useState<CategoryItem[]>([]);

  useEffect(() => {
    if (TypeCategoryList && TypeCategoryList.data) {
      const sorted = [...TypeCategoryList.data].sort(
        (a, b) => a.position - b.position,
      );
      const updatedSorted = sorted.map(item => ({
        ...item,
        image: `${BaseUrl}${item.image}`,
      }));
      setSortedData(updatedSorted);
    }
  }, [TypeCategoryList]);

  return (
    <FlatList
      data={sortedData}
      contentContainerStyle={{
        paddingHorizontal: SizeConfig.width * 4.5,
        paddingVertical: SizeConfig.height * 1,
      }}
      showsHorizontalScrollIndicator={false}
      horizontal={true}
      renderItem={({item, index}) => (
        <Pressable
          style={styles.typeCategoryContainer}
          onPress={() => {
            if (item.title === 'Arena') {
              navigation.navigate('CategorList', {
                data: arenaData,
                type: 'ARENA',
              });
            } else if (item.title === 'Nexa') {
              navigation.navigate('CategorList', {
                type: 'NEXA',
                data: nexaData,
              });
            } else if (item.title === 'Used Cars') {
              navigation.navigate('BuySellCars');
            } else if (item.title === 'Service') {
              navigation.navigate('Service', {id: item.id});
            } else if (item.title === 'Insurance') {
              navigation.navigate('InsuranceRegistation');
            }
          }}>
          <View style={styles.typeCategoryCircle}>
            <FastImage
              style={
                item.title === 'Nexa'
                  ? styles.smallCategoryImage
                  : item.title === 'Arena'
                  ? styles.smallCategoryImage
                  : styles.categoryImage
              }
              source={{uri: item.image}}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.typeSubText}>{item.title}</Text>
        </Pressable>
      )}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};

export const GridCategoryCardComponents: FC<GridCardProps> = ({
  onPress,
  item,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  return (
    <Pressable style={styles.subCardsContainer} onPress={onPress}>
      <FastImage
        style={styles.subCardsImage}
        source={{uri: item.images![0]}}
        resizeMode="contain"
      />
      <Text style={styles.subCardHeader} numberOfLines={3} ellipsizeMode="tail">
        {item.subtitle.toUpperCase()}
      </Text>
    </Pressable>
  );
};

export const FrequentlySearched: FC<storedItem> = ({onItemPress}) => {
  const [items, setItems] = useState<string[]>([]);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    const fetchItems = async () => {
      const frequentlySearchedItems = await getFrequentlySearchedItems();
      setItems(frequentlySearchedItems);
    };

    fetchItems();
  }, []);
  if (items.length === 0) {
    return null;
  }

  return (
    <View style={{paddingHorizontal: SizeConfig.width * 4.5}}>
      <View style={styles.bodyConatiner}>
        <Text
          style={[
            styles.inputFiledText,
            {
              paddingRight: SizeConfig.width * 1.5,
              fontSize: SizeConfig.width * 3.6,
            },
          ]}>
          FREQUENTLY SEARCHED
        </Text>
        <Icon
          name="trending-up"
          type="Feather"
          color={'red'}
          size={SizeConfig.height * 2.8}
        />
      </View>
      <View style={styles.chipContainer}>
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.chipCard}
            onPress={() => onItemPress(item)}>
            <Text style={styles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export const renderEmptyComponent = (styles: any) => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <LottieView
        source={require('../../../assets/images/lottie_files/emptyserch.json')}
        autoPlay
        loop
        style={styles.voiceReorder}
      />
      <Text style={styles.noResultsText}>Oops !</Text>
      <Text style={styles.noResultsSubText}>No results found</Text>
    </View>
  );
};
