import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';

type MembershipLevel =
  | 'Silver Member'
  | 'Gold Member'
  | 'Platinum Member'
  | 'Titanium Member';

type DataType = {
  point: number;
  point_img: any;
  member_shipName:
    | 'Silver Member'
    | 'Gold Member'
    | 'Platinum Member'
    | 'Titanium Member';
  details: string;
  type_img: any;
  line_image: any;
  persentage_point: any;
  detailsNext: any;
  pointsBold: any;
  persentage_pointsecnd: any;
  detailsNextsecnd: any;
  detailsThrird: any;
};

const membershipColors: Record<MembershipLevel, string> = {
  'Silver Member': '#9494A3',
  'Gold Member': '#C17A00',
  'Platinum Member': '#5B5B5B',
  'Titanium Member': '#3596DE',
};

const MemberShipComp: React.FC<DataType> = ({
  point,
  point_img,
  member_shipName,
  details,
  type_img,
  line_image,
  persentage_point,
  detailsNext,
  pointsBold,
  detailsNextsecnd,
  persentage_pointsecnd,
  detailsThrird,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const memberColor = membershipColors[member_shipName];

  return (
    <View style={{...styles.membership_mainView}}>
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.title_text}>{point}</Text>
        {point_img && <Image source={point_img} style={styles.coin_img} />}
      </View>
      <View style={{alignItems: 'center', marginLeft: SizeConfig.width * 2.7}}>
        {type_img && <Image source={type_img} style={styles.madel_img} />}
        {line_image && <Image source={line_image} style={styles.long_img} />}
      </View>
      <View style={{marginLeft: SizeConfig.width * 2.7}}>
        <Text style={{...styles.silver_mem_text, color: memberColor}}>
          {member_shipName}
        </Text>
        <Text numberOfLines={4} style={styles.member_details_text}>
          {details}
          <Text style={{...styles.silver_mem_text,color: theme.dark ? theme.colors.textColor01 : theme.colors.inputIconColor,}}>
            {pointsBold}
          </Text>
          <Text
            numberOfLines={4}
            style={{...styles.member_details_text, color: theme.dark ? theme.colors.textColor01 : theme.colors.inputIconColor,}}>
            {persentage_point}
          </Text>
          <Text numberOfLines={4} style={styles.member_details_text}>
            {detailsNextsecnd}
          </Text>
          <Text
            numberOfLines={4}
            style={{...styles.member_details_text,color: theme.dark ? theme.colors.textColor01 : theme.colors.inputIconColor,}}>
            {persentage_pointsecnd}
          </Text>
          <Text numberOfLines={4} style={{...styles.member_details_text}}>
            {detailsThrird}
          </Text>
          <Text numberOfLines={4} style={[styles.member_details_text]}>
            {detailsNext}
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default MemberShipComp;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    title_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.colors.card,
      width: SizeConfig.width * 13.8,
      textAlign: 'center',
      marginTop: SizeConfig.height * 0.8,
    },
    membership_mainView: {
      flexDirection: 'row',
      alignContent: 'center',
    },
    details_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.3,
      paddingHorizontal: SizeConfig.width * 4.1,
    },
    how_work_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      alignSelf: 'center',
    },
    silver_mem_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.2,
    },
    member_details_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.1,
      maxWidth: '80%',
      color: theme.colors.card,
    },
    coin_img: {
      height: SizeConfig.width * 4,
      width: SizeConfig.width * 4,
      marginLeft: 7,
      marginTop: SizeConfig.height * 0.9,
    },
    madel_img: {
      height: SizeConfig.height * 4.1,
      width: SizeConfig.width * 8.3,
    },
    long_img: {
      height: SizeConfig.height * 9.5,
      width: SizeConfig.width * 1.3,
    },
  });
