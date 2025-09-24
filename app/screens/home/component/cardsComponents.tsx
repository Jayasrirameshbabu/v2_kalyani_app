import {
  View,
  Text,
  Pressable,
  Image,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import Carousel from 'react-native-reanimated-carousel';
import {
  extractVideoIdFromUrl,
  formatPrice,
} from '../../../globalComponents/GlobalComponents';
import {ReviewVideoItem} from './data';
import {SizeConfig} from '../../../assets/size/size';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../styles';
import SharpLine from '../../../globalComponents/dividerLine';
import YoutubePlayer from 'react-native-youtube-iframe';
import {
  CategoryItem,
  CategoryItemResponse,
  gridCardItem,
  HomeItem,
  PromtionType,
  VideoReviewsType,
} from '../../../redux/types/homeType';
import SwiperFlatList from 'react-native-swiper-flatlist';
import {Icon} from 'react-native-basic-elements';
import FastImage from 'react-native-fast-image';
import {BaseUrl} from '../../../redux/api';
import {promtionScreenNavigate} from '../../../globalComponents/navigationComponent';

interface FocusedProps {
  onPress: () => void;
  item: HomeItem;
}

interface GridCardHeaderProps {
  headerText: string;
  subHeaderText: string;
}
interface GridCardProps {
  onPress: () => void;
  item: gridCardItem;
}
interface ReviewsItemProps {
  item: ReviewVideoItem;
}

interface PromotionBannerItem {
  BannerList: PromtionType[];
  navigation: any;
  imageData: any;
}

interface HeaderProps {
  onPress: () => void;
  searchOnClick: () => void;
}

interface CategorItemProp {
  navigation: any;
  arenaData: any;
  nexaData: any;
  imageData: any;
  data: CategoryItemResponse;
}

export const FocusedCardsComponents: FC<FocusedProps> = ({onPress, item}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.popularCardMainContainer,
        {marginBottom: SizeConfig.height * 1.5},
      ]}>
      <View style={[styles.popularCardsContainer]}>
        <FastImage
          style={styles.popularCardsImage}
          source={{uri: item.images[1]}}
          // sharedTransitionTag={item.title}
          resizeMode="stretch"
        />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={styles.popularCardHeader}
          numberOfLines={1}
          ellipsizeMode="tail">
          {item.title}
        </Text>
      </View>
      <Text
        style={[
          styles.popularCardPrice,
          {paddingTop: SizeConfig.height * 0.5},
        ]}>
        {' '}
        {formatPrice(item.ex_price)}
      </Text>
    </Pressable>
  );
};

export const GridCardHeaderComponents: FC<GridCardHeaderProps> = ({
  headerText,
  subHeaderText,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View
      style={{
        marginBottom: SizeConfig.height * 0.4,
      }}>
      <View style={styles.dividerContainerZone}>
        <DiverBar />
        <Text style={styles.gridCardsHeaderText}>{headerText}</Text>
        <DiverBar />
      </View>
      <Text style={styles.gridSubCardsHeaderText}>
        {subHeaderText.toUpperCase()}
      </Text>
    </View>
  );
};

export const GridCardComponents: FC<GridCardProps> = ({onPress, item}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable style={styles.subCardsConatiner} onPress={onPress}>
      <FastImage
        style={styles.subCardsImage}
        source={{uri: item.images[0]}}
        resizeMode="contain"
      />
      <Text style={styles.subCardHeader} numberOfLines={1} ellipsizeMode="tail">
        {item.name}
      </Text>
    </Pressable>
  );
};

export const PrimaryCardsComponents: FC<FocusedProps> = ({onPress, item}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={onPress}
      style={{
        height: SizeConfig.height * 25,
        width: SizeConfig.width * 55,
        marginLeft: SizeConfig.width * 2.8,
        alignItems: 'flex-start',
      }}>
      <LinearGradient
        colors={
          theme.dark
            ? ['#1E2839', '#1E2839', '#1E2839']
            : ['#FBFBFB', '#EBEBEB', '#CCCCE7']
        }
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        style={[
          theme.dark
            ? styles.popularCardsContainerDark
            : styles.popularCardsContainer,
          ,
          {
            borderWidth: theme.dark ? 0 : SizeConfig.width * 0.2,
            overflow: 'hidden',
            borderColor: theme.colors.secondaryborder,
          },
        ]}>
        <FastImage
          style={styles.popularCardsImage}
          source={{uri: item.images[0]}}
          resizeMode="contain"
        />
      </LinearGradient>
      <View
        style={[
          styles.textContainer,
          {
            paddingTop: SizeConfig.height * 0.5,
          },
        ]}>
        <Text
          style={styles.popularCardHeaderTwo}
          numberOfLines={2}
          ellipsizeMode="tail">
          {item.title}
        </Text>
      </View>
    </Pressable>
  );
};

