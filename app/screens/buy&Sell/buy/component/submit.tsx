import {StackNavigationProp} from '@react-navigation/stack';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StatusBar,
  SafeAreaView,
  Image,
  ScrollView,
  Pressable,
  Keyboard,
} from 'react-native';
import {RootStackParamList} from '../../../../navigation/RouteTypes';
import {createStyles} from '../../style';
import {SizeConfig} from '../../../../assets/size/size';
import {
  AppBarComponent,
  Button,
  capitalizeFirstRemingLowerLetter,
  showSnackbar,
} from '../../../../globalComponents/GlobalComponents';
import ThankYouModuleComponent from '../../../../globalComponents/modal/thank_you_module';
import {useTheme} from '../../../../theme/ThemeContext';
import {Colors} from '../../../../constants/Colors';
import {GlobalStyles} from '../../../../styles/GlobalStyles';

import AddressModal, {
  formatAddress,
} from '../../../../globalComponents/addressModal';
import {AddressIcon, LocationIcon} from '../../../../constants/icons';
import {AddressFetchData} from '../../../../redux/types/addressType';
import {useUser} from '../../../../hooks/authContext';
import {useMakeBookingMutation} from '../../../../redux/slice/truevalueSlice';
import EnterContactModal, {
  contactInfo,
} from '../../../../globalComponents/modal/contactModal';
import {
  BrandIcon,
  FuelIcon,
  MileageIcon,
  PriceIcon,
  SettingsIcon,
  VehicleModalIcon,
  YearsIcon,
} from '../../../../constants/icons';
import {SubmitItemType} from '../../component/data';
import TextField from '../../../../globalComponents/TextField';

interface subitBuyUsedProps {
  navigation: StackNavigationProp<RootStackParamList, 'SubitBuyUsedCarsScreen'>;
  route: any;
}

