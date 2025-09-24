import {
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {AppButton, Icon, StatusBar} from 'react-native-basic-elements';
import ProfileCard from './Component/ProfileCard';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import RewardComp from './Component/RewardComp';
import {DiverBar} from '../../globalComponents/dividerLine';
import {removeUserDetails} from '../../utils/Utils';
import {useUser} from '../../hooks/authContext';
import LoginModal from './Component/LoginModal';
import LoginBottomSheetModal from '../auth/LoginModal/loginBottomSheet';
import {
  useGetProfileQuery,
  useGetRewardsDataQuery,
} from '../../redux/slice/profileSlice';
import {convertAndRound} from './SavingCorner';
import {GlobalStyles} from '../../styles/GlobalStyles';
import {Button} from '../../globalComponents/GlobalComponents';
import {RewardPointsPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {useNetwork} from '../../hooks/networkProvider';

interface ProfilePage {
  navigation: StackNavigationProp<RootStackParamList, 'Profile'>;
  onPress?: () => void;
}

const Profile = ({navigation}: ProfilePage) => {
  const [modalVisible, setModalVisible] = useState(false);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const isFocused = useIsFocused();
  const {userName, userNumber, setUserDetails, userId} = useUser();
  const [checkUser, setCheckUser] = useState(false);
  const [profileVerfied, setProfileVerfied] = useState(false);
  const {
    data: rewardsData,
    isSuccess: rewardDataSuccess,
    isLoading,
  } = useGetRewardsDataQuery(userId);
  const {data, isSuccess} = useGetProfileQuery(Number(userId));
  useFocusEffect(
    useCallback(() => {
      if (userId === '') {
        setCheckUser(true);
      }
    }, [userId]),
  );

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  const handleLogout = async () => {
    try {
      await removeUserDetails();
      setUserDetails('', '', '');
    } catch (error) {
      console.log('Error logging out:', error);
    } finally {
      setModalVisible(false);
    }
  };
  const handleLogin = () => {
    setCheckUser(true);
  };

  useEffect(() => {
    if (isSuccess && data && data.data.length > 0) {
      if (data.data[0].verified_profile) {
        setProfileVerfied(true);
      } else {
        setProfileVerfied(false);
      }
    } else {
      setProfileVerfied(false);
    }
  }, [isSuccess, data]);

  const Data = [
    {
      id: '1',
      title: 'Profile Verification',
      icon: {
        name: 'person',
        type: 'Ionicons',
      },
      handleChange: () =>
        navigation.navigate('VerificationStatus', {
          isProfileVerified: profileVerfied,
        }),
    },
    {
      id: '2',
      title: 'Your Orders',
      icon: {
        name: 'shopping-cart',
        type: 'Entypo',
      },
      handleChange: () => navigation.navigate('OrderPage'),
    },
    {
      id: '3',
      title: 'Addresses',
      icon: {
        name: 'home',
        type: 'Entypo',
      },
      handleChange: () => navigation.navigate('Address'),
    },
    {
      id: '4',
      title: 'theme_check',
      icon: {
        name: 'circle-half-full',
        type: 'MaterialCommunityIcon',
      },
    },
  ];

  const DataTwo = [
    {
      id: '5',
      title: 'Terms and Conditions',
      icon: {
        name: 'microsoft-xbox-controller-menu',
        type: 'MaterialCommunityIcon',
      },
      handleChange: () => {
        navigation.navigate('WebViewScreen', {
          title: 'Terms and Conditions',
          uri: 'https://www.kalyani.kalyanicrm.com/Terms_and_condition.html',
        });
      },
    },
    {
      id: '6',
      title: 'Contact Us',
      icon: {
        name: 'contact-support',
        type: 'MaterialIcon',
      },
      handleChange: () => navigation.navigate('ContactUs'),
    },
    {
      id: '7',
      title: 'Privacy Policy',
      icon: {
        name: 'policy',
        type: 'MaterialIcon',
      },
      handleChange: () => {
        navigation.navigate('WebViewScreen', {
          title: 'Privacy Policy',
          uri: 'https://www.kalyani.kalyanicrm.com/Privacy_policy.html',
        });
      },
    },
    {
      id: '8',
      title: 'Cancellation & Refund Policy',
      icon: {
        name: 'document-text-sharp',
        type: 'Ionicon',
      },

      handleChange: () => {
        navigation.navigate('WebViewScreen', {
          title: 'Cancellation & Refund Policy',
          uri: 'https://www.kalyani.kalyanicrm.com/Cancellation_and_Refund_Policy.html',
        });
      },
    },
    {
      id: '9',
      title: 'About Us',
      icon: {
        name: 'alert-circle',
        type: 'Ionicon',
      },
      handleChange: () => navigation.navigate('AboutUs'),
    },
    {
      id: '10',
      title: 'Log Out',
      icon: {
        name: 'log-out',
        type: 'Entypo',
      },
      handleChange: toggleModal,
    },
  ];

  console.log(data, 'ssssssssssssssssssssssssssssssssss');

  return (
    <View style={GlobalStyles.container}>
      {isFocused && (
        <StatusBar
          backgroundColor={theme.colors.mainBackground}
          translucent={false}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
      )}
      <SafeAreaView style={styles.mainContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {userId ? (
            <>
              <View style={styles.total_main_view}>
                <Image
                  style={styles.avatar}
                  source={require('../../assets/images/profile/avatar.png')}
                />
                <View>
                  <View style={styles.userRow}>
                    <Text style={styles.name_text}>
                      {userName?.toUpperCase()}
                    </Text>
                    {profileVerfied ? (
                      <Icon
                        name="verified"
                        type="MaterialIcon"
                        color={'#079e05'}
                        size={SizeConfig.width * 4.2}
                      />
                    ) : null}
                  </View>
                  <Text style={styles.email_text}>{userNumber}</Text>
                </View>
              </View>
              <View>
                {(isLoading === true && rewardsData === undefined) ||
                data?.data[0] === undefined ? (
                  <RewardPointsPlaceHolder />
                ) : (
                  <RewardComp
                    points={convertAndRound(
                      rewardsData?.loyalty_data.balance_points,
                    )}
                    icon={
                      <Icon
                        name={'keyboard-arrow-right'}
                        type={'MaterialIcon'}
                        size={SizeConfig.width * 6}
                        color={'#000'}
                      />
                    }
                    onPress={() => navigation.navigate('SavingCorner')}
                    memeberShipType={data?.data[0].membership}
                    loyaltyData={rewardsData?.loyalty_data}
                  />
                )}
              </View>
            </>
          ) : (
            <LoginModal onPress={handleLogin} />
          )}
          {checkUser && (
            <LoginBottomSheetModal
              onHide={() => setCheckUser(false)}
              onLoginSuccess={() => console.log('user')}
            />
          )}
          <View style={styles.listContainer}>
            {userId !== '' ? (
              Data.map((item, index) => (
                <View key={index}>
                  <ProfileCard
                    title={item.title}
                    iconName={item.icon.name}
                    iconType={item.icon.type}
                    onPress={item.handleChange}
                  />
                </View>
              ))
            ) : (
              <View>
                <ProfileCard
                  title={Data[Data.length - 1].title}
                  iconName={Data[Data.length - 1].icon.name}
                  iconType={Data[Data.length - 1].icon.type}
                  onPress={Data[Data.length - 1].handleChange}
                />
              </View>
            )}
          </View>

          <View>
            <DiverBar />
          </View>
          <Text style={styles.more_text}>More</Text>
          <View style={styles.listContainer}>
            {DataTwo.map((item, index) => {
              if (item.title === 'Log Out' && userId === '') {
                return null;
              }
              return (
                <View key={index}>
                  <ProfileCard
                    title={item.title}
                    iconName={item.icon.name}
                    iconType={item.icon.type}
                    onPress={item.handleChange}
                  />
                </View>
              );
            })}
          </View>
        </ScrollView>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          statusBarTranslucent={true}
          onRequestClose={() => setModalVisible(false)}>
          <View style={styles.centeredView}>
            <View style={styles.modal_main_view}>
              <Text style={styles.logOut_text}>LOG OUT</Text>
              <Image
                source={require('../../assets/images/profile/Asset25.png')}
                style={styles.img_view}
              />
              <Text style={styles.areYou_text}>
                Are you sure you want to log out ?
              </Text>
              <Button
                text="LOG OUT"
                style={styles.logout_view}
                onPress={handleLogout}
                textStyle={styles.logout_text}
              />
              <Button
                text="CANCEL"
                style={styles.cancel_view}
                onPress={() => setModalVisible(false)}
                textStyle={styles.cancel_text}
              />
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
};

export default Profile;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
      paddingHorizontal: SizeConfig.width * 5,
      paddingBottom: SizeConfig.height * 8,
    },
    userRow: {
      flexDirection: 'row',
      alignItems: 'center',
      alignContent: 'center',
      gap: SizeConfig.width,
    },
    total_main_view: {
      flexDirection: 'row',
      paddingTop: SizeConfig.height * 3.5,
      alignItems: 'center',
      gap: SizeConfig.width * 3,
      // marginBottom: SizeConfig.height * 1.5,
    },

    more_text: {
      fontFamily: 'Outfit-Medium',
      color: theme.colors.card,
      marginHorizontal: SizeConfig.width * 5.5,
      fontSize: SizeConfig.fontSize * 4,
      marginTop: SizeConfig.height * 2,
    },
    profile_right: {
      height: SizeConfig.height * 2.1,
      width: SizeConfig.width * 4.4,
    },
    name_text: {
      color: theme.colors.card,
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    email_text: {
      color: theme.colors.card,
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
    },
    linearGrid_view: {
      height: SizeConfig.width * 31,
      width: '90%',
      marginTop: SizeConfig.width * 5.5,
      borderRadius: SizeConfig.width * 4.4,
      alignSelf: 'center',
    },
    border_view: {
      borderWidth: 0.3,
      borderColor: '#E0E0E0',
      width: '90%',
      alignSelf: 'center',
      marginTop: SizeConfig.height * 1.3,
    },
    reward_text_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: SizeConfig.width * 5.5,
      marginTop: SizeConfig.width * 5.5,
      alignItems: 'center',
    },
    reward_point: {
      color: '#000',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.7,
    },
    point_text: {
      color: '#000',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 5,
    },
    second_point_text: {
      color: '#000',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.7,
      marginLeft: 5,
    },
    arrow_mainView: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 5.5,
      marginTop: SizeConfig.width * 4.1,
      justifyContent: 'space-between',
    },

    centeredView: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: theme.dark
        ? 'rgba(0, 0, 0, 0.7)'
        : 'rgba(210, 210, 210, 0.8)',
    },
    modal_main_view: {
      backgroundColor: theme.colors.background,
      elevation: SizeConfig.width * 1.3,
      marginHorizontal: SizeConfig.width * 5.5,
      borderRadius: SizeConfig.width * 3.3,
      padding: SizeConfig.width * 6,
    },
    logOut_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 4.2,
      alignSelf: 'center',
      fontWeight: '500',
    },
    img_view: {
      height: SizeConfig.height * 19.5,
      width: SizeConfig.width * 41.3,
      alignSelf: 'center',
      marginTop: SizeConfig.width * 11.1,
    },
    areYou_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.7,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 5,
      marginBottom: SizeConfig.height * 3,
    },
    cancel_view: {
      backgroundColor: '#313180',
      borderRadius: SizeConfig.width * 3.3,
      marginTop: SizeConfig.width * 2.7,

      paddingVertical: SizeConfig.height * 2.5,
    },
    cancel_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#fff',
      fontWeight: '500',
    },
    logout_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#fff',
      fontWeight: '500',
    },
    logout_view: {
      backgroundColor: '#6060EF',
      borderRadius: SizeConfig.width * 3.4,
      paddingVertical: SizeConfig.height * 2.5,
    },
    avatar: {
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 14,
      objectFit: 'contain',
    },
    listContainer: {flex: 1, marginVertical: SizeConfig.height * 2},
  });
