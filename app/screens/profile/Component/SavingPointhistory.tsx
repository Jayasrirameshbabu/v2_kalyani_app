import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Card } from 'react-native-basic-elements';
import { Theme } from '../../../theme/Theme';
import { useTheme } from '../../../theme/ThemeContext';
import { SizeConfig } from '../../../assets/size/size';
import { TransactionsData } from './types';

const SavingPointhistory: React.FC<TransactionsData> = ({
  points_used,
  added_points,
  time_of_transaction,
  purpose,
  img,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <Card style={styles.Main_card}>
      <View style={styles.card}>
        <Image source={img} style={styles.img_view} />
        <View style={styles.card}>
          <View style={{ marginLeft: 15, width: '50%' }}>
            <Text numberOfLines={1} style={styles.Towards_text}>
              {purpose.split('-')[0]}
            </Text>

            <Text numberOfLines={1} style={styles.balance_text}>
              {purpose.split('-')[1]}
            </Text>
          </View>
          <View style={styles.points_view}>
            <Image
              source={require('../../../assets/images/profile/Asset4.png')}
              style={styles.point_img}
            />

            <View>
              <Text
                style={{
                  ...styles.point_text,
                  color: '#079F04',
                }}>
                + {added_points} Pts
              </Text>
              <Text
                style={{
                  ...styles.point_text,
                  color: '#EA232E',
                }}>
                  -  {points_used} Pts
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.border_view} />
      <Text style={styles.date_time}>{time_of_transaction}</Text>
    </Card>
  );
};

export default SavingPointhistory;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    Main_card: {
      borderRadius: SizeConfig.width * 3.3,
      elevation: 0,
      bottom: SizeConfig.height * 1.3,
      marginTop: SizeConfig.height * 1.3,
      backgroundColor: theme.colors.card_color,
    },
    card: {
      flexDirection: 'row',
      alignSelf: 'center',
      justifyContent: 'space-between',
    },
    img_view: {
      height: SizeConfig.width * 14,
      width: SizeConfig.width * 14,
      resizeMode: 'contain',
    },
    Towards_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.6,
      color: theme.dark ? theme.colors.textColor01 : theme.colors.inputIconColor,
    },
    balance_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.3,
      color: theme.colors.card,
      marginTop: SizeConfig.height * 0.68,
    },
    points_view: {
      paddingLeft: SizeConfig.width * 5.5,
      flexDirection: 'row',
      alignItems: 'center',
    },
    point_img: {
      height: SizeConfig.height * 2.7,
      width: SizeConfig.width * 4.1,
      top: -5,
    },
    point_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.5,
      paddingLeft: SizeConfig.width * 2.2,
    },
    border_view: {
      borderWidth: 0.3,
      borderColor: theme.dark ? '#353A50' : '#F2EEEE',
      marginTop: SizeConfig.width * 2.7,
    },
    date_time: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.3,
      marginTop: SizeConfig.height * 2,
      paddingLeft: SizeConfig.width * 2.8,
    },
  });
