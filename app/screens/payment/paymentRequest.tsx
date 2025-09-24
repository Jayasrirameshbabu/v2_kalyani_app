import {Pressable, SafeAreaView, StatusBar, Text, View} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {
  AppBarComponent,
  Button,
  capitalizeFirstLetter,
  formatPrice,
  formattedDateStr,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {ScrollView} from 'react-native-gesture-handler';
import {SizeConfig} from '../../assets/size/size';
import {Icon} from 'react-native-basic-elements';
import {createStyles} from './styles';
import {getPaymentStatusColor, HeaderSection} from './component/helper';
import {DiverBar, DividerLine} from '../../globalComponents/dividerLine';
import {
  CheckboxIcon,
  InfoIcon,
  RightArrowIcon,
  StarBoxIcon,
} from '../../constants/icons';
import SavingsCornerModal from '../carBooking/Component/SavingsCornerModal';
import MoreInfoModal from '../carBooking/Component/MoreInfoModal';
import {useMakeLoyaltyTransactionMutation} from '../../redux/slice/paymentSlice';
import {PaymentLoyaltyTransaction} from '../../redux/types/paymentType';
import sign from 'jwt-encode';
import CelebrationModal from '../carBooking/Component/celebrationModal';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'PaymentRequest'>;
  route: any;
}

