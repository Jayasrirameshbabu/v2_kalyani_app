import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import {useGetRewardsDataQuery} from '../../../redux/slice/profileSlice';
import {useUser} from '../../../hooks/authContext';

interface Props {
  isVisible: boolean;
  onhide?: () => void;
  memberTo: string;
  benifitedTo: string;
}
type RBSheetRef = {
  open: () => void;
  close: () => void;
};

const CongratulationModal = ({
  isVisible,
  onhide,
  benifitedTo,
  memberTo,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const refRBSheet = useRef<RBSheetRef>(null);
  const {userId} = useUser();
  // const {refetch, data} = useGetRewardsDataQuery(userId);

  useEffect(() => {
    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);

 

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
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View>
          <View>
            <Text style={styles.modal_text_support}>Upgrade Membership</Text>

            <Image
              source={require('../../../assets/images/profile/Thankyou.png')}
              style={styles.modal_image}
            />
            <Text style={styles.upgradeTitle}>CONGRATULATIONS</Text>
            <Text style={styles.congrade_text}>
              {`You are now a ${memberTo} Member.${'\n'}You'll earn reward points worth ${benifitedTo}% of each \ntransaction.`}
            </Text>
          </View>
        </View>
      </RBSheet>
    </View>
  );
};

export default CongratulationModal;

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
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.colors.text,
      textAlign: 'center',
      fontWeight: '500',
    },
    modalConatiner: {
      borderTopLeftRadius: SizeConfig.width * 6,
      borderTopRightRadius: SizeConfig.width * 6,
      paddingTop: SizeConfig.height * 1,
      paddingBottom: SizeConfig.height * 3,
      backgroundColor: theme.colors.background,
      paddingHorizontal: SizeConfig.width * 5,
    },
    modal_image: {
      height: SizeConfig.width * 40,
      width: SizeConfig.width * 40,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 4.8,
      resizeMode: 'contain',
    },
    upgradeTitle: {
      fontFamily: 'Outfit-SemiBold',
      fontSize: SizeConfig.fontSize * 4,
      color: theme.colors.text,
      marginVertical: SizeConfig.height * 4.1,
      textAlign: 'center',
    },
  });
