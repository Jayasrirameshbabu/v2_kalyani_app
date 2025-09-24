import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {useTheme} from '../theme/ThemeContext';
import {SizeConfig} from '../assets/size/size';
import {Button, capitalizeFirstLetter} from './GlobalComponents';
import {Theme} from '../theme/Theme';
import {HomeAccount, LocationaddedIcon} from '../constants/icons';
import {Icon} from 'react-native-basic-elements';
import RBSheet from 'react-native-raw-bottom-sheet';
import LocationFetchAddressModal from '../screens/profile/Component/locationFetch';
import {useGetAddressQuery} from '../redux/slice/addressSlice';
import {ErrorComponent} from './errorComponent';
import {
  StaticLinearPlaceHolder,
  StaticScreenPlaceHolder,
} from './shimmerPlaceholder/placeholderLayout';
import {useUser} from '../hooks/authContext';
import {AddressFetchData} from '../redux/types/addressType';

interface AddressModalProps {
  visible: boolean;
  address: AddressFetchData;
  onClose: () => void;
  onSelect: (selectedAddress: AddressFetchData) => void;
}
interface AddressData {
  img: any;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

interface RBSheetRef {
  open: () => void;
  close: () => void;
}

export const formatAddress = (item: AddressFetchData) => {
  const {door_no, area, city, street, landmark, pincode} = item ?? [];
  return `${door_no ? door_no + ' ' : ''}${area ? area + ' ' : ''} ${
    street ? street + ' ' : ''
  }${landmark ? landmark + ' ' : ''}${city ? city + ' ' : ''}${
    pincode ? pincode : ''
  }`.trim();
};

const AddressModal: React.FC<AddressModalProps> = ({
  visible,
  address,
  onClose,
  onSelect,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const refRBSheet = useRef<RBSheetRef>(null);
  const {userId} = useUser();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAddress, setSelectedAddress] =
    useState<AddressFetchData | null>(null);
  const [newAddress, setNewAddress] = useState<AddressData | null>(null);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null,
  );
  const {data, isLoading, refetch, isError} = useGetAddressQuery(
    Number(userId),
  );