const PaymentRequest: FC<Props> = ({navigation, route}) => {
  const paymentData = route.params.item;
  const iconName = route.params.name;
  const iconType = route.params.type;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [savedAmount, setSavedAmount] = useState<number>(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isInfoVisible, setIsInfoVisible] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState<number>(0);
  const [inaugualPoints, setInauguralPoints] = useState<number>(0);
  const [totalPoints, settotalPoints] = useState(0);
  const [isCelebrationVisible, setIsCelebrationVisible] = useState(false);
  const [makeLoyaltyTransaction, {isLoading, isError, error, isSuccess, data}] =
    useMakeLoyaltyTransactionMutation();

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

  const GrandTotal = parseFloat(paymentData.amount) - savedAmount;
  const handleRemovePoints = () => {
    setSavedAmount(0);
  };

  const handleInfo = () => {
    setIsModalVisible(false);
    navigation.navigate('SavingCorner');
  };
  const handleAddPoints = () => {
    setIsModalVisible(true);
  };
  console.log(earnedPoints, inaugualPoints);

  const handleTransaction = async () => {
    const transactionInfo: PaymentLoyaltyTransaction = {
      loyalti_transaction_type: savedAmount > 0 ? 'Redeem' : 'Add',
      gross_amount: String(paymentData.amount),
      special_coupon: String(paymentData.special_coupon),
      e_point: String(earnedPoints),
      i_point: String(inaugualPoints),
      cgst_sgst: '0',
      net_paid: Number(GrandTotal),
      amount: Number(GrandTotal),
    };
    try {
      await makeLoyaltyTransaction({
        id: paymentData.id,
        transaction: transactionInfo,
      }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };
  console.log(data, 'datadata');

  useEffect(() => {
    if (isSuccess && data?.status === 200) {
      if (data.data.payment_gateway === 'CashFree') {
        navigation.navigate('CashfreeGateway', {
          bookingData: data.data!,
          source: 'paymentList',
          amount: GrandTotal,
        });
      }
      if (data.data.payment_gateway === 'Paytm') {
        navigation.navigate('PaytmGateway', {
          bookingData: data.data!,
          source: 'paymentList',
          amount: GrandTotal,
        });
      }

      if (data.data.payment_gateway === 'Cashless') {
        navigation.navigate('CashlessGateway', {
          bookingData: data.data!,
          source: 'paymentList',
          amount: GrandTotal,
        });
      }
      if (data.data.payment_gateway === 'PayU') {
        const gateway_data = {
          txnid: data.data!.gateway_order_id,
          amount: data.data.amount,
          productinfo: data.data.productinfo,
          firstName: data.data!.name,
          email: 'kalyani@gmail.com',
          hash: data.data!.gateway_session_id,
          phone: data.data!.mobile,
          callbackUrl: data.data!.callBackUrl,
          source: 'payment_request',
        };
        const payUEncodedToken = sign(gateway_data, 'secret');
        navigation.navigate('PayUGateway', {
          bookingData: data.data!,
          source: 'newCar',
          amount: GrandTotal,
          payUEncodedToken: payUEncodedToken,
        });
      }
    }
    if (isError) {
      showSnackbar('Something went wrong, please try again', theme);
    }
  }, [isLoading, isSuccess, data, isError]);

  console.log(data, 'datadata', error, isError, isSuccess);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent text="PAYMENT REQUEST" />
      <SafeAreaView style={{flex: 1}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.detailsConatiner}>
          <View style={styles.detailsCard}>
            <View style={styles.details}>
              <View style={styles.innerDetails}>
                <View style={styles.imageBorder}>
                  <Icon
                    name={iconName}
                    type={iconType}
                    size={SizeConfig.height * 2.5}
                    color={theme.colors.buttonText}
                  />
                </View>

                <Text style={styles.channelText}>{paymentData.channel}</Text>
              </View>
              <Text
                style={[
                  styles.amountText,
                  {
                    color: getPaymentStatusColor(paymentData.payment_status),
                    fontSize: SizeConfig.fontSize * 4,
                  },
                ]}>
                {formatPrice(paymentData.amount)}
              </Text>
            </View>
            <View style={{paddingTop: SizeConfig.height * 2.5}}>
              <HeaderSection
                name={capitalizeFirstLetter(paymentData.name)}
                channel="Requested By"
                styles={styles}
                TextStyle1={styles.boldText}
                TextStyle2={styles.subBoldText}
                viewStyle1={{width: '30%'}}
              />
              <HeaderSection
                name={capitalizeFirstLetter(paymentData.purpose!)}
                channel="Purpose"
                styles={styles}
                TextStyle1={styles.boldText}
                TextStyle2={styles.subBoldText}
                viewStyle1={{width: '30%'}}
                viewStyle2={{flex: 1}}
                readMore={true}
              />
              <DividerLine
                style={{
                  borderColor: theme.dark ? '#353A50' : '#ECECEC',
                }}
              />
              <View
                style={[
                  styles.footer,
                  {
                    marginHorizontal: SizeConfig.width * 0,
                    marginTop: SizeConfig.height,
                  },
                ]}>
                <Text
                  style={[
                    styles.valueTextItem,
                    {
                      fontSize: SizeConfig.fontSize * 3.2,
                    },
                  ]}>
                  {formattedDateStr(paymentData.created_at!)}
                </Text>
              </View>
            </View>
          </View>

          {paymentData.gateway_order_id === null && (
            <>
              <View style={{paddingTop: SizeConfig.height * 0.5}}>
                <DiverBar />
              </View>
              <View style={{marginTop: SizeConfig.width * 3.5}}>
                <Text style={styles.header}>SAVINGS CORNER</Text>
                <View style={styles.savingsSection}>
                  <View style={styles.redeemSection}>
                    <StarBoxIcon color="#40A055" size={SizeConfig.height * 2} />
                    <Text style={styles.redeem}>Redeem Points</Text>
                  </View>
                  {savedAmount > 0 ? (
                    <View style={styles.removePointsContainer}>
                      <CheckboxIcon
                        color="#40A055"
                        size={SizeConfig.height * 2.2}
                      />
                      <Text style={styles.savedAmount}>
                        {' '}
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
              </View>
            </>
          )}

          <View style={styles.billContainer}>
            <Text
              style={[styles.cartitle, {fontSize: SizeConfig.fontSize * 4}]}>
              Bill Summary
            </Text>
            <View style={styles.subContainer}>
              <Text style={styles.total}>Subtotal</Text>
              <Text style={styles.total}>
                {' '}
                {formatPrice(paymentData.amount)}
              </Text>
            </View>
            <View style={styles.subContainer}>
              <Text style={styles.total}>Total Saving</Text>
              <Text style={{color: theme.colors.text}}>
                -{' '}
                <Text style={[styles.total, {color: '#6060EF'}]}>
                  {formatPrice(savedAmount)}
                </Text>
              </Text>
            </View>
            <View>
              <DividerLine />
            </View>

            <View style={styles.subContainer}>
              <Text style={styles.total1}>Grand Total</Text>
              <Text style={styles.total1}>{formatPrice(GrandTotal)}</Text>
            </View>
          </View>
          <View style={styles.infoContainer}>
            <View style={[styles.infoImageContainer]}>
              <InfoIcon color="#FFFFFF" size={SizeConfig.height * 2.4} />
            </View>
            <Pressable
              style={{width: '90%'}}
              onPress={() => setIsInfoVisible(true)}>
              <Text style={styles.footer}>
                Convenience charges may apply for payments made via net banking,
                card payments and UPI. Please review the charges before ...
                {'  '}
                <Text style={[styles.moreInfo]}>MORE INFO</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
        <View style={styles.paymentUpdateButton}>
          {paymentData.gateway_order_id === null ? (
            <Button
              text="PAY NOW"
              textStyle={styles.payNow}
              style={styles.payNowBtn}
              onPress={handleTransaction}
              loading={isLoading}
            />
          ) : (
            <Button
              text="BACK"
              textStyle={styles.payNow}
              style={styles.payNowBtn}
              onPress={() => navigation.goBack()}
              loading={isLoading}
            />
          )}
        </View>
        {isModalVisible && (
          <SavingsCornerModal
            isModalVisible={isModalVisible}
            setIsModalVisible={setIsModalVisible}
            handleRedeemPoints={handleRedeemPoints}
            handleInfo={handleInfo}
            totalUptoPoint={paymentData.amount * 2}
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

export default PaymentRequest;
