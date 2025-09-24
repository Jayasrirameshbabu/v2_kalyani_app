import React, {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {
  Text,
  View,
  FlatList,
  ScrollView,
  StatusBar,
  BackHandler,
  RefreshControl,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SizeConfig} from '../../assets/size/size';
import OfferZoneModal from './component/offermodal';
import {
  BannerCarsoleComponent,
  CategoryComponent,
  FocusedCardsComponents,
  GridCardComponents,
  GridCardHeaderComponents,
  HeaderComponent,
  PrimaryCardsComponents,
  PromotionBanner,
  ReviewsCardComponent,
  SecondaryCardComponent,
} from './component/cardsComponents';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {useTheme} from '../../theme/ThemeContext';
import {createStyles} from './styles';
import {Colors} from '../../constants/Colors';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {DiverBar} from '../../globalComponents/dividerLine';
import CarListingShimmer from '../../globalComponents/shimmerPlaceholder/homePlaceholderLayout';
import {
  homeApiServices,
  invalidateAllTags,
  useGetBannersQuery,
  useGetCategoryQuery,
  useGetFeaturedItemsQuery,
  useGetItemListQuery,
  useGetProfileAnalyticsMutation,
  useGetPromtionDetailsQuery,
  useGetVideoReviewsQuery,
} from '../../redux/slice/homeSlice';
import {
  BannerData,
  homeCardsItems,
  HomeItem,
  VideoReviewsType,
} from '../../redux/types/homeType';
import {retrieveUserDetails} from '../../utils/Utils';
import {navigateToScreen} from '../../globalComponents/navigationComponent';
import {useUser} from '../../hooks/authContext';
import {useNetwork} from '../../hooks/networkProvider';
import {
  ErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../redux/store';

interface home {
  navigation: StackNavigationProp<RootStackParamList, 'Home'>;
}
const HomeScreen: FC<home> = ({navigation}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId: profileId} = useUser();
  const isFocused = useIsFocused();
  const {isConnected} = useNetwork();
  const [status, setStatus] = useState({
    loading: true,
    error: false,
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [city, setCity] = useState<string>('bengaluru');
  const [images, setImages] = useState<string[]>([]);
  const [userId, setUserId] = useState('');
  const [reviewData, setReviewData] = useState<VideoReviewsType[]>();
  const {
    data: primaryItems,
    isLoading: isLoadingPrimaryItems,
    isError: primaryItemsError,
    refetch: refechPrimaryItems,
  } = useGetFeaturedItemsQuery({title: 'New Launches'}, {refetchOnMount: true});
  const {
    data: bannersData,
    isLoading: isBannerLoaded,
    isSuccess: isBannerFetched,
    refetch: refechBannersData,
  } = useGetBannersQuery();
  const {
    data: categoryData,
    isSuccess: categoryDataSuccess,
    refetch: refechCategoryData,
  } = useGetCategoryQuery();
  const {data: promotionItem, refetch: refechPromotionItem} =
    useGetPromtionDetailsQuery(profileId!, {
      skip: !profileId,
    });
  const {
    data: secondaryItems,
    isLoading: isLoadingSecondaryItems,
    isError: secondaryItemsError,
    refetch: refechSecondaryItems,
  } = useGetFeaturedItemsQuery({title: 'Top picks'});
  const {
    data: focusedItems,
    isLoading: isLoadingFocusedItems,
    isError: focusedItemsError,
    refetch: refechFocusedItems,
  } = useGetFeaturedItemsQuery({title: 'Popular'});
  const {
    data: arenaItemListData,
    isLoading: isLoadingArenaItems,
    isError: arenaItemsError,
    refetch: refechArenaItemListData,
  } = useGetItemListQuery(1);
  const {
    data: nexaItemListData,
    isLoading: isLoadingNexaItems,
    isError: nexaItemsError,
    refetch: refechNexaItemListData,
  } = useGetItemListQuery(2);

  const {
    data: reviewVideoData,
    isSuccess: reviewVideoSuccess,
    refetch: refechReviewVideoData,
  } = useGetVideoReviewsQuery();
  const [profileAnalytics] = useGetProfileAnalyticsMutation();

  const singleListDataRender = useCallback(
    (data: homeCardsItems): HomeItem[] => {
      if (!data || !Array.isArray(data.data)) {
        return [];
      }
      return data.data.flat();
    },
    [],
  );

  const primaryItemsList = useMemo(
    () => singleListDataRender(primaryItems || {data: []}),
    [primaryItems, singleListDataRender],
  );
  const secondaryItemsList = useMemo(
    () => singleListDataRender(secondaryItems || {data: []}),
    [secondaryItems, singleListDataRender],
  );
  const focusedItemsList = useMemo(
    () => singleListDataRender(focusedItems || {data: []}),
    [focusedItems, singleListDataRender],
  );

  useEffect(() => {
    if (
      !isLoadingPrimaryItems &&
      !isLoadingFocusedItems &&
      !isLoadingSecondaryItems &&
      !isLoadingArenaItems &&
      !isLoadingNexaItems &&
      !isBannerLoaded
    ) {
      setStatus(prev => ({...prev, loading: false}));
    }

    if (
      primaryItemsError ||
      secondaryItemsError ||
      focusedItemsError ||
      arenaItemsError ||
      nexaItemsError
    ) {
      setStatus(prev => ({...prev, error: true}));
    }
  }, [
    isLoadingPrimaryItems,
    isLoadingFocusedItems,
    isLoadingSecondaryItems,
    isLoadingArenaItems,
    isLoadingNexaItems,
    isBannerLoaded,
    primaryItemsError,
    secondaryItemsError,
    focusedItemsError,
    arenaItemsError,
    nexaItemsError,
  ]);

  useEffect(() => {
    if (isBannerFetched) {
      const filteredData = bannersData?.filter(
        (banner: BannerData) => banner.city === city,
      );
      const imageBaseUrl = 'https://kalyanimotorsadmin.kalyanicrm.com/storage/';
      const images = filteredData?.map(
        (banner: BannerData) => `${imageBaseUrl}${banner.banner_img}`,
      );
      setImages(images);
    }
  }, [city, bannersData, isBannerLoaded]);
  useEffect(() => {
    if (
      !bannersData &&
      !categoryData // Check for the specific conditions of loading
    ) {
      setStatus(prev => ({...prev, loading: true}));
    }
  }, [bannersData, categoryData]);

  useEffect(() => {
    if (reviewVideoSuccess) {
      const filteredReviews = reviewVideoData?.data.filter(
        review => review.vehicle_review_link !== '',
      );
      setReviewData(filteredReviews);
    }
  }, [reviewVideoSuccess, reviewVideoData]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        return BackHandler.removeEventListener(
          'hardwareBackPress',
          onBackPress,
        );
      };
    }, []),
  );
  const logUserDetails = useCallback(async () => {
    try {
      const userDetails = await retrieveUserDetails();
      if (userDetails != null) {
        setUserId(userDetails?.id);
      }
    } catch (error) {
      console.log('Error retrieving user details', error);
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      logUserDetails();
    }, [logUserDetails, userId]),
  );
  const dispatch = useDispatch<AppDispatch>();
  console.log('Loading outside', status.loading);

  const refetchAllData = useCallback(() => {
    // dispatch(homeApiServices.util.resetApiState());
    // setStatus(prev => ({...prev, loading: true, error: false}));
    // invalidateAllTags(dispatch);
    // dispatch(
    //   homeApiServices.util.invalidateTags([
    //     'Banners',
    //     'MainCards',
    //     'GridCards',
    //     'Category',
    //     'ServiceBanner',
    //   ]),
    // );
    refechPrimaryItems();
    refechBannersData();
    refechCategoryData();
    refechPromotionItem();
    refechSecondaryItems();
    refechFocusedItems();
    refechArenaItemListData();
    refechNexaItemListData();
    refechReviewVideoData();
    setStatus(prev => ({...prev, error: false}));
  }, []);
  const handleRetry = useCallback(() => {
    console.log('Loading inside', status.loading);

    // setStatus(prev => ({...prev, loading: true, error: false}));
    dispatch(homeApiServices.util.resetApiState());
    refetchAllData();
    setStatus(prev => ({...prev, error: false}));
  }, [dispatch]);
  return (
    <View style={GlobalStyles.container}>
      {isFocused && (
        <StatusBar
          animated
          backgroundColor={theme.dark ? '#2E2E2E' : Colors.color_white}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
      )}
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.colors.mainBackground,
          paddingBottom: SizeConfig.height * 5,
        }}>
        {status.loading ? (
          <CarListingShimmer />
        ) : status.error ? (
          <ErrorComponent onPress={handleRetry} isLoading={status.loading} />
        ) : !isConnected ? (
          <NetworkErrorComponent />
        ) : (
          <ScrollView
            style={GlobalStyles.container}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            scrollEnabled={true}
            scrollEventThrottle={16}
            refreshControl={
              <RefreshControl
                refreshing={status.loading}
                onRefresh={handleRetry}
              />
            }>
            <View>
              <HeaderComponent
                onPress={() => setModalVisible(true)}
                searchOnClick={() => {
                  navigation.navigate('SearchScreen', {
                    category: categoryData!,
                    userId: userId,
                    nexaData: nexaItemListData?.data!,
                    arenaData: arenaItemListData?.data!,
                  });
                }}
              />
            </View>
            <View style={styles.overlay}>
              <View style={styles.homeBannerCarsoleMainConatiner}>
                <BannerCarsoleComponent images={images} />
              </View>
              {categoryDataSuccess && (
                <>
                  <CategoryComponent
                    navigation={navigation}
                    nexaData={nexaItemListData?.data}
                    arenaData={arenaItemListData?.data}
                    imageData={images}
                    data={categoryData!}
                  />
                  <DiverBar />
                </>
              )}

              <View style={{marginTop: SizeConfig.height}}>
                {profileId !== '' && promotionItem !== undefined ? (
                  <PromotionBanner
                    BannerList={promotionItem?.data!}
                    navigation={navigation}
                    imageData={images}
                  />
                ) : null}
              </View>
              <Text style={styles.cardsHeaderText}>Latest Launches</Text>
              <FlatList
                data={primaryItemsList}
                contentContainerStyle={styles.contentContainerStyle}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                renderItem={({item, index}) => (
                  <FocusedCardsComponents
                    item={item}
                    onPress={() => {
                      navigateToScreen(navigation, item, images);
                      profileAnalytics({
                        profile: profileId!,
                        type: 'Home channel',
                        instance: item.title,
                      });
                    }}
                  />
                )}
                keyExtractor={(item, index) => index.toString()}
              />
              <GridCardHeaderComponents
                headerText="NEXA"
                subHeaderText="CREATE . INSPIRE"
              />
              <View style={styles.subCardsMainConatiner}>
                <FlatList
                  data={nexaItemListData?.data}
                  horizontal={false}
                  scrollEnabled={false}
                  numColumns={3}
                  renderItem={({item}) => (
                    <GridCardComponents
                      item={item}
                      onPress={() => {
                        navigateToScreen(navigation, item, images);
                        profileAnalytics({
                          profile: profileId!,
                          type: 'Home channel',
                          instance: item.title,
                        });
                      }}
                    />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={styles.flatListContent}
                />
              </View>
              <GridCardHeaderComponents
                headerText="ARENA"
                subHeaderText="Find Your Match"
              />
              <View style={styles.subCardsMainConatiner}>
                <FlatList
                  data={arenaItemListData?.data}
                  horizontal={false}
                  scrollEnabled={false}
                  numColumns={3}
                  renderItem={({item}) => (
                    <GridCardComponents
                      item={item}
                      onPress={() => {
                        navigateToScreen(navigation, item, images);
                        profileAnalytics({
                          profile: profileId!,
                          type: 'Home channel',
                          instance: item.title,
                        });
                      }}
                    />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={styles.flatListContent}
                />
              </View>
              <DiverBar />
              <Text style={styles.cardsHeaderText}>Popular Cars</Text>
              <FlatList
                data={focusedItemsList}
                contentContainerStyle={styles.contentContainerStyle}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                renderItem={({item}) => (
                  <PrimaryCardsComponents
                    item={item}
                    onPress={() => {
                      navigateToScreen(navigation, item, images);
                      profileAnalytics({
                        profile: profileId!,
                        type: 'Home channel',
                        instance: item.title,
                      });
                    }}
                  />
                )}
                keyExtractor={(item, index) => index.toString()}
              />
              <DiverBar />
              {reviewVideoSuccess && (
                <>
                  <Text style={styles.cardsHeaderText}>Reviews</Text>
                  <FlatList
                    data={reviewData}
                    horizontal={true}
                    scrollEnabled={true}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item}) => (
                      <ReviewsCardComponent
                        item={item}
                        onclick={() => {
                          profileAnalytics({
                            profile: profileId!,
                            type: 'Home channel',
                            instance: item.title,
                          });
                        }}
                      />
                    )}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={{
                      paddingHorizontal: SizeConfig.width * 5,
                      gap: SizeConfig.width * 3,
                    }}
                  />
                </>
              )}

              <View
                style={{
                  paddingTop: SizeConfig.height * 2,
                }}>
                <DiverBar />
              </View>

              <Text style={styles.cardsHeaderText}>Recommended for You</Text>
              <FlatList
                data={secondaryItemsList}
                contentContainerStyle={{
                  alignItems: 'center',
                  paddingBottom: SizeConfig.height,
                  paddingRight: SizeConfig.width * 5,
                  paddingLeft: SizeConfig.width * 1,
                }}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                renderItem={({item}) => (
                  <SecondaryCardComponent
                    item={item}
                    onPress={() => {
                      navigateToScreen(navigation, item, images);
                      profileAnalytics({
                        profile: profileId!,
                        type: 'Home channel',
                        instance: item.title,
                      });
                    }}
                  />
                )}
                keyExtractor={(item, index) => index.toString()}
              />
            </View>
          </ScrollView>
        )}
        <OfferZoneModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          images={images}
        />
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;
