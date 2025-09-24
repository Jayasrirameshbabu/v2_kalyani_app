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
import {createStyles} from './styles';
import {
  AppBarComponent,
  Button,
  capitalizeFirstLetter,
  formatPrice,
  formattedDateStr,
} from '../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../assets/size/size';
import {Icon} from 'react-native-basic-elements';
import {PaymentItems} from './component/helper';
import {DividerLine} from '../../globalComponents/dividerLine';
import ViewShot, {captureRef} from 'react-native-view-shot';
import Share from 'react-native-share';
import {
  useGetPaymentsQuery,
  useMakeLoyaltyTransactionMutation,
} from '../../redux/slice/paymentSlice';
import {useUser} from '../../hooks/authContext';
import {useFocusEffect} from '@react-navigation/native';
import LottieView from 'lottie-react-native';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'PaymentSuccess'>;
  route: any;
}
const PaymentSuccess: FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const paymentData = route.params.item;
  const saving = Math.floor((paymentData.i_point + paymentData.e_point) / 2);
  console.log(paymentData.i_point + paymentData.e_point);
  const viewShotRef = useRef(null);
  const {userNumber} = useUser();
  const {refetch: paymentRefech} = useGetPaymentsQuery(Number(userNumber));

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true;
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, []),
  );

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

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="PAYMENTS"
        buttonVisible={false}
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
      />
      <SafeAreaView style={styles.mainContainer}>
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
                  size={SizeConfig.width * 5}
                  onPress={handleShare}
                />
              </Pressable>
            </View>
            <View
              style={{
                alignItems: 'center',
                marginBottom: SizeConfig.height * 5,
              }}>
              <LottieView
                source={
                  paymentData.payment_status === 'Success'
                    ? require('../../assets/images/lottie_files/paymentSuccess.json')
                    : require('../../assets/images/lottie_files/paymentFailed.json')
                }
                style={
                  paymentData.payment_status === 'Success'
                    ? styles.paymentSuccessImage
                    : styles.paymentFailedImage
                }
                autoPlay
                loop
              />
              <Text
                style={[
                  {
                    color:
                      paymentData.payment_status === 'Success'
                        ? '#35BB92'
                        : '#BB3535',
                  },
                  styles.paymentPrice,
                ]}>
                {formatPrice(paymentData.amount)}
              </Text>
              <Text
                style={
                  styles.paymentStatusText
                }>{`Payment ${capitalizeFirstLetter(
                paymentData.payment_status,
              )}`}</Text>
              <Text
                style={[
                  styles.cartitle,
                  {fontSize: SizeConfig.fontSize * 3.3},
                ]}>
                {`Paid at : ${formattedDateStr(paymentData.created_at!)}`}
              </Text>
              <View style={styles.paymentsContainer}>
                <PaymentItems
                  type="Requested By"
                  value={paymentData.requested_employee_name}
                  viewStyle={{flex: 1}}
                />
                <PaymentItems
                  type="Requested at"
                  value={formattedDateStr(paymentData.created_at)}
                  viewStyle={{flex: 1}}
                />
                <PaymentItems
                  type="Vehicle Reg No"
                  value={paymentData.register_no_or_cust_id}
                  viewStyle={{flex: 1}}
                />
                {paymentData.transaction_number ? (
                  <PaymentItems
                    type="Reference No"
                    value={paymentData.transaction_number}
                    viewStyle={{flex: 1}}
                  />
                ) : (
                  <PaymentItems
                    type="Transaction No"
                    value={paymentData.gateway_order_id ?? '--'}
                    viewStyle={{flex: 1}}
                  />
                )}

                <PaymentItems
                  type="Purpose"
                  value={paymentData.purpose}
                  readMore={true}
                />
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
                    {formatPrice(paymentData.gross_amount)}
                  </Text>
                </View>
                <View style={styles.subContainer}>
                  <Text style={styles.total}>Total Saving ({saving * 2})</Text>
                  <Text style={[styles.total, {color: '#6060EF'}]}>
                    - {formatPrice(saving)}
                  </Text>
                </View>
                <View>
                  <DividerLine />
                </View>

                <View style={styles.subContainer}>
                  <Text style={[styles.total, {fontFamily: 'Outfit-Medium'}]}>
                    Grand Total
                  </Text>
                  <Text style={[styles.total, {fontFamily: 'Outfit-Medium'}]}>
                    {formatPrice(paymentData.amount)}
                  </Text>
                </View>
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
              route.params.routeType === 'payment'
                ? navigation.goBack()
                : navigation.navigate('Home');
              paymentRefech();
            }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default PaymentSuccess;
