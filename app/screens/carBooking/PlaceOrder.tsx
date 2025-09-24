import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {
  AppBarComponent,
  Button,
  formatPrice,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';

import {GlobalStyles} from '../../styles/GlobalStyles';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';

import SavingsCornerModal from './Component/SavingsCornerModal';
import MoreInfoModal from './Component/MoreInfoModal';
import {DiverBar, DividerLine} from '../../globalComponents/dividerLine';
import {
  AddressIcon,
  CheckboxIcon,
  InfoIcon,
  OutletIcon,
  PersonIcon,
  RightArrowIcon,
  StarBoxIcon,
} from '../../constants/icons';
import {useUser} from '../../hooks/authContext';
import sign from 'jwt-encode';
import {
  useRetryBookingMutation,
  useServiceBookingMutation,
} from '../../redux/slice/bookingSlice';
import FastImage from 'react-native-fast-image';
import {useAdvanceAmountQuery} from '../../redux/slice/detailsSlice';
import CelebrationModal from './Component/celebrationModal';

interface OrderDetailsProps {
  navigation: StackNavigationProp<RootStackParamList, 'PlaceOrder'>;
  route: any;
}

const PlaceOrder = ({navigation, route}: OrderDetailsProps) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId, userName, userNumber} = useUser();
  const [savedAmount, setSavedAmount] = useState<number>(0);
  const [earnedPoints, setEarnedPoints] = useState<number>(0);
  const [inaugualPoints, setInauguralPoints] = useState<number>(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isInfoVisible, setIsInfoVisible] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [totalPoints, settotalPoints] = useState(0);
  const [isCelebrationVisible, setIsCelebrationVisible] = useState(false);
  const handleAddPoints = () => {
    setIsModalVisible(true);
  };
  const {
    data: amountData,
    isError: IsAmountsError,
    isLoading: isAmountLoading,
  } = useAdvanceAmountQuery({channel: route.params.channel});

  useEffect(() => {
    if (amountData && amountData.items.length > 0) {
      setSelectedAmount(amountData.items[0].price);
    }
  }, [amountData]);
  const handleRedeemPoints = (
    amount: number,
    earnedPoints: number,
    inauguralPoints: number,
    totalPoints: number,
  ) => {
    setSavedAmount(amount);
    setEarnedPoints(earnedPoints);
    setInauguralPoints(inauguralPoints);
    settotalPoints(totalPoints);
    if (amount > 0) {
      setIsCelebrationVisible(true);
    }
  };

  const GrandTotal =
    parseFloat(
      route.params.routeType === 'yourorders'
        ? selectedAmount
        : route.params.amount,
    ) - savedAmount;
  const handleRemovePoints = () => {
    setSavedAmount(0);
  };

  const handleInfo = () => {
    setIsModalVisible(false);
    navigation.navigate('SavingCorner');
  };
  const {
    address,
    panNumber,
    email,
    bookedFor,
    data,
    outlet,
    addressId,
    amount,
    city,
    empName,
    empId,
    relationShip,
    panPicOthers,
    profilePanNumber,
  } = route.params;

  const IconsData = [
    {id: 1, iconName: <PersonIcon color={theme.colors.inputIconColor} />},
    {id: 2, iconName: <AddressIcon color={theme.colors.inputIconColor} />},
    {id: 3, iconName: <OutletIcon color={theme.colors.inputIconColor} />},
  ];

  const detailsData = [
    {
      id: 1,
      name: 'Name',
      content: userName?.toUpperCase(),
    },
    {id: 2, name: 'Address', content: address},
    {id: 3, name: 'Outlet Details', content: outlet},
  ];
  const [
    carBooking,
    {
      data: carBookingRes,
      isError: bookingIsError,
      isSuccess: bookingSuccess,
      isLoading: bookingLoading,
      error: bookingError,
    },
  ] = useServiceBookingMutation();

  const [
    retryBooking,
    {
      isLoading: retryBookingLoading,
      isError: retryIsBookingError,
      error: retryBookingError,
      isSuccess: retryBookingSuccuess,
      data: retryBookingData,
    },
  ] = useRetryBookingMutation();

  const carBookingPayload = {
    source: 'NewCar',
    name: userName,
    email: email,
    mobile: userNumber,
    profilePanCard:
      bookedFor === 'MYself'
        ? panNumber
          ? panNumber
          : 'XX00XX0000'
        : profilePanNumber,
    profilePanName: userName,
    profileBookedFor: bookedFor,
    profileRelationship: relationShip,
    otherPanNumber: bookedFor === 'Myself' ? null : panNumber,
    panPicOthers: bookedFor === 'Myself' ? null : panPicOthers,
    payment_id: '',
    profile: userId,
    address: addressId,
    amount:
      route.params.routeType === 'yourorders' ? selectedAmount : GrandTotal,
    itemlist: data.itemlist.id,
    item_description: data.id,
    city: city,
    outlets: outlet.trim(),
    item_price: data.ex_price,
    employee_id: empId,
    referred_by: empName,
    booking_status: 'Pending',
    loyalti_transaction_type: savedAmount > 0 ? 'Redeem' : 'Add',
    gross_amount:
      route.params.routeType === 'yourorders' ? selectedAmount : amount,
    e_point: earnedPoints,
    i_point: inaugualPoints,
    cgst_sgst: 0,
    net_paid: GrandTotal,
    mode_of_payment: '',
    gateway_order_id: '',
    gateway_session_id: '',
    gatewayError: '',
  };
  const encoded_token = sign(carBookingPayload, 'secret');
  const tokenData = {
    token: encoded_token,
  };
  const handlePlaceOrder = async () => {
    if (route.params.routeType === 'carbooking') {
      carBooking(tokenData);
    }
    if (route.params.routeType === 'yourorders') {
      try {
        await retryBooking({
          booking_id: route.params.booking_id,
          loyalti_transaction_type: savedAmount > 0 ? 'Redeem' : 'Add',
          gross_amount: selectedAmount,
          special_coupon: route.params.special_coupon,
          e_point: earnedPoints,
          i_point: inaugualPoints,
          cgst_sgst: route.params.cgst_sgst,
          net_paid: GrandTotal,
          amount: GrandTotal,
        }).unwrap();
      } catch (e) {
        console.log(e, 'error');
      }
    }
  };
  useEffect(() => {
    console.log(carBookingRes, 'carBookingRescarBookingRes', bookingError);

    if (bookingSuccess) {
      if (carBookingRes.data.mode_of_payment === 'Cashless') {
        navigation.navigate('CashlessGateway', {
          bookingData: carBookingRes.data!,
          source: 'newCar',
          amount: GrandTotal,
        });
      }
      if (carBookingRes.data.mode_of_payment === 'CashFree') {
        navigation.navigate('CashfreeGateway', {
          bookingData: carBookingRes.data!,
          source: 'newCar',
          amount: GrandTotal,
        });
      }
      if (carBookingRes.data.mode_of_payment === 'Paytm') {
        navigation.navigate('PaytmGateway', {
          bookingData: carBookingRes.data!,
          source: 'newCar',
          amount: GrandTotal,
        });
      }
      if (carBookingRes.data.mode_of_payment === 'PayU') {
        const gateway_data = {
          txnid: carBookingRes.data!.gateway_order_id,
          amount: carBookingRes.data.amount,
          productinfo: carBookingRes.data.productinfo,
          firstName: carBookingRes.data!.name,
          email: 'kalyani@gmail.com',
          hash: carBookingRes.data!.gateway_session_id,
          phone: carBookingRes.data!.mobile,
          callbackUrl: carBookingRes.data!.callBackUrl,
          source: 'payment_request',
        };
        const payUEncodedToken = sign(gateway_data, 'secret');

        navigation.navigate('PayUGateway', {
          bookingData: carBookingRes.data!,
          source: 'newCar',
          amount: GrandTotal,
          payUEncodedToken: payUEncodedToken,
        });
      }
    } else if (bookingError) {
      showSnackbar('Something went wrong, please try again', theme);
    }
  }, [bookingLoading, bookingSuccess, bookingError]);

  useEffect(() => {
    console.log(retryBookingData, 'retryBookingData', retryBookingError);

    if (retryBookingSuccuess) {
      if (retryBookingData.data.mode_of_payment === 'Cashless') {
        navigation.navigate('CashlessGateway', {
          bookingData: retryBookingData.data!,
          source: 'newCar',
          amount: retryBookingData.data.amount,
        });
      }
      if (retryBookingData?.data.mode_of_payment === 'CashFree') {
        navigation.navigate('CashfreeGateway', {
          bookingData: retryBookingData?.data!,
          source: 'newCar',
          amount: retryBookingData.data.amount,
        });
      }
      if (retryBookingData.data.mode_of_payment === 'Paytm') {
        navigation.navigate('PaytmGateway', {
          bookingData: retryBookingData.data,
          source: 'newCar',
          amount: retryBookingData.data.amount,
        });
      }
      if (retryBookingData.data.mode_of_payment === 'PayU') {
        const gateway_data = {
          txnid: retryBookingData.data!.gateway_order_id,
          amount: retryBookingData.data.amount,
          productinfo: retryBookingData.data.productinfo,
          firstName: retryBookingData.data!.name,
          email: 'kalyani@gmail.com',
          hash: retryBookingData.data!.gateway_session_id,
          phone: retryBookingData.data!.mobile,
          callbackUrl: retryBookingData.data!.callBackUrl,
          source: 'payment_request',
        };
        const payUEncodedToken = sign(gateway_data, 'secret');

        navigation.navigate('PayUGateway', {
          bookingData: retryBookingData.data!,
          source: 'newCar',
          amount: retryBookingData.data.amount,
          payUEncodedToken: payUEncodedToken,
        });
      }
    } else if (retryIsBookingError) {
      showSnackbar('Something went wrong, please try again', theme);
    }
  }, [retryBookingData, retryBookingSuccuess, retryIsBookingError]);

  const handleAmountPress = (amount: number) => {
    setSelectedAmount(amount);
  };

  return (
    <View
      style={[
        GlobalStyles.container,
        {
          backgroundColor: theme.colors.mainBackground,
        },
      ]}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent text="E-Booking" />

      <SafeAreaView style={[GlobalStyles.container]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text
              style={[styles.title, {marginVertical: SizeConfig.width * 2}]}>
              Order Details
            </Text>
            <View style={styles.cardContainer}>
              <View style={styles.imageContainer}>
                <FastImage
                  style={styles.image}
                  source={{uri: data.images[0]}}
                  resizeMode={FastImage.resizeMode.contain}
                />
              </View>
              <View style={styles.carDetails}>
                <View
                  style={{
                    marginBottom: SizeConfig.width,
                  }}>
                  <Text style={styles.cartitle}>{data.title}</Text>
                </View>
                <View
                  style={{
                    marginBottom: SizeConfig.width,
                  }}>
                  <Text style={styles.carColor}>{data.color}</Text>
                </View>
              </View>
            </View>
            <View style={styles.personalcardContainer}>
              {detailsData.map((detail, index) => (
                <View key={detail.id} style={styles.detailsContainer}>
                  <View
                    style={{
                      flexDirection: 'row',
                      // alignItems: 'center',
                    }}>
                    <View style={styles.icon}>{IconsData[index].iconName}</View>
                    <Text style={[styles.text, {width: SizeConfig.width * 23}]}>
                      {detail.name}
                    </Text>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      flexWrap: 'nowrap',
                    }}>
                    <Text style={styles.details}>{detail.content}</Text>
                  </View>
                </View>
              ))}
            </View>
            <DiverBar />
            {route.params.routeType === 'yourorders'
              ? !isAmountLoading &&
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
                              selectedAmount === item.price && {
                                color: '#FFFFFF',
                              },
                            ]}
                            onPress={() => handleAmountPress(item.price)}
                          />
                        ))}
                    </View>
                    <View style={{marginTop: SizeConfig.height}}>
                      <DiverBar />
                    </View>
                  </View>
                )
              : null}

            {(route.params.routeType === 'yourorders' &&
              amountData?.items.length !== 0 &&
              selectedAmount !== 0) ||
            (route.params.routeType === 'carbooking' &&
              route.params.amount !== 0) ? (
              <>
                <View style={{marginTop: SizeConfig.width * 3.5}}>
                  <Text style={styles.header}>SAVINGS CORNER</Text>
                  <View style={styles.savingsSection}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <StarBoxIcon
                        color="#40A055"
                        size={SizeConfig.height * 2.5}
                      />
                      <Text style={styles.redeem}>Redeem Points</Text>
                    </View>
                    {savedAmount > 0 ? (
                      <View style={styles.removePointsContainer}>
                        <CheckboxIcon
                          color="#40A055"
                          size={SizeConfig.height * 2.2}
                        />
                        <Text style={styles.savedAmount}>
                          {totalPoints.toLocaleString('en-IN')}
                        </Text>
                        <Pressable onPress={handleRemovePoints}>
                          <Text
                            style={[
                              styles.moreInfo,
                              {marginLeft: SizeConfig.width * 1},
                            ]}>
                            REMOVE POINTS
                          </Text>
                        </Pressable>
                      </View>
                    ) : (
                      <Pressable onPress={handleAddPoints}>
                        <View style={styles.addButton}>
                          <Text style={styles.btnText}>Add Points</Text>
                          <RightArrowIcon
                            color="#FFFFFF"
                            size={SizeConfig.height * 2.5}
                          />
                        </View>
                      </Pressable>
                    )}
                  </View>
                  {/* <View style={{marginTop: SizeConfig.height}}>
                    <DiverBar />
                  </View> */}
                </View>

                <View style={styles.billContainer}>
                  <Text
                    style={[
                      styles.cartitle,
                      {fontSize: SizeConfig.fontSize * 4},
                    ]}>
                    Bill Summary
                  </Text>
                  <View style={styles.subContainer}>
                    <Text style={styles.total}>Subtotal</Text>
                    <Text style={styles.total}>
                      {' '}
                      ₹{' '}
                      {route.params.routeType === 'yourorders'
                        ? selectedAmount
                        : route.params.amount}
                    </Text>
                  </View>
                  <View style={styles.subContainer}>
                    <Text style={styles.total}>
                      Total Saving {''}{' '}
                      {savedAmount > 0
                        ? `(${totalPoints.toLocaleString('en-IN')})`
                        : ''}
                    </Text>
                    {savedAmount === 0 ? (
                      <Text style={[styles.total, {color: '#6060EF'}]}>
                        ₹ {savedAmount}
                      </Text>
                    ) : (
                      <Text style={{color: theme.colors.text}}>
                        -{' '}
                        <Text style={[styles.total, {color: '#6060EF'}]}>
                          ₹ {savedAmount}
                        </Text>
                      </Text>
                    )}
                  </View>
                  <View>
                    <DividerLine />
                  </View>

                  <View style={styles.subContainer}>
                    <Text style={[styles.total, {fontFamily: 'Outfit-Medium'}]}>
                      Grand Total
                    </Text>
                    <Text style={[styles.total, {fontFamily: 'Outfit-Medium'}]}>
                      ₹ {GrandTotal}
                    </Text>
                  </View>
                </View>
                <View style={[styles.infoContainer]}>
                  <View style={[styles.infoImageContainer]}>
                    <InfoIcon color="#FFFFFF" size={SizeConfig.height * 2.5} />
                  </View>
                  <Pressable
                    style={{width: '80%'}}
                    onPress={() => setIsInfoVisible(true)}>
                    <Text style={styles.footer}>
                      Convenience charges may apply for payments made via net
                      banking, card payments and UPI. Please review the charges
                      before ...{'  '}
                      <Text style={[styles.moreInfo]}>MORE INFO</Text>
                    </Text>
                  </Pressable>
                </View>
                <Button
                  text="Place Order"
                  style={styles.button}
                  textStyle={styles.buttonText}
                  onPress={handlePlaceOrder}
                  loading={bookingLoading || retryBookingLoading}
                />
              </>
            ) : null}
          </View>
        </ScrollView>
        {/* <View style={styles.buttonConatiner}>
          <Button
            text="Place Order"
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={handlePlaceOrder}
            loading={bookingLoading || retryBookingLoading}
          />
        </View> */}
        {isModalVisible && (
          <SavingsCornerModal
            isModalVisible={isModalVisible}
            setIsModalVisible={setIsModalVisible}
            handleRedeemPoints={handleRedeemPoints}
            handleInfo={handleInfo}
            totalUptoPoint={
              route.params.routeType === 'yourorders'
                ? selectedAmount * 2
                : route.params.amount * 2
            }
          />
        )}
        {isInfoVisible && (
          <MoreInfoModal
            isInfoVisible={isInfoVisible}
            setIsInfoVisible={setIsInfoVisible}
          />
        )}
        <CelebrationModal
          isVisible={isCelebrationVisible}
          onClose={() => setIsCelebrationVisible(false)}
          message={`You've saved ₹${savedAmount} by redeeming your \nreward points.`}
        />
      </SafeAreaView>
    </View>
  );
};

