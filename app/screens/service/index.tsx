import {
  SafeAreaView,
  StatusBar,
  View,
  ScrollView,
  FlatList,
  Pressable,
  Text,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';
import {createStyles} from './styles';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {SizeConfig} from '../../assets/size/size';
import {DiverBar} from '../../globalComponents/dividerLine';
import {
  useGetItemListQuery,
  useGetServiceBannersQuery,
} from '../../redux/slice/homeSlice';
import {BannerComponent, ServiceComponent} from './components/helper';
import {useGetItemVariantsQuery} from '../../redux/slice/detailsSlice';
import {ErrorComponent} from '../../globalComponents/errorComponent';

import FastImage from 'react-native-fast-image';
import {ServicePlaceholder} from '../../globalComponents/shimmerPlaceholder/serviceScreen';
import {ServiceBannerData} from '../../redux/types/homeType';

interface Service {
  navigation: StackNavigationProp<RootStackParamList, 'Service'>;
  route: {params: {id: number}};
}

const Service = (props: Service) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [variantId, setVariantId] = useState(0);
  const [title, setTitle] = useState<string>('AC SERVICE AND REPAIR');
  const [images, setImages] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(0);
  const itemId = route.params.id;
  const {
    data: serviceItemListData,
    isLoading: isLoadingServiceItems,
    error: serviceItemsError,
  } = useGetItemListQuery(itemId);

  const {
    data: variantsItemData,
    isLoading: isVariantsItemLoading,
    isError: isVariantsItemError,
    refetch,
  } = useGetItemVariantsQuery(variantId);
  const {
    data: bannersData,
    isLoading: isBannerLoaded,
    isSuccess: isBannerFetched,
  } = useGetServiceBannersQuery();

  const handleSelect = (id: number, title: string) => {
    setSelectedId(id);
    setTitle(title);
    setVariantId(id);
    if (selectedId !== id) {
      refetch();
    }
  };

  useEffect(() => {
    if (isBannerFetched) {
      const imageBaseUrl = 'https://kalyanimotorsadmin.kalyanicrm.com/storage/';
      const images = bannersData?.map(
        (banner: ServiceBannerData) =>
          `${imageBaseUrl}${banner.service_banner}`,
      );
      setImages(images);
    }
  }, [bannersData, isBannerLoaded]);

  useEffect(() => {
    if (!isLoadingServiceItems && !isVariantsItemLoading) {
      setLoading(false);
    }
  }, [isLoadingServiceItems, isVariantsItemLoading]);

  useEffect(() => {
    if (serviceItemsError || isVariantsItemError) {
      setIsError(true);
    }
  }, [serviceItemsError, isVariantsItemError]);

  useEffect(() => {
    if (serviceItemListData?.data) {
      setVariantId(serviceItemListData.data[0].id);
      setSelectedId(serviceItemListData.data[0].id);
    }
  }, [serviceItemListData]);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="SERVICE"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
      />
      <SafeAreaView
        style={{
          backgroundColor: theme.colors.mainBackground,
          paddingBottom: SizeConfig.height * 5,
        }}>
        {loading ? (
          <ServicePlaceholder />
        ) : isError ? (
          <ErrorComponent />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.homeBannerCarsoleMainConatiner}>
              <BannerComponent images={images} />
            </View>

            <View>
              <FlatList
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                data={serviceItemListData?.data}
                contentContainerStyle={styles.container}
                renderItem={({item}) => (
                  <ServiceComponent
                    id={item.id}
                    title={item.title}
                    image={item.images[3]}
                    selectedId={selectedId}
                    onSelect={handleSelect}
                  />
                )}
                keyExtractor={item => JSON.stringify(item.id)}
              />
              <View>
                <DiverBar />
              </View>

              <Text
                style={[
                  styles.itemTitle,
                  {marginVertical: SizeConfig.height * 1.5},
                ]}>
                {title.toUpperCase()}
              </Text>
              <FlatList
                data={variantsItemData?.data}
                horizontal={false}
                scrollEnabled={false}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  marginBottom: SizeConfig.height * 2,
                }}
                renderItem={({item}) => (
                  <View>
                    <Pressable
                      onPress={() =>
                        navigation.navigate('ServiceDetails', {
                          id: item.id,
                          title: title,
                          itemId: variantId,
                          itemList: item.itemlist.id,
                        })
                      }>
                      <View style={styles.listItem}>
                        <View
                          style={[
                            styles.titleImageContainer,
                            {paddingVertical: SizeConfig.height * 0.5},
                          ]}>
                          <Text
                            style={[styles.itemTitle, {flex: 1}]}
                            numberOfLines={2}>
                            {item.title}
                          </Text>

                          <FastImage
                            style={styles.image}
                            source={{uri: item.images[0]}}
                            resizeMode={'contain'}
                          />
                        </View>
                      </View>
                    </Pressable>
                  </View>
                )}
                keyExtractor={(item, index) => index.toString()}
                columnWrapperStyle={styles.wrapperContainer}
              />
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
};

export default Service;
