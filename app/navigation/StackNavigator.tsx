import {View} from 'react-native';
import React, {FC} from 'react';
import BottomTabBar from './BottomTabBar';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackParamList} from './RouteTypes';
import BuySellCars from '../screens/buy&Sell';
import BuyUsedScreen from '../screens/buy&Sell/buy';
import SubitBuyUsedCarsScreen from '../screens/buy&Sell/buy/component/submit';
import SellUsedCars from '../screens/buy&Sell/sell';
import DetailScreen from '../screens/details';
import Profile from '../screens/profile/Profile';
import VerificationStatus from '../screens/profile/VerificationStatus';
import VerifyIdentity from '../screens/profile/VerifyIdentity';
import OrderPage from '../screens/profile/OrderPage';
import Address from '../screens/profile/Address';
import SavingCorner from '../screens/profile/SavingCorner';
import HowItWork from '../screens/profile/HowItWork';
import EmiCalculatorScreen from '../screens/details/component/emi_calculator';
import Service from '../screens/service';
import ServiceDetails from '../screens/service/components/ServiceDetails';
import BookingMyself from '../screens/service/components/BookingMyself';
import ConfirmBooking from '../screens/service/components/ConfirmBooking';
import BookingOthers from '../screens/service/components/BookingOthers';
import CarBookingMyself from '../screens/carBooking/CarBookingMyself';
import CarBookingOthers from '../screens/carBooking/CarBookingOthers';
import ConfirmCarBooking from '../screens/carBooking/ConfirmCarBooking';
import PlaceOrder from '../screens/carBooking/PlaceOrder';
import SplashScreen from '../screens/auth/SplashScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen/LoginScreen';
import CategorList from '../screens/home/component/category';
import VaraiantsLists from '../screens/home/component/category/component/varaiants_list';
import SearchScreen from '../screens/search';
import ContactUs from '../screens/profile/ContactUs';
import InsuranceRegistation from '../screens/Insurance/InsuranceRegistation';
import VehicleDetails from '../screens/Insurance/VehicleDetails';
import InsuranceSubmit from '../screens/Insurance/InsuranceSubmit';
import WebViewScreen from '../screens/profile/WebviewComp';
import AboutUs from '../screens/profile/AboutUs';
import OtpScreen from '../screens/auth/LoginScreen/OtpScreen';
import EnterPasswordScreen from '../screens/auth/LoginScreen/EnterPassword';
import ResetPasswordScreen from '../screens/auth/LoginScreen/ForgetPassword';
import CreatePasswordScreen from '../screens/auth/LoginScreen/createPasswordScreen';
import PaymentRequest from '../screens/payment/paymentRequest';
import PaymentSuccess from '../screens/payment/paymentSuccess';
import PaymentVerification from '../screens/payment/PaymentVerification';
import CashfreeGateway from '../screens/payment/paymentGateway/cashfree';
import PaytmGateway from '../screens/payment/paymentGateway/paytm';
import CashlessGateway from '../screens/payment/paymentGateway/cashless';
import PayUGateway from '../screens/payment/paymentGateway/payU';
import BookingVerification from '../screens/profile/Component/bookingVerfication';
import BookingStatus from '../screens/carBooking/BookingStatus';
import ServiceOrderSuccess from '../screens/profile/Component/ServiceOrderSuccess';

const StackNavigator: FC = () => {
  const Stack = createStackNavigator<RootStackParamList>();

  return (
    <View style={{flex: 1}}>
      <Stack.Navigator
        initialRouteName={'SplashScreen'}
        detachInactiveScreens={true}
        screenOptions={{
          headerShown: false,
          animationEnabled: false,
          cardStyle: {backgroundColor: 'transparent'},
        }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="OTPScreen" component={OtpScreen} />
        <Stack.Screen
          name="EnterPasswordScreen"
          component={EnterPasswordScreen}
        />
        <Stack.Screen
          name="ResetPasswordScreen"
          component={ResetPasswordScreen}
        />
        <Stack.Screen
          name="SetPasswordScreen"
          component={CreatePasswordScreen}
        />
        <Stack.Screen name={'BottomTabBar'} component={BottomTabBar} />
        <Stack.Screen name="DetailScreen" component={DetailScreen} />
        <Stack.Screen name="BuySellCars" component={BuySellCars} />
        <Stack.Screen name="BuyUsedScreen" component={BuyUsedScreen} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen
          name="VerificationStatus"
          component={VerificationStatus}
        />
        <Stack.Screen name="VerifyIdentity" component={VerifyIdentity} />
        <Stack.Screen name="OrderPage" component={OrderPage} />
        <Stack.Screen name="Address" component={Address} />
        <Stack.Screen name="SavingCorner" component={SavingCorner} />
        <Stack.Screen name="HowItWork" component={HowItWork} />
        <Stack.Screen name="AboutUs" component={AboutUs} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen
          name="InsuranceRegistation"
          component={InsuranceRegistation}
        />
        <Stack.Screen name="VehicleDetails" component={VehicleDetails} />
        <Stack.Screen name="InsuranceSubmit" component={InsuranceSubmit} />
        <Stack.Screen name="WebViewScreen" component={WebViewScreen} />
        <Stack.Screen
          name="SubitBuyUsedCarsScreen"
          component={SubitBuyUsedCarsScreen}
        />
        <Stack.Screen name="SellUsedCars" component={SellUsedCars} />
        {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
        <Stack.Screen
          name="EmiCalculatorScreen"
          component={EmiCalculatorScreen}
        />
        <Stack.Screen name="PlaceOrder" component={PlaceOrder} />
        <Stack.Screen name="Service" component={Service} />
        <Stack.Screen name="ServiceDetails" component={ServiceDetails} />
        <Stack.Screen name="BookingMyself" component={BookingMyself} />
        <Stack.Screen name="BookingOthers" component={BookingOthers} />
        <Stack.Screen name="ConfirmBooking" component={ConfirmBooking} />
        <Stack.Screen name="CategorList" component={CategorList} />
        <Stack.Screen name="VaraiantsList" component={VaraiantsLists} />
        <Stack.Screen name="SearchScreen" component={SearchScreen} />
        <Stack.Screen name="CarBookingMyself" component={CarBookingMyself} />
        <Stack.Screen name="CarBookingOthers" component={CarBookingOthers} />
        <Stack.Screen name="ConfirmCarBooking" component={ConfirmCarBooking} />
        <Stack.Screen name="PaymentRequest" component={PaymentRequest} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
        <Stack.Screen name="BookingStatus" component={BookingStatus} />
        <Stack.Screen
          name="PaymentVerification"
          component={PaymentVerification}
        />
        <Stack.Screen name="CashfreeGateway" component={CashfreeGateway} />
        <Stack.Screen name="PaytmGateway" component={PaytmGateway} />
        <Stack.Screen name="CashlessGateway" component={CashlessGateway} />
        <Stack.Screen name="PayUGateway" component={PayUGateway} />
        <Stack.Screen
          name="BookingVerification"
          component={BookingVerification}
        />
        <Stack.Screen
          name="ServiceOrderSuccess"
          component={ServiceOrderSuccess}
        />
      </Stack.Navigator>
    </View>
  );
};

export default StackNavigator;
