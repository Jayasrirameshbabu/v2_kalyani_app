import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import {Icon} from 'react-native-basic-elements';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import Geolocation from 'react-native-geolocation-service';
import MapView, {PROVIDER_GOOGLE, Region} from 'react-native-maps';
import axios from 'axios';
import {Theme} from '../../../theme/Theme';
import RBSheet from 'react-native-raw-bottom-sheet';
import {Button, showSnackbar} from '../../../globalComponents/GlobalComponents';
import {useCreateAddressMutation} from '../../../redux/slice/addressSlice';
import {useUser} from '../../../hooks/authContext';

type AddressModalProps = {
  modalVisible: boolean;
  toggleModal: () => void;
  initialRegion: Region | null;
  onSaveAddress: () => void;
};
interface LocationData {
  address: {
    county: string;
    road: string;
    neighbourhood: string;
    suburb: string;
    postcode: string;
    amenity: string;
  };
  addresstype: string;
  type: string;
}
const LocationFetchAddressModal: React.FC<AddressModalProps> = ({
  modalVisible,
  toggleModal,
  initialRegion,
  onSaveAddress,
}) => {
  const [address, setAddress] = useState('');
  const [region, setRegion] = useState<Region | null>(initialRegion);
  const {userId} = useUser();
  const mapRef = useRef<MapView>(null);
  const [mapMove, setmapMove] = useState(true);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme, isKeyboardVisible);
  const [createAddress, {isLoading, isSuccess, isError, error}] =
    useCreateAddressMutation();

  type RBSheetRef = {
    open: () => void;
    close: () => void;
  };
  const refRBSheet = useRef<RBSheetRef>(null);

  useEffect(() => {
    if (isSuccess) {
      onSaveAddress();
      toggleModal();
    } else if (isError) {
      showSnackbar('Please try again.', theme);
      console.log(error);
    }
  }, [isSuccess, isError]);

  useEffect(() => {
    if (refRBSheet.current) {
      if (modalVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [modalVisible]);

  useEffect(() => {
    if (modalVisible) {
      requestLocationPermission();
      if (initialRegion) {
        setRegion(initialRegion);
        getAddress(initialRegion.latitude, initialRegion.longitude);
      } else {
        setRegion(null);
        setAddress('');
      }
    }
  }, [modalVisible, initialRegion]);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs access to your location.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('You can use the location');
        } else {
          console.log('Location permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };
  const getCurrentLocation = () => {
    if (mapMove === true) {
      Geolocation.getCurrentPosition(
        position => {
          const newRegion = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          };
          setRegion(newRegion);
          const newCamera = {
            center: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            zoom: 18,
            pitch: 0,
            heading: 0,
            altitude: 0,
          };

          mapRef.current?.animateCamera(newCamera, {duration: 2000});
        },
        error => {
          console.warn(error);
        },
      );
    }
  };
  const getAddress = async (lat: number, lng: number): Promise<void> => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
      );
      console.log(response);

      const address = response.data.display_name;
      setAddress(address);
      setLocationData(response.data);

      console.log(locationData, 'locationData');
    } catch (error) {
      console.error(error);
    }
  };

  const isWithinIndia = (latitude: number, longitude: number): boolean => {
    return (
      latitude >= 8.0667 &&
      latitude <= 37.0902 &&
      longitude >= 68.1766 &&
      longitude <= 97.4136
    );
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true),
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false),
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <RBSheet
      ref={refRBSheet}
      closeOnPressMask={true}
      useNativeDriver={true}
      draggable={false}
      dragOnContent={false}
      customAvoidingViewProps={{enabled: true}}
      customModalProps={{
        statusBarTranslucent: true,
      }}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.1)',
        },
        container: styles.sheetContainer,
        draggableIcon: styles.draggableIcon,
      }}
      onClose={() => {
        toggleModal();
      }}>
      <Pressable
        style={styles.modal_view}
        onPress={isKeyboardVisible ? Keyboard.dismiss : null}>
        <Text style={styles.modal_title_text}>Select Location</Text>
        {region && (
          <View style={styles.Map_view}>
            <MapView
              ref={mapRef}
              style={{
                flex: 1,
              }}
              provider={PROVIDER_GOOGLE}
              region={region}
              showsUserLocation={false}
              loadingEnabled={true}
              onRegionChangeComplete={regions => {
                if (isWithinIndia(regions.latitude, regions.longitude)) {
                  getAddress(regions.latitude, regions.longitude);
                  setmapMove(true);
                } else {
                  if (mapRef.current) {
                    mapRef.current.animateToRegion(region, 1000);
                  }
                }
              }}
            />
            <View style={styles.map}>
              <Icon
                name="map-pin"
                type="FontAwesome5"
                color={'red'}
                size={SizeConfig.height * 4}
              />
            </View>
          </View>
        )}
        <View style={{paddingHorizontal: SizeConfig.width}}>
          <TouchableOpacity
            style={styles.location_View}
            onPress={() => {
              getCurrentLocation();
              setmapMove(true);
            }}
            // hitSlop={100}
          >
            <Icon
              name="my-location"
              type="MaterialIcon"
              color={theme.dark ? '#8484df' : '#000'}
            />
            <Text style={styles.selectLoication_text}>
              Select My current Location or Add
            </Text>
          </TouchableOpacity>
          {address && (
            <>
              <Text
                style={{
                  ...styles.selectLoication_text,
                }}>
                Or you can manually edit the address
              </Text>
              <View>
                <TextInput
                  style={styles.address_textInput}
                  value={address}
                  multiline={true}
                  onChangeText={(text: string) => setAddress(text)}
                />
              </View>

              <Button
                style={styles.button}
                textStyle={styles.textStyle}
                onPress={() => {
                  if (region) {
                    const addressData = {
                      profile: Number(userId),
                      type_of_address: locationData?.type,
                      door_no: locationData?.address.amenity,
                      street: locationData?.address.road || '',
                      area: locationData?.address.neighbourhood || '',
                      city: locationData?.address.county || '',
                      landmark: locationData?.address.suburb || '',
                      lat: region.latitude.toString(),
                      long: region.longitude.toString(),
                      pincode: locationData?.address.postcode || '',
                    };
                    createAddress({addressData, profile: Number(userId)});
                  }
                }}
                text={'Save Address'}
                loading={isLoading}
              />
            </>
          )}
        </View>
      </Pressable>
    </RBSheet>
  );
};

