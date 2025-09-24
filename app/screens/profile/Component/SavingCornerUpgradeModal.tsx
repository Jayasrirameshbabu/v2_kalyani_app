import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import {Button, showSnackbar} from '../../../globalComponents/GlobalComponents';
import {InfoIcon} from '../../../constants/icons';
import CongratulationModal from './congratulationModal';
import {
  useGetProfileQuery,
  useGetRewardsDataQuery,
  usePointsUpgradeMutation,
} from '../../../redux/slice/profileSlice';
import {useUser} from '../../../hooks/authContext';

interface Props {
  isVisible: boolean;
  onhide: () => void;
  requiredPoints: string;
  memberTo: string;
  benifitedTo: string;
  inauguralPoints: string;
}
type RBSheetRef = {
  open: () => void;
  close: () => void;
};

const SavingCornerUpgradeModal = ({
  isVisible,
  onhide,
  benifitedTo,
  inauguralPoints,
  memberTo,
  requiredPoints,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const refRBSheet = useRef<RBSheetRef>(null);
  const {userId} = useUser();
  const [congratulationModal, setCongratulationModal] = useState(false);
  const [pointsUpgrade, {isLoading, isError, error, isSuccess, data}] =
    usePointsUpgradeMutation();
  const {refetch, data: rewardData} = useGetRewardsDataQuery(userId);
  const {refetch: refetchGetProfile} = useGetProfileQuery(Number(userId));
  useEffect(() => {
    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);

  const UpgradeChnage = () => {
    pointsUpgrade({
      profile_id: Number(userId),
      ipoints: Number(inauguralPoints),
      epoints: 0,
    }).unwrap();
  };

  useEffect(() => {
    if (isSuccess) {
      setCongratulationModal(true);
      onhide();
    }
    if (isError) {
      showSnackbar('Something went wrong, please try again', theme);
    }
    refetch();
    refetchGetProfile();
  }, [isLoading, isSuccess, isError, data]);

  console.log(rewardData, rewardData);

  return (
    <View>
      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        onClose={onhide}
        height={SizeConfig.height * 60}
        closeOnPressMask={true}
        dragOnContent={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.6)',
          },
          container: styles.modalConatiner,
        }}
        customModalProps={{
          statusBarTranslucent: true,
          animationType: 'fade',
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View>
          <Text style={styles.modal_text_support}>Upgrade Membership</Text>
          {requiredPoints &&
          Number(inauguralPoints) >= Number(requiredPoints) ? (
            <View style={{paddingBottom: SizeConfig.height * 2}}>
              <Image
                source={require('../../../assets/images/profile/MemberCoin.png')}
                style={styles.modal_image}
              />
              <View>
                <View>
                  <Text
                    style={[
                      styles.unloack_excequte,
                      {marginTop: SizeConfig.height * 2},
                    ]}>
                    {`Unlock exclusive benefits and upgrade your \nmembership today!`}
                  </Text>
                  <Text style={styles.unloack_excequte}>
                    {`Keep shopping to earn more points and enjoy \neven greater perks.`}
                  </Text>
                </View>
              </View>

              <View
                style={{
                  alignItems: 'center',
                  marginTop: SizeConfig.height,
                }}>
                <Button
                  text="Upgrade"
                  onPress={UpgradeChnage}
                  style={styles.button}
                  textStyle={styles.buttonText}
                  loading={isLoading}
                />
              </View>
            </View>
          ) : (
            <View style={{paddingBottom: SizeConfig.height * 7}}>
              <Image
                source={require('../../../assets/images/profile/Howtoupgrade.png')}
                style={styles.modal_image}
              />
              <View>
                <Text style={styles.firstModal_text}>
                  Looks like you do not have enough points to upgrade your
                  membership.
                </Text>
                <Text
                  style={{
                    ...styles.firstModal_text,
                    marginTop: SizeConfig.height * 0,
                  }}>
                  You are {}
                  <Text
                    style={{
                      ...styles.firstModal_text,
                      marginTop: SizeConfig.height * 0,
                      color: theme.dark
                        ? theme.colors.textColor01
                        : theme.colors.inputIconColor,
                    }}>
                    {requiredPoints} {''}
                  </Text>
                  <Text
                    style={{
                      ...styles.firstModal_text,
                      marginTop: SizeConfig.height * 0,
                    }}>
                    {`points from being eligible for \n${memberTo} Membership`}
                  </Text>
                </Text>
              </View>
            </View>
          )}

          <View style={styles.iconTextMainView}>
            <View style={[styles.iconView]}>
              <InfoIcon color="#FFFFFF" size={SizeConfig.height * 2.4} />
            </View>
            <Text style={styles.converText}>
              Upgrade your membership and enjoy all the benefits of {memberTo}{' '}
              Membership at no extra cost!
            </Text>
          </View>
        </View>
      </RBSheet>
      <CongratulationModal
        isVisible={congratulationModal}
        benifitedTo={benifitedTo}
        memberTo={memberTo}
        onhide={() => {
          setCongratulationModal(false);
        }}
      />
    </View>
  );
};

export default SavingCornerUpgradeModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal_text_support: {
      fontSize: SizeConfig.fontSize * 4.5,
      fontFamily: 'Outfit-Regular',
      fontWeight: '500',
      color: theme.colors.text,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 1.8,
    },
    congrade_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.colors.text,
      marginTop: SizeConfig.height * 4.5,
      textAlign: 'center',
    },
    button: {
      backgroundColor: '#6060EF',
      elevation: theme.dark ? 0 : 2,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      marginTop: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 14,
      width: '50%',
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    modal_image: {
      height: SizeConfig.width * 34,
      width: SizeConfig.width * 34,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 4.8,
      resizeMode: 'contain',
    },
    upgradeTitle: {
      fontFamily: 'Outfit-SemiBold',
      fontSize: SizeConfig.fontSize * 4,
      color: theme.colors.text,
      marginTop: SizeConfig.height * 4.1,
      textAlign: 'center',
    },
    iconTextMainView: {
      flexDirection: 'row',
      width: '100%',
      gap: SizeConfig.width * 5,
      alignItems: 'center',
    },
    iconView: {
      height: SizeConfig.height * 5,
      width: SizeConfig.width * 10,
      backgroundColor: theme.dark ? '#8484DF' : '#6060EF',
      borderRadius: SizeConfig.width * 2.4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    converText: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3,
      maxWidth: '100%',
      color: theme.colors.textFiledPalceHolder,
      flex: 1,
    },
    firstModal_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.colors.text,
      marginTop: SizeConfig.height * 6,
      textAlign: 'center',
    },
    iconTextContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      padding: 10,
    },
    modalConatiner: {
      borderTopLeftRadius: SizeConfig.width * 6,
      borderTopRightRadius: SizeConfig.width * 6,
      paddingTop: SizeConfig.height * 1,
      paddingBottom: SizeConfig.height * 3,
      backgroundColor: theme.colors.background,
      paddingHorizontal: SizeConfig.width * 5,
    },
    unloack_excequte: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      color: theme.colors.textFiledPalceHolder,
      textAlign: 'center',
    },
  });
