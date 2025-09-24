import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {GatewayScreen} from '../component/helper';
import {useUser} from '../../../hooks/authContext';
import {
  useBookingStatusQuery,
  useMakeTransactionLogMutation,
  usePaymentStatusQuery,
} from '../../../redux/slice/paymentSlice';
import PaytmRouterSDK from 'paytm-routersdk-react-native';
import MID from '../../../../app.json';
import sign from 'jwt-encode';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'PaytmGateway'>;
  route: any;
}

const PaytmGateway: React.FC<Props> = ({navigation, route}) => {
  const bookingInfo = route.params.bookingData;
  const GrandTotal = route.params.amount;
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

  useEffect(() => {
    _startPayment();
  }, []);

  const _startPayment = () => {
    PaytmRouterSDK.startTransaction(
      bookingInfo.gateway_order_id,
      MID.PaytmMerchant,
      bookingInfo.gateway_session_id,
      GrandTotal.toString(),
      bookingInfo.callBackUrl,
      false,
    )
      .then(result => {
        const status =
          result.STATUS == 'TXN_FAILURE'
            ? 'Failed'
            : result.STATUS == 'TXN_SUCCESS'
            ? 'Success'
            : 'Pending';
        console.log(status);

        const paymentInfo =
          route.params.source === 'paymentList'
            ? {
                payment_gateway: bookingInfo.payment_gateway,
                order_id: bookingInfo.gateway_order_id,
                payment_status: status,
              }
            : {
                mode_of_payment: bookingInfo.mode_of_payment,
                order_id: bookingInfo.gateway_order_id,
                payment_status: status,
              };
        const encodedToken = sign(paymentInfo, 'secret');
        setEncodedToken(encodedToken);
      })
      .catch(err => {
        console.log('error', err);
        const paymentInfo =
          route.params.source === 'paymentList'
            ? {
                payment_gateway: bookingInfo.payment_gateway,
                order_id: bookingInfo.gateway_order_id,
                payment_status: 'Failed',
              }
            : {
                mode_of_payment: bookingInfo.mode_of_payment,
                order_id: bookingInfo.gateway_order_id,
                payment_status: 'Failed',
              };
        const encodedToken = sign(paymentInfo, 'secret');
        setEncodedToken(encodedToken);
      });
  };
  console.log(paymentData, paymentData, paymentError, paymentLoading);

  useEffect(() => {
    if (paymentSuccess && paymentData?.status === 200) {
      navigation.navigate('PaymentVerification', {
        encodedToken: encodedToken,
        source: 'paymentList',
      });
    } else if (paymentData?.status === 400 || paymentData?.status === 500) {
      navigation.goBack();
    }
  }, [paymentSuccess, paymentData, paymentError, paymentLoading]);

  useEffect(() => {
    if (isSuccess && data?.status === 200) {
      navigation.navigate('PaymentVerification', {
        encodedToken: encodedToken,
        source: 'newCar',
      });
    } else if (data?.status === 400 || data?.status === 500) {
      navigation.goBack();
    }
  }, [data, isLoading, isSuccess, isError]);

  return <GatewayScreen />;
};

export default PaytmGateway;