export const ReviewsCardComponent: FC<{
  item: VideoReviewsType;
  onclick: () => void;
}> = ({item, onclick}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [shouldDisplayYoutube, setShouldDisplayYoutube] = useState(false);

  const handlePress = () => {
    setShouldDisplayYoutube(true);
    onclick();
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={styles.reviewContainer}>
        {shouldDisplayYoutube ? (
          <YoutubePlayer
            videoId={extractVideoIdFromUrl(item.vehicle_review_link)!}
            contentScale={1}
            play={true}
            webViewStyle={{backgroundColor: theme.colors.backgroundColor03}}
            webViewProps={{
              injectedJavaScript: `
                var element = document.getElementsByClassName('container')[0];
                element.style.position = 'unset';
                element.style.paddingBottom = 'unset';
                true;
              `,
            }}
            height={SizeConfig.height * 25}
            width={SizeConfig.width * 85}
            // mute={true}
            initialPlayerParams={{controls: false}}
          />
        ) : (
          <>
            <FastImage
              style={styles.reviewCardsImage}
              source={{uri: item.thumbnail_img_link}}
              resizeMode="cover"
            />
            <View
              style={{
                top: 0,
                left: 0,
                right: 0,
                alignItems: 'center',
                alignContent: 'center',
              }}>
              <Text style={styles.reviewCardsPlayerText}>{item.title}</Text>
            </View>
            <View
              style={{
                top: SizeConfig.height * 8,
                left: 0,
                right: 0,
                alignItems: 'center',
                alignContent: 'center',
              }}>
              <Icon
                name="play-circle"
                type="FontAwesome5"
                color={'#FFFFFF'}
                size={SizeConfig.height * 5}
              />
              <Text style={styles.reviewButtonText}>Watch our review now</Text>
            </View>
          </>
        )}
      </View>
    </Pressable>
  );
};

export const DiverBar = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
      }}>
      <SharpLine
        style={{
          marginHorizontal: SizeConfig.width * 2,
          marginVertical: SizeConfig.height * 0.5,
        }}
      />
    </View>
  );
};

export const SecondaryCardComponent: FC<FocusedProps> = ({onPress, item}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.popularCardMainContainer,
        {height: SizeConfig.height * 27},
      ]}>
      <View style={[styles.popularCardsContainer]}>
        <FastImage
          style={styles.popularCardsImage}
          source={{uri: item.images[1]}}
          resizeMode="stretch"
        />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={styles.popularCardHeader}
          numberOfLines={2}
          ellipsizeMode="tail">
          {item.title}
        </Text>
      </View>
      <View style={styles.popularCardContainer}>
        <Text style={styles.popularCardPrice}>
          {' '}
          {formatPrice(item.ex_price)}
        </Text>
        <Text style={styles.popularExPrice}>Ex-Showroom</Text>
      </View>
    </Pressable>
  );
};

