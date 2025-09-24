import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {Card, Icon} from 'react-native-basic-elements';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';
import {
  AppBarComponent,
  Button,
  capitalizeFirstLetter,
} from '../../globalComponents/GlobalComponents';
import Geocoder from 'react-native-geocoding';
import LocationFetchAddressModal from './Component/locationFetch';
import {useGetAddressQuery} from '../../redux/slice/addressSlice';
import {StaticScreenPlaceHolder} from '../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {
  ErrorComponent,
  NetworkErrorComponent,
} from '../../globalComponents/errorComponent';
import {useUser} from '../../hooks/authContext';
import {LocationaddedIcon, PlusIcon} from '../../constants/icons';
import {formatAddress} from '../../globalComponents/addressModal';
import {useNetwork} from '../../hooks/networkProvider';

type AddressData = {
  img: any;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
};

type AddressScreen = {
  navigation: any;
};

const Address = ({navigation}: AddressScreen) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<AddressData | null>();
  const {isConnected} = useNetwork();
  Geocoder.init('AIzaSyAH76PzrzUmCDKzbQFI9bqveYlWTlR9kX8');
  const {data, isLoading, error, isSuccess, refetch, isError} =
    useGetAddressQuery(Number(userId));

  const closeModale = () => {
    setModalVisible(false);
  };

  const handleSaveAddress = () => {
    refetch();
  };

  return (
    <View style={{flex: 1, backgroundColor: theme.colors.background}}>
      <StatusBar
        backgroundColor={theme.colors.background}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.backgroundColor03}}>
        <AppBarComponent text="Address" />

        {isLoading ? (
          <StaticScreenPlaceHolder />
        ) : isError ? (
          <ErrorComponent onPress={handleSaveAddress} />
        ) : !isConnected ? (
          <NetworkErrorComponent onPress={handleSaveAddress} />
        ) : (
          <View style={{flex: 1}}>
            <View style={styles.main_View}>
              <Text style={styles.adress_text}>My Addresses</Text>
              <Button
                style={[styles.app_Button, {backgroundColor: '#6060EF'}]}
                textStyle={styles.app_button_text}
                onPress={() => {
                  setSelectedAddress(null);
                  setModalVisible(true);
                }}
                text={'Add New'}
                icon={<PlusIcon color="#fff" size={SizeConfig.width * 5} />}
              />
            </View>
            <View style={{marginTop: SizeConfig.width * 2.7, flex: 1}}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={data?.data.profile_address
                  .slice()
                  .sort((a, b) => b.id - a.id)}
                renderItem={({item}) => {
                  return (
                    <View style={styles.card_view}>
                      <View style={{flexDirection: 'row'}}>
                        <LocationaddedIcon
                          color={theme.colors.card}
                          size={SizeConfig.width * 6}
                        />
                        <View style={{paddingLeft: SizeConfig.width * 4.1}}>
                          <Text style={styles.type_text}>
                            {capitalizeFirstLetter(item.type_of_address)}
                          </Text>
                          <Text style={styles.title_text}>
                            {capitalizeFirstLetter(formatAddress(item))}
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                }}
                keyExtractor={item => JSON.stringify(item.id)}
              />
            </View>
          </View>
        )}
      </SafeAreaView>
      <LocationFetchAddressModal
        modalVisible={modalVisible}
        toggleModal={closeModale}
        initialRegion={
          selectedAddress
            ? {
                latitude: selectedAddress.coordinates.latitude,
                longitude: selectedAddress.coordinates.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }
            : null
        }
        onSaveAddress={handleSaveAddress}
      />
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    main_View: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: SizeConfig.width * 4.1,
      marginTop: SizeConfig.width * 5.5,
    },
    adress_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 4.2,
      paddingLeft: SizeConfig.width * 2,
    },
    app_Button: {
      borderRadius: SizeConfig.width * 3.3,
      paddingHorizontal: SizeConfig.width * 4.5,
      paddingVertical: SizeConfig.width * 3.5,
      flexDirection: 'row',
      gap: SizeConfig.width,
    },
    app_button_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.9,
      color: '#fff',
      fontWeight: '400',
    },
    card_view: {
      marginHorizontal: SizeConfig.width * 4.1,
      bottom: SizeConfig.width * 1.5,
      backgroundColor: theme.colors.background,
      marginVertical: SizeConfig.height * 0.8,
      padding: 15,
      borderRadius: 12,
    },
    title_text: {
      color: theme.dark ? '#fff' : '#8A8A8A',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
      marginTop: 3,
      maxWidth: '100%',
      paddingRight: SizeConfig.width * 6,
    },
    type_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.7,
      color: theme.colors.text,
    },
    details_address: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.width * 3.4,
      maxWidth: '90%',
      marginTop: 5,
    },
  });

export default Address;
