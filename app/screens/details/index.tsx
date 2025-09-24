import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Pressable,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

import SwiperConatiner from './component/swiper';
import TruncatedTextComponent from './component/truncated_text';
import SpecificationsCard from './component/specification_card';
import Animated, {FadeInLeft} from 'react-native-reanimated';
import {createStyles} from './style';
import {SizeConfig} from '../../assets/size/size';
import {
  Button,
  formatPrice,
  AppBarComponent,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {Icon} from 'react-native-basic-elements';
import {Colors} from '../../constants/Colors';
import FetchSelectCityModalComponent, {
  selectCityProp,
} from './component/modal/select_city_modal';
import ThankYouModuleComponent from '../../globalComponents/modal/thank_you_module';
import BookingModal from '../service/components/BookingModal';
import {DiverBar} from '../../globalComponents/dividerLine';
import LoginBottomSheetModal from '../auth/LoginModal/loginBottomSheet';
import {ArrowDownIcon, CalculatorIcon, ChatIcon} from '../../constants/icons';
import {
  useCreateEnquiryMutation,
  useGetColoredItemsQuery,
  useGetItemDetailsQuery,
  useGetItemVariantsQuery,
} from '../../redux/slice/detailsSlice';
import {
  ErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {
  useCreateWishlistMutation,
  useGetWishlistItemsQuery,
  useRemoveWishlistMutation,
  wishlistItem,
  WishListItems,
} from '../../redux/slice/wishlistSlice';
import VariantModalSheet from './component/variants_modal';
import {ColorCarCardItem, VideoPlayerComponent} from './component/helper';
import {useUser} from '../../hooks/authContext';
import {ItemDetails} from '../../redux/types/detailsType';
import FetchLocationModalComponent, {
  Getlocation,
} from './component/modal/location_fetch_modal';
import DetailsSkeleton from '../../globalComponents/shimmerPlaceholder/detailsShimmer';
import PdfViewer from './component/modal/pdf_viewer';
import {useNetwork} from '../../hooks/networkProvider';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'DetailScreen'>;
  route: any;
}

const DetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {isConnected} = useNetwork();
  const {userId, userName, userNumber} = useUser();
  const id = route.params.id ?? '';
  const title = route.params.title ?? '';
  const [selectedId, setSelectedId] = useState<number>(Number(id));
  const [variantId, setVariantId] = useState(route.params.varaiantId);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [checkUser, setCheckUser] = useState(false);
  const [isFetchLocation, setisFetchLocation] = useState(false);
  const [isCitySelected, setIsCitySelected] = useState(false);
  const [thankyoumodal, setThankyoumodal] = useState(false);
  const [isBookingModal, setIsBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [iserror, setIsError] = useState(false);
  const [itemTitle, setitemTitle] = useState(title);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [userLogin, setuserLogin] = useState(false);
  const flatListRef = useRef<FlatList<ItemDetails>>(null);
  const [buttonclickType, setButtonclickType] = useState('');
  const {data, isLoading, error, isSuccess, refetch} =
    useGetItemDetailsQuery(selectedId);
  const [selectedItemData, setSelectedItemData] = useState(data);
  const [location, setLocation] = useState<Getlocation>();
  const [scrollY, setScrollY] = useState(0);
  const {
    data: coloredItemData,
    isError: isColoredItemError,
    isLoading: iscoloredItemLoading,
  } = useGetColoredItemsQuery({title: itemTitle});
  const {
    data: variantsItemData,
    isLoading: isVariantsItemLoading,
    isError: isVariantsItemError,
    error: variantError,
  } = useGetItemVariantsQuery(variantId);
  const {
    data: wishlistItems,
    refetch: refetchWishlist,
    error: wishlisterror,
  } = useGetWishlistItemsQuery(userId);
  const [createWishlist, {data: createdata, error: cretewish}] =
    useCreateWishlistMutation();
  const [removeWishlist, {data: removedata, error: removewish}] =
    useRemoveWishlistMutation();
  const [createEnquiry, {data: createData}] = useCreateEnquiryMutation();

  useEffect(() => {
    refetchWishlist();
  }, [userId]);
  console.log(selectedId);

  console.log(createdata, 'createdata');
  console.log(removedata, 'removedata');
  console.log(wishlistItems, 'wishlistItems');

  useEffect(() => {
    if (wishlistItems && userId != '') {
      const isWishlisted = wishlistItems.data.some(
        (item: WishListItems) => item.item.id === selectedId,
      );
      setWishlist(isWishlisted);
    }
  }, [wishlistItems, selectedId]);

  const handlePress = async (id: string) => {
    if (userId != '') {
      setWishlist(!wishlist);
      if (wishlist) {
        const wishlistItem = wishlistItems?.data.find(
          (item: WishListItems) => item.item.id === selectedId,
        );
        if (wishlistItem) {
          await removeWishlist(wishlistItem.id);
          refetchWishlist();
        }
      } else {
        await createWishlist({profile: userId!, item: String(selectedId)});
        refetchWishlist();
      }
    } else {
      setCheckUser(true);
      setButtonclickType('wishlist');
    }
  };

  useEffect(() => {
    if (!isLoading) {
      setLoading(false);
      setSelectedItemData(data);
    }
  }, [isLoading, data]);

  useEffect(() => {
    if (isVariantsItemError || error || isColoredItemError) {
      setIsError(true);
    }
  }, [isVariantsItemError, error, isColoredItemError]);

  useEffect(() => {
    if (
      flatListRef.current &&
      iscoloredItemLoading === false &&
      coloredItemData?.data
    ) {
      const index = coloredItemData.data.findIndex(
        item => item.id === selectedId,
      );
      if (index >= 0) {
        flatListRef.current.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.5,
        });
      }
    }
  }, [title, coloredItemData]);

  const handleCardClick = (id: number, title: string, variantId: number) => {
    setSelectedId(id);
    setVariantId(variantId);
    setitemTitle(title);
    refetch();
  };

  const bookNowHandle = (id: string) => {
    if (userId != '') {
      setIsBookingModal(true);
    } else {
      setCheckUser(true);
      setButtonclickType('bookNow');
    }
  };

  const handleLoginSuccess = async (newUserId: string) => {
    console.log(newUserId);
    if (newUserId != '') {
      setuserLogin(true);
    }
  };

  useEffect(() => {
    console.log(buttonclickType);
    if (userLogin) {
      if (buttonclickType === 'wishlist') {
        handlePress(userId!);
      }
      if (buttonclickType === 'bookNow') {
        bookNowHandle(userId!);
      }
    }
  }, [userLogin]);

  console.log(userId, 'userId');

  const handleImagePress = (id: number) => {
    setSelectedId(id);
  };

  const handleBookMyself = () => {
    navigation.navigate('CarBookingMyself', {
      data: selectedItemData?.data[0]!,
      bookedFor: 'Myself',
    });
    setIsBookingModal(false);
  };
  const handleBookOthers = () => {
    navigation.navigate('CarBookingOthers', {
      data: selectedItemData?.data[0]!,
      bookedFor: 'Others',
    });
    setIsBookingModal(false);
  };

  const renderItem = ({item}: {item: ItemDetails}) => {
    return (
      <ColorCarCardItem
        item={item}
        selectedId={selectedId}
        onPress={() => handleImagePress(item.id)}
        styles={styles}
        theme={theme}
      />
    );
  };

  const handleLocation = (Geolocation: Getlocation) => {
    const {lat, long} = Geolocation;
    setIsCitySelected(true);
    setisFetchLocation(false);
    setLocation(Geolocation);
  };

  const handleCityPress = async (selectCity: selectCityProp) => {
    const {city} = selectCity;
    await createEnquiry({
      profile: Number(userId),
      lat: location?.lat!,
      long: location?.long!,
      item_description: String(selectedId),
      region: city!,
      type_of_enq: 'Booking enquiry',
      profile_address: '',
      name: userName!,
      email: '',
      mobile: String(userNumber),
    });
    setIsCitySelected(false);
    setThankyoumodal(true);
  };
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollY(event.nativeEvent.contentOffset.y);
  };
  console.log(
    selectedItemData?.data[0].itemlist,
    'selectedItemData?.data[0].itemlist',
  );

  return (
    <>
      <SafeAreaView style={GlobalStyles.container}>
        <StatusBar
          backgroundColor={theme.colors.background}
          animated
          barStyle={theme.dark ? 'light-content' : 'dark-content'}></StatusBar>
        {loading ? (
          <DetailsSkeleton />
        ) : iserror ? (
          <ErrorComponent />
        ) : !isConnected ? (
          <NetworkErrorComponent />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            stickyHeaderIndices={[0]}
            onScroll={handleScroll}>
            <AppBarComponent
              text={`${selectedItemData?.data[0].title}`}
              StyleProp={{
                paddingBottom: SizeConfig.height * 3,
                paddingTop: SizeConfig.height * 3,
              }}
              textStyle={{fontSize: SizeConfig.fontSize * 3.9}}
              number={1}
            />

            <Animated.View
              entering={FadeInLeft.duration(300).delay(100)}
              style={{
                backgroundColor: theme.colors.secondaryBackground01,
              }}>
              <SwiperConatiner
                images={selectedItemData?.data[0].images!}
                name={id}
              />
            </Animated.View>
            <Animated.View
              entering={FadeInLeft.duration(300).delay(100)}
              style={{
                width: SizeConfig.width * 100,
                backgroundColor: theme.colors.secondaryBackground01,
              }}>
              <View
                style={{
                  paddingHorizontal: SizeConfig.width * 6,
                }}>
                <Text
                  style={[styles.header, {textAlign: 'left'}]}
                  numberOfLines={5}
                  ellipsizeMode="tail">
                  {selectedItemData?.data[0].title}
                </Text>
                <Text
                  style={[
                    styles.subheader,
                    {
                      textAlign: 'left',
                      fontSize: SizeConfig.fontSize * 3.6,
                      paddingHorizontal: SizeConfig.width,
                    },
                  ]}>
                  {selectedItemData?.data[0].color}
                </Text>
              </View>
              <View style={{marginVertical: SizeConfig.height}}>
                <DiverBar />
              </View>
              <Text style={styles.bodyHeader}>VARIANTS</Text>
              <Pressable
                style={styles.variationConatiner}
                onPress={() => {
                  setIsModalVisible(true);
                }}>
                <Text
                  style={styles.variationText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {selectedItemData?.data[0].title}
                </Text>
                <ArrowDownIcon
                  color={theme.colors.text}
                  size={SizeConfig.width * 5.5}
                />
              </Pressable>
              <View style={{marginVertical: SizeConfig.height}}>
                <DiverBar />
              </View>
              <FlatList
                ref={flatListRef}
                data={coloredItemData?.data}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                scrollEnabled={true}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: SizeConfig.width * 5,
                  paddingVertical: SizeConfig.height * 0.4,
                }}
                getItemLayout={(data, index) => ({
                  length: SizeConfig.width * 30,
                  offset: SizeConfig.width * 30 * index,
                  index,
                })}
                onScrollToIndexFailed={info => {
                  const {index} = info;
                  flatListRef.current?.scrollToOffset({
                    offset: SizeConfig.width * 30 * index,
                    animated: true,
                  });
                }}
              />

              <View style={{marginVertical: SizeConfig.height}}>
                <DiverBar />
              </View>
              <View style={styles.priceContainer}>
                <View>
                  <Text style={styles.PriceText}>
                    {formatPrice(selectedItemData?.data[0].ex_price)}
                  </Text>
                  <Text style={styles.PriceSubText}>Ex-Showroom Price</Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Pressable
                    style={styles.calculaterConatiner}
                    onPress={() => {
                      setisFetchLocation(true);
                    }}>
                    <ChatIcon color="#2C2C7F" size={SizeConfig.width * 5} />
                    <Text style={styles.calculaterText}>Enquire</Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.calculaterConatiner,
                      {marginLeft: SizeConfig.width * 4},
                    ]}
                    onPress={() => {
                      navigation.navigate('EmiCalculatorScreen', {
                        onRoadPrice: selectedItemData?.data[0].price,
                      });
                    }}>
                    <CalculatorIcon
                      color="#2C2C7F"
                      size={SizeConfig.width * 5}
                    />
                    <Text style={styles.calculaterText}>EMI</Text>
                  </Pressable>
                </View>
              </View>
              <View style={styles.buttonConatiner}>
                <Pressable
                  style={[
                    styles.buttonFlexBorderConatiner,
                    {backgroundColor: '#313180'},
                  ]}
                  onPress={() => {
                    handlePress(userId!);
                  }}>
                  <Icon
                    name={wishlist ? 'heart' : 'hearto'}
                    type="AntDesign"
                    color={'#d4c4ff'}
                    size={SizeConfig.width * 4.8}
                  />
                  <Text
                    style={[
                      styles.buttonTextStyle,
                      {
                        color: '#FFFFFF',
                        paddingLeft: SizeConfig.width * 3,
                      },
                    ]}>
                    {wishlist ? 'Wishlisted' : 'Wishlist'}
                  </Text>
                </Pressable>

                <View style={{marginHorizontal: SizeConfig.width * 1.5}}></View>
                <Button
                  textStyle={
                    (styles.buttonTextStyle,
                    {
                      color: Colors.color_white,
                      fontFamily: 'Outfit-Medium',
                      fontWeight: '500',
                    })
                  }
                  style={styles.buttonFlexConatiner}
                  text="Book Now"
                  onPress={() => {
                    bookNowHandle(userId!);
                  }}
                />
              </View>
              <View style={{marginBottom: SizeConfig.height}}>
                <DiverBar />
              </View>
              <Text style={styles.bodyHeader}>ABOUT</Text>
              <View style={styles.truncatedTextConatiner}>
                <TruncatedTextComponent
                  text={selectedItemData?.data[0].description!}
                  count={115}
                />
              </View>
              <View style={{marginBottom: SizeConfig.height}}>
                <DiverBar />
              </View>
              {selectedItemData?.data[0].itemlist.product_link !== null && (
                <>
                  <Text style={styles.bodyHeader}>FEATURE VIDEO</Text>

                  <View style={styles.ItemConatiner}>
                    <VideoPlayerComponent
                      videoUrl={
                        selectedItemData?.data[0].itemlist.product_link[0]!
                      }
                      thumbImg={selectedItemData?.data[0].images[1]!}
                      scrollY={scrollY}
                    />
                  </View>
                  <View style={{marginBottom: SizeConfig.height}}>
                    <DiverBar />
                  </View>
                  <Text style={styles.videoDesc}>
                    {selectedItemData?.data[0].itemlist.description!}
                  </Text>
                </>
              )}

              {selectedItemData?.data[0].itemlist.brochure_link !== null && (
                <>
                  <View style={styles.ItemConatiner}>
                    <Button
                      text="Get Brochure"
                      icon={
                        <Icon
                          name="file-download"
                          type="FontAwesome5"
                          color={theme.dark ? '#fff' : '#6060EF'}
                          size={SizeConfig.height * 2.3}
                        />
                      }
                      textStyle={styles.brochureText}
                      style={styles.brochureButton}
                      onPress={() => {
                        setPdfOpen(true);
                      }}
                    />
                  </View>
                  <PdfViewer
                    uri={selectedItemData?.data[0].itemlist.brochure_link[0]!}
                    title={selectedItemData?.data[0].title ?? ''}
                    visible={pdfOpen}
                    onHide={() => {
                      setPdfOpen(false);
                    }}
                  />
                  <View style={{marginBottom: SizeConfig.height}}>
                    <DiverBar />
                  </View>
                </>
              )}

              <Text style={styles.bodyHeader}>SPECIFICATIONS</Text>
              <View style={styles.specificationsConatiner}>
                <SpecificationsCard
                  specifications={selectedItemData?.data[0].spec!}
                />
              </View>
            </Animated.View>
          </ScrollView>
        )}
      </SafeAreaView>
      <VariantModalSheet
        isVisible={isModalVisible}
        onHide={() => {
          setIsModalVisible(false);
        }}
        cardsData={variantsItemData?.data!}
        onClick={handleCardClick}
      />
      <FetchLocationModalComponent
        isVisible={isFetchLocation}
        onClose={() => setisFetchLocation(false)}
        onPress={handleLocation}
      />
      <FetchSelectCityModalComponent
        isVisible={isCitySelected}
        onClose={() => {
          setIsCitySelected(false);
        }}
        title={selectedItemData?.data[0].title!}
        onPress={handleCityPress}
      />
      <ThankYouModuleComponent
        isVisible={thankyoumodal}
        onClose={() => {
          setThankyoumodal(false);
        }}
        message={`Thanks! We've received your enquiry about ${selectedItemData
          ?.data[0].title!}. We'll contact you soon with the best offers.`}
      />
      <BookingModal
        isVisible={isBookingModal}
        text="This information is crucial for booking and will be used for vehicle registration. Please provide accurate details to ensure a smooth process."
        onPressMyself={handleBookMyself}
        onPressOthers={handleBookOthers}
        setIsVisible={setIsBookingModal}
      />
      {checkUser && (
        <LoginBottomSheetModal
          onHide={() => setCheckUser(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default DetailScreen;
