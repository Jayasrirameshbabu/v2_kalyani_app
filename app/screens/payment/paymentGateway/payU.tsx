import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {WebView, WebViewNavigation} from 'react-native-webview';
import {
  useBookingStatusQuery,
  usePaymentStatusQuery,
} from '../../../redux/slice/paymentSlice';
import sign from 'jwt-encode';
import {useTheme} from '../../../theme/ThemeContext';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {Modal} from 'react-native';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'PayUGateway'>;
  route: any;
}

interface CloseModal {
  isVisible: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const PayUGateway: React.FC<Props> = ({route, navigation}) => {
  const webviewRef = useRef<WebView>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const bookingInfo = route.params.bookingData;
  const token = route.params.payUEncodedToken;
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
  const [closeModal, setCloseModal] = useState(false);

  console.log(token, 'token');

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        backButtonHandler();
        return true;
      },
    );
    return () => {
      backHandler.remove();
    };
  }, []);

  const backButtonHandler = () => {
    if (webviewRef.current) {
      webviewRef.current.goBack();
    } else {
      setCloseModal(true);
    }
  };

  const handleWebViewNavigationStateChange = (
    newNavState: WebViewNavigation,
  ) => {
    const {url} = newNavState;
    console.log(url);

    if (url.includes('https://collections.kalyanicrm.com/close.html')) {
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
    }
  };

  useEffect(() => {
    if (paymentSuccess && paymentData?.status === 200) {
      navigation.navigate('PaymentVerification', {
        encodedToken: encodedToken,
        source: 'paymentList',
      });
    } else if (paymentData?.status === 400 || paymentData?.status === 500) {
      // navigation.goBack();
      console.log('----------------------------------------------');
    }
  }, [paymentSuccess, paymentData, paymentError, paymentLoading]);
  console.log(paymentSuccess, paymentData, paymentError);

  useEffect(() => {
    if (isSuccess && data?.status === 200) {
      navigation.navigate('PaymentVerification', {
        encodedToken: encodedToken,
        source: 'newCar',
      });
    } else if (data?.status === 400 || data?.status === 500) {
      // navigation.goBack();
      showSnackbar('Something went wrong...!!!', theme);
    }
  }, [data, isLoading, isSuccess, isError]);

  return (
    <View
      style={{width: SizeConfig.deviceWidth, height: SizeConfig.deviceHeight}}>
      <StatusBar
        animated
        backgroundColor={'#FFFFFF'}
        barStyle={'dark-content'}
      />
      <SafeAreaView style={{flex: 1}}>
        <AppBarComponent
          text="Payment Gateway"
          buttonVisible={false}
          textStyle={{color: '#000'}}
          StyleProp={{
            elevation: 2,
            backgroundColor: '#FFFFFF',
            borderBottomColor: '#f2f2f2',
            borderBottomWidth: 1,
          }}
        />
        <ScrollView
          scrollEnabled={true}
          contentContainerStyle={styles.container}
          refreshControl={
            <RefreshControl
              refreshing={false}
              enabled={true}
              onRefresh={() => {
                webviewRef.current?.reload();
              }}
            />
          }>
          <WebView
            nestedScrollEnabled
            scrollEnabled={false}
            containerStyle={{flex: 1}}
            pullToRefreshEnabled={true}
            forceDarkOn={true}
            allowFileAccess={true}
            automaticallyAdjustContentInsets={true}
            allowUniversalAccessFromFileURLs={true}
            ref={webviewRef}
            startInLoadingState={true}
            source={{
              uri: `https://kalyani-checkout.vercel.app?token=${token}`,
            }}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            bounces={false}
            hideKeyboardAccessoryView={false}
          />
        </ScrollView>
      </SafeAreaView>
      <ThankYouModuleComponent
        isVisible={closeModal}
        onClose={() => {
          setCloseModal(false);
        }}
        onOpen={() => {
          setCloseModal(false);
          navigation.navigate('Home');
        }}
      />
    </View>
  );
};

const ThankYouModuleComponent: React.FC<CloseModal> = ({
  isVisible,
  onClose,
  onOpen,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View>
            <Image
              style={{
                width: SizeConfig.width * 50,
                height: SizeConfig.width * 50,
                resizeMode: 'contain',
              }}
              source={require('../../../assets/images/buy_sell/thankyou.png')}></Image>
          </View>
          <Text style={[styles.modalText]}>
            {` ARE YOU SURE YOU WANT \nTO GO BACK`}
          </Text>
          <View style={{flexDirection: 'row', gap: SizeConfig.width * 2}}>
            <Button
              text="NO"
              style={styles.closeButton}
              onPress={onClose}
              textStyle={styles.buttonText}
            />
            <Button
              text="YES"
              style={[styles.closeButton, {backgroundColor: 'red'}]}
              onPress={onOpen}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#FFFFFF',
      paddingHorizontal: SizeConfig.width * 2,
    },
    appBarText: {
      fontSize: SizeConfig.fontSize * 3.5,
      color: '#000',
      fontFamily: 'Outfit-Medium',
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      backgroundColor: '#fff',
      width: '90%',
      paddingVertical: SizeConfig.height * 4,
    },
    modalText: {
      fontSize: SizeConfig.fontSize * 3.6,
      fontFamily: 'Outfit-Regular',
      color: '#000',
      paddingVertical: SizeConfig.height * 2.5,
      textAlign: 'center',
      fontWeight: '400',
    },
    closeButton: {
      height: SizeConfig.height * 7,
      paddingVertical: SizeConfig.height * 2,
      width: '40%',
      borderWidth: 1,
      borderColor: '#fff',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#fff',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
  });

export default PayUGateway;