  useEffect(() => {
    if (refRBSheet.current) {
      if (visible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [visible]);

  const closeModale = () => {
    setModalVisible(false);
  };

  const handleSaveAddress = () => {
    refetch();
  };

  const handleSelect = (item: AddressFetchData) => {
    onSelect(item);
    setSelectedAddressId(item.id);
    setModalVisible(false);
  };

  const formatAddress = (item: AddressFetchData) => {
    const {area, city, street, landmark, pincode} = item;
    return `${area ? area + ' ' : ''}${city ? city + ' ' : ''}${
      street ? street + ' ' : ''
    }${landmark ? landmark + ' ' : ''}${pincode ? pincode : ''}`.trim();
  };

  const renderItem = ({item}: {item: AddressFetchData}) => (
    <TouchableOpacity
      style={[
        styles.addressTextContainer,
        {
          backgroundColor:
            item.id === selectedAddressId
              ? theme.dark
                ? '#313180'
                : '#E1E1FF'
              : theme.dark
              ? '#353A50'
              : '#fff',

          borderColor:
            item.id === selectedAddressId
              ? theme.dark
                ? '#fff'
                : ''
              : theme.colors.cardBorder,
          borderWidth:
            item.id === selectedAddressId
              ? theme.dark
                ? 0.8
                : 0
              : SizeConfig.width * 0.3,
        },
      ]}
      onPress={() => handleSelect(item)}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: SizeConfig.width * 2.6,
        }}>
        <LocationaddedIcon
          size={SizeConfig.height * 2.8}
          color={theme.colors.text}
        />
        <View>
          <Text
            style={[
              styles.addressTitle,
              {
                color: theme.colors.text,
              },
            ]}>
            {capitalizeFirstLetter(item.type_of_address)}
          </Text>
          <View
            style={{
              flex: 1,
              width: '95%',
            }}>
            <Text
              style={[
                styles.addressBody,
                {
                  color: theme.dark
                    ? item.id === selectedAddressId
                      ? '#FFF'
                      : theme.colors.text
                    : '#8A8A8A',
                },
              ]}>
              {capitalizeFirstLetter(formatAddress(item))}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <RBSheet
      ref={refRBSheet}
      onClose={onClose}
      closeOnPressMask={true}
      useNativeDriver={false}
      draggable={true}
      customModalProps={{
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.6)',
        },
        container: {
          borderTopLeftRadius: SizeConfig.width * 6,
          borderTopRightRadius: SizeConfig.width * 6,
          paddingBottom: SizeConfig.height * 3,
          backgroundColor: theme.colors.background,
          height: '70%',
          paddingHorizontal: SizeConfig.width * 5,
        },
        draggableIcon: {
          width: SizeConfig.width * 18,
          height: SizeConfig.height * 0.4,
          backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
          alignItems: 'center',
        },
      }}
      closeOnPressBack>
      <View>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>My Addresses</Text>
          <Button
            text="Add New"
            textStyle={styles.submitbuttonText}
            style={styles.addressbuttonConatiner}
            icon={
              <Icon
                name="plus"
                type="Entypo"
                color="#fff"
                size={SizeConfig.width * 4.5}
              />
            }
            onPress={() => {
              setNewAddress(null);
              setModalVisible(true);
            }}
          />
        </View>
        {isLoading ? (
          <StaticLinearPlaceHolder />
        ) : isError ? (
          <ErrorComponent />
        ) : (
          <FlatList
            data={data?.data.profile_address
              .slice()
              .sort((a, b) => b.id - a.id)}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={true}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              marginBottom: SizeConfig.height * 2,
              marginTop: SizeConfig.height * 2,
              paddingBottom: SizeConfig.height * 20,
            }}
          />
        )}
      </View>
      <LocationFetchAddressModal
        modalVisible={modalVisible}
        toggleModal={closeModale}
        initialRegion={
          newAddress
            ? {
                latitude: newAddress.coordinates.latitude,
                longitude: newAddress.coordinates.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }
            : null
        }
        onSaveAddress={handleSaveAddress}
      />
    </RBSheet>
  );
};

export default AddressModal;

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
      backgroundColor: theme.colors.background,
      paddingHorizontal: SizeConfig.width * 6,
      borderTopLeftRadius: SizeConfig.width * 4,
      borderTopRightRadius: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 6,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: SizeConfig.height,
      marginHorizontal: SizeConfig.width * 2,
    },
    modalTitle: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
      color: theme.colors.text,
    },
    submitbuttonText: {
      color: '#FFFFFF',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.8,
    },
    buttonConatiner: {
      backgroundColor: '#6060EF',
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 3.5,
      alignItems: 'center',
      justifyContent: 'center',
      width: '50%',
      flex: 1,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 1,
    },
    nextButtonConatiner: {
      backgroundColor: '#6060EF',
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 3.5,
      alignItems: 'center',
      justifyContent: 'center',
      width: '45%',
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 1,
      marginRight: SizeConfig.width * 4,
    },
    addressbuttonConatiner: {
      backgroundColor: '#6060EF',
      paddingVertical: SizeConfig.height * 1.5,
      paddingHorizontal: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 3.5,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 1,
      flexDirection: 'row',
      gap: SizeConfig.width,
    },
    addressTextContainer: {
      backgroundColor: theme.colors.cardBg03,
      borderColor: theme.dark ? theme.colors.cardBorder : '#E8E8E8',
      borderRadius: SizeConfig.width * 3,
      padding: SizeConfig.height * 2,
      marginBottom: SizeConfig.height * 1.2,
      width: '100%',
    },
    addressTitle: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.width * 3.9,
      color: theme.colors.text,
    },
    addressBody: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.2,
      color: theme.dark ? theme.colors.text : '#8A8A8A',
      paddingTop: SizeConfig.height * 0.2,
      paddingRight: SizeConfig.width * 1,
    },
  });
