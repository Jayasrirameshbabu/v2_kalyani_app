import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  BackHandler,
} from 'react-native';
import {
  useBookingStatusQuery,
  usePaymentStatusQuery,
} from '../../redux/slice/paymentSlice';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useFocusEffect} from '@react-navigation/native';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'PaymentVerification'>;
  route: any;
}

const PaymentVerification = ({navigation, route}: Props) => {
  const {encodedToken, source} = route.params;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [pollingCount, setPollingCount] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const intervalId = useRef<NodeJS.Timeout | null>(null);
  const timeoutId = useRef<NodeJS.Timeout | null>(null);
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  const shimmerColorsDark = [
    'rgba(255, 165, 0,0.8)',
    'rgba(255, 255, 0,0.3)',
    'rgba(255, 165, 0,0.8)',
  ];

  const {data, isSuccess, refetch} = useBookingStatusQuery(encodedToken, {
    skip: source !== 'newCar',
  });

  const {
    data: paymentData,
    isSuccess: paymentSuccess,
    refetch: paymentRefetch,
  } = usePaymentStatusQuery(encodedToken, {
    skip: source !== 'paymentList',
  });

  const handleTimeout = useCallback(() => {
    if (
      source === 'newCar' &&
      (!data || data?.data.booking_id.payment_status !== 'Success')
    ) {
      navigation.navigate('BookingStatus', {
        item: data?.data!,
        routeType: 'booking',
        modeOfPayment: '',
      });
    }
    if (
      source === 'paymentList' &&
      (!paymentData || paymentData?.data.payment_status !== 'Success')
    ) {
      navigation.navigate('PaymentSuccess', {
        item: paymentData?.data!,
        name: '',
        type: '',
        routeType: '',
      });
    }
  }, [source, data, paymentData, navigation]);

  const pollPaymentStatus = useCallback(() => {
    if (pollingCount < 4) {
      if (source === 'paymentList') {
        paymentRefetch();
      }
      if (source === 'newCar') {
        refetch();
      }
      setPollingCount(prev => prev + 1);
    } else {
      handleTimeout();
    }
  }, [pollingCount, source, paymentRefetch, refetch, handleTimeout]);

  useEffect(() => {
    intervalId.current = setInterval(pollPaymentStatus, 15000);
    timeoutId.current = setTimeout(() => {
      if (intervalId.current) clearInterval(intervalId.current);
      handleTimeout();
    }, 60000);

    return () => {
      if (intervalId.current) clearInterval(intervalId.current);
      if (timeoutId.current) clearTimeout(timeoutId.current);
    };
  }, []);

  useEffect(() => {
    if (
      source === 'newCar' &&
      isSuccess &&
      data?.data.booking_id.payment_status === 'Success'
    ) {
      if (intervalId.current) clearInterval(intervalId.current);
      if (timeoutId.current) clearTimeout(timeoutId.current);
      navigation.navigate('BookingStatus', {
        item: data?.data,
        routeType: 'booking',
        modeOfPayment: '',
      });
    }
    if (
      source === 'paymentList' &&
      paymentSuccess &&
      paymentData?.data.payment_status === 'Success'
    ) {
      if (intervalId.current) clearInterval(intervalId.current);
      if (timeoutId.current) clearTimeout(timeoutId.current);
      navigation.navigate('PaymentSuccess', {
        item: paymentData?.data,
        name: '',
        type: '',
        routeType: '',
      });
    }
  }, [isSuccess, data, paymentSuccess, paymentData, source, navigation]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercentage(prev => {
        const newPercentage = prev + 1.67;
        return newPercentage >= 100 ? 100 : newPercentage;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true;
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, []),
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: '#fff'}]}>
      <StatusBar
        animated
        backgroundColor={'rgba(255, 165, 0,0.8)'}
        barStyle={'light-content'}
      />
      <ShimmerPlaceholder
        style={{width: SizeConfig.deviceWidth, height: '30%'}}
        shimmerColors={shimmerColorsDark}
        isInteraction={false}
      />
      <View
        style={{
          position: 'absolute',
          top: SizeConfig.height * 3,
          left: 0,
          right: 0,
          height: '30%',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={styles.titleTextHeader}>Receiving Payment</Text>
        <Text style={styles.titleText}>
          {percentage > 50
            ? "Hold on, it's taking longer than usual time"
            : 'Please wait, we are receiving your payment'}
        </Text>
      </View>

      <Image
        style={styles.imageStyle}
        source={require('../../assets/images/payment/payment_loading.gif')}
      />
      <Text style={styles.timerText}>{`${Math.round(percentage)}%`}</Text>

      <Text style={[styles.titleText, {textAlign: 'center'}]}>
        {` Please do not close the app or \npress back button`}
      </Text>
    </SafeAreaView>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    imageStyle: {
      width: SizeConfig.width * 80,
      height: SizeConfig.width * 80,
      resizeMode: 'contain',
    },
    titleText: {
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Medium',
      color: '#000',
      fontWeight: '500',
    },
    titleTextHeader: {
      fontSize: SizeConfig.fontSize * 5.5,
      fontFamily: 'Outfit-SemiBold',
      color: '#000',
      fontWeight: '500',
      paddingBottom: SizeConfig.height * 4,
    },
    timerText: {
      fontSize: SizeConfig.fontSize * 4.2,
      fontFamily: 'Outfit-SemiBold',
      color: '#000',
      fontWeight: '500',
      paddingBottom: SizeConfig.height * 6,
    },
  });

export default PaymentVerification;
