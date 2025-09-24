import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';

import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';

import {
  AppBarComponent,
  Button,
  formatPrice,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';
import {commonStyles} from '../service/components/styles';
import {DiverBar} from '../../globalComponents/dividerLine';
import DropDownComp from '../../globalComponents/DropDown';
import TextField from '../../globalComponents/TextField';
import {
  AddressIcon,
  ExpandMoreIcon,
  IdCardIcon,
  PersonIcon,
} from '../../constants/icons';
import {
  useAdvanceAmountQuery,
  useGetOutletDetailsQuery,
  useGetOutletQuery,
} from '../../redux/slice/detailsSlice';
import AddressModal, {formatAddress} from '../../globalComponents/addressModal';
import {AddressFetchData} from '../../redux/types/addressType';

export interface DropdownItem {
  id: number;
  title: string;
}
interface ConfirmBookingProps {
  navigation: StackNavigationProp<RootStackParamList, 'ConfirmCarBooking'>;
  route: any;
}
const ConfirmCarBooking = ({navigation, route}: ConfirmBookingProps) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const baseStyles = commonStyles(theme);
  const [empName, setEmpName] = useState<string>('');
  const [address, setAddress] = useState<AddressFetchData>();
  const [addressId, setAddressId] = useState<number>();
  const [outlet, setOutlet] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [empId, setEmpId] = useState<string>('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState<number>(1);
  const handleAddressFieldPress = () => setIsAddressModalVisible(true);

  const {
    data,
    bookedFor,
    email,
    PanNumber,
    relationship,
    panPicOthers,
    profilePanNumber,
  } = route.params;

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleAmountPress = (amount: number) => {
    setSelectedAmount(amount);
  };
  const handleDropdownCity = (item: DropdownItem) => {
    setSelectedCityId(item.id);
    setCity(item.title);
  };

  const handleDropdownOutlet = (item: DropdownItem) => {
    setOutlet(item.title);
  };

  const handleAddressSelect = (selectedAddress: AddressFetchData) => {
    setAddress(selectedAddress);
    setIsAddressModalVisible(false);
    setAddressId(selectedAddress.id);
  };
  const formattedAddress = formatAddress(address!);
  const handleEmpChange = (text: string) => {
    setEmpName(text);
  };
  const handleEmpIdChange = (text: string) => {
    setEmpId(text);
  };
  const handleValidation = (text: string) => {
    return /^[a-zA-Z ]+$/.test(text);
  };

  const {
    data: OutletData,
    isError: isOutletError,
    isLoading: isOutletLoading,
  } = useGetOutletQuery();

  const {
    data: outletDetailsData,
    isError: isOutletDetailsError,
    isLoading: isOutletDetailsLoading,
  } = useGetOutletDetailsQuery({cityId: selectedCityId, channel: data.channel});

  const {
    data: amountData,
    isError: IsAmountsError,
    isLoading: isAmountLoading,
  } = useAdvanceAmountQuery({channel: data.channel});

  useEffect(() => {
    if (amountData && amountData.items.length > 0) {
      setSelectedAmount(amountData.items[0].price);
    }
  }, [amountData]);
  const handleSubmit = () => {
    if (!address || !city || !outlet || !selectedAmount) {
      return showSnackbar('Please fill all details', theme);
    }
    navigation.navigate('PlaceOrder', {
      address: formattedAddress,
      panNumber: PanNumber,
      email: email,
      bookedFor: bookedFor,
      data: data,
      outlet: outlet,
      addressId: addressId,
      amount: selectedAmount,
      city: city,
      empName: empName,
      empId: empId,
      relationShip: relationship,
      panPicOthers: panPicOthers,
      routeType: 'carbooking',
      profilePanNumber: profilePanNumber,
    });
  };

  const handleBackPress = () => {
    navigation.navigate('DetailScreen', {
      id: data.id,
      title: data.title,
      varaiantId: data.itemlist.id,
    });
  };

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="E-Booking"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : SizeConfig.height * 0.1,
          elevation: 2,
        }}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.mainBackground}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <View>
              <Text style={styles.title}>Choose Outlet</Text>
              <View>
                <DropDownComp
                  value={city}
                  placeholder="Select City "
                  inputSectionStyles={[
                    baseStyles.inputSectionStyle,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  inputTextStyle={[
                    baseStyles.inputText,
                    {paddingLeft: SizeConfig.width * 5},
                  ]}
                  dropdownData={OutletData}
                  onDropdownChange={handleDropdownCity}
                  iconStyle={baseStyles.iconStyle}
                  editable={true}
                  validation={handleValidation}
                  iconColor={theme.dark ? '#FFFFFF' : '#1C1B1F'}
                  containerStyles={styles.containerStyles}
                  errorMessage=""
                  isLoading={isOutletLoading}
                />

                <DropDownComp
                  value={outlet}
                  placeholder="Select Outlet "
                  inputSectionStyles={[
                    baseStyles.inputSectionStyle,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  inputTextStyle={[
                    baseStyles.inputText,
                    {paddingLeft: SizeConfig.width * 5},
                  ]}
                  dropdownData={outletDetailsData}
                  onDropdownChange={handleDropdownOutlet}
                  iconStyle={baseStyles.iconStyle}
                  validation={handleValidation}
                  iconColor={theme.dark ? '#FFFFFF' : '#1C1B1F'}
                  containerStyles={styles.containerStyles}
                  isLoading={isOutletDetailsLoading}
                />
              </View>
            </View>
            <View style={{marginTop: SizeConfig.height}}>
              <DiverBar />
            </View>
            <View>
              <Text style={styles.title}>Address</Text>
              <View>
                <TouchableOpacity onPress={handleAddressFieldPress}>
                  <TextField
                    placeholder="Select Address"
                    keyboardType="default"
                    value={formattedAddress}
                    editable={false}
                    textStyle={baseStyles.textFiledtitle}
                    conatinerStyle={[
                      baseStyles.textFiledInputContainer,
                      baseStyles.textFeildBackgroundColor,
                      {borderRadius: SizeConfig.height * 2.2},
                    ]}
                    icon={<AddressIcon color={theme.colors.inputIconColor} />}
                    prefixIcon={
                      <ExpandMoreIcon size={20} color={theme.colors.text} />
                    }
                    errorMessage="Invalid Address"
                    multiline={true}
                    onChangeText={() => console.log('address selected')}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View style={{marginTop: SizeConfig.height}}>
              <DiverBar />
            </View>

            <View>
              <Text style={styles.title}>Referred By</Text>
              <View>
                <TextField
                  value={empName}
                  icon={<PersonIcon color={theme.colors.inputIconColor} />}
                  placeholder="Employee Name"
                  keyboardType="default"
                  onChangeText={handleEmpChange}
                  textStyle={baseStyles.textFiledtitle}
                  conatinerStyle={[
                    baseStyles.textFiledInputContainer,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  errorMessage="Invalid Employee Name"
                />
              </View>
              <View>
                <TextField
                  value={empId}
                  icon={<IdCardIcon color={theme.colors.inputIconColor} />}
                  placeholder="Employee ID"
                  keyboardType="numeric"
                  onChangeText={handleEmpIdChange}
                  textStyle={baseStyles.textFiledtitle}
                  conatinerStyle={[
                    baseStyles.textFiledInputContainer,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  errorMessage="Invalid Employee Id"
                />
              </View>
            </View>
            <View style={{marginTop: SizeConfig.height}}>
              <DiverBar />
            </View>
            {!isAmountLoading &&
              amountData?.items.length !== 0 &&
              amountData && (
                <View>
                  <Text style={styles.title}>Advance Payment</Text>
                  <View style={styles.amountButtonContainer}>
                    {amountData &&
                      amountData?.items.map(item => (
                        <Button
                          key={item.id}
                          text={formatPrice(item.price)}
                          style={[
                            styles.amountButton,
                            selectedAmount === item.price && {
                              backgroundColor: '#6060EF',
                              borderColor: '#6060EF',
                            },
                          ]}
                          textStyle={[
                            styles.amountText,
                            selectedAmount === item.price && {color: '#FFFFFF'},
                          ]}
                          onPress={() => handleAmountPress(item.price)}
                        />
                      ))}
                  </View>
                </View>
              )}

            <View>
              <Text
                style={[
                  styles.title,
                  {
                    fontSize: SizeConfig.width * 3.4,
                    color: theme.dark ? theme.colors.text : '#1C1B1F',
                    fontFamily: 'Outfit-Regular',
                  },
                ]}>
                Note :
              </Text>
              <Text style={styles.acceptText}>
                To access features and offers, kindly undergo a verification
                process to authenticate your identity
              </Text>
            </View>
            {!isAmountLoading && !keyboardVisible && (
              <View>
                {amountData?.status !== 200 || amountData.items.length === 0 ? (
                  <>
                    <Button
                      text="Go Back"
                      style={[styles.button1, {backgroundColor: '#6060EF'}]}
                      textStyle={[styles.btnText1, {color: '#FFFFFF'}]}
                      onPress={handleBackPress}
                    />
                  </>
                ) : (
                  <>
                    {selectedAmount ? (
                      <Button
                        text="Continue"
                        style={[styles.button1, {backgroundColor: '#6060EF'}]}
                        textStyle={[styles.btnText1, {color: '#FFFFFF'}]}
                        onPress={handleSubmit}
                      />
                    ) : (
                      <Button
                        text="Continue"
                        style={[styles.button1]}
                        textStyle={[styles.btnText1]}
                      />
                    )}
                  </>
                )}
              </View>
            )}
          </View>
        </ScrollView>

        <AddressModal
          visible={isAddressModalVisible}
          address={address!}
          onClose={() => setIsAddressModalVisible(false)}
          onSelect={handleAddressSelect}
        />
      </SafeAreaView>
    </View>
  );
};

export default ConfirmCarBooking;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: '5%',
    },
    title: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Regular',
      paddingHorizontal: SizeConfig.height * 1,
      paddingVertical: SizeConfig.width * 1.5,
      color: theme.colors.text,
    },

    button1: {
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: theme.dark ? '#353A50' : '#DCDCDC',
      borderRadius: SizeConfig.width * 3.3,
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 50,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
      paddingVertical: SizeConfig.height * 2,
      marginBottom: SizeConfig.height,
      marginTop: SizeConfig.height * 2,
    },
    btnText1: {
      color: theme.dark ? '#51556C' : '#A9A9A9',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    btnContainer: {
      backgroundColor: theme.colors.mainBackground,
      height: SizeConfig.height * 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopLeftRadius: SizeConfig.width * 6,
      borderTopRightRadius: SizeConfig.width * 6,
      bottom: 0,
    },
    acceptText: {
      fontSize: SizeConfig.fontSize * 3.2,
      fontFamily: 'Outfit-Regular',
      paddingHorizontal: SizeConfig.height * 1,
      color: theme.dark ? '#D9D9D9' : '#8A8A8A',
      textAlign: 'justify',
      fontWeight: '400',
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    icon: {
      marginHorizontal: SizeConfig.width * 4,
    },
    containerStyles: {
      backgroundColor: theme.colors.background,
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.dark ? '#51556C' : '#DBDBDB',
      borderRadius: SizeConfig.height * 1.5,
      marginTop: SizeConfig.height * 2,
      overflow: 'hidden',
    },
    amountButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: SizeConfig.height,
      flexWrap: 'wrap',
    },
    amountButton: {
      height: SizeConfig.height * 6,
      paddingHorizontal: SizeConfig.width * 4,
      marginBottom: SizeConfig.height * 1.5,
      marginRight: SizeConfig.width * 2,
      backgroundColor: theme.dark ? '#313180' : '#FFFFFF',
      borderRadius: SizeConfig.width * 3,
      borderWidth: SizeConfig.width * 0.4,
      borderColor: theme.dark ? '#313180' : '#DBDBDB',
      justifyContent: 'center',
      paddingVertical: SizeConfig.height * 1,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowOpacity: 0.4,
      shadowRadius: 0,
      elevation: 0,
    },
    amountText: {
      fontSize: SizeConfig.width * 3.8,
      fontFamily: 'Outfit-Regular',
      color: '#A0ACEA',
      fontWeight: '400',
    },
    SellTextFiledContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 2.5,
      paddingHorizontal: SizeConfig.width * 3,
      paddingVertical: SizeConfig.height * 0.8,
      backgroundColor: theme.colors.textFiledBg01,
      marginTop: SizeConfig.height,
    },
    addressSlectedText: {
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      paddingVertical: SizeConfig.height,
    },
  });
