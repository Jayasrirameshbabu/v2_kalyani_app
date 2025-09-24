import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {SizeConfig} from '../../../assets/size/size';
import {ServiceOrederItem} from './types';
import {
  Button,
  convertDateTime,
  formatDateTime,
} from '../../../globalComponents/GlobalComponents';
import {CarOrderItem} from '../../../redux/types/profileType';
import FastImage from 'react-native-fast-image';

interface ServiceOrderProps {
  data: ServiceOrederItem[];
  onPress: () => void;
  onContinue: (item: any) => void;
}
interface CarOrderProps {
  data: CarOrderItem[];
  onPress: () => void;
  onPressData: (CarOrderItem: any) => void;
}

interface EmtyData {
  onPress: () => void;
}

export const ServiceOrder: React.FC<ServiceOrderProps> = ({
  data,
  onPress,
  onContinue,
}) => {
  const {theme} = useTheme();
  const styles = useMemo(() => CreateStyles(theme), [theme]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={data}
      contentContainerStyle={{paddingBottom: SizeConfig.height * 4}}
      ListEmptyComponent={<EmtyComponent onPress={onPress} />}
      keyExtractor={item => item.id.toString()}
      renderItem={({item}) => (
        <Pressable style={styles.main_Card} onPress={() => onContinue(item)}>
          <View style={{paddingHorizontal: SizeConfig.width * 2.7}}>
            <FastImage
              source={{uri: item.item_description.images[0]}}
              style={{
                height: SizeConfig.height * 10,
                width: SizeConfig.width * 25,
              }}
              resizeMode={'contain'}
            />
          </View>
          <View style={{paddingHorizontal: SizeConfig.width * 2.7, flex: 1}}>
            <Text style={styles.title}>{item.item_description.title}</Text>
            <Text style={styles.car_name}>{item.model}</Text>
            <View style={styles.border_view} />
            <Text style={styles.book_text}>
              Booking Status :{' '}
              <Text style={[styles.book_text, {color: '#0DA100'}]}>
                {item.booking_status}
              </Text>
            </Text>
            <Text style={styles.book_text}>
              Pickup At :{' '}
              <Text style={styles.date_time}>
                {formatDateTime(item.pickup_slot)}
              </Text>
            </Text>
          </View>
        </Pressable>
      )}
    />
  );
};

export const CarOrder: React.FC<CarOrderProps> = ({
  data,
  onPressData,
  onPress,
}) => {
  const {theme} = useTheme();
  const styles = useMemo(() => CreateStyles(theme), [theme]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      maxToRenderPerBatch={10}
      data={data}
      ListEmptyComponent={<EmtyComponent onPress={onPress} />}
      contentContainerStyle={{paddingBottom: SizeConfig.height * 4}}
      renderItem={({item, index}) => (
        <TouchableOpacity
          onPress={() => onPressData(item)}
          style={styles.Card_main_view}>
          <FastImage
            source={{uri: item.item_description.images[0]}}
            style={styles.img_view}
            resizeMode={'contain'}
          />
          <View style={{paddingHorizontal: SizeConfig.width * 3.5}}>
            <Text style={styles.title_text}>{item.item_description.title}</Text>
            <Text style={styles.title_text}>{item.item_description.color}</Text>
            <View style={styles.border_view} />
            <View style={styles.pay_status_view}>
              <Text style={styles.pay_text}>
                Payment Status :{' '}
                <Text
                  numberOfLines={2}
                  style={{
                    ...styles.pay_text,
                    color:
                      item.booking_id.payment_status === 'Failed'
                        ? '#EA232E'
                        : '#0DA100',
                  }}>
                  {item.booking_id.payment_status}
                </Text>
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  ...styles.pay_text,
                  fontSize: SizeConfig.fontSize * 3,
                }}>
                {convertDateTime(item.booking_id.booked_at)}
              </Text>
            </View>

            <Text
              style={{
                ...styles.pay_text,
                marginTop: SizeConfig.height * 0.68,
              }}>
              Booking Status :{' '}
              <Text
                style={{
                  ...styles.pay_text,
                  color:
                    item.booking_status === 'Pending' ? '#FF6B00' : '#0DA100',
                }}>
                {item.booking_id.booking_status}
              </Text>
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export const EmtyComponent: React.FC<EmtyData> = ({onPress}) => {
  const {theme} = useTheme();
  const styles = useMemo(() => CreateStyles(theme), [theme]);

  return (
    <View>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={require('../../../assets/images/Cart/no-order.png')}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.text}>
            {` Looks like you haven’t made \nany bookings yet`}
          </Text>
        </View>
        <Button
          text="Explore Products"
          onPress={onPress}
          style={styles.button}
          textStyle={styles.buttonText}
        />
      </View>
    </View>
  );
};

export const CreateStyles = (theme: Theme) =>
  StyleSheet.create({
    border_view: {
      borderWidth: 0.3,
      borderColor: theme.dark ? '#353A50' : '#F2EEEE',
      marginTop: SizeConfig.width * 2.7,
    },
    Card_main_view: {
      marginHorizontal: SizeConfig.width * 3.5,
      borderRadius: SizeConfig.width * 4.4,
      borderWidth: theme.dark ? 0 : 1,
      borderColor: '#E9E9E9',
      elevation: 0,
      marginTop: SizeConfig.width * 4,
      paddingBottom: SizeConfig.width * 4,
      backgroundColor: theme.colors.background,
    },
    img_view: {
      height: SizeConfig.height * 17.8,
      width: SizeConfig.width * 58.3,
      alignSelf: 'center',
    },
    pay_status_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: SizeConfig.width * 2.7,
    },
    main_Card: {
      marginHorizontal: SizeConfig.width * 2.7,
      marginTop: SizeConfig.width * 3.5,
      flexDirection: 'row',
      borderRadius: SizeConfig.width * 4.4,
      borderWidth: theme.dark ? 0 : 1,
      borderColor: '#E9E9E9',
      elevation: 0,
      paddingVertical: SizeConfig.height * 2.7,
      backgroundColor: theme.colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.5,
    },
    title: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.8,
    },
    car_name: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.width * 3.3,
      marginTop: SizeConfig.height * 1,
    },
    book_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.width * 3.3,
      marginTop: SizeConfig.height * 1.3,
    },
    date_time: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 2.8,
      marginTop: SizeConfig.height * 1.3,
    },

    pay_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.3,
    },
    image: {
      width: SizeConfig.width * 52,
      height: SizeConfig.height * 25,
      resizeMode: 'contain',
    },

    imageContainer: {
      width: '100%',
      alignItems: 'center',
      marginBottom: SizeConfig.height * 2.5,
      marginTop: SizeConfig.height * 10,
    },
    textContainer: {
      alignItems: 'center',
      height: '12%',
    },
    text: {
      fontSize: SizeConfig.fontSize * 3.8,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'center',
    },
    button: {
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: SizeConfig.width * 4,
      flex: 1,
      backgroundColor: theme.colors.buttonBackgroundColor,
      paddingVertical: SizeConfig.height * 2.25,
      paddingHorizontal: SizeConfig.width * 8,
      marginVertical: SizeConfig.height * 5,
      elevation: theme.dark ? 0 : 5,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 3.7,
      fontWeight: '400',
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
    },
  });