const createStyles = (theme: Theme, isKeyboardVisible: boolean) =>
  StyleSheet.create({
    Map_view: {
      height: SizeConfig.height * 23.2,
      width: '100%',
      borderRadius: SizeConfig.width * 3.5,
      overflow: 'hidden',
    },
    draggableIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
    },
    sheetContainer: {
      borderTopLeftRadius: SizeConfig.width * 5,
      borderTopRightRadius: SizeConfig.width * 5,
      paddingTop: SizeConfig.height * 1,
      paddingBottom: SizeConfig.height * 3,
      backgroundColor: theme.colors.background,
      height: `${isKeyboardVisible ? '92%' : '65%'}`,
    },
    map: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      marginLeft: -30,
      marginTop: -30,
    },
    location_View: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 1,
      paddingVertical: SizeConfig.height * 2.5,
    },
    selectLoication_text: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.width * 3.6,
      marginLeft: SizeConfig.width * 2.7,
    },
    address_textInput: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.dark ? '#fff' : '#8A8A8A',
      borderWidth: theme.dark ? 0 : 1,
      borderColor: '#E3E3E3',
      backgroundColor: theme.dark ? '#51556C' : '#fff',
      elevation: 0,
      borderRadius: SizeConfig.width * 3.3,
      marginTop: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 4,
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    modalView: {
      height: SizeConfig.height * 70,
      width: SizeConfig.width * 86.9,
      backgroundColor: theme.colors.background,
      borderRadius: SizeConfig.width * 6,
      paddingVertical: SizeConfig.height * 2,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    button: {
      backgroundColor: '#6060EF',
      paddingVertical: SizeConfig.height * 2.2,
      // paddingHorizontal: SizeConfig.width * 10,
      borderRadius: SizeConfig.width * 4,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 2.5,
      width: '60%',
    },

    textStyle: {
      color: '#FFFFFF',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
    },

    modal_title_text: {
      textAlign: 'center',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 4.5,
      color: theme.colors.card,
      marginTop: SizeConfig.height * 3,
      marginBottom: SizeConfig.height,
    },
    modal_view: {
      paddingHorizontal: SizeConfig.width * 4.7,
      flex: 1,
    },
  });

export default LocationFetchAddressModal;
