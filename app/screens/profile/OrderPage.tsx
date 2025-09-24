import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  StyleSheet,
  Animated,
  Text,
  TouchableOpacity,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';
import {useGetServiceOrdersDataQuery} from '../../redux/slice/profileSlice';
import {useUser} from '../../hooks/authContext';
import {CarOrder, ServiceOrder} from './Component/OrderDetails';
import PagerView from 'react-native-pager-view';
import {OrdersScreenPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {ErrorComponent} from '../../globalComponents/errorComponent';
import {formatAddress} from '../../globalComponents/addressModal';
import sign from 'jwt-encode';
import {useFocusEffect} from '@react-navigation/native';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'OrderPage'>;
  route: any;
}

interface CustomTabBarProps {
  tabs: string[];
  activeIndex: number;
  onTabPress: (index: number) => void;
}

export const CustomTabBar: React.FC<CustomTabBarProps> = ({
  tabs,
  activeIndex,
  onTabPress,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.tabItem, activeIndex === index && styles.activeTab]}
          onPress={() => onTabPress(index)}>
          <Text
            style={[
              styles.tabText,
              activeIndex === index && styles.activetabText,
            ]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const OrderPage: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();
  const [currentPage, setCurrentPage] = useState(0);
  const tabs = ['Cars', 'Service'];
  const pagerViewRef = useRef<PagerView>(null);
  const {
    data: CarsBookingData,
    isLoading,
    isError,
    refetch: refetchCars,
  } = useGetServiceOrdersDataQuery({id: Number(userId), type: 'NewCar'});

  const {data: ServiceBookingData, refetch: refetchServices} =
    useGetServiceOrdersDataQuery({id: Number(userId), type: 'Service'});

  useFocusEffect(
    useCallback(() => {
      refetchCars();
      refetchServices();
    }, [refetchCars, refetchServices]),
  );

  const handleTabPress = (index: number) => {
    setCurrentPage(index);
    pagerViewRef.current?.setPage(index);
  };

  const handleOrderDetail = (item: any) => {
    // console.log('--------------navigate---------------', item);

    const paymentInfo = {
      mode_of_payment: item.booking_id.mode_of_payment,
      order_id: item.booking_id.gateway_order_id,
    };
    const encodedToken = sign(paymentInfo, 'secret');
    if (item.booking_id.booking_status === 'Pending' && encodedToken !== '') {
      console.log(encodedToken);
      navigation.navigate('BookingVerification', {
        address: formatAddress(item.address),
        panNumber: item.panNumber,
        email: item.email,
        bookedFor: item.bookedFor,
        empId: item.employee_id,
        empName: item.name,
        data: item.item_description,
        outlet: item.outlets,
        addressId: item.addressId,
        amount: item.booking_id.amount,
        city: item.city,
        relationShip: item.relationShip,
        panPicOthers: item.panPicOthers,
        routeType: 'booking',
        booking_id: item.booking_id.id,
        loyalti_transaction_type: item.booking_id.loyalti_transaction_type,
        gross_amount: parseInt(item.booking_id.gross_amount),
        special_coupon: item.booking_id.special_coupon,
        e_point: item.booking_id.e_point,
        i_point: item.booking_id.i_point,
        cgst_sgst: item.booking_id.cgst_sgst,
        net_paid: item.booking_id.net_paid,
        encodedToken: encodedToken,
        channel: item.item_description.channel,
      });
    }
    if (item.booking_id.booking_status === 'Booked') {
      navigation.navigate('BookingStatus', {
        item: item,
        routeType: 'yourorders',
        modeOfPayment: '',
      });
    }
  };

  const renderScene = () => (
    <PagerView
      style={styles.pagerView}
      initialPage={0}
      useNext={true}
      ref={pagerViewRef}
      onPageSelected={e => setCurrentPage(e.nativeEvent.position)}>
      <View key="1" style={styles.page}>
        {isLoading ? (
          <OrdersScreenPlaceHolder />
        ) : isError ? (
          <ErrorComponent />
        ) : (
          <CarOrder
            data={CarsBookingData?.data ?? []}
            onPress={() => navigation.navigate('Home')}
            onPressData={handleOrderDetail}
          />
        )}
      </View>
      <View key="2" style={styles.page}>
        {isLoading ? (
          <OrdersScreenPlaceHolder />
        ) : isError ? (
          <ErrorComponent />
        ) : (
          <ServiceOrder
            data={ServiceBookingData?.data ?? []}
            onPress={() => navigation.navigate('Home')}
            onContinue={(item: any) =>
              navigation.navigate('ServiceOrderSuccess', {
                SingleServiceData: item,
              })
            }
          />
        )}
      </View>
    </PagerView>
  );

  return (
    <View style={{flex: 1, backgroundColor: theme.colors.backgroundColor03}}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView style={{flex: 1}}>
        <AppBarComponent text="Your Orders" />
        <View style={styles.container}>
          <CustomTabBar
            tabs={tabs}
            activeIndex={currentPage}
            onTabPress={handleTabPress}
          />
          {renderScene()}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default OrderPage;

const createStyles = (theme: any) =>
  StyleSheet.create({
    tabBar: {
      flexDirection: 'row',
      marginHorizontal: SizeConfig.width * 3.5,
      marginTop: SizeConfig.height * 3.5,
      borderRadius: SizeConfig.width * 3.5,
      alignSelf: 'center',
      gap: SizeConfig.width * 3.5,
    },
    tabItem: {
      flex: 1,
      padding: SizeConfig.width * 4.2,
      alignItems: 'center',
      backgroundColor: theme.dark ? '#353A50' : '#E4E4E3',
      borderRadius: SizeConfig.width * 3.8,
    },
    activeTab: {
      backgroundColor: '#6060EF',
      borderRadius: SizeConfig.width * 3.8,
    },
    tabText: {
      fontSize: SizeConfig.fontSize * 4.3,
      color: theme.dark ? '#ffffff' : '#000000',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    activetabText: {
      fontSize: SizeConfig.fontSize * 4.3,
      color: '#ffffff',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    container: {
      flex: 1,
    },
    pagerView: {
      flex: 1,
    },
    page: {
      flex: 1,
    },
  });
