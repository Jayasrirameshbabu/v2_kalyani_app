import {
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {FC} from 'react';
import {useTheme} from '../../../../../theme/ThemeContext';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../../../navigation/RouteTypes';
import {GlobalStyles} from '../../../../../styles/GlobalStyles';
import {
  AppBarComponent,
  formatPrice,
} from '../../../../../globalComponents/GlobalComponents';
import {useGetItemVariantsQuery} from '../../../../../redux/slice/detailsSlice';
import {
  CardsScreenPlaceHolder,
  VariantScreenPlaceHolder,
} from '../../../../../globalComponents/shimmerPlaceholder/placeholderLayout';
import FastImage from 'react-native-fast-image';
import {SharpLineLight} from '../../../../../globalComponents/dividerLine';
import {RightArrowIcon} from '../../../../../constants/icons';
import {Theme} from '../../../../../theme/Theme';
import {SizeConfig} from '../../../../../assets/size/size';
import {navigateToScreen} from '../../../../../globalComponents/navigationComponent';
import {ErrorComponent} from '../../../../../globalComponents/errorComponent';

interface VaraiantsListsProps {
  navigation: StackNavigationProp<RootStackParamList, 'VaraiantsList'>;
  route: any;
}

const VaraiantsLists: FC<VaraiantsListsProps> = ({navigation, route}) => {
  const {theme} = useTheme();
  const Styles = styles(theme);
  const id = route.params.variantId;
  const {
    data: variantsItemData,
    isLoading: isVariantsItemLoading,
    isError: isVariantsItemError,
  } = useGetItemVariantsQuery(id);
  console.log('variantsItemData?.data', variantsItemData?.data);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.backgroundColor03}}>
        <AppBarComponent
          text={'VARIANTS'}
          StyleProp={{
            borderBottomColor: '#f2f2f2',
            borderBottomWidth: theme.dark ? 0 : 1,
            elevation: 2,
          }}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
          stickyHeaderIndices={[0]}>
          <View style={Styles.headerContainer}>
            <FastImage
              source={{uri: route.params.modalImage}}
              style={Styles.image}
              resizeMode="contain"
            />
            <Text style={Styles.modalName}>{route.params.modalName}</Text>
            <View style={Styles.dividerContainer}>
              <SharpLineLight style={Styles.divider} />
            </View>
            <View style={Styles.variantHeader}>
              <Text style={[Styles.modalName, Styles.variantTitle]}>
                Variants
              </Text>
              <Text style={[Styles.modalName, Styles.variantTitle]}>
                Ex-Showroom Price
              </Text>
            </View>
          </View>

          <View style={Styles.container}>
            {isVariantsItemLoading ? (
              <VariantScreenPlaceHolder />
            ) : isVariantsItemError ? (
              <ErrorComponent />
            ) : (
              <FlatList
                data={
                  variantsItemData?.data
                    ? [...variantsItemData.data].sort(
                        (a, b) => a.ex_price - b.ex_price,
                      )
                    : []
                }
                horizontal={false}
                scrollEnabled={false}
                renderItem={({item}) => {
                  return (
                    <Pressable
                      style={Styles.variantCard}
                      onPress={() => {
                        navigateToScreen(navigation, item);
                      }}>
                      <View style={Styles.variantInfo}>
                        <View style={Styles.imageContainer}>
                          <FastImage
                            source={{uri: item.images[0]}}
                            style={Styles.variantImage}
                            resizeMode="contain"
                          />
                        </View>
                        <Text style={Styles.variantName}>{item.title}</Text>
                      </View>

                      <View style={Styles.priceContainer}>
                        <Text style={Styles.priceText}>
                          {formatPrice(item.ex_price)}
                        </Text>
                        <RightArrowIcon color={theme.colors.text} />
                      </View>
                    </Pressable>
                  );
                }}
                keyExtractor={(item, index) => index.toString()}
                ListEmptyComponent={() => (
                  <Text style={Styles.emptyText}>No Items Available</Text>
                )}
                contentContainerStyle={Styles.contentContainer}
              />
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = (theme: Theme) =>
  StyleSheet.create({
    container: {},
    columnWrapper: {
      justifyContent: 'space-between',
      gap: SizeConfig.width * 2.5,
      marginVertical: SizeConfig.height * 1,
    },
    emptyText: {
      textAlign: 'center',
      color: theme.colors.text,
      fontSize: SizeConfig.width * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '600',
    },
    modalName: {
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      fontSize: SizeConfig.width * 4.5,
      color: theme.colors.text,
      textAlign: 'center',
    },
    variantName: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.1,
      color: theme.colors.text,
      textAlign: 'left',
      flex: 1,
    },
    variantCard: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowRadius: 3,
      elevation: 1,
      shadowOpacity: 1,
      borderRadius: SizeConfig.width * 3,
      backgroundColor: theme.colors.cardBg03,
      flex: 1,
      width: '100%',
      paddingVertical: SizeConfig.height * 1.5,
      paddingHorizontal: SizeConfig.width * 3,
      flexDirection: 'row',
      marginVertical: SizeConfig.height * 0.7,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    headerContainer: {
      width: '100%',
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 2.5,
      borderBottomRightRadius: SizeConfig.width * 5,
      borderBottomLeftRadius: SizeConfig.width * 5,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowRadius: 5,
      elevation: theme.dark ? 0 : 1,
      shadowOpacity: 1,
      backgroundColor: theme.colors.background,
    },
    image: {
      height: SizeConfig.width * 50,
      width: '100%',
      flex: 1,
      overflow: 'hidden',
    },
    dividerContainer: {
      flex: 1,
      alignItems: 'center',
    },
    divider: {
      marginHorizontal: SizeConfig.width * 2,
      marginVertical: SizeConfig.height * 2,
    },
    variantHeader: {
      flexDirection: 'row',
      alignContent: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: SizeConfig.width * 3,
    },
    variantTitle: {
      fontSize: SizeConfig.width * 3.2,
    },
    variantInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SizeConfig.width * 3,
      width: '60%',
    },
    imageContainer: {
      height: SizeConfig.width * 15,
      width: SizeConfig.width * 15,
      alignItems: 'center',
      alignContent: 'center',
    },
    variantImage: {
      width: '100%',
      height: '100%',
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SizeConfig.width * 1.3,
      width: '40%',
      justifyContent: 'flex-end',
    },
    priceText: {
      fontSize: SizeConfig.fontSize * 3.5,
      textAlign: 'right',
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    contentContainer: {
      marginVertical: SizeConfig.height * 1.5,
      paddingHorizontal: SizeConfig.width * 4,
    },
  });

export default VaraiantsLists;
