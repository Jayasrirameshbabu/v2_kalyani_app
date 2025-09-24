import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import {useTheme} from '../../../../theme/ThemeContext';
import {SizeConfig} from '../../../../assets/size/size';
import {Theme} from '../../../../theme/Theme';
import {Icon} from 'react-native-basic-elements';
import Geolocation from 'react-native-geolocation-service';
import {Button} from '../../../../globalComponents/GlobalComponents';

export interface Getlocation {
  lat: string;
  long: string;
}
interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  onPress: (Getlocation: Getlocation) => void;
}
const FetchLocationModalComponent: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  onPress,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [isPermissionGranted, setIsPermissionGranted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<Getlocation>();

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
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return false;
  };

  const getCurrentLocation = () => {
    setLoading(true);
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        const locationData = {
          lat: latitude.toFixed(6),
          long: longitude.toFixed(6),
        };
        setLocation(locationData);
        console.log('Location obtained:', locationData);
        setLoading(false);
      },
      error => {
        console.log('Error getting location:', error);
        setLoading(false);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  useEffect(() => {
    if (location) {
      console.log('Location updated:', location);
      onPress(location);
      setLoading(false);
    }
  }, [location]);

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>Location Access</Text>
          <Text style={styles.modalSubText}>
            {` Enjoy a personalized experience by \ntelling us your location`}
          </Text>
          <View
            style={{right: SizeConfig.width * 6, top: SizeConfig.height * 3}}>
            <Icon
              name="location-sharp"
              type="Ionicon"
              size={SizeConfig.width * 8}
              color={'#67A1D6'}
            />
          </View>
          <View style={styles.imageConatiner}>
            <Image
              style={styles.image}
              source={require('../../../../assets/images/details/location_fetch.png')}
            />
          </View>

          <Button
            text="Find My Location"
            style={styles.moduleButton}
            textStyle={styles.moduleButtonText}
            icon={
              <Icon
                name="my-location"
                type="MaterialIcon"
                color={'#FFFFFF'}
                size={SizeConfig.height * 2.5}
              />
            }
            onPress={async () => {
              if (!isPermissionGranted) {
                const granted = await requestLocationPermission();
                setIsPermissionGranted(granted);
                if (granted) {
                  getCurrentLocation();
                }
              } else {
                getCurrentLocation();
              }
            }}
            loading={loading}
          />
        </View>
      </View>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      padding: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      width: '90%',
    },
    modalText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4.5,
      textAlign: 'center',
      color: theme.colors.text,
      paddingBottom: SizeConfig.height * 3,
    },
    modalSubText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.5,
      textAlign: 'center',
      color: theme.colors.text,
    },
    imageConatiner: {
      width: SizeConfig.width * 60,
      height: SizeConfig.width * 30,
      alignItems: 'center',
      marginVertical: SizeConfig.height * 2,
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
    },
    moduleButton: {
      borderRadius: SizeConfig.width * 3,
      borderWidth: SizeConfig.width * 0.3,
      borderColor: '#006FD7',
      padding: SizeConfig.width * 2,
      width: SizeConfig.width * 80,
      backgroundColor: '#6060EF',
      marginTop: SizeConfig.height * 3.8,
      elevation: 0,
      paddingVertical: SizeConfig.height * 2,
      flexDirection: 'row',
      alignItems: 'center',
      alignContent: 'center',
      justifyContent: 'center',
    },
    moduleButtonText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.6,
      color: 'white',
      marginLeft: SizeConfig.width * 3,
    },
  });

export default FetchLocationModalComponent;
