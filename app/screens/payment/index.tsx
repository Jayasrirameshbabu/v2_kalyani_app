import React, {useCallback, useEffect, useState} from 'react';
import {
  Text,
  View,
  SafeAreaView,
  StatusBar,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useTheme} from '../../theme/ThemeContext';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {useGetPaymentsQuery} from '../../redux/slice/paymentSlice';
import {StaticScreenPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {
  ErrorComponent,
  LoginErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {useUser} from '../../hooks/authContext';
import {AppBarComponent, Button} from '../../globalComponents/GlobalComponents';
import Item from './component/Item';
import {SizeConfig} from '../../assets/size/size';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {createStyles} from './styles';
import LoginBottomSheetModal from '../auth/LoginModal/loginBottomSheet';
import {useFocusEffect} from '@react-navigation/native';
import {useNetwork} from '../../hooks/networkProvider';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'Payment'>;
  route: any;
}

const Payment = ({navigation}: Props) => {
  const {theme} = useTheme();
  const {isConnected} = useNetwork();
  const styles = createStyles(theme);
  const {userName, userId, userNumber} = useUser();
  const [checkUser, setCheckUser] = useState(false);
  const {data, error, isLoading, isFetching, refetch} = useGetPaymentsQuery(
    Number(userNumber),
  );

  useFocusEffect(
    useCallback(() => {
      if (userId === null) {
        setCheckUser(true);
      }
    }, [userId]),
  );

  useFocusEffect(
    useCallback(() => {
      if (userNumber) {
        refetch();
      }
    }, [userNumber, refetch]),
  );

  return (
    <View style={GlobalStyles.container}>
      <SafeAreaView
        style={[
          styles.safeAreaView,
          {backgroundColor: theme.colors.backgroundColor03},
        ]}>
        <StatusBar
          animated
          backgroundColor={theme.colors.background}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <AppBarComponent text="Payments" buttonVisible={false} />
        {userId ? (
          <>
            {isLoading ? (
              <StaticScreenPlaceHolder />
            ) : error ? (
              <ErrorComponent
                onPress={() => {
                  refetch();
                }}
              />
            ) : !isConnected ? (
              <NetworkErrorComponent
                onPress={() => {
                  refetch();
                }}
              />
            ) : (
              <>
                {data?.data.length !== 0 ? (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={{paddingHorizontal: SizeConfig.width * 4}}
                    stickyHeaderIndices={[0]}>
                    <View style={styles.imageSection}>
                      <Image
                        style={styles.welcomeImage}
                        source={require('../../assets/images/payment/welcome.png')}
                      />
                      <View style={styles.welcomeSection}>
                        <Text style={styles.welcomeText}>Welcome</Text>
                        <Text style={styles.nameText} numberOfLines={1}>
                          {userName}
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={[
                        styles.valueText,
                        {marginLeft: SizeConfig.width * 2},
                      ]}>
                      Your Payments
                    </Text>
                    <View style={[styles.listContainer, {flex: 1}]}>
                      <FlatList
                        scrollEnabled={false}
                        data={data?.data}
                        renderItem={({item}) => (
                          <Item
                            item={item}
                            navigation={navigation}
                            styles={styles}
                            refetchPayments={refetch}
                          />
                        )}
                        keyExtractor={item => item.id.toString()}
                        contentContainerStyle={{
                          paddingBottom: SizeConfig.height * 2.5,
                        }}
                        showsVerticalScrollIndicator={false}
                      />
                    </View>
                  </ScrollView>
                ) : (
                  <View style={styles.noDataContainer}>
                    <Image
                      style={styles.noDataImage}
                      source={require('../../assets/images/payment/empty_transaction.png')}
                    />
                    <View style={styles.noDataTextContainer}>
                      <Text style={styles.text}>Looks like you haven’t</Text>
                      <Text style={styles.text}>made any transactions</Text>
                    </View>
                    <Button
                      text="Explore Products"
                      style={styles.button}
                      textStyle={styles.buttonText}
                      onPress={() => navigation.goBack()}
                    />
                  </View>
                )}
              </>
            )}
          </>
        ) : (
          <>
            <LoginErrorComponent onPress={() => setCheckUser(true)} />
            {checkUser && (
              <LoginBottomSheetModal
                onHide={() => setCheckUser(false)}
                onLoginSuccess={() => {}}
              />
            )}
          </>
        )}
      </SafeAreaView>
    </View>
  );
};

export default React.memo(Payment);
