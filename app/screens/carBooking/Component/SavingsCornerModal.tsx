import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
  Modal as RNModal,
  TextInput,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import Modal from 'react-native-modal';
import {DiverBar, SharpLineLight} from '../../../globalComponents/dividerLine';
import {Button, showSnackbar} from '../../../globalComponents/GlobalComponents';
import {PlusIcon} from '../../../constants/icons';
import {useGetRewardsDataQuery} from '../../../redux/slice/profileSlice';
import {useUser} from '../../../hooks/authContext';
import {convertAndRound} from '../../profile/SavingCorner';
import {Icon} from 'react-native-basic-elements';
import CelebrationModal from './celebrationModal';

const SavingsCornerModal = ({
  isModalVisible,
  setIsModalVisible,
  handleRedeemPoints,
  handleInfo,
  totalUptoPoint,
}: any) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();
  const [addedPoints, setAddedPoints] = useState<string>('');
  const [earnedPoints, setEarnedPoints] = useState<string>('');
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [savedAmount, setSavedAmount] = useState<number>(0);
  const [isAddedEarned, setIsAddedEarned] = useState<boolean>(false);
  const [isAddedInaugural, setIsAddedInaugural] = useState<boolean>(false);
  const {
    data: rewardsData,
    isLoading,
    refetch,
  } = useGetRewardsDataQuery(userId);

  const upToPoint = totalUptoPoint;
  const availableBalancePoints =
    convertAndRound(rewardsData?.loyalty_data.balance_points) || 0;
  const availableInauguralPoints =
    convertAndRound(rewardsData?.loyalty_data.inaugural_points) || 0;
  const points = availableBalancePoints + availableInauguralPoints;

  const validateAndSetPoints = useCallback(
    (
      points: number,
      availablePoints: number,
      setter: React.Dispatch<React.SetStateAction<string>>,
      field: string,
    ) => {
      if (points <= availablePoints) {
        setter(points.toString());
      } else if (points > availablePoints) {
        showSnackbar(
          `Value Should Not Exceed Available ${field} ${availablePoints}`,
          theme,
        );
      }
    },
    [theme],
  );

  const handleAddPoints = (text: string) => {
    const points = parseInt(text) || 0;
    validateAndSetPoints(
      points,
      availableInauguralPoints,
      setAddedPoints,
      'Inaugural Points',
    );
  };

  const handleEarnedPoints = (text: string) => {
    const points = parseInt(text) || 0;
    validateAndSetPoints(
      points,
      availableBalancePoints,
      setEarnedPoints,
      'Earned Points',
    );
  };

  const calculateAndSetTotals = useCallback(() => {
    const added = parseInt(addedPoints) || 0;
    const earned = parseInt(earnedPoints) || 0;
    const total = added + earned;

    if (total <= upToPoint) {
      setTotalPoints(total);
      setSavedAmount(total / 2);
    } else {
      showSnackbar(
        `You can only add up to ${upToPoint} points in total`,
        theme,
      );
      setIsAddedInaugural(false);
      setIsAddedEarned(false);
    }
  }, [addedPoints, earnedPoints, upToPoint, theme]);

  const handleRedeem = () => {
    const added = parseInt(addedPoints) || 0;
    const earned = parseInt(earnedPoints) || 0;
    // if (added <= availableBalancePoints && earned <= availableInauguralPoints) {
    //   handleRedeemPoints(savedAmount, earned, added, totalPoints);
    //   setIsModalVisible(false);
    // } else {
    //   showSnackbar('Please enter valid available points', theme);
    // }
    handleRedeemPoints(savedAmount, earned, added, totalPoints);
    setIsModalVisible(false);
  };

  const toggleEarnedPoints = () => {
    if (parseInt(earnedPoints) === 1) {
      showSnackbar('Please enter more than one point.', theme);
      return;
    }

    if (isAddedEarned) {
      setEarnedPoints('');
      setIsAddedEarned(false);
    } else {
      setIsAddedEarned(true);
    }
    Keyboard.dismiss();
  };

  const toggleInauguralPoints = () => {
    if (parseInt(addedPoints) === 1) {
      showSnackbar('Please enter more than one point.', theme);
      return;
    }
    if (isAddedInaugural) {
      setAddedPoints('');
      setIsAddedInaugural(false);
    } else {
      setIsAddedInaugural(true);
    }

    Keyboard.dismiss();
  };

  useEffect(() => {
    calculateAndSetTotals();
  }, [isAddedInaugural, isAddedEarned]);

  useEffect(() => {
    refetch();
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <>
      {!isLoading && points > 0 ? (
        <Modal
          animationIn="slideInUp"
          onBackButtonPress={() => setIsModalVisible(false)}
          isVisible={isModalVisible}
          onBackdropPress={() => setIsModalVisible(false)}
          style={styles.modal}
          avoidKeyboard
          accessibilityViewIsModal>
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.modalContainer}>
              <Image
                source={require('../../../assets/images/details/coin-image.png')}
                style={styles.coins}
              />
              <View>
                <Text style={styles.header}>SAVINGS CORNER</Text>
                <Text
                  style={[
                    styles.pointsText,
                    {
                      color: theme.colors.text,
                      textAlign: 'right',
                      paddingBottom: SizeConfig.height,
                      fontSize: SizeConfig.fontSize * 3.5,
                    },
                  ]}>
                  {`You can use up to ${upToPoint} Points`}
                </Text>

                <View style={styles.container}>
                  <Text
                    style={[
                      styles.pointsText,
                      {
                        color: '#8484DF',
                      },
                    ]}>
                    Earned Points :
                  </Text>
                  <Text style={styles.points}>
                    {availableBalancePoints.toLocaleString('en-IN')}
                  </Text>
                  <View style={{alignSelf: 'center'}}>
                    <Image
                      style={styles.coinImage}
                      source={require('../../../assets/images/details/coin.png')}
                    />
                  </View>
                </View>

                <View style={styles.textFiledInputContainer}>
                  <TextInput
                    style={styles.textInput}
                    value={earnedPoints}
                    onChangeText={handleEarnedPoints}
                    keyboardType="number-pad"
                    placeholder="Enter Earned Points"
                    placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
                    editable={isAddedEarned === false}
                  />
                  <Pressable
                    onPress={() => {
                      if (earnedPoints !== '') {
                        toggleEarnedPoints();
                      }
                    }}
                    hitSlop={50}>
                    <Icon
                      size={SizeConfig.height * 3.8}
                      color={theme.colors.text}
                      name={isAddedEarned ? 'remove-circle' : 'add-circle'}
                      type="Ionicon"
                    />
                  </Pressable>
                </View>
                <View style={styles.container}>
                  <Text style={[styles.pointsText, {color: '#8484DF'}]}>
                    Inaugural Points :
                  </Text>
                  <Text style={styles.points}>
                    {rewardsData?.loyalty_data.inaugural_points_eligible
                      ? availableInauguralPoints.toLocaleString('en-IN')
                      : 0}
                  </Text>

                  <View style={{alignSelf: 'center'}}>
                    <Image
                      style={styles.coinImage}
                      source={require('../../../assets/images/details/coin.png')}
                    />
                  </View>
                </View>
                <View style={styles.textFiledInputContainer}>
                  <TextInput
                    style={styles.textInput}
                    value={addedPoints}
                    onChangeText={handleAddPoints}
                    keyboardType="number-pad"
                    placeholder="Enter Inaugural Points"
                    placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
                    editable={
                      rewardsData?.loyalty_data.inaugural_points_eligible ===
                        true &&
                      rewardsData?.loyalty_data.inaugural_points !== '0' &&
                      isAddedInaugural === false
                    }
                  />
                  <Pressable
                    onPress={() => {
                      if (addedPoints !== '') {
                        toggleInauguralPoints();
                      }
                    }}>
                    <Icon
                      size={SizeConfig.height * 3.8}
                      color={theme.colors.text}
                      name={isAddedInaugural ? 'remove-circle' : 'add-circle'}
                      type="Ionicon"
                    />
                  </Pressable>
                </View>

                <View style={{marginTop: SizeConfig.height * 2}}>
                  <SharpLineLight />
                </View>

                <View style={styles.container}>
                  <Text style={[styles.pointsText, {color: theme.colors.text}]}>
                    Added Points :
                  </Text>
                  <Text style={styles.addedPoints}>{totalPoints}</Text>
                  <View
                    style={{
                      width: SizeConfig.width * 10,
                      height: SizeConfig.width * 10,
                    }}>
                    <Image
                      style={{
                        width: '100%',
                        height: '100%',
                      }}
                      source={require('../../../assets/images/global/coinGif.gif')}
                    />
                  </View>
                </View>

                {savedAmount > 0 && (
                  <>
                    <View style={{marginTop: SizeConfig.width * 1}}>
                      <Text style={styles.footer}>
                        You will save{' '}
                        <Text
                          style={[
                            styles.footer,
                            [
                              {
                                color: '#40A055',
                                fontFamily: 'Outfit-SemiBold',
                                fontSize: SizeConfig.fontSize * 3.5,
                              },
                            ],
                          ]}>
                          ₹ {savedAmount}
                        </Text>{' '}
                        on this payment
                      </Text>
                    </View>
                    <Button
                      text="REDEEM POINTS"
                      style={styles.button}
                      textStyle={styles.buttonText}
                      onPress={handleRedeem}
                    />
                    <Pressable onPress={handleInfo}>
                      <Text style={styles.moreInfo}>MORE INFO</Text>
                    </Pressable>
                  </>
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      ) : (
        <RNModal
          visible={isModalVisible}
          transparent
          animationType="fade"
          statusBarTranslucent={true}
          onRequestClose={() => setIsModalVisible(false)}>
          <TouchableWithoutFeedback onPress={() => setIsModalVisible(false)}>
            <View style={styles.NoDatamodalContainer}>
              <View style={styles.modalContent}>
                <Text
                  style={[styles.header, {marginTop: SizeConfig.height * 1}]}>
                  SAVINGS CORNER
                </Text>
                <Image
                  style={styles.noDataImage}
                  source={require('../../../assets/images/profile/no-points-history.png')}
                />
                <Text
                  style={[
                    styles.header,
                    {fontSize: SizeConfig.fontSize * 3.5},
                  ]}>
                  Don't Have Any Purchase Points
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </RNModal>
      )}
    </>
  );
};

export default SavingsCornerModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    modalContainer: {
      backgroundColor: theme.colors.background,
      paddingTop: SizeConfig.height * 6,
      paddingHorizontal: SizeConfig.width * 6.5,
      borderTopLeftRadius: SizeConfig.width * 8,
      borderTopRightRadius: SizeConfig.width * 8,
      paddingBottom: SizeConfig.height * 2.5,
    },
    coins: {
      position: 'absolute',
      alignSelf: 'center',
      top: -SizeConfig.height * 6,
      width: SizeConfig.width * 25,
      height: SizeConfig.width * 25,
      resizeMode: 'contain',
    },
    header: {
      fontFamily: theme.dark ? 'Outfit-Medium' : 'Outfit-SemiBold',
      fontWeight: theme.dark ? '500' : '600',
      fontSize: SizeConfig.width * 3.8,
      color: theme.colors.text,
      paddingBottom: SizeConfig.height * 1.2,
      textAlign: 'center',
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 2.2,
      paddingVertical: SizeConfig.height,
    },
    pointsText: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontWeight: '500',
    },
    points: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.8,
      color: theme.dark ? '#fff' : '#7A7A7A',
      fontWeight: '500',
      paddingHorizontal: SizeConfig.width * 3,
    },
    addedPoints: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.8,
      color: theme.dark ? '#fff' : '#7A7A7A',
      fontWeight: '500',
      paddingLeft: SizeConfig.width * 3,
    },
    coinImage: {
      width: SizeConfig.width * 3.5,
      height: SizeConfig.width * 3.5,
      resizeMode: 'contain',
    },
    textFiledInputContainer: {
      backgroundColor: theme.colors.textFiledBg01,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 3.8,
      paddingHorizontal: SizeConfig.width * 2.5,
      marginVertical: SizeConfig.height * 0.1,
      height: SizeConfig.height * 6.5,
      borderColor: theme.colors.textFiledBgBorder,
      borderWidth: SizeConfig.width * 0.3,
    },
    iconImage: {},
    footer: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.7,
      color: theme.colors.text,
      textAlign: 'center',
      fontWeight: '500',
    },
    button: {
      marginTop: SizeConfig.height * 2.5,
      paddingVertical: SizeConfig.height * 2.2,
      borderRadius: SizeConfig.width * 3.8,
    },
    buttonText: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.7,
    },
    moreInfo: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 2.8,
      textAlign: 'right',
      fontWeight: '500',
      marginTop: SizeConfig.height,
      color: '#8484DF',
      textDecorationLine: 'underline',
      paddingHorizontal: SizeConfig.width * 2,
    },
    textInput: {
      flex: 1,
      fontSize: SizeConfig.width * 3.4,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    NoDatamodalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      padding: SizeConfig.width * 7,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      width: '90%',
    },
    noDataImage: {
      height: SizeConfig.width * 30,
      width: SizeConfig.width * 30,
      objectFit: 'contain',
      marginTop: SizeConfig.height * 3,
      marginBottom: SizeConfig.height * 3,
    },
  });
