import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {Card, Icon, StatusBar} from 'react-native-basic-elements';
import {RootStackParamList} from '../../navigation/RouteTypes';
import SavingPointhistory from './Component/SavingPointhistory';
import {Theme} from '../../theme/Theme';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';
import RewardComp from './Component/RewardComp';
import {
  AppBarComponent,
  convertDateTime,
} from '../../globalComponents/GlobalComponents';
import {DiverBar} from '../../globalComponents/dividerLine';
import {
  useGetLayaltyClauseQuery,
  useGetProfileQuery,
  useGetRewardsDataQuery,
} from '../../redux/slice/profileSlice';
import {useUser} from '../../hooks/authContext';
import {PersonCircle} from '../../constants/icons';
import {
  ErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {SavingsCornerScreenPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {useFocusEffect} from '@react-navigation/native';
import {useNetwork} from '../../hooks/networkProvider';

interface SavingCornerProp {
  navigation: StackNavigationProp<RootStackParamList, 'SavingCorner'>;
  onPress?: () => void;
}

export const convertAndRound = (points: string | undefined): number => {
  if (!points) return 0;
  const numberFloat = parseFloat(points);
  return Math.round(numberFloat);
};

const SavingCorner = ({navigation}: SavingCornerProp) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userName, userId} = useUser();
  const {isConnected} = useNetwork();
  const {data, isSuccess, refetch} = useGetProfileQuery(Number(userId));
  const {
    data: rewardsData,
    isLoading,
    isError,
    error,
    isFetching,
    refetch: refetchRewardsData,
  } = useGetRewardsDataQuery(userId);
  const {data: layaltyClause, refetch: refetchLayaltyClause} =
    useGetLayaltyClauseQuery();

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchRewardsData();
      refetchLayaltyClause();
    }, []),
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView style={{flex: 1}}>
        <AppBarComponent text="SAVINGS CORNER" />
        {isLoading ? (
          <SavingsCornerScreenPlaceHolder />
        ) : isError ? (
          <ErrorComponent
            onPress={() => {
              refetch();
              refetchRewardsData();
              refetchLayaltyClause();
            }}
          />
        ) : !isConnected ? (
          <NetworkErrorComponent />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={true}>
            <View style={{marginHorizontal: SizeConfig.width * 4.1}}>
              <View style={styles.howToWork_view}>
                <View style={styles.section}>
                  <PersonCircle
                    color={theme.colors.card}
                    size={SizeConfig.height * 3}
                  />

                  <Text style={styles.user_Name_text}>{userName}</Text>
                  {isSuccess && data.data[0].verified_profile ? (
                    <Icon
                      name="verified"
                      type="MaterialIcon"
                      color={'#079e05'}
                      size={SizeConfig.width * 5}
                    />
                  ) : null}
                </View>
                <Text
                  onPress={() => navigation.navigate('HowItWork')}
                  style={styles.how_ToWork_text}>
                  How it Works ?
                </Text>
              </View>

              <RewardComp
                points={convertAndRound(
                  rewardsData?.loyalty_data.balance_points,
                )}
                loyaltyData={rewardsData?.loyalty_data}
                memeberShipType={data?.data[0].membership}
                layaltyClause={layaltyClause}
              />

              <Card style={styles.card_View}>
                <Text
                  style={{
                    ...styles.rewardPoint_text,
                    paddingHorizontal: SizeConfig.width * 2.7,
                  }}>
                  Reward Points Summary
                </Text>
                <View style={styles.border_view} />
                <View style={styles.reward_coin_view}>
                  <View style={styles.Point_text_view}>
                    <Text style={{...styles.rewardPoint_text, marginTop: 0}}>
                      Inaugural Points
                    </Text>
                    <View style={styles.section}>
                      <Text
                        style={{
                          ...styles.rewardPoint_text,
                          marginTop: 0,
                          paddingRight: SizeConfig.width * 2.7,
                        }}>
                        {convertAndRound(
                          rewardsData?.loyalty_data.inaugural_points,
                        )}
                      </Text>
                      <Image
                        style={styles.coinImage}
                        source={require('../../assets/images/details/coin.png')}
                      />
                    </View>
                  </View>
                  <View style={styles.Point_text_view}>
                    <Text style={{...styles.rewardPoint_text, marginTop: 0}}>
                      Earned Points
                    </Text>
                    <View style={styles.section}>
                      <Text
                        style={{
                          ...styles.rewardPoint_text,
                          marginTop: 0,
                          paddingRight: SizeConfig.width * 2.7,
                        }}>
                        {convertAndRound(
                          rewardsData?.loyalty_data.total_earned_points,
                        )}
                      </Text>
                      <Image
                        style={styles.coinImage}
                        source={require('../../assets/images/details/coin.png')}
                      />
                    </View>
                  </View>
                </View>
              </Card>

              <View style={{marginTop: SizeConfig.height * 2}}>
                <DiverBar />
              </View>

              <Text style={styles.point_Hist_text}>Points History</Text>
              <View style={styles.listContainer}>
                <FlatList
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={false}
                  data={rewardsData?.transactions_data}
                  renderItem={({item, index}) => (
                    <SavingPointhistory
                      purpose={item.purpose}
                      time_of_transaction={convertDateTime(
                        item.time_of_transaction,
                      )}
                      added_points={convertAndRound(item.added_points)}
                      points_used={convertAndRound(item.points_used)}
                      img={
                        item.app_booking === null
                          ? require('../../assets/images/profile/payment.png')
                          : require('../../assets/images/profile/booking.png')
                      }
                    />
                  )}
                  keyExtractor={item => JSON.stringify(item.id)}
                  ListEmptyComponent={
                    <View style={styles.imageContainer}>
                      <Image
                        style={styles.noDataImage}
                        source={require('../../assets/images/profile/no-points-history.png')}
                      />
                      <Text style={styles.text}>
                        Looks like you haven’t used any points
                      </Text>
                    </View>
                  }
                />
              </View>
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
};

export default SavingCorner;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
    },
    border_view: {
      borderWidth: 0.3,
      borderColor: theme.dark ? '#353A50' : '#F2EEEE',
      marginTop: SizeConfig.width * 2.7,
      width: '96%',
      alignSelf: 'center',
    },
    devided_imgae: {
      height: 2.4,
      width: '90%',
      marginTop: SizeConfig.height * 2,
      alignSelf: 'center',
      tintColor: theme.dark
        ? 'rgba(217, 217, 217, 0.4)'
        : 'rgba(217, 217, 217, 1)',
    },
    section: {
      flexDirection: 'row',
      alignItems: 'center',
      alignContent: 'center',
    },
    linearGrid_view: {
      height: SizeConfig.height * 16.4,
      width: '100%',
      marginTop: SizeConfig.width * 5.5,
      borderRadius: SizeConfig.width * 4.4,
    },
    reward_text_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: SizeConfig.width * 5.5,
      marginTop: SizeConfig.width * 5.5,
    },
    reward_point: {
      color: '#000',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.3,
    },
    point_text: {
      color: '#000',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 5,
    },
    second_point_text: {
      color: '#000',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      marginLeft: SizeConfig.width * 1.3,
    },
    arrow_mainView: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 4.1,
      marginTop: SizeConfig.width * 2.7,
      justifyContent: 'space-between',
    },
    howToWork_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: SizeConfig.width * 5.5,
      marginHorizontal: SizeConfig.width * 1.3,
    },
    user_Name_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      color: theme.colors.card,
      marginLeft: SizeConfig.width * 2.7,
      marginRight: SizeConfig.width * 0.5,
    },
    how_ToWork_text: {
      color: theme.dark
        ? theme.colors.textColor01
        : theme.colors.inputIconColor,
      textDecorationLine: 'underline',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.3,
      fontWeight: '500',
    },
    rewardPoint_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.5,
      marginTop: SizeConfig.height * 0.6,
    },
    Point_text_view: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: SizeConfig.width * 2.7,
    },
    card_View: {
      elevation: 0,
      marginTop: SizeConfig.width * 5.5,
      borderRadius: SizeConfig.width * 4.4,
      backgroundColor: theme.colors.card_color,
    },
    point_Hist_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 4,
      marginHorizontal: SizeConfig.width * 1.3,
      marginTop: SizeConfig.width * 2.7,
    },
    reward_coin_view: {
      paddingHorizontal: SizeConfig.width * 2.7,
      paddingBottom: SizeConfig.height * 1.3,
    },
    coinImage: {
      height: SizeConfig.height * 2.3,
      width: SizeConfig.width * 4.6,
      marginLeft: SizeConfig.width * 2,
      objectFit: 'contain',
    },
    noDataImage: {
      height: SizeConfig.width * 30,
      width: SizeConfig.width * 30,
      objectFit: 'contain',
      marginTop: SizeConfig.height * 3,
    },
    imageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
      marginTop: SizeConfig.height * 3,
      fontWeight: '500',
    },
    image: {
      height: SizeConfig.height * 2,
      width: SizeConfig.width * 4.1,
      marginLeft: SizeConfig.width * 1.3,
    },
    listContainer: {
      marginTop: SizeConfig.width * 2.7,
      marginBottom: SizeConfig.height * 8.2,
    },
  });
