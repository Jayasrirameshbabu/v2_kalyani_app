import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {ReactNode, useEffect, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../../../assets/size/size';
import {Icon} from 'react-native-basic-elements';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import SavingCornerUpgradeModal from './SavingCornerUpgradeModal';
import {Button} from '../../../globalComponents/GlobalComponents';
import {LayaltyClauseData} from '../../../redux/types/profileType';

interface LoyaltyData {
  balance_points: string;
  business_turnover: string;
  id: number;
  inaugural_points: string;
  inaugural_points_eligible: boolean;
  last_updated_points: Date;
  profile: number;
  total_earned_points: string;
}
interface RewardCompPage {
  onPress?: () => void;
  icon?: ReactNode;
  points: number;
  loyaltyData?: LoyaltyData;
  data?: any;
  memeberShipType?: any;
  layaltyClause?: any;
}

const RewardComp = ({
  onPress,
  icon,
  points,
  loyaltyData,
  memeberShipType,
  layaltyClause,
}: RewardCompPage) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [isModal, setIsModal] = useState(false);
  const [requiredPoints, setRequiredPoints] = useState<number>(0);
  const [memberTo, setMemberTo] = useState<string>('');
  const [benifitedTo, setBenifitedTo] = useState<string>('');
  const inauguralPoints = parseFloat(loyaltyData?.inaugural_points!);

  useEffect(() => {
    const currentMembership = memeberShipType;
    const totalEarnedPoints = loyaltyData?.total_earned_points;
    const nextMembership = layaltyClause?.data.find(
      (item: LayaltyClauseData) => {
        if (currentMembership === 'Member' && item.category === 'Gold')
          return true;
        if (currentMembership === 'Gold' && item.category === 'Platinum')
          return true;
        if (currentMembership === 'Platinum' && item.category === 'Titanium')
          return true;
        return false;
      },
    );
    if (nextMembership) {
      const totalNeedePoint =
        Number(totalEarnedPoints) + Number(loyaltyData?.inaugural_points);
      console.log(totalNeedePoint);

      setRequiredPoints(
        nextMembership.points_upgrade - Number(totalEarnedPoints),
      );
      setMemberTo(nextMembership.category);
      setBenifitedTo(String(Math.round(nextMembership.points_add_per_100)));
    }
  }, [loyaltyData, layaltyClause]);

  const getImageSource = () => {
    if (memeberShipType === 'Titanium')
      return require('../../../assets/images/profile/titanium.png');
    if (memeberShipType === 'Platinum')
      return require('../../../assets/images/profile/platinum.png');
    if (memeberShipType === 'Gold')
      return require('../../../assets/images/profile/gold.png');
    if (memeberShipType === 'Member')
      return require('../../../assets/images/profile/silver.png');
  };

  const handleOpen = () => {
    setIsModal(true);
  };

  return (
    <View>
      <TouchableOpacity onPress={onPress}>
        <LinearGradient
          colors={['#D2C0F4', '#A7C8FA']}
          start={{x: 0, y: 0}}
          end={{x: 0.5, y: 0.5}}
          style={styles.linearGrid_view}>
          <View style={styles.reward_text_view}>
            <Text style={styles.reward_point}>Reward points available</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.point_text}>{points}</Text>
              <Text style={styles.second_point_text}>points</Text>
            </View>
          </View>
          <View style={styles.border_view} />

          <View style={styles.arrow_mainView}>
            <View style={styles.iconContainer}>
              <Image source={getImageSource()} style={styles.iconImage} />
              <Text style={styles.second_point_text}>
                {memeberShipType == 'Member'
                  ? 'Silver Member'
                  : `${memeberShipType} Member`}
              </Text>
            </View>
            {icon ||
              (memeberShipType !== 'Titanium' && (
                <Button
                  onPress={handleOpen}
                  style={styles.upgradeView}
                  text="Upgrade"
                  textStyle={styles.upgradeText}
                  suffixIcon={
                    <Icon
                      type="Feather"
                      name="arrow-up-right"
                      size={18}
                      color="#fff"
                    />
                  }
                />
              ))}
          </View>
          <View>
            <SavingCornerUpgradeModal
              isVisible={isModal}
              onhide={() => {
                setIsModal(false);
              }}
              requiredPoints={String(Math.round(requiredPoints))}
              memberTo={memberTo}
              benifitedTo={benifitedTo}
              inauguralPoints={String(inauguralPoints)}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default RewardComp;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal_image: {
      height: SizeConfig.height * 17.2,
      width: SizeConfig.width * 35,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 2.7,
    },
    upgradeTitle: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      color: '#8A8A8A',
      marginTop: SizeConfig.height * 4.1,
      textAlign: 'justify',
    },
    iconTextMainView: {
      flexDirection: 'row',
      marginTop: SizeConfig.height * 2.8,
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
      color: '#8A8A8A',
      flex: 1,
    },
    linearGrid_view: {
      width: '100%',
      marginTop: SizeConfig.width * 5.5,
      borderRadius: SizeConfig.width * 4.4,
      paddingVertical: SizeConfig.height * 2,
    },
    border_view: {
      borderWidth: SizeConfig.width * 0.05,
      borderColor: '#E0E0E0',
      width: '90%',
      alignSelf: 'center',
      marginVertical: SizeConfig.height * 1.5,
    },
    reward_text_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: SizeConfig.width * 5.5,
      alignItems: 'center',
    },
    reward_point: {
      color: '#000',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.7,
    },
    point_text: {
      color: '#000',
      fontFamily: 'Outfit-SemiBold',
      fontSize: SizeConfig.width * 4.5,
      fontWeight: '500',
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
      justifyContent: 'space-between',
    },
    upgradeView: {
      backgroundColor: '#6563FF',
      borderRadius: SizeConfig.width * 3.8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: SizeConfig.width * 0.5,
      paddingHorizontal: SizeConfig.width * 6,
      paddingVertical: SizeConfig.height * 1.8,
      borderWidth: 0,
    },
    upgradeText: {
      color: '#fff',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.5,
      fontWeight: '500',
    },
    draggableContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    draggableIcon: {
      width: SizeConfig.width * 11.5,
      height: SizeConfig.height * 0.55,
      backgroundColor: '#ccc',
      borderRadius: SizeConfig.width * 0.6,
      marginTop: SizeConfig.height * 1,
    },
    our_support: {
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Regular',
      color: '#8A8A8A',
      alignSelf: 'center',
      marginTop: SizeConfig.height * 2,
    },
    modal_text_support: {
      fontSize: SizeConfig.fontSize * 4.5,
      fontFamily: 'Outfit-Regular',
      fontWeight: '500',
      color: theme.colors.text,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 1.3,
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
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 50,
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      marginTop: SizeConfig.width * 7,
      paddingVertical: SizeConfig.height * 2,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4.1,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    iconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SizeConfig.width * 0.2,
    },
    iconImage: {
      height: SizeConfig.width * 6.4,
      width: SizeConfig.width * 6.4,
      resizeMode: 'contain',
    },
  });