export default PlaceOrder;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      marginTop: SizeConfig.height * 1,
      marginBottom: SizeConfig.height * 0.2,
      marginLeft: SizeConfig.width * 5,
      marginRight: SizeConfig.width * 5,
    },
    title: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      color: theme.dark ? '#FFFFFF' : '#1E1E1E',
    },
    cardContainer: {
      width: '100%',
      backgroundColor: theme.dark ? '#1E2839' : '#F4F4FF',
      flexDirection: 'row',
      padding: SizeConfig.width * 3,
      borderRadius: SizeConfig.width * 3,
      marginTop: SizeConfig.width * 2,
    },
    personalcardContainer: {
      width: '100%',
      backgroundColor: theme.dark ? '#1E2839' : '#F4F4FF',
      flexDirection: 'column',
      padding: SizeConfig.width * 3,
      borderRadius: SizeConfig.width * 3,
      marginVertical: SizeConfig.height * 1.5,
    },
    imageContainer: {
      backgroundColor: theme.dark ? '#353A50' : '#F2F2F2',
      width: SizeConfig.width * 26,
      height: SizeConfig.height * 12,
      borderRadius: SizeConfig.width * 4,
    },
    image: {
      alignSelf: 'center',
      width: SizeConfig.width * 26,
      height: SizeConfig.height * 12,
      objectFit: 'contain',
    },
    carDetails: {
      justifyContent: 'center',
      marginLeft: SizeConfig.width * 5,
      marginRight: SizeConfig.width * 2,
      flexWrap: 'wrap',
      flex: 1,
    },
    cartitle: {
      fontSize: SizeConfig.fontSize * 3.6,
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
      fontWeight: '600',
    },

    carColor: {
      fontSize: SizeConfig.fontSize * 3.3,
      fontFamily: 'Outfit-Regular',
      color: theme.dark ? '#D9D9D9' : '#6F6F6F',
    },
    detailsContainer: {
      flexDirection: 'row',
      marginVertical: SizeConfig.height * 1,
    },
    icon: {
      marginRight: SizeConfig.width * 4,
    },
    text: {
      fontSize: SizeConfig.fontSize * 3.6,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginRight: SizeConfig.width * 8,
    },
    details: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.dark ? '#D9D9D9' : '#6F6F6F',
    },

    header: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-SemiBold',
      color: '#6060EF',
    },
    pageImage: {
      height: SizeConfig.height * 2.5,
      width: SizeConfig.width * 5,
      objectFit: 'contain',
      marginRight: SizeConfig.width * 1,
    },
    savingsSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: SizeConfig.height * 1,
    },
    redeem: {
      fontSize: SizeConfig.width * 3.6,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginLeft: SizeConfig.width * 1.5,
    },
    addButton: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      height: SizeConfig.height * 5,
      backgroundColor: '#6060EF',
      paddingHorizontal: SizeConfig.width * 3,
      borderRadius: SizeConfig.width * 3.5,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 5,
      gap: SizeConfig.width * 1,
    },
    btnText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: '#FFFFFF',
    },
    billContainer: {
      width: '100%',
      backgroundColor: theme.dark ? '#1E2839' : '#F2F2F2',
      borderRadius: SizeConfig.width * 3.2,
      paddingHorizontal: SizeConfig.width * 5,
      marginTop: SizeConfig.height * 1.5,
      paddingVertical: SizeConfig.width * 4,
    },
    total: {
      fontSize: SizeConfig.fontSize * 3.6,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
    },
    subContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: SizeConfig.width * 2.8,
    },
    infoImageContainer: {
      width: SizeConfig.width * 11,
      height: SizeConfig.height * 5.5,
      backgroundColor: theme.dark ? '#8484DF' : '#6060EF',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: SizeConfig.width * 3,
      marginRight: SizeConfig.width * 2,
    },
    infoContainer: {
      width: '100%',
      backgroundColor: theme.dark ? '#353A50' : '#F2F2F2',
      borderRadius: SizeConfig.width * 3.2,
      marginTop: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.width * 2.8,
      paddingHorizontal: SizeConfig.width * 3.5,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      gap: SizeConfig.width * 1,
      marginBottom: SizeConfig.height * 2.6,
    },
    footer: {
      fontSize: SizeConfig.fontSize * 2.8,
      fontFamily: 'Outfit-Medium',
      color: theme.dark ? '#D9D9D9' : '#8A8A8A',
      fontWeight: '500',
    },
    moreInfo: {
      fontSize: SizeConfig.fontSize * 2.8,
      fontFamily: 'Outfit-Medium',
      color: '#6563FF',
      textDecorationLine: 'underline',
      paddingRight: SizeConfig.width * 2.5,
    },
    button: {
      backgroundColor: '#6060EF',
      height: SizeConfig.height * 7,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 3.2,
      paddingVertical: SizeConfig.height * 2,
      width: '100%',
      marginBottom: SizeConfig.height * 2,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      color: '#F2F2F2',
      fontWeight: '500',
    },
    removePointsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    savedAmount: {
      marginHorizontal: SizeConfig.width * 1.5,
      fontSize: SizeConfig.width * 3.6,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
    },
    // btnContainer: {
    //   backgroundColor: theme.colors.mainBackground,
    //   height: SizeConfig.height * 15,
    //   justifyContent: 'center',
    //   marginHorizontal: SizeConfig.width * 5,
    //   borderTopLeftRadius: SizeConfig.width * 4.2,
    //   borderTopRightRadius: SizeConfig.width * 4.2,
    //   bottom: 0,
    // },
    buttonConatiner: {
      borderTopRightRadius: SizeConfig.width * 5.5,
      borderTopLeftRadius: SizeConfig.width * 5.5,
      alignItems: 'center',
      paddingVertical: SizeConfig.height * 2,
      backgroundColor: theme.colors.background,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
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
  });