export const PromotionBanner: FC<PromotionBannerItem> = ({
  BannerList,
  navigation,
  imageData,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View>
      <Carousel
        loop
        width={SizeConfig.width * 100}
        height={SizeConfig.height * 10}
        vertical={false}
        style={{
          flex: 1,
        }}
        autoPlay={true}
        snapEnabled={true}
        data={BannerList}
        scrollAnimationDuration={1000}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
          parallaxAdjacentItemScale: 0.78,
        }}
        renderItem={({index, item}) => (
          <Pressable
            style={styles.bannersImagescontainer}
            onPress={() => {
              promtionScreenNavigate(navigation, item, imageData);
            }}>
            <View style={styles.bannerRowContainer}>
              <Image source={{uri: item.image}} style={styles.bennerLogo} />
              <View style={styles.textBannerContainer}>
                <Text style={styles.BannnerCardHeader}>{item.title}</Text>
                <Text
                  style={styles.BannnerSubCardHeader}
                  numberOfLines={20}
                  ellipsizeMode="clip">
                  {item.about}
                </Text>
              </View>
            </View>
            <View style={styles.bannerButtonConatiner}>
              <Text style={[styles.bannerButtonText]}>{item.action} </Text>
              <Text
                style={[
                  styles.bannerButtonText,
                  {
                    paddingTop: SizeConfig.height * 0.2,
                    paddingLeft: SizeConfig.width * 1,
                  },
                ]}>
                {'>'}{' '}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

export const BannerCarsoleComponent = ({images}: {images: any[]}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.homeBannerCarsole}>
      <SwiperFlatList
        autoplay
        autoplayDelay={3}
        autoplayLoop
        showPagination
        data={images}
        paginationActiveColor="#D7D7EE"
        paginationDefaultColor="#98989A"
        autoplayLoopKeepAnimation={true}
        renderItem={({index, item}) => (
          <View style={styles.homeBannerCarsole}>
            <FastImage
              style={styles.homeBannerImage}
              source={{uri: item}}
              resizeMode="stretch"
            />
          </View>
        )}
        paginationStyle={{
          bottom: -30,
          alignContent: 'center',
          alignItems: 'center',
        }}
        paginationStyleItemActive={{
          width: SizeConfig.width * 2.5,
          height: SizeConfig.width * 2.5,
          borderRadius: SizeConfig.width * 2.5,
          marginHorizontal: SizeConfig.width,
        }}
        paginationStyleItemInactive={{
          width: SizeConfig.width * 1.5,
          height: SizeConfig.width * 1.5,
          borderRadius: SizeConfig.width * 1.5,
          marginHorizontal: SizeConfig.width,
        }}
      />
    </View>
  );
};

export const HeaderComponent: FC<HeaderProps> = ({onPress, searchOnClick}) => {
  const {theme, toggleTheme} = useTheme();
  const styles = createStyles(theme);

  console.log(theme.dark);

  return (
    <LinearGradient
      colors={
        theme.dark
          ? ['#2E2E2E', '#060D1B', '#2E2E2E']
          : ['#FFFFFF', '#E4E4FF', '#BEC5EA']
      }
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      style={styles.headerConatiner}>
      <Pressable style={styles.appbarHome} onPress={toggleTheme}>
        <Image
          style={styles.logImageKM}
          source={
            theme.dark
              ? require('../../../assets/images/global/kalyani_dark.png')
              : require('../../../assets/images/global/kalyani_light.png')
          }
        />
        <Image
          style={styles.logImageMS}
          source={
            theme.dark
              ? require('../../../assets/images/home/maruthi_logo_dark.png')
              : require('../../../assets/images/home/Maruti_Suzuki.png')
          }
        />
      </Pressable>
      <View style={styles.offerZone}>
        <Image
          style={styles.offerLine}
          source={require('../../../assets/images/home/offerLineRight.png')}
        />
        <Pressable style={styles.offerZoneContainer} onPress={onPress}>
          <Text style={styles.offerText}>OFFER ZONE</Text>
          <Icon
            name={'keyboard-double-arrow-down'}
            type="MaterialIcon"
            color={theme.dark ? '#B6B6F1' : '#3232C1'}
            size={SizeConfig.width * 4}
          />
        </Pressable>
        <Image
          style={[styles.offerLine]}
          source={require('../../../assets/images/home/offerLineLeft.png')}
        />
      </View>

      <TouchableOpacity style={styles.searchContainer} onPress={searchOnClick}>
        <Icon
          name="search-sharp"
          type="Ionicon"
          size={SizeConfig.height * 2.5}
          color={theme.colors.text}
        />
        <TextInput
          style={styles.searchInput}
          editable={false}
          selectTextOnFocus={false}
        />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export const CategoryComponent: FC<CategorItemProp> = ({
  navigation,
  nexaData,
  arenaData,
  imageData,
  data,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [sortedData, setSortedData] = useState<CategoryItem[]>([]);

  useEffect(() => {
    if (data && data.data) {
      const sorted = [...data.data].sort((a, b) => a.position - b.position);
      const updatedSorted = sorted.map(item => ({
        ...item,
        image: `${BaseUrl}${item.image}`,
      }));
      setSortedData(updatedSorted);
    }
  }, [data]);
  console.log(sortedData);

  return (
    <FlatList
      data={sortedData}
      contentContainerStyle={styles.typeCategoryListContainer}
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
