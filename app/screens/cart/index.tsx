// Cart.tsx
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  Image,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useDispatch} from 'react-redux';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {SizeConfig} from '../../assets/size/size';
import {
  useGetWishlistItemsQuery,
  useRemoveWishlistMutation,
  wishlistService,
} from '../../redux/slice/wishlistSlice';
import {AppBarComponent, Button} from '../../globalComponents/GlobalComponents';
import {ServiceContainer, CarsContainer} from './component/component';
import {createStyles} from './styles';
import {
  ErrorComponent,
  LoginErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {StaticScreenPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import LoginBottomSheetModal from '../auth/LoginModal/loginBottomSheet';
import {useUser} from '../../hooks/authContext';
import {useFocusEffect} from '@react-navigation/native';
import {useNetwork} from '../../hooks/networkProvider';
import {useGetProfileAnalyticsMutation} from '../../redux/slice/homeSlice';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'Cart'>;
  route: any;
}

const Cart = ({navigation}: Props) => {
  const {userId} = useUser();
  const {theme} = useTheme();
  const {isConnected} = useNetwork();
  const [selectedTab, setSelectedTab] = useState<string>('Cars');
  const [localWishlistItems, setLocalWishlistItems] = useState<any[]>([]);
  const [checkUser, setCheckUser] = useState(false);
  const [userLogin, setUserLogin] = useState(false);
  const styles = createStyles(theme, selectedTab);
  const dispatch = useDispatch();
  console.log(userId, 'userId');
  const [profileAnalytics] = useGetProfileAnalyticsMutation();

  useFocusEffect(
    useCallback(() => {
      if (userId === '') {
        setCheckUser(true);
      }
      console.log('--------------------', userId);
    }, []),
  );

  const {
    data: wishlistItems,
    refetch,
    isLoading,
    isError,
    isSuccess,
    error,
  } = useGetWishlistItemsQuery(userId);
  console.log(error);

  const [removeWishlist, {isSuccess: wishlistRemoveSuccess}] =
    useRemoveWishlistMutation();

  useEffect(() => {
    if (wishlistItems) {
      setLocalWishlistItems(wishlistItems.data);
    }
  }, [wishlistItems]);

  useEffect(() => {
    if (wishlistRemoveSuccess) {
      refetch();
    }
  }, [wishlistRemoveSuccess]);

  useEffect(() => {
    if (userId === '') {
      dispatch(wishlistService.util.invalidateTags(['Wishlist']));
      setCheckUser(true);
    }
  }, [userId, dispatch]);

  const handleRemove = async (id: number) => {
    setLocalWishlistItems(prevItems =>
      prevItems.filter(item => item.id !== id),
    );
    await removeWishlist(id);
  };

  const renderContent = () => {
    const filteredItems =
      selectedTab === 'Cars'
        ? localWishlistItems.filter(
            item =>
              item.item.itemlist.category.title === 'Nexa' ||
              item.item.itemlist.category.title === 'Arena',
          )
        : localWishlistItems.filter(
            item => item.item.itemlist.category.title === 'Service',
          );
    if (filteredItems.length === 0) {
      return (
        <View>
          <View style={styles.imageContainer}>
            <Image
              style={styles.image}
              source={require('../../assets/images/Cart/no-order.png')}
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.text}>Looks like you haven’t</Text>
            <Text style={styles.text}>added anything</Text>
          </View>
          <Button
            text="Explore Products"
            onPress={() => navigation.goBack()}
            style={styles.button}
            textStyle={styles.buttonText}
          />
        </View>
      );
    }

    return selectedTab === 'Cars' ? (
      <CarsContainer
        data={filteredItems}
        onRemove={handleRemove}
        type={'Cars'}
        navigation={navigation}
      />
    ) : (
      <ServiceContainer
        data={filteredItems}
        onRemove={handleRemove}
        type={'Service'}
        navigation={navigation}
      />
    );
  };

  const handleLoginSuccess = async (newUserId: string) => {
    console.log(newUserId);
    if (newUserId != '') {
      setUserLogin(true);
    }
  };

  useEffect(() => {
    if (userLogin) {
      refetch();
    }
  }, [userLogin]);

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="Fuel Your Dream Car"
        StyleProp={{elevation: 2}}
        buttonVisible={false}
      />
      <SafeAreaView style={styles.container}>
        {userId ? (
          <>
            {isLoading ? (
              <StaticScreenPlaceHolder />
            ) : isError ? (
              <ErrorComponent />
            ) : !isConnected ? (
              <NetworkErrorComponent />
            ) : (
              isSuccess && (
                <ScrollView
                  stickyHeaderIndices={[0]}
                  showsVerticalScrollIndicator={false}>
                  <View style={styles.btnContainer}>
                    <View style={styles.btn}>
                      <Button
                        text="Cars"
                        style={
                          selectedTab === 'Cars'
                            ? styles.selectedButton
                            : styles.unselectedButton
                        }
                        textStyle={
                          selectedTab === 'Cars'
                            ? styles.activeButtonText
                            : styles.inactiveButtonText
                        }
                        onPress={() => setSelectedTab('Cars')}
                      />

                      <Button
                        text="Services"
                        style={
                          selectedTab === 'Services'
                            ? styles.selectedButton
                            : styles.unselectedButton
                        }
                        textStyle={
                          selectedTab === 'Services'
                            ? styles.activeButtonText
                            : styles.inactiveButtonText
                        }
                        onPress={() => setSelectedTab('Services')}
                      />
                    </View>
                  </View>
                  <View style={{paddingHorizontal: SizeConfig.width * 2.5}}>
                    {renderContent()}
                  </View>
                </ScrollView>
              )
            )}
          </>
        ) : (
          <>
            <LoginErrorComponent onPress={() => setCheckUser(true)} />
            {checkUser && (
              <LoginBottomSheetModal
                onHide={() => setCheckUser(false)}
                onLoginSuccess={handleLoginSuccess}
              />
            )}
          </>
        )}
      </SafeAreaView>
    </View>
  );
};

export default Cart;