const SubitBuyUsedCarsScreen: React.FC<subitBuyUsedProps> = ({
  route,
  navigation,
}) => {
  const data: SubmitItemType[] = route.params.data;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isthankyouModalVisible, setIsThankyouModalVisible] = useState(false);
  const [address, setAddress] = useState<AddressFetchData>();
  const [newAddress, setNewAddress] = useState<string>('');
  const [newPincode, setPincode] = useState<string>('');
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const handleAddressFieldPress = () => setIsAddressModalVisible(true);
  const [addressId, setAddressId] = useState<number>();
  const IconsData = [
    {
      id: 1,
      iconName: (
        <BrandIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 2,
      iconName: (
        <VehicleModalIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 3,
      iconName: (
        <FuelIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 4,
      iconName: (
        <SettingsIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 5,
      iconName: (
        <YearsIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 6,
      iconName: (
        <MileageIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
    {
      id: 7,
      iconName: (
        <PriceIcon
          color={theme.colors.inputIconColor}
          size={SizeConfig.width * 4.2}
        />
      ),
    },
  ];
  const [
    makeBooking,
    {isLoading, isSuccess, error, data: suceesData, isError},
  ] = useMakeBookingMutation();

  const handleCloseModal = () => {
    navigation.navigate('Home');
    setIsThankyouModalVisible(false);
  };

  const handleAddressSelect = (selectedAddress: AddressFetchData) => {
    setAddress(selectedAddress);
    setIsAddressModalVisible(false);
    setAddressId(selectedAddress.id);
  };

  const openConatctInfo = () => {
    if (userId !== '' && !address) {
      return showSnackbar('Please select a address', theme);
    }
    if (userId === '' && newAddress === '' && newPincode === '') {
      return showSnackbar('Please Enter Address and Pincode', theme);
    }
    if (userId === '' && newAddress === '' && newPincode !== '') {
      return showSnackbar('Please Enter Address', theme);
    }
    if (
      userId === '' &&
      newAddress !== '' &&
      (newPincode === '' || newPincode.length !== 6)
    ) {
      return showSnackbar('Please Enter valid Pincode', theme);
    }
    setIsModalVisible(true);
  };
  const handleAddressChange = (text: string) => {
    setNewAddress(text);
  };
  const handlePincodeChange = (text: string) => {
    setPincode(text);
    if (text.length === 6) {
      Keyboard.dismiss();
    }
  };
  const handleSubmit = async (contactInfo: contactInfo) => {
    const {name, phoneNumber, employeeName, employeeId} = contactInfo;

    let kmStart = '';
    let kmEnd = '';

    if (data[5].selectedName.includes('ABOVE')) {
      kmStart = data[5].selectedName
        .replace('ABOVE ', '')
        .replace('KM', '')
        .trim();
      kmEnd = '';
    } else {
      [kmStart, kmEnd] = data[5].selectedName.replace('KM', '').split('-');
      kmStart = kmStart.trim();
      kmEnd = kmEnd ? kmEnd.trim() + 'KM' : kmEnd.trim();
    }

    await makeBooking({
      source: 'UsedCar',
      itemlist: data[0].id,
      item_description: data[1].id,
      name: name,
      pincode: address ? address?.pincode! : newPincode,
      scheduled_at: '',
      model: data[1].selectedName,
      brand: data[0].selectedName,
      transmission: data[3].selectedName,
      fuel: data[2].selectedName,
      year: data[4].selectedName,
      kms_driven_starting: kmStart,
      kms_driven_ending: kmEnd,
      price: data[6].selectedName,
      phone: phoneNumber,
      employee_id: employeeId,
      referred_by: employeeName,
      profile: userId ? Number(userId) : '',
      address: addressId ? Number(addressId) : null,
      lat: address?.lat! ?? '',
      long: address?.long! ?? '',
      email: '',
    }).unwrap();
  };

  useEffect(() => {
    if (isSuccess) {
      setIsModalVisible(false);
      setIsThankyouModalVisible(true);
    } else if (isError) {
      setIsModalVisible(false);
      showSnackbar('Something went wrong, please try again', theme);
    }
  }, [isLoading, isSuccess, isError]);

  const formattedAddress = formatAddress(address!);

  return (
    <View style={{flex: 1}}>
      <StatusBar
        backgroundColor={theme.colors.background}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={[
          GlobalStyles.container,
          {
            backgroundColor: theme.colors.backgroundColor03,
          },
        ]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}>
          <AppBarComponent
            text="BUY USED CAR"
            StyleProp={{
              backgroundColor: theme.colors.background,
              elevation: 0,
            }}
          />

          <View style={styles.confromContainer}>
            <Text
              style={[
                styles.prefernceBodyHeader,
                {paddingBottom: SizeConfig.height},
              ]}>
              Your Preferences
            </Text>
            <View style={styles.prefrenceConatiner}>
              <FlatList
                data={data}
                numColumns={2}
                scrollEnabled={false}
                keyExtractor={(item, index) => item.selectedName}
                renderItem={({item, index}) => (
                  <View style={styles.preferenceItem}>
                    <View style={styles.icon}>{IconsData[index].iconName}</View>
                    <Text
                      style={styles.preferenceName}
                      ellipsizeMode="tail"
                      numberOfLines={1}>
                      {item.selectedName}
                    </Text>
                  </View>
                )}
                columnWrapperStyle={{marginRight: SizeConfig.width * 2}}
              />
            </View>
            <View style={styles.preferenceButtonConatiner}>
              <Button
                textStyle={styles.preferenceButtonText}
                text="Edit Preferences"
                style={styles.preferenceButton}
                onPress={() => {
                  navigation.goBack();
                }}
              />
            </View>
            {userId !== '' ? (
              <>
                <Text style={styles.prefernceBodyHeader}>Choose Address</Text>
                <Pressable
                  style={styles.prefernceFieldConatiner}
                  onPress={handleAddressFieldPress}>
                  {addressId === undefined && (
                    <View
                      style={{
                        paddingHorizontal: SizeConfig.width * 17,
                        paddingVertical: SizeConfig.height * 2,
                      }}>
                      <Button
                        text="Select Address"
                        textStyle={styles.submitbuttonText}
                        style={[
                          styles.Submitbutton,
                          {backgroundColor: theme.dark ? '#313180' : '#6060EF'},
                        ]}
                        onPress={handleAddressFieldPress}
                      />
                    </View>
                  )}
                  {addressId != undefined && (
                    <View style={{flexDirection: 'row'}}>
                      <AddressIcon
                        size={SizeConfig.height * 2.5}
                        color={theme.dark ? '#8484DF' : '#506789'}
                      />
                      <View style={{marginLeft: SizeConfig.width * 4.5}}>
                        <Text style={styles.confromHeader}>
                          {capitalizeFirstRemingLowerLetter(
                            address?.type_of_address!,
                          )}
                        </Text>
                        <Text style={[styles.addressFiledConatiner]}>
                          {formattedAddress}
                        </Text>
                      </View>
                    </View>
                  )}
                </Pressable>
              </>
            ) : (
              <View style={styles.addressContainer}>
                <Text style={styles.prefernceBodyHeader}>
                  Enter Your Address
                </Text>
                <TextField
                  icon={<AddressIcon color={theme.colors.inputIconColor} />}
                  placeholder="Enter your Address"
                  value={newAddress}
                  multiline={true}
                  onChangeText={handleAddressChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  errorMessage="Enter your full address"
                />
                <TextField
                  placeholder="Enter your Pincode"
                  value={newPincode}
                  onChangeText={handlePincodeChange}
                  keyboardType="numeric"
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  icon={<LocationIcon color={theme.colors.inputIconColor} />}
                  maxLength={6}
                  errorMessage="Enter your Pincode"
                />
              </View>
            )}

            <View
              style={{
                alignItems: 'center',
                marginTop: SizeConfig.height * 6,
              }}>
              <Button
                text="Continue"
                onPress={openConatctInfo}
                loading={isLoading}
                textStyle={styles.submitbuttonText}
                style={[
                  styles.nextButtonConatiner,
                  {marginLeft: SizeConfig.width * 3},
                ]}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
      <ThankYouModuleComponent
        isVisible={isthankyouModalVisible}
        onClose={handleCloseModal}
        message={`Thanks! Your enquiry to buy a used car is received.\nWe’ll be in touch soon.`}
      />
      {userId !== '' && (
        <AddressModal
          visible={isAddressModalVisible}
          address={address!}
          onClose={() => setIsAddressModalVisible(false)}
          onSelect={handleAddressSelect}
        />
      )}

      <EnterContactModal
        handleSubmit={handleSubmit}
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      />
    </View>
  );
};

export default SubitBuyUsedCarsScreen;
