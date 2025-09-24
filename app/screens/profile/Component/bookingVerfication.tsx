import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import React, {FC, useState} from 'react';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {
  AppBarComponent,
  Button,
} from '../../../globalComponents/GlobalComponents';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {SizeConfig} from '../../../assets/size/size';
import {Image} from 'react-native';
import LottieView from 'lottie-react-native';
import FastImage from 'react-native-fast-image';
import {useBookingStatusQuery} from '../../../redux/slice/paymentSlice';
import {getPaymentStatusColor} from '../../payment/component/helper';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'BookingVerification'>;
  route: any;
}

const BookingVerification: FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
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
    channel,
  } = route.params;

  const {
    data: bookingVerfiy,
    isLoading: bookingLoading,
    isSuccess: bookingSuccess,
    error: bookingError,
  } = useBookingStatusQuery(route.params.encodedToken);
  console.log(bookingVerfiy, 'bookingVerfiy');
  console.log(route.params.encodedToken, 'route.params.encodedToken');

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="PAYMENT"
        buttonVisible={false}
        StyleProp={{elevation: 2}}
      />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.colors.backgroundColor03,
          paddingTop: SizeConfig.height * 1.5,
        }}>
        <View style={{paddingHorizontal: SizeConfig.width * 2.5}}>
          <Image
            style={styles.image}
            source={
              theme.dark
                ? require('../../../assets/images/global/kalyani_dark.png')
                : require('../../../assets/images/global/kalyani_light.png')
            }
          />
          <View
            style={{
              alignItems: 'center',
              paddingVertical: SizeConfig.height * 5,
            }}>
            <LottieView
              source={require('../../../assets/images/lottie_files/payment.json')}
              style={{
                width: SizeConfig.width * 45,
                height: SizeConfig.width * 45,
              }}
              autoPlay
              loop
            />
            {bookingVerfiy?.status === 200 ? (
              <Text
                style={[
                  styles.verifyText,
                  {
                    color: getPaymentStatusColor(
                      bookingVerfiy.data.booking_status,
                    ),
                  },
                ]}>
                {bookingVerfiy?.data.booking_status}
              </Text>
            ) : bookingVerfiy?.status === 400 ||
              bookingVerfiy?.status === 500 ? (
              <Text style={[styles.verifyText]}>Payment Pending</Text>
            ) : (
              <Text
                style={[
                  styles.verifyText,
                  {
                    color: theme.colors.text,
                    fontSize: SizeConfig.fontSize * 3.6,
                  },
                ]}>
                Please wait, we are receiving your payment
              </Text>
            )}
          </View>
        </View>
        {bookingSuccess && (
          <View style={styles.detailsConatiner}>
            <Text style={styles.deatilsHeader}>PAYMENT DETAILS : </Text>
            <Text style={styles.deatilsSubHeader}>
              Complete your booking for
            </Text>
            <View style={styles.cardContainer}>
              <View style={styles.imageContainer}>
                <FastImage
                  style={styles.carimage}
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
                <Text style={styles.carColor}>{data.color}</Text>
              </View>
            </View>
            {bookingVerfiy?.data.booking_status === 'Booked' ? (
              <Button
                text="BACK"
                textStyle={[styles.deatilsHeader, {color: '#fff'}]}
                style={{
                  paddingVertical: SizeConfig.height * 2.5,
                  marginTop: SizeConfig.height * 6,
                }}
                onPress={() => {
                  navigation.goBack();
                }}
              />
            ) : (
              <Button
                text="CONTINUE"
                textStyle={[styles.deatilsHeader, {color: '#fff'}]}
                style={{
                  paddingVertical: SizeConfig.height * 2.5,
                  marginTop: SizeConfig.height * 6,
                }}
                onPress={() => {
                  navigation.navigate('PlaceOrder', {
                    address: address,
                    panNumber: panNumber,
                    email: email,
                    bookedFor: bookedFor,
                    empId: empId,
                    empName: empName,
                    data: data,
                    outlet: outlet,
                    addressId: addressId,
                    amount: amount,
                    city: city,
                    relationShip: relationShip,
                    panPicOthers: panPicOthers,
                    routeType: 'yourorders',
                    booking_id: route.params.booking_id,
                    loyalti_transaction_type:
                      route.params.loyalti_transaction_type,
                    gross_amount: parseInt(route.params.gross_amount),
                    special_coupon: route.params.special_coupon,
                    e_point: route.params.e_point,
                    i_point: route.params.i_point,
                    cgst_sgst: route.params.cgst_sgst,
                    net_paid: route.params.net_paid,
                    channel: channel,
                  });
                }}
              />
            )}
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

export default BookingVerification;

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    image: {
      width: SizeConfig.width * 30,
      height: SizeConfig.width * 15,
      objectFit: 'contain',
    },
    verifyText: {
      color: '#EB9B01',
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      fontSize: SizeConfig.width * 4.2,
    },
    detailsConatiner: {
      borderTopRightRadius: SizeConfig.width * 5.5,
      borderTopLeftRadius: SizeConfig.width * 5.5,
      paddingVertical: SizeConfig.height * 3,
      paddingHorizontal: SizeConfig.width * 6,
      backgroundColor: theme.colors.background,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 1,
      shadowRadius: 10,
      elevation: 3,
      flex: 1,
    },
    deatilsHeader: {
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      fontSize: SizeConfig.width * 3.6,
    },
    deatilsSubHeader: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height,
    },
    cardContainer: {
      width: '100%',
      backgroundColor: theme.dark ? '#51556C' : '#F4F4FF',
      flexDirection: 'row',
      padding: SizeConfig.width * 3,
      borderRadius: SizeConfig.width * 3,
      marginTop: SizeConfig.width * 2,
      gap: SizeConfig.width * 4,
    },

    imageContainer: {
      backgroundColor: theme.dark ? '#353A50' : '#F2F2F2',
      width: SizeConfig.width * 26,
      height: SizeConfig.height * 12,
      borderRadius: SizeConfig.width * 4,
    },
    carimage: {
      alignSelf: 'center',
      width: SizeConfig.width * 24,
      height: SizeConfig.height * 12,
      resizeMode: 'contain',
    },
    carDetails: {
      justifyContent: 'center',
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
      paddingTop: SizeConfig.height,
    },
  });
