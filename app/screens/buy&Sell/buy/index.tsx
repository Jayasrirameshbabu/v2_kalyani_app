import React, {FC, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  Animated,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';

import {
  HederTypes,
  ItemType,
  SubmitItemType,
  slectedtypes,
  types as initialTypes,
} from '../component/data';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../assets/size/size';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../style';
import {Colors} from '../../../constants/Colors';
import {RightArrowIcon} from '../../../constants/icons';
import {useGetItemListQuery} from '../../../redux/slice/homeSlice';
import {useGetItemVariantsQuery} from '../../../redux/slice/detailsSlice';
import {
  BuyUsedCardModalPlaceHolder,
  BuyUsedCardPlaceHolder,
} from '../../../globalComponents/shimmerPlaceholder/placeholderLayout';
import FastImage from 'react-native-fast-image';

interface BuyUsedCars {
  navigation: StackNavigationProp<RootStackParamList, 'BuySellCars'>;
}

const BuyUsedScreen: FC<BuyUsedCars> = ({navigation}) => {
  const [types, setTypes] = useState<ItemType[]>(initialTypes);
  const [selectedMainTypeIndex, setSelectedMainTypeIndex] = useState<number>(0);
  const [selectedItems, setSelectedItems] = useState<{
    [key: string]: ItemType['items'][number] | null | string;
  }>({});

  const [fromYear, setFromYear] = useState<string | null>(null);
  const [toYear, setToYear] = useState<string | null>(null);
  const [showYearSelection, setShowYearSelection] = useState(false);
  const prevSelectedMainTypeIndexRef = useRef<number>(selectedMainTypeIndex);
  const [Year, setYear] = useState<string | null>(null);
  const [buttonVisible, setButtonVisible] = useState(false);
  const [allSelectedTypes, setAllSelectedTypes] = useState<SubmitItemType[]>(
    [],
  );
  const [brandSelectedId, setBrandSelectedId] = useState<number | null>(null);
  const [modelSelectedId, setModelSelectedId] = useState<number | null>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {
    data: brandData,
    isLoading: isBrandLoading,
    isSuccess: isBrandSuccess,
  } = useGetItemListQuery(3);

  const {
    data: variantsData,
    isLoading: isVariantsLoading,
    refetch: refetchVariants,
    isSuccess: isVariantsSuccess,
    isFetching: isVariantsFetching,
  } = useGetItemVariantsQuery(brandSelectedId!);

  useEffect(() => {
    if (isBrandSuccess && brandData) {
      const brands = brandData.data.map(brand => ({
        id: brand.id,
        name: brand.title,
        logo: brand.images[0],
      }));
      setTypes(prevTypes =>
        prevTypes.map(type =>
          type.mainType === 'Brand' ? {...type, items: brands} : type,
        ),
      );
    }
  }, [brandData, isBrandSuccess]);

  useEffect(() => {
    if (isVariantsSuccess && variantsData) {
      const updatedModels = variantsData.data.map(variant => ({
        id: variant.id,
        name: variant.title,
        logo: null,
      }));
      setTypes(prevTypes =>
        prevTypes.map(type =>
          type.mainType === 'Model' ? {...type, items: updatedModels} : type,
        ),
      );
    }
  }, [variantsData, isVariantsSuccess]);

  useEffect(() => {
    if (variantsData != undefined && modelSelectedId) {
      const updatedYears = variantsData.data
        .filter(variant => variant.id === modelSelectedId)
        .flatMap(variant =>
          getModelYears(variant.color).map(year => ({
            id: variant.id,
            name: year,
            logo: null,
          })),
        );
      setTypes(prevTypes =>
        prevTypes.map(type =>
          type.mainType === 'Year' ? {...type, items: updatedYears} : type,
        ),
      );
    }
  }, [modelSelectedId]);

  const handleMainTypeSelection = (index: number) => {
    setSelectedMainTypeIndex(index);
    setShowYearSelection(index === 4);
  };

  // const getModelYears = (yearRange: string): string[] => {
  //   const match = yearRange.match(/(\d{4})\s+to\s+(\d{4})/);
  //   if (match) {
  //     const startYear = parseInt(match[1]);
  //     const endYear = parseInt(match[2]);
  //     return Array.from({length: endYear - startYear + 1}, (_, index) =>
  //       (startYear + index).toString(),
  //     );
  //   } else {
  //     return [];
  //   }
  // };

  const getModelYears = (yearRange: string): string[] => {
    const rangeMatch = yearRange.match(/(\d{4})\s+to\s+(\d{4})/);
    if (rangeMatch) {
      const startYear = parseInt(rangeMatch[1]);
      const endYear = parseInt(rangeMatch[2]);
      return Array.from({length: endYear - startYear + 1}, (_, index) =>
        (startYear + index).toString(),
      );
    }
    const listMatch = yearRange.match(/(\d{4})(?:,\s*\d{4})*/g);
    if (listMatch) {
      return yearRange
        .split(',')
        .map(year => year.trim())
        .filter(year => /^\d{4}$/.test(year));
    }
    return [];
  };

  console.log(variantsData, 'variantsData');

  const handleItemSelection = (item: ItemType['items'][number]) => {
    if (selectedMainTypeIndex === 0) {
      setBrandSelectedId(item.id);
      refetchVariants();
    }
    if (selectedMainTypeIndex === 1) {
      setModelSelectedId(item.id);
    }
    console.log(item, '---------------');

    setSelectedItems(prevState => {
      const currentMainType =
        types[selectedMainTypeIndex].mainType.toLowerCase();
      const updatedState = {...prevState};
      const selectedMainTypeItem = updatedState[currentMainType];
      if (selectedMainTypeItem === item) {
        return updatedState;
      }
      for (let i = selectedMainTypeIndex + 1; i < HederTypes.length; i++) {
        updatedState[types[i].mainType.toLowerCase()] = null;
        setFromYear(null);
        setToYear(null);
      }
      updatedState[currentMainType] = item;

      setSelectedMainTypeIndex(prevIndex =>
        Math.min(prevIndex + 1, HederTypes.length - 1),
      );

      const updatedSlectedTypes = slectedtypes.map(type => {
        const selectedItem = updatedState[type.mainType.toLowerCase()];
        if (selectedItem) {
          setButtonVisible(false);
          return {
            ...type,
            selectedName: (
              selectedItem as {id: number; name: string; logo: any}
            ).name,
            id: (selectedItem as {id: number; name: string; logo: any}).id,
          };
        }
        return type;
      });

      const allItemsSelected = Object.values(updatedState).every(
        value => value !== null,
      );

      if (allItemsSelected) {
        navigation.navigate('SubitBuyUsedCarsScreen', {
          data: updatedSlectedTypes,
        });
        setButtonVisible(true);
      }
      setAllSelectedTypes(updatedSlectedTypes);

      return updatedState;
    });
  };
  const handleYearSelection = (type: 'from' | 'to', year: string) => {
    if (type === 'from') {
      setFromYear(year);
      if (toYear && parseInt(toYear) < parseInt(year)) {
        setToYear(year);
      }
    } else {
      if (parseInt(year) >= parseInt(fromYear || '')) {
        setToYear(year);
      } else {
        showSnackbar(
          'To year should be greater than or equal to From year',
          theme,
        );
        return;
      }
    }

    setSelectedItems(prevState => {
      const updatedState = {...prevState};
      if (type === 'to' && fromYear) {
        const yearRange = `${fromYear}-${year}`;
        updatedState.year = yearRange;
        setYear(yearRange);
        const yearItem = {id: 1, name: yearRange, logo: undefined};
        handleItemSelection(yearItem);
      }
      return updatedState;
    });
  };

  useEffect(() => {
    if (selectedMainTypeIndex !== prevSelectedMainTypeIndexRef.current) {
      setFromYear(null);
      setToYear(null);
      prevSelectedMainTypeIndexRef.current = selectedMainTypeIndex;
    }
  }, [selectedMainTypeIndex]);

  useEffect(() => {
    refetchVariants();
  }, [brandSelectedId]);

  const renderLoading = () => {
    if (isBrandLoading) {
      return <BuyUsedCardPlaceHolder />;
    } else if (isVariantsFetching || isVariantsLoading) {
      return <BuyUsedCardModalPlaceHolder />;
    } else {
      return <BuyUsedCardModalPlaceHolder />;
    }
  };

  return (
    <View style={{flex: 1}}>
      <StatusBar
        backgroundColor={theme.dark ? Colors.dark_background : '#f5f5f5'}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={[
          styles.container,
          {backgroundColor: theme.colors.backgroundColor03},
        ]}>
        <AppBarComponent
          text="BUY USED CAR"
          StyleProp={{
            backgroundColor: theme.colors.seconadaryBackground02,
            elevation: 0,
          }}
        />
        <View style={styles.buyUsedCarsHeader}>
          <Text style={styles.chooseBuyText}>
            Choose Your {HederTypes[selectedMainTypeIndex].name}
          </Text>
        </View>
        <View style={styles.chooseModelConatiner}>
          <View style={styles.buyUsedcontainer}>
            <View style={styles.leftContainer}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={HederTypes}
                scrollEnabled={false}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    onPress={() => handleMainTypeSelection(index)}
                    disabled={
                      index > selectedMainTypeIndex &&
                      !selectedItems[types[index - 1].mainType.toLowerCase()]
                    }>
                    <View
                      style={[
                        styles.itemContainer,
                        {
                          backgroundColor:
                            selectedMainTypeIndex === index
                              ? theme.colors.chooseModuleTypeCardBgSlected
                              : theme.colors.chooseModuleTypeCardBg,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.itemContainerText,
                          selectedMainTypeIndex === index &&
                            styles.selectedItem,
                          {
                            color:
                              selectedItems[item.mainType.toLowerCase()] != null
                                ? theme.dark
                                  ? '#8484DF'
                                  : '#6563FF'
                                : selectedMainTypeIndex === index
                                ? theme.colors.text
                                : theme.dark
                                ? Colors.color_white
                                : '#666666',
                            fontFamily: 'Outfit-Regular',
                            fontSize: SizeConfig.width * 3.8,
                          },
                        ]}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        {(
                          selectedItems[item.mainType.toLowerCase()] as {
                            id: number;
                            name: string;
                            logo: any;
                          }
                        )?.name || item.name}
                      </Text>
                      {selectedMainTypeIndex === index && (
                        <RightArrowIcon
                          color={theme.dark ? Colors.color_white : '#6563FF'}
                          size={SizeConfig.width * 5.2}
                        />
                      )}
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
            <ScrollView style={styles.rightContainer} scrollEnabled={true}>
              {selectedMainTypeIndex < HederTypes.length &&
                selectedMainTypeIndex !== 4 && (
                  <FlatList
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                    data={types[selectedMainTypeIndex].items}
                    key={`flatlist-${selectedMainTypeIndex}`}
                    keyExtractor={item => item.id.toString()}
                    numColumns={selectedMainTypeIndex === 0 ? 2 : 1}
                    renderItem={({item}) => {
                      const isSelected =
                        selectedItems[
                          types[selectedMainTypeIndex].mainType.toLowerCase()
                        ] === item;
                      return (
                        <View>
                          {selectedMainTypeIndex === 0 && (
                            <>
                              {isBrandLoading ? (
                                <BuyUsedCardPlaceHolder />
                              ) : (
                                <TouchableOpacity
                                  onPress={() => handleItemSelection(item)}>
                                  <View
                                    style={[
                                      styles.gridItemContainer,
                                      {
                                        backgroundColor: isSelected
                                          ? theme.dark
                                            ? '#313180'
                                            : '#E1E1FF'
                                          : theme.dark
                                          ? '#353A50'
                                          : theme.colors.cardBg02,
                                        borderColor: theme.dark ? '#fff' : '',
                                        borderWidth: isSelected
                                          ? theme.dark
                                            ? 0.8
                                            : 0
                                          : 0,
                                        // ? theme.colors.selectedCardBg
                                        // : theme.colors.cardBg02,
                                      },
                                    ]}>
                                    <FastImage
                                      style={styles.brandGridItemImage}
                                      source={{uri: item.logo}}
                                      resizeMode={'contain'}
                                    />
                                    <Text
                                      style={[
                                        styles.brandGridItemText,
                                        {
                                          color: isSelected
                                            ? theme.dark
                                              ? '#fff'
                                              : '#6060EF'
                                            : theme.dark
                                            ? theme.colors.text
                                            : '#000',
                                        },
                                      ]}
                                      numberOfLines={2}
                                      ellipsizeMode="clip">
                                      {selectedMainTypeIndex === 0
                                        ? item.name
                                        : null}
                                    </Text>
                                  </View>
                                </TouchableOpacity>
                              )}
                            </>
                          )}
                          {selectedMainTypeIndex !== 0 &&
                            selectedMainTypeIndex !== 4 && (
                              <>
                                {isVariantsFetching ? (
                                  renderLoading()
                                ) : (
                                  <TouchableOpacity
                                    onPress={() => handleItemSelection(item)}
                                    style={[
                                      styles.chipcard,
                                      {
                                        backgroundColor: isSelected
                                          ? theme.dark
                                            ? '#313180'
                                            : '#E1E1FF'
                                          : theme.dark
                                          ? '#353A50'
                                          : '#fff',
                                        borderColor: isSelected
                                          ? theme.dark
                                            ? '#fff'
                                            : ''
                                          : theme.colors.cardBorder,
                                        borderWidth: isSelected
                                          ? theme.dark
                                            ? 0.8
                                            : 0
                                          : SizeConfig.width * 0.3,
                                      },
                                    ]}>
                                    <Text
                                      style={[
                                        styles.brandGridItemText,
                                        {
                                          color: isSelected
                                            ? theme.dark
                                              ? '#fff'
                                              : '#6060EF'
                                            : theme.dark
                                            ? theme.colors.text
                                            : '#000',
                                          fontSize: SizeConfig.width * 3.5,
                                        },
                                      ]}>
                                      {item.name}
                                    </Text>
                                  </TouchableOpacity>
                                )}
                              </>
                            )}
                        </View>
                      );
                    }}
                    style={{marginBottom: SizeConfig.height * 2}}
                    ListEmptyComponent={
                      isBrandLoading || isVariantsLoading
                        ? renderLoading()
                        : null
                    }
                  />
                )}
              {selectedMainTypeIndex === 4 && (
                <View style={styles.yearSelectionConatiner}>
                  <Text style={styles.yearTextSelection}>
                    Choose Year Range
                  </Text>
                  <View>
                    <Text style={styles.yearTextSelection}>From :</Text>
                    <FlatList
                      data={types[selectedMainTypeIndex].items}
                      scrollEnabled={false}
                      numColumns={2}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          onPress={() =>
                            handleYearSelection('from', item.name)
                          }>
                          <View
                            style={[
                              styles.chipcardYear,
                              {
                                backgroundColor:
                                  fromYear === item.name
                                    ? theme.dark
                                      ? '#313180'
                                      : '#E1E1FF'
                                    : theme.dark
                                    ? '#353A50'
                                    : '#fff',
                                borderColor:
                                  fromYear === item.name
                                    ? theme.dark
                                      ? '#fff'
                                      : ''
                                    : theme.colors.cardBorder,
                                borderWidth:
                                  fromYear === item.name
                                    ? theme.dark
                                      ? 0.8
                                      : 0
                                    : SizeConfig.width * 0.3,
                              },
                            ]}>
                            <Text
                              style={[
                                styles.brandGridItemText,
                                {
                                  color:
                                    fromYear === item.name
                                      ? theme.dark
                                        ? '#fff'
                                        : '#6060EF'
                                      : theme.dark
                                      ? theme.colors.text
                                      : '#000',
                                },
                              ]}>
                              {item.name}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                  <View>
                    <Text style={styles.yearTextSelection}>To :</Text>
                    <FlatList
                      data={types[selectedMainTypeIndex].items}
                      scrollEnabled={false}
                      numColumns={2}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          onPress={() => handleYearSelection('to', item.name)}>
                          <View
                            style={[
                              styles.chipcardYear,
                              {
                                backgroundColor:
                                  toYear === item.name
                                    ? theme.dark
                                      ? '#313180'
                                      : '#E1E1FF'
                                    : theme.dark
                                    ? '#353A50'
                                    : '#fff',
                                borderColor:
                                  toYear === item.name
                                    ? theme.dark
                                      ? '#fff'
                                      : ''
                                    : theme.colors.cardBorder,
                                borderWidth:
                                  toYear === item.name
                                    ? theme.dark
                                      ? 0.8
                                      : 0
                                    : SizeConfig.width * 0.3,
                              },
                            ]}>
                            <Text
                              style={[
                                styles.brandGridItemText,
                                {
                                  color:
                                    toYear === item.name
                                      ? theme.dark
                                        ? '#fff'
                                        : '#6060EF'
                                      : theme.dark
                                      ? theme.colors.text
                                      : '#000',
                                },
                              ]}>
                              {item.name}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      )}
                      keyExtractor={(item, index) => index.toString()}
                    />
                  </View>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
        {buttonVisible && (
          <View
            style={{
              alignItems: 'flex-end',
              paddingVertical: SizeConfig.height * 1,
              width: SizeConfig.width * 100,
              backgroundColor: theme.colors.seconadaryBackground02,
            }}>
            <Button
              text="Next"
              onPress={() => {
                navigation.navigate('SubitBuyUsedCarsScreen', {
                  data: allSelectedTypes,
                });
              }}
              textStyle={styles.submitbuttonText}
              style={styles.nextButtonConatiner}
            />
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

export default BuyUsedScreen;
