import React, {useCallback, useEffect, useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import {
  CFErrorResponse,
  CFPaymentGatewayService,
} from 'react-native-cashfree-pg-sdk';
import {
  CFDropCheckoutPayment,
  CFEnvironment,
  CFPaymentComponentBuilder,
  CFPaymentModes,
  CFSession,
  CFThemeBuilder,
} from 'cashfree-pg-api-contract';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import LottieView from 'lottie-react-native';
import {Theme} from '../../../theme/Theme';
import {
  useBookingStatusQuery,
  useMakeTransactionLogMutation,
  usePaymentStatusQuery,
} from '../../../redux/slice/paymentSlice';
import sign from 'jwt-encode';
import {useUser} from '../../../hooks/authContext';
import {GatewayScreen} from '../component/helper';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'CashfreeGateway'>;
  route: any;
}

const CashfreeGateway: React.FC<Props> = ({navigation, route}) => {
  const bookingInfo = route.params.bookingData;
  console.log(bookingInfo, 'bookingInfo');
  const {userId} = useUser();
  const [cashPayStatus, setCashPayStatus] = useState('');
  const [encodedToken, setEncodedToken] = useState<string | null>(null);
  const {data, isLoading, isSuccess, isError, error} = useBookingStatusQuery(
    encodedToken!,
    {skip: !encodedToken && route.params.source !== 'booking'},
  );
  const {
    data: paymentData,
    isSuccess: paymentSuccess,
    error: paymentError,
    isLoading: paymentLoading,
  } = usePaymentStatusQuery(encodedToken!, {
    skip: !encodedToken && route.params.source !== 'paymentList',
  });
  const [makeTransactionLog] = useMakeTransactionLogMutation();

  const handlePaymentStatusUpdate = useCallback(
    (orderID: string, status: string) => {
      setCashPayStatus(status);
      try {
        const paymentInfo =
          route.params.source === 'paymentList'
            ? {
                payment_gateway: bookingInfo.payment_gateway,
                order_id: bookingInfo.gateway_order_id,
              }
            : {
                mode_of_payment: bookingInfo.mode_of_payment,
                order_id: bookingInfo.gateway_order_id,
              };
        const encodedToken = sign(paymentInfo, 'secret');
        setEncodedToken(encodedToken);
      } catch (error) {
        console.error('Error encoding token:', error);
      }
    },
    [bookingInfo, route.params.source],
  );

  useEffect(() => {
    CFPaymentGatewayService.setEventSubscriber({
      onReceivedEvent(eventName: string, map: Map<string, string>): void {
        console.log(
          'Event received on screen: ' +
            eventName +
            ' map: ' +
            JSON.stringify(map),
        );
      },
    });

    CFPaymentGatewayService.setCallback({
      onVerify(orderID: string): void {
        console.log('orderId is :' + orderID);
        handlePaymentStatusUpdate(orderID, 'Success');
      },
      onError(error: CFErrorResponse, orderID: string): void {
        console.log(
          'exception is : ' +
            JSON.stringify(error) +
            '\norderId is :' +
            orderID,
        );
        handlePaymentStatusUpdate(orderID, 'Failed');
      },
    });

    return () => {
      console.log('UNMOUNTED', '-------------------------');
      CFPaymentGatewayService.removeCallback();
      CFPaymentGatewayService.removeEventSubscriber();
    };
  }, []);
  console.log(encodedToken, 'encodedToken');
  console.log(data);

  useEffect(() => {
    if (data?.status === 200) {
      makeTransactionLog({
        booking_instance: data?.data.booking_id.id!,
        crm_profile: Number(userId),
        gross_amount: data?.data.booking_id.gross_amount!,
        mode_of_payment: data?.data.booking_id.mode_of_payment!,
        payment_instance: '',
        remarks: data?.data.booking_id.gateway_message!,
        total_transaction_amount: data?.data.booking_id.net_paid!,
        transaction_charge: data?.data.booking_id.gateway_charges!,
        transaction_reference_no: String(
          data?.data.booking_id.gateway_order_id!,
        ),
        transaction_status: cashPayStatus,
      })
        .unwrap()
        .then(() => {
          navigation.navigate('PaymentVerification', {
            encodedToken: encodedToken,
            source: 'newCar',
          });
        })
        .catch(error => {
          console.error('Error logging transaction:', error);
        });
    } else if (data?.status === 400 || data?.status === 500) {
      makeTransactionLog({
        booking_instance: bookingInfo.id!,
        crm_profile: Number(userId),
        gross_amount: bookingInfo.amount!,
        mode_of_payment: bookingInfo.mode_of_payment!,
        payment_instance: '',
        remarks: '',
        total_transaction_amount: bookingInfo.amount!,
        transaction_charge: 0,
        transaction_reference_no: String(bookingInfo.gateway_order_id!),
        transaction_status: 'Failed',
      })
        .unwrap()
        .then(() => {
          navigation.goBack();
        })
        .catch(error => {
          console.error('Error logging transaction:', error);
        });
    }
  }, [isSuccess, isError, isLoading, data]);

  useEffect(() => {
    if (paymentData?.status === 200) {
      makeTransactionLog({
        booking_instance: 0,
        crm_profile: Number(userId),
        gross_amount: paymentData?.data.gross_amount,
        mode_of_payment: paymentData?.data.payment_gateway!,
        payment_instance: String(paymentData?.data.id!),
        remarks: String(paymentData?.data.gateway_message!),
        total_transaction_amount: paymentData?.data.net_paid!,
        transaction_charge: paymentData?.data.gateway_charges!,
        transaction_reference_no: String(paymentData?.data.gateway_order_id!),
        transaction_status: cashPayStatus,
      })
        .unwrap()
        .then(() => {
          navigation.navigate('PaymentVerification', {
            encodedToken: encodedToken,
            source: 'paymentList',
          });
        })
        .catch(error => {
          console.error('Error logging transaction:', error);
        });
    } else if (paymentData?.status === 400 || paymentData?.status === 500) {
      makeTransactionLog({
        booking_instance: 0,
        crm_profile: Number(userId),
        gross_amount: bookingInfo.gross_amount,
        mode_of_payment: bookingInfo.payment_gateway!,
        payment_instance: String(bookingInfo.id!),
        remarks: '',
        total_transaction_amount: bookingInfo.net_paid!,
        transaction_charge: bookingInfo.gateway_charges!,
        transaction_reference_no: String(bookingInfo.gateway_order_id!),
        transaction_status: 'Failed',
      })
        .unwrap()
        .then(() => {
          navigation.navigate('Payment');
        })
        .catch(error => {
          console.error('Error logging transaction:', error);
        });
    }
  }, [paymentSuccess, paymentError, paymentLoading]);

  const getSession = (): CFSession => {
    return new CFSession(
      bookingInfo.gateway_session_id,
      bookingInfo.gateway_order_id,
      CFEnvironment.SANDBOX,
    );
  };

  const startCheckout = async () => {
    try {
      const session = getSession();
      const paymentModes = new CFPaymentComponentBuilder()
        .add(CFPaymentModes.CARD)
        .add(CFPaymentModes.UPI)
        .add(CFPaymentModes.NB)
        .add(CFPaymentModes.WALLET)
        .add(CFPaymentModes.PAY_LATER)
        .build();
      const theme = new CFThemeBuilder()
        .setNavigationBarBackgroundColor('#E64A19')
        .setNavigationBarTextColor('#FFFFFF')
        .setButtonBackgroundColor('#FFC107')
        .setButtonTextColor('#FFFFFF')
        .setPrimaryTextColor('#212121')
        .setSecondaryTextColor('#757575')
        .build();
      const dropPayment = new CFDropCheckoutPayment(
        session,
        paymentModes,
        theme,
      );
      console.log(JSON.stringify(dropPayment));
      CFPaymentGatewayService.doPayment(dropPayment);
    } catch (e: any) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    startCheckout();
  }, []);

  return <GatewayScreen />;
};

export default CashfreeGateway;
