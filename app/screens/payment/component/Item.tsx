import React, {useEffect, useState, useCallback} from 'react';
import {View, Text, Pressable} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {Icon} from 'react-native-basic-elements';
import {SizeConfig} from '../../../assets/size/size';
import {
  capitalizeFirstLetter,
  formatPrice,
  formattedDateStr,
} from '../../../globalComponents/GlobalComponents';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {PaymentHistoryItem} from '../../../redux/types/paymentType';
import {getPaymentStatusColor, HeaderSection} from './helper';
import {usePaymentStatusQuery} from '../../../redux/slice/paymentSlice';
import sign from 'jwt-encode';
import {useFocusEffect} from '@react-navigation/native';

interface PaymentListItemProps {
  item: PaymentHistoryItem;
  navigation: StackNavigationProp<RootStackParamList, 'Payment'>;
  styles: any;
  refetchPayments: () => void;
}

interface ChannelIcon {
  name: string;
  type:
    | 'Entypo'
    | 'FontAwesome'
    | 'FontAwesome5'
    | 'MaterialCommunityIcon'
    | 'Feather'
    | 'Fontisto'
    | 'MaterialIcon'
    | 'EvilIcon'
    | 'AntDesign'
    | 'SimpleLineIcon'
    | 'ZocialIcon'
    | 'FoundationIcon'
    | 'Ionicon'
    | 'Octicons'
    | undefined;
}

const channelIconMapping: Record<string, ChannelIcon> = {
  'ARENA Sales': {name: 'shopping-cart', type: 'FontAwesome'},
  'NEXA Sales': {name: 'shopping-cart', type: 'FontAwesome'},
  'Vehicle Service': {name: 'car-repair', type: 'MaterialIcon'},
  'Insurance Renewal': {name: 'file-invoice-dollar', type: 'FontAwesome5'},
  'Used Car- Sales': {name: 'car-side', type: 'MaterialCommunityIcon'},
  'Maruti Driving School': {name: 'steering', type: 'MaterialCommunityIcon'},
  'Accessories Sales': {name: 'shopping-bag', type: 'Feather'},
};

const getIconForChannel = (channel: string): ChannelIcon => {
  return channelIconMapping[channel] || {name: 'shopping-cart', type: 'Entypo'};
};

const Item = ({
  navigation,
  item,
  styles,
  refetchPayments,
}: PaymentListItemProps) => {
  const {theme} = useTheme();
  const {name: iconName, type: iconType} = getIconForChannel(item?.channel!);
  const [encodedToken, setEncodedToken] = useState<string | null>(null);
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const {isSuccess} = usePaymentStatusQuery(encodedToken!, {
    skip: !encodedToken,
  });

  const handlePress = () => {
    if (item.payment_status === 'Pending') {
      const paymentStatus = {
        payment_gateway: item.payment_gateway,
        order_id: item.gateway_order_id,
      };
      const encodedTokens = sign(paymentStatus, 'secret');
      setEncodedToken(encodedTokens);
      if (item.gateway_order_id === null) {
        setShouldNavigate(true);
      }
      if (item.gateway_order_id !== null) {
        navigation.navigate('PaymentRequest', {
          encodedTokens: encodedToken!,
          item: item,
          name: iconName,
          type: iconType,
        });
      }
    } else if (
      item.payment_status === 'Expired' ||
      item.payment_status === 'Failed' ||
      item.payment_status === 'Success'
    ) {
      navigation.navigate('PaymentSuccess', {
        item: item,
        name: iconName,
        type: iconType,
        routeType: 'payment',
      });
    }
  };

  useEffect(() => {
    if (shouldNavigate && item.gateway_order_id === null) {
      refetchPayments();
      navigation.navigate('PaymentRequest', {
        encodedTokens: encodedToken!,
        item: item,
        name: iconName,
        type: iconType,
      });
      setShouldNavigate(false);
    }
  }, [
    shouldNavigate,
    item.gateway_order_id,
    encodedToken,
    refetchPayments,
    navigation,
  ]);

  // useFocusEffect(
  //   useCallback(() => {
  //     if (shouldNavigate && item.gateway_order_id != null && isSuccess) {
  //       refetchPayments();
  //       navigation.navigate('PaymentRequest', {
  //         encodedTokens: encodedToken!,
  //         item: item,
  //         name: iconName,
  //         type: iconType,
  //       });
  //       setShouldNavigate(false); // Reset the flag
  //     }
  //   }, [shouldNavigate, encodedToken, isSuccess, refetchPayments, navigation]),
  // );

  return (
    <Pressable style={styles.listItem} onPress={handlePress}>
      <View style={{flexDirection: 'column'}}>
        <View style={styles.listBody}>
          <View style={styles.imageSectionItem}>
            <View style={styles.imageBorder}>
              <Icon
                name={iconName}
                type={iconType}
                size={SizeConfig.width * 5}
                color={theme.colors.buttonText}
              />
            </View>
          </View>
          <View style={styles.headerSection}>
            <Text style={styles.channelText}>{item.channel}</Text>
            <HeaderSection
              name={capitalizeFirstLetter(item.name)}
              channel="Requested By"
              styles={styles}
              TextStyle1={styles.boldText}
              TextStyle2={styles.subBoldText}
              viewStyle1={{width: '60%'}}
            />
          </View>

          <View style={styles.amountSection}>
            <Text
              style={[
                styles.amountText,
                {color: getPaymentStatusColor(item.payment_status)},
              ]}>
              {formatPrice(item.amount)}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: SizeConfig.width * 2,
          }}>
          <Text style={styles.boldText}>Purpose : </Text>
          <View style={{flex: 1, marginRight: SizeConfig.width * 2}}>
            <Text
              style={styles.subBoldText}
              numberOfLines={1}
              ellipsizeMode="tail">
              {' '}
              {capitalizeFirstLetter(item.purpose!)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.border} />
      <View style={styles.footer}>
        <Text style={styles.valueTextItem}>
          {formattedDateStr(item.created_at!)}
        </Text>
        <Text
          style={[
            styles.paymentStatus,
            {color: getPaymentStatusColor(item.payment_status)},
          ]}>
          {item.payment_status}
        </Text>
      </View>
    </Pressable>
  );
};

export default React.memo(Item);
