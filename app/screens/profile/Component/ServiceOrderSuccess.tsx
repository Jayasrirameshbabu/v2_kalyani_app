import {StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import {useTheme} from '../../../theme/ThemeContext';
import FastImage from 'react-native-fast-image';
import {SizeConfig} from '../../../assets/size/size';
import {
  AppBarComponent,
  Button,
  formatDateTime,
} from '../../../globalComponents/GlobalComponents';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {Theme} from '../../../theme/Theme';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'ServiceOrderSuccess'>;
  route: any;
}

const ServiceOrderSuccess: FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const SingleServiceData = route.params.SingleServiceData;

  return (
    <View style={{flex: 1}}>
      <AppBarComponent
        text="YOUR ORDERS"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
      />
      <View style={styles.cardContainer}>
        <View style={styles.imageContainer}>
          <FastImage
            style={styles.carimage}
            source={{uri: SingleServiceData?.item_description.images[0]}}
            resizeMode={FastImage.resizeMode.contain}
          />
        </View>
        <View style={styles.carDetails}>
          <View
            style={{
              marginBottom: SizeConfig.width,
            }}>
            <Text style={styles.cartitle}>
              {SingleServiceData?.item_description?.title}
            </Text>
          </View>
          <Text style={styles.carColor}>
            Pickup At: {formatDateTime(SingleServiceData?.pickup_slot)}
          </Text>
        </View>
      </View>
      <View style={styles.main_text_view}>
        <Text style={styles.service_booking_text}>
          Service Booking Confirmed
        </Text>
        <FastImage
          source={require('../../../assets/images/profile/serviceSuccess.png')}
          style={{
            height: SizeConfig.height * 16,
            width: SizeConfig.width * 36,
            marginTop: SizeConfig.height * 1.5,
          }}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.touch_soon_text}>
          {' '}
          Sit back and relax—our team will be in touch soon.
        </Text>
        <Text style={styles.need_support_text}>Need Support ?</Text>
        <View
          style={{
            alignItems: 'center',
            paddingBottom: SizeConfig.height * 2,
          }}>
          <Button
            text="Contact Us"
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={() => navigation.navigate('ContactUs')}
          />
        </View>
      </View>
    </View>
  );
};

export default ServiceOrderSuccess;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    button: {
      backgroundColor: '#6060EF',
      justifyContent: 'center',
      height: SizeConfig.height * 7.5,
      width: SizeConfig.width * 49.5,
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1,
      elevation: SizeConfig.width * 1.3,
    },
    service_booking_text: {
      color: theme.colors.inputIconColor,
      fontFamily: 'Outfit-SemiBold',
      fontSize: SizeConfig.fontSize * 4.2,
      paddingVertical: SizeConfig.width * 4,
    },
    touch_soon_text: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.8,
      paddingVertical: SizeConfig.width * 8,
      textAlign: 'center',
      maxWidth: '70%',
    },
    need_support_text: {
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      fontSize: SizeConfig.fontSize * 4.2,
      paddingVertical: SizeConfig.width * 4,
      textAlign: 'center',
      maxWidth: '70%',
      marginTop: SizeConfig.height * 2,
    },
    cardContainer: {
      backgroundColor: theme.dark ? '#51556C' : '#F4F4FF',
      flexDirection: 'row',
      padding: SizeConfig.width * 4,
      borderRadius: SizeConfig.width * 3,
      marginTop: SizeConfig.width * 9,
      gap: SizeConfig.width * 4,
      marginHorizontal: SizeConfig.width * 4,
    },

    imageContainer: {
      backgroundColor: theme.dark ? '#353A50' : '#fff',
      width: SizeConfig.width * 26,
      height: SizeConfig.height * 12,
      borderRadius: SizeConfig.width * 4,
    },
    carimage: {
      alignSelf: 'center',
      width: SizeConfig.width * 23,
      height: SizeConfig.height * 12,
      resizeMode: 'contain',
    },
    carDetails: {
      justifyContent: 'center',
      flexWrap: 'wrap',
      flex: 1,
    },
    cartitle: {
      fontSize: SizeConfig.fontSize * 3.6,
      fontFamily: 'Outfit-SemiBold',
      color: theme.colors.text,
      fontWeight: '600',
    },
    carColor: {
      fontSize: SizeConfig.fontSize * 3.1,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      // paddingTop: SizeConfig.height,
    },
    main_text_view: {
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: SizeConfig.width * 7,
      marginTop: SizeConfig.height * 3.5,
    },
  });
