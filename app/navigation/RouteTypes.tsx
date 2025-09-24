import {ItemDetails} from '../redux/types/detailsType';
import {
  BannerData,
  CategoryItem,
  CategoryItemResponse,
  gridCardItem,
  gridCardsItemData,
} from '../redux/types/homeType';
import {
  BookingStatusResponse,
  PaymentVerfiyData,
  PaymentHistoryItem,
} from '../redux/types/paymentType';
import {SubmitItemType} from '../screens/buy&Sell/component/data';

export type RootStackParamList = {
  BottomTabBar: undefined;
  Home: undefined;
  VideoPlayer: {data: string};
  DetailScreen: {};
  BuySellCars: {id: string};
  BuyUsedScreen: undefined;
  SubitBuyUsedCarsScreen: {data: SubmitItemType[]};
  SellUsedCars: undefined;
  Profile: undefined;
  DetailsPage: undefined;
  SplashScreen: undefined;
  Order_Product: undefined;
  Address: undefined;
  MapPage: undefined;
  Camera: undefined;
  VehicleDetails: {redgNo: string; rto_name: string};
  VerificationStatus: {isProfileVerified: boolean};
  VerifyIdentity: undefined;
  OrderPage: undefined;
  RewardCompPage: undefined;
  EnterContactModal: undefined;
  WebViewScreen: {
    uri: string;
    title: string;
  };
  SavingCorner: undefined;
  HowItWork: undefined;
  AboutUs: undefined;
  ContactUs: undefined;
  InsuranceRegistation: undefined;
  InsuranceSubmit: {};
  EmiCalculatorScreen: {};
  CategorList: {data: any; type: string};
  VaraiantsList: {variantId: any; modalName: string; modalImage: string};
  SearchScreen: {
    category: CategoryItemResponse;
    userId: string;
    nexaData: gridCardItem[];
    arenaData: gridCardItem[];
  };
  WelcomeScreen: undefined;
  LoginScreen: undefined;
  OTPScreen: {mobileNumber: string};
  EnterPasswordScreen: {mobileNumber: string};
  SetPasswordScreen: {mobileNumber: string};
  ResetPasswordScreen: {mobileNumber: string};
  Cart: undefined;
  Payment: undefined;
  Service: {id: number};
  ServiceDetails: {
    id: number;
    title: string;
    itemId: number;
    itemList: number;
  };
  BookingMyself: {
    id: number | undefined;
    title: string | undefined;
    image: string | undefined;
    price: number | undefined;
    bookedFor: string;
    itemList: number;
    channel: number;
  };
  BookingOthers: {
    id: number | undefined;
    title: string | undefined;
    image: string | undefined;
    price: number | undefined;
    bookedFor: string;
    itemList: number;
    channel: number;
  };
  CarBookingMyself: {data: ItemDetails; bookedFor: string};
  CarBookingOthers: {data: ItemDetails; bookedFor: string};
  ConfirmCarBooking: {
    email: string;
    relationship?: string;
    data: ItemDetails;
    bookedFor: string;
    PanNumber: string;
    panPicOthers: string | null;
    profilePanNumber: string;
  };
  ConfirmBooking: {
    itemDes: number;
    userId: number | undefined;
    userName: string;
    email: string;
    mobileNumber: string;
    vehicleRedgNo: string;
    modal: string;
    varient: string;
    amount: number | undefined;
    bookedFor: string;
    relationship?: string;
    itemList: number;
    channel: number;
  };
  PlaceOrder: {};
  PaymentRequest: {
    item: PaymentHistoryItem;
    name: string;
    type: any;
    encodedTokens: string;
  };
  PaymentSuccess: {
    item: PaymentHistoryItem;
    name: string;
    type: any;
    routeType: any;
  };
  BookingStatus: {
    item: PaymentVerfiyData;
    routeType: string;
    modeOfPayment: string;
  };
  PaymentVerification: {};
  CashfreeGateway: {};
  PaytmGateway: {};
  CashlessGateway: {};
  PayUGateway: {};
  BookingVerification: {};
  ServiceOrderSuccess: {};
};
