import {
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import React, {useCallback, useEffect, useState} from 'react';
import {
  AppBarComponent,
  Button,
} from '../../../globalComponents/GlobalComponents';
import {createStyles} from '../styles';
import {useTheme} from '../../../theme/ThemeContext';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import BookingModal from './BookingModal';
import {SizeConfig} from '../../../assets/size/size';
import {DiverBar} from '../../../globalComponents/dividerLine';
import {CheckIcon} from '../../../constants/icons';
import {BannerComponent} from './helper';
import {
  useGetItemDetailsQuery,
  useGetItemVariantsQuery,
} from '../../../redux/slice/detailsSlice';
import {
  useCreateWishlistMutation,
  useGetWishlistItemsQuery,
  useRemoveWishlistMutation,
  WishListItems,
} from '../../../redux/slice/wishlistSlice';
import {ErrorComponent} from '../../../globalComponents/errorComponent';
import {retrieveUserDetails} from '../../../utils/Utils';
import {useFocusEffect} from '@react-navigation/native';
import LoginBottomSheetModal from '../../auth/LoginModal/loginBottomSheet';
import {useUser} from '../../../hooks/authContext';
import FastImage from 'react-native-fast-image';
import {ServiceDetailsPlaceholder} from '../../../globalComponents/shimmerPlaceholder/serviceScreen';
import {
  useGetBannersQuery,
  useGetServiceBannersQuery,
} from '../../../redux/slice/homeSlice';
import {BannerData, ServiceBannerData} from '../../../redux/types/homeType';

interface ServiceDetailsProps {
  navigation: StackNavigationProp<RootStackParamList, 'ServiceDetails'>;
  route: any;
}

const ServiceDetails = (props: ServiceDetailsProps) => {
  const {navigation, route} = props;
  const [descriptionItems, setDescriptionItems] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedId, setSelectedId] = useState<number>(route.params.id);
  const {userId: profileId} = useUser();
  const [wishlisted, setIsWishlisted] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userLogin, setUserLogin] = useState(false);
  const [checkUser, setCheckUser] = useState(false);
  const [buttonclickType, setButtonclickType] = useState('');
  const [userId, setUserId] = useState(profileId);
  const [wishlistLoading, setwishlistLoading] = useState(false);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  // const images = route.params.images;
  const [images, setImages] = useState<string[]>([]);
  const [city, setCity] = useState<string>('bengaluru');

  const {
    data: serviceItemDetails,
    isLoading: isLoadingServiceItems,
    isError: serviceItemsError,
  } = useGetItemDetailsQuery(selectedId);

  const {
    data: variantsItemData,
    isLoading: isVariantsItemLoading,
    isError: isVariantsItemError,
    refetch: refetchData,
  } = useGetItemVariantsQuery(route.params.itemId);

  const {
    data: bannersData,
    isLoading: isBannerLoaded,
    isSuccess: isBannerFetched,
  } = useGetServiceBannersQuery();

  const logUserDetails = async () => {
    try {
      const userDetails = await retrieveUserDetails();

      if (userDetails != null) {
        setUserId(userDetails?.id);
        setCheckUser(false);
      } else {
        setCheckUser(true);
        setUserId('');
      }
    } catch (error) {
      console.log('Error retrieving user details', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      logUserDetails();
    }, []),
  );

  const {
    data: wishlistItems,
    refetch: refetchWishlist,
    error: wishlisterror,
  } = useGetWishlistItemsQuery(userId);
  const [createWishlist] = useCreateWishlistMutation();
  const [removeWishlist] = useRemoveWishlistMutation();

  useEffect(() => {
    if (wishlistItems && userId != '') {
      const isWishlisted = wishlistItems.data.some(
        (item: WishListItems) => item.item.id === selectedId,
      );
      setIsWishlisted(isWishlisted);
      setwishlistLoading(false);
    }
  }, [wishlistItems, selectedId]);

  const handlePress = async (id: string) => {
    setUserId(id);
    if (userId !== '') {
      setwishlistLoading(true);
      if (wishlisted) {
        const wishlistItem = wishlistItems?.data.find(
          (item: WishListItems) => item.item.id === selectedId,
        );
        if (wishlistItem) {
          await removeWishlist(wishlistItem.id);
          refetchWishlist();
          setwishlistLoading(false);
        }
      } else {
        await createWishlist({profile: userId!, item: String(selectedId)});
        refetchWishlist();
        setwishlistLoading(false);
      }
    } else {
      setCheckUser(true);
      setButtonclickType('wishlist');
    }
  };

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

  const handleLoginSuccess = async (newUserId: string) => {
    setUserId(newUserId);
    if (newUserId != '') {
      setUserLogin(true);
    }
  };

  useEffect(() => {
    if (userLogin) {
      refetchWishlist();
      refetchData();
    }
  }, [userId]);

  const handleBookNow = () => {
    if (userId != '') {
      setIsModalVisible(true);
    } else {
      setCheckUser(true);
      setButtonclickType('bookNow');
    }
  };

  useEffect(() => {
    if (serviceItemDetails) {
      const description = serviceItemDetails?.data[0].description;
      const parsedDescription = description
        .split('\n')
        .map(item => item.trim());
      setDescriptionItems(parsedDescription);
    }
  }, [serviceItemDetails]);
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

  const isExpanded = visibleCount === descriptionItems.length;

  const toggleItems = () => {
    setVisibleCount(isExpanded ? 3 : descriptionItems.length);
  };

  const handleBookMyself = () => {
    navigation.navigate('BookingMyself', {
      id: variantsItemData?.data[0].id,
      image: serviceItemDetails?.data[0].images[0],
      title: serviceItemDetails?.data[0].title,
      price: serviceItemDetails?.data[0].price,
      bookedFor: 'myself',
      itemList: route.params.itemList,
      channel: serviceItemDetails?.data[0].channel!,
    });
    setIsModalVisible(false);
  };

  const handleBookOthers = () => {
    navigation.navigate('BookingOthers', {
      id: variantsItemData?.data[0].id,
      image: serviceItemDetails?.data[0].images[0],
      title: serviceItemDetails?.data[0].title,
      price: serviceItemDetails?.data[0].price,
      bookedFor: 'others',
      itemList: route.params.itemList,
      channel: serviceItemDetails?.data[0].channel!,
    });

    setIsModalVisible(false);
  };

  const titleToRemove = serviceItemDetails?.data[0]?.title;

  const removeSimilerData =
    variantsItemData?.data?.filter(item => item.title !== titleToRemove) || [];

  const handleItemSelect = (id: number) => {
    setSelectedId(id);
    refetchWishlist();
  };

  useEffect(() => {
    console.log(buttonclickType);
    if (userLogin) {
      if (buttonclickType === 'wishlist') {
        handlePress(userId!);
      }
      if (buttonclickType === 'bookNow') {
        handleBookNow();
      }
    }
  }, [userLogin]);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />

      <SafeAreaView style={styles.mainContainer}>
        <>
          {loading ? (
            <ServiceDetailsPlaceholder />
          ) : isError ? (
            <ErrorComponent />
          ) : (
            <>
              <AppBarComponent
                StyleProp={styles.appBar}
                text={serviceItemDetails?.data[0].title!}
              />
              <ScrollView showsVerticalScrollIndicator={false}>
                <View>
                  <View style={styles.homeBannerCarsoleMainConatiner}>
                    <BannerComponent images={images} />
                  </View>

                  <View>
                    <View style={styles.headerContainer}>
                      <View style={styles.ACimageContainer}>
                        <FastImage
                          style={styles.ACimage}
                          source={{uri: serviceItemDetails?.data[0].images[0]}}
                          resizeMode={FastImage.resizeMode.contain}
                        />
                      </View>
                      <View style={styles.ACcontent}>
                        <Text style={styles.ACheader}>
                          {serviceItemDetails?.data[0].title}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.ACbtnContainer}>
                      <Button
                        text={wishlisted ? 'Wishlisted' : 'Wishlist'}
                        style={wishlisted ? styles.ACbutton2 : styles.ACbutton1}
                        textStyle={
                          wishlisted ? styles.ACbtnText2 : styles.ACbtnText1
                        }
                        onPress={() => {
                          handlePress(userId!);
                        }}
                        icon={
                          wishlistLoading ? (
                            <ActivityIndicator size="small" color={'#FFFFFF'} />
                          ) : wishlisted && !wishlistLoading ? (
                            <CheckIcon
                              color={theme.dark ? '#FFFFFF' : '#6060EF'}
                            />
                          ) : null
                        }
                      />
                      <Button
                        text="Book Now"
                        style={[styles.ACbutton1, {backgroundColor: '#6060EF'}]}
                        textStyle={[styles.ACbtnText1, {color: '#F2F2F2'}]}
                        onPress={handleBookNow}
                      />

                      <BookingModal
                        isVisible={isModalVisible}
                        text="This information is crucial for booking your service. Please
              provide accurate details to ensure a smooth process."
                        onPressMyself={handleBookMyself}
                        onPressOthers={handleBookOthers}
                        setIsVisible={setIsModalVisible}
                      />
                    </View>
                    <View style={styles.AClistContent}>
                      <Text style={styles.ACaboutText}>ABOUT</Text>
                      <View>
                        <FlatList
                          scrollEnabled={false}
                          data={descriptionItems.slice(0, visibleCount)}
                          renderItem={({item}) => {
                            return (
                              <View>
                                <Text style={styles.AClistItem}>{item}</Text>
                              </View>
                            );
                          }}
                        />
                        {descriptionItems.length > 3 && (
                          <Pressable onPress={toggleItems}>
                            <Text style={styles.readMore}>
                              {isExpanded ? 'Read Less' : 'Read More...'}
                            </Text>
                          </Pressable>
                        )}
                      </View>
                    </View>
                    <View style={{marginVertical: SizeConfig.width}}>
                      <DiverBar />
                    </View>
                    <View
                      style={{
                        marginVertical: SizeConfig.height * 1.5,
                      }}>
                      <Text style={styles.relatedText}>RELATED SERVICES</Text>
                      <View>
                        <FlatList
                          showsHorizontalScrollIndicator={false}
                          horizontal
                          data={removeSimilerData}
                          contentContainerStyle={{
                            paddingHorizontal: SizeConfig.width * 3,
                          }}
                          renderItem={({item}) => (
                            <View>
                              <Pressable
                                onPress={() => handleItemSelect(item.id)}>
                                <View
                                  key={item.id}
                                  style={styles.detailsListItem}>
                                  <View
                                    style={[
                                      styles.titleImageContainer,
                                      {
                                        paddingVertical:
                                          SizeConfig.height * 0.5,
                                      },
                                    ]}>
                                    <Text
                                      style={[
                                        styles.itemTitle,
                                        {
                                          flex: 1,
                                          fontSize: SizeConfig.fontSize * 3.2,
                                        },
                                      ]}
                                      numberOfLines={2}
                                      ellipsizeMode="tail">
                                      {item.title}
                                    </Text>

                                    <FastImage
                                      style={styles.detailsImage}
                                      source={{uri: item.images[0]}}
                                      resizeMode={FastImage.resizeMode.contain}
                                    />
                                  </View>
                                </View>
                              </Pressable>
                            </View>
                          )}
                          keyExtractor={item => JSON.stringify(item.id)}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </>
          )}
        </>
        {checkUser && (
          <LoginBottomSheetModal
            onHide={() => setCheckUser(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </SafeAreaView>
    </View>
  );
};

export default ServiceDetails;
