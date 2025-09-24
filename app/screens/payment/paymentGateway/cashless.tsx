import {StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {
  useBookingStatusQuery,
  useMakeTransactionLogMutation,
  usePaymentStatusQuery,
} from '../../../redux/slice/paymentSlice';
import sign from 'jwt-encode';
import {GatewayScreen} from '../component/helper';
import {useUser} from '../../../hooks/authContext';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'CashlessGateway'>;
  route: any;
}

const CashlessGateway: React.FC<Props> = ({navigation, route}) => {
  const bookingInfo = route.params.bookingData;
  const [randomNum, setRandomNum] = useState(0);
  const [encodedToken, setEncodedToken] = useState<string | null>(null);
  const {userId} = useUser();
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
  console.log(data, 'payment');
  console.log(paymentData, 'paymentData');

  const generateRandomNumber = () => {
    const currentTime = Date.now();
    const randomSuffix = Math.floor(Math.random() * 10000);
    const randomNumber =
      currentTime.toString() + randomSuffix.toString().padStart(4, '0');
    setRandomNum(Number(randomNumber));
  };

  useEffect(() => {
    generateRandomNumber();
  }, []);

  useEffect(() => {
    if (randomNum !== 0) {
      const handlePaymentStatusUpdate = () => {
        try {
          const paymentInfo =
            route.params.source === 'paymentList'
              ? {
                  payment_gateway: bookingInfo.payment_gateway,
                  transaction_id: 'cashless_' + randomNum,
                  payment_status: 'Success',
                  payment_request_id: bookingInfo.id,
                }
              : {
                  mode_of_payment: bookingInfo.mode_of_payment,
                  order_id: 'cashless_' + randomNum,
                  payment_status: 'Success',
                  id: bookingInfo.id,
                };
          const encodedToken = sign(paymentInfo, 'secret');
          setEncodedToken(encodedToken);
        } catch (error) {
          console.error('Error encoding token:', error);
        }
      };

      handlePaymentStatusUpdate();
    }
  }, [randomNum]);

  useEffect(() => {
    if (data?.status === 200) {
      makeTransactionLog({
        booking_instance: data?.data.id,
        crm_profile: Number(userId),
        gross_amount: data?.data.gross_amount,
        mode_of_payment: data?.data.mode_of_payment,
        payment_instance: '',
        remarks: '',
        total_transaction_amount: data?.data.net_paid!,
        transaction_charge: data?.data.gateway_charges!,
        transaction_reference_no: 'cashless_' + randomNum,
        transaction_status: 'Success',
      })
        .unwrap()
        .then(() => {
          navigation.navigate('BookingStatus', {
            item: data?.data!,
            routeType: 'booking',
            modeOfPayment: 'Cashless',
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
        transaction_reference_no: 'cashless_' + randomNum,
        transaction_status: 'Failed',
      })
        .unwrap()
        .then(() => {
          navigation.navigate('BookingStatus', {
            item: data?.data!,
            routeType: 'booking',
            modeOfPayment: 'Cashless',
          });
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
        remarks: '',
        total_transaction_amount: paymentData?.data.net_paid!,
        transaction_charge: paymentData?.data.gateway_charges!,
        transaction_reference_no: 'cashless_' + randomNum,
        transaction_status: 'Success',
      })
        .unwrap()
        .then(() => {
          navigation.navigate('PaymentSuccess', {
            item: paymentData?.data,
            name: '',
            type: '',
            routeType: '',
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
        transaction_reference_no: 'cashless_' + randomNum,
        transaction_status: 'Failed',
      })
        .unwrap()
        .then(() => {
          navigation.navigate('PaymentSuccess', {
            item: paymentData?.data,
            name: '',
            type: '',
            routeType: '',
          });
        })
        .catch(error => {
          console.error('Error logging transaction:', error);
        });
    }
  }, [paymentSuccess, paymentError, paymentLoading]);

  return <GatewayScreen />;
};

export default CashlessGateway;
