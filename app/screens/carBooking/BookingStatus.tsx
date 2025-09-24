import {
  BackHandler,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import React, {FC, useCallback, useRef} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {StatusBar} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {createStyles} from '../payment/styles';
import {
  AppBarComponent,
  Button,
  capitalizeFirstLetter,
  convertDateTime,
  formatPrice,
  formattedDateStr,
} from '../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../assets/size/size';
import {Icon} from 'react-native-basic-elements';
import {PaymentItems} from '../payment/component/helper';
import {DividerLine} from '../../globalComponents/dividerLine';
import ViewShot, {captureRef} from 'react-native-view-shot';
import Share from 'react-native-share';
import FastImage from 'react-native-fast-image';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'BookingStatus'>;
  route: any;
}
const BookingStatus: FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const data = route.params.item;
  const paymentMode = route.params.modeOfPayment;
  const viewShotRef = useRef(null);

  console.log('data', data, paymentMode);

  const saving =
    paymentMode !== 'Cashless'
      ? Math.floor((data.booking_id.i_point + data.booking_id.e_point) / 2)
      : Math.floor((data.i_point + data.e_point) / 2);

  const handleShare = async () => {
    try {
      const uri = await captureRef(viewShotRef, {
        format: 'png',
        quality: 0.8,
      });
      await Share.open({
        url: uri,
        type: 'image/png',
        title: 'Share Payment Details',
      });
    } catch (error) {
      console.error('Error capturing or sharing screenshot:', error);
    }
  };
  // useFocusEffect(
  //   useCallback(() => {
  //     const onBackPress = () => {
  //       return true;
  //     };
  //     BackHandler.addEventListener('hardwareBackPress', onBackPress);
  //     return () => {
  //       return BackHandler.removeEventListener(
  //         'hardwareBackPress',
  //         onBackPress,
  //       );
  //     };
  //   }, []),
  // );

  return (
    <View
      style={[
        GlobalStyles.container,
        {
          backgroundColor: theme.dark
            ? theme.colors.mainBackground
            : theme.colors.secondaryBackground01,
        },
      ]}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="PAYMENT"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
        buttonVisible={false}
      />
      <SafeAreaView
        style={[
          styles.mainContainer,
          {backgroundColor: theme.colors.mainBackground},
        ]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <ViewShot
            ref={viewShotRef}
            options={{format: 'png', quality: 0.9}}
            style={{
              paddingVertical: SizeConfig.height * 1.5,
              paddingHorizontal: SizeConfig.width * 5,
              backgroundColor: theme.colors.mainBackground,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Image
                style={styles.logImageKM}
                source={
                  theme.dark
                    ? require('../../assets/images/global/kalyani_dark.png')
                    : require('../../assets/images/global/kalyani_light.png')
                }
              />
              <Pressable onPress={handleShare} hitSlop={60}>
                <Icon
                  name="share-square-o"
                  type="FontAwesome"
                  color={theme.colors.card}
                  size={SizeConfig.width * 5.5}
                  onPress={handleShare}
                  style={{marginRight: SizeConfig.width * 3}}
                />
              </Pressable>
            </View>

            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: SizeConfig.height * 3,
              }}>
              <View style={styles.imageContainer}>
                <FastImage
                  source={{uri: data.item_description.images[0]}}
                  style={styles.img_view}
                  resizeMode="contain"
                />
              </View>
              <View
                style={{
                  alignItems: 'flex-end',
                  marginRight: SizeConfig.width * 2,
                }}>
                <Text
                  style={[
                    {
                      color:
                        data.booking_status === 'Booked'
                          ? '#35BB92'
                          : '#BB3535',
                    },
                    styles.paymentPrice,
                  ]}>
                  {formatPrice(
                    paymentMode === 'Cashless'
                      ? data.amount
                      : data.booking_id.amount,
                  )}
                </Text>

                <Text
                  style={[
                    styles.paymentStatusText,
                    {
                      color:
                        data.booking_status === 'Booked'
                          ? '#35BB92'
                          : '#BB3535',
                    },
                  ]}>{`Payment ${capitalizeFirstLetter(
                  paymentMode === 'Cashless'
                    ? data.payment_status
                    : data.booking_id.payment_status,
                )}`}</Text>
                <Text
                  style={[
                    styles.cartitle,
                    {fontSize: SizeConfig.fontSize * 3.3},
                  ]}>
                  {`Booked at : ${formattedDateStr(
                    paymentMode === 'Cashless'
                      ? data.booked_at!
                      : data.booking_id.booked_at!,
                  )}`}
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.paymentsContainer,
                {marginTop: SizeConfig.height * 7},
              ]}>
              <PaymentItems
                type="Name"
                value={
                  paymentMode === 'Cashless'
                    ? `${data.profile.user.first_name} ${data.profile.user.last_name}`
                    : data.name.toUpperCase()
                }
                viewStyle={{flex: 1}}
              />
              {paymentMode !== 'Cashless' && (
                <>
                  {data.booking_id.mode_of_payment !== 'Cashless' && (
                    <>
                      {data.booking_id.transaction_number ? (
                        <PaymentItems
                          type="Transaction No"
                          value={data.booking_id.transaction_number ?? '--'}
                        />
                      ) : (
                        <PaymentItems
                          type="Transaction No"
                          value={data.booking_id.gateway_order_id ?? '--'}
                        />
                      )}
                    </>
                  )}
                </>
              )}

              <PaymentItems
                type="Received at"
                value={formattedDateStr(
                  paymentMode === 'Cashless'
                    ? data.payment_verified_at
                    : data.booking_id.payment_verified_at,
                )}
                viewStyle={{flex: 1}}
              />

              <PaymentItems
                type="Booked Item"
                value={data.item_description.title}
                viewStyle={{flex: 1}}
              />
              <PaymentItems
                type="Item Color"
                value={data.item_description.color}
                viewStyle={{flex: 1}}
              />
            </View>
            <View style={styles.billContainer}>
              <Text
                style={[styles.cartitle, {fontSize: SizeConfig.fontSize * 4}]}>
                Bill Summary
              </Text>
              <View style={styles.subContainer}>
                <Text style={styles.total}>Subtotal</Text>
                <Text style={styles.total}>
                  {' '}
                  {formatPrice(
                    paymentMode === 'Cashless'
                      ? data.gross_amount
                      : data.booking_id.gross_amount,
                  )}
                </Text>
              </View>
              <View style={styles.subContainer}>
                <Text style={styles.total}>Total Savings ({saving * 2})</Text>
                {saving > 0 ? (
                  <Text style={[styles.total, {color: '#6060EF'}]}>
                    - {formatPrice(saving)}
                  </Text>
                ) : (
                  <Text style={[styles.total, {color: '#6060EF'}]}>
                    {formatPrice(saving)}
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
                  {formatPrice(
                    paymentMode === 'Cashless'
                      ? data.net_paid
                      : data.booking_id.net_paid,
                  )}
                </Text>
              </View>
            </View>
          </ViewShot>
        </ScrollView>
        <View style={styles.paymentUpdateButton}>
          <Button
            text="BACK"
            textStyle={styles.btn}
            style={styles.btnContainer}
            onPress={() => {
              if (route.params.routeType === 'booking') {
                navigation.navigate('Home');
              }
              if (route.params.routeType === 'yourorders') {
                navigation.goBack();
              }
            }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default BookingStatus;
