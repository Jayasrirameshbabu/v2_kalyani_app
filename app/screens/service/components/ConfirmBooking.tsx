import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import {useTheme} from '../../../theme/ThemeContext';
import {
  AppBarComponent,
  Button,
  convertTo24HourFormat,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {commonStyles} from './styles';
import {DiverBar} from '../../../globalComponents/dividerLine';
import DropDownComp from '../../../globalComponents/DropDown';
import TextField from '../../../globalComponents/TextField';

import {
  AddressIcon,
  CalendarIcon,
  ClockIcon,
  ExpandMoreIcon,
  IdCardIcon,
  PersonIcon,
} from '../../../constants/icons';
import {
  useGetOutletDetailsQuery,
  useGetOutletQuery,
} from '../../../redux/slice/detailsSlice';
import sign from 'jwt-encode';
import {jwtDecode} from 'jwt-decode';
import {useServiceBookingMutation} from '../../../redux/slice/bookingSlice';
import {DropdownItem} from '../types';
import {useUser} from '../../../hooks/authContext';
import AddressModal, {
  formatAddress,
} from '../../../globalComponents/addressModal';
import {AddressFetchData} from '../../../redux/types/addressType';
import ThankYouModuleComponent from '../../../globalComponents/modal/thank_you_module';

interface ConfirmBookingProps {
  navigation: StackNavigationProp<RootStackParamList, 'ConfirmBooking'>;
  route: any;
}

const ConfirmBooking = ({navigation, route}: ConfirmBookingProps) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const baseStyles = commonStyles(theme);
  const [date, setDate] = useState<string>('');
  const [showDate, setShowDate] = useState<boolean>(false);
  const [showTime, setShowTime] = useState<boolean>(false);
  const [time, setTime] = useState<string>('');
  const [empName, setEmpName] = useState<string>('');
  const [address, setAddress] = useState<AddressFetchData>();
  const [outlet, setOutlet] = useState('');
  const [city, setCity] = useState<string>('');
  const [empId, setEmpId] = useState<string>('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [modalVisible, setIsModalVisible] = useState(false);
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const handleAddressFieldPress = () => setIsAddressModalVisible(true);

  const [selectedCityId, setSelectedCityId] = useState<number>(1);
  const [selectedOutlet, setSelectedOutlet] = useState<DropdownItem | null>(
    null,
  );
  const [formatedDateTime, setFormattedDateTime] = useState<string>('');
  const [pickUpSlot, setPickupSlot] = useState<string>('');
  const [addressId, setAddressId] = useState<number>();

  const {userId} = useUser();
  const {
    itemDes,
    userName,
    mobileNumber,
    email,
    vehicleRedgNo,
    modal,
    varient,
    amount,
    bookedFor,
    relationship,
    itemList,
    channel,
  } = route.params;

  const today = new Date();
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const {
    data: OutletData,
    isError: isOutletError,
    isLoading: isOutletLoading,
  } = useGetOutletQuery();

  const {
    data: outletDetailsData,
    isError: isOutletDetailsError,
    isLoading: isOutletDetailsLoading,
  } = useGetOutletDetailsQuery({cityId: selectedCityId, channel: channel});

  const [
    serviceBooking,
    {
      data: serviceBookingRes,
      isLoading: bookingIsLoading,
      isError: bookingIsError,
      isSuccess: bookingSuccess,
      error,
    },
  ] = useServiceBookingMutation();

  console.log(serviceBookingRes, 'serviceBookingRes', error);

  const showDatePicker = () => {
    setShowDate(true);
  };

  const hideDatePicker = () => {
    setShowDate(false);
  };

  const handleConfirmDate = (selectedDate: Date) => {
    const formattedDate = selectedDate.toISOString().split('T')[0];
    setDate(formattedDate);
    hideDatePicker();
  };
  const handleChangeDate = (newDate: string) => {
    setDate(newDate);
  };
  const showTimePicker = () => {
    setShowTime(true);
  };
  const hideTimePicker = () => {
    setShowTime(false);
  };

  const handleChangeTime = (newTime: any) => {
    setTime(newTime);
  };
  const handleConfirmTime = (time: any) => {
    const now = new Date();
    const selectedDate = new Date(date);
    const selectedTime = new Date(time);
    const hours = selectedTime.getHours();
    hideTimePicker();
    if (
      selectedDate.toDateString() === now.toDateString() &&
      selectedTime < now
    ) {
      showSnackbar('Please select a time that is not in the past.', theme);
      hideTimePicker();
      return;
    }

    if (hours < 9 || hours >= 18) {
      showSnackbar('Select a time exclusively between 9 AM and 6 PM.', theme);
      hideTimePicker();
      return;
    }

    let minutes = selectedTime.getMinutes();
    const seconds = selectedTime.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedDate = selectedDate.toISOString().split('T')[0];
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes.toString();
    const formattedTime = `${formattedHours}:${formattedMinutes} ${ampm}`;
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds.toString();
    const formattedDateTime = `${formattedDate} ${formattedHours}:${formattedMinutes}:${formattedSeconds} ${ampm}`;

    setTime(formattedTime);
    setFormattedDateTime(formattedDateTime);
    const slot = convertTo24HourFormat(formattedDateTime);
    setPickupSlot(slot);
  };
  const handleDropdownCity = (item: DropdownItem) => {
    setSelectedCityId(item.id);
    setCity(item.title);
  };

  const handleCityChange = (title: string) => {
    setCity(title);
  };

  const handleDropdownOutlet = (item: DropdownItem) => {
    setOutlet(item.title);
    setSelectedOutlet({id: item.id, title: item.title});
  };

  const handleOutletChange = (title: string) => {
    setOutlet(title);
  };

  const handleAddressSelect = (selectedAddress: AddressFetchData) => {
    setAddress(selectedAddress);
    setIsAddressModalVisible(false);
    setAddressId(selectedAddress.id);
  };

  const handleEmpChange = (text: string) => {
    setEmpName(text);
  };
  const handleEmpIdChange = (text: string) => {
    setEmpId(text);
  };
  const handleValidation = (text: string) => {
    return /^[a-zA-Z ]+$/.test(text);
  };
  const serviceBookingData = {
    profile: userId,
    itemlist: itemList,
    created_at: '',
    booking_status: 'Pending',
    payment_id: '',
    amount: 0,
    source: 'Service',
    item_description: itemDes,
    address: address?.id,
    name: userName,
    email: email,
    mobile: mobileNumber,
    profilePanCard: '',
    profilePanName: userName,
    profileBookedFor: bookedFor,
    profileRelationship: relationship,
    otherPanNumber: null,
    panPicOthers: null,
    booking_id: null,
    city: city,
    outlet: outlet.trim(),
    model: modal,
    varient: varient,
    color: '',
    pickup_slot: pickUpSlot,
    item_price: amount,
    employee_id: empId || '',
    referred_by: empName || '',
    cust_id_or_reg_no: vehicleRedgNo,
    loyalti_transaction_type: 'Add',
    gross_amount: amount,
    e_point: 0,
    i_point: 0,
    cgst_sgst: '0',
  };

  console.log(itemList, 'itemList');

  const encoded_token = sign(serviceBookingData, 'secret');

  const tokenData = {
    token: encoded_token,
  };
  // const decodedToken = jwtDecode(encoded_token);
  // console.log('decode', decodedToken);
  const handleSubmit = () => {
    if (!address || !city || !date || !time) {
      return showSnackbar('Please fill all details', theme);
    }
    serviceBooking(tokenData);
    if (bookingSuccess) {
      setIsModalVisible(true);
    }
    if (bookingIsError) {
      return showSnackbar('Something went wrong. Try again later.', theme);
    }
  };
  useEffect(() => {
    if (bookingSuccess) {
      setIsModalVisible(true);
    } else if (bookingIsError) {
      showSnackbar('Something went wrong, please try again', theme);
    }
  }, [bookingIsLoading, bookingSuccess, bookingIsError]);

  const handleCloseModal = () => {
    navigation.navigate('Home');
  };

  const formattedAddress = formatAddress(address!);
  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent text="E-Booking" />
      <SafeAreaView style={styles.mainContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <View>
              <Text style={styles.title}>Choose Outlet</Text>
              <View>
                <DropDownComp
                  value={city}
                  placeholder="Select City "
                  inputSectionStyles={[
                    baseStyles.inputSectionStyle,

                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  inputTextStyle={[
                    baseStyles.inputText,
                    {paddingLeft: SizeConfig.width * 5},
                  ]}
                  dropdownData={OutletData}
                  onDropdownChange={handleDropdownCity}
                  iconStyle={baseStyles.iconStyle}
                  editable={true}
                  validation={handleValidation}
                  iconColor={theme.dark ? '#FFFFFF' : '#1C1B1F'}
                  containerStyles={styles.containerStyles}
                  onChangeText={handleCityChange}
                  isLoading={isOutletLoading}
                />

                <DropDownComp
                  value={outlet}
                  dropdownData={outletDetailsData}
                  placeholder="Select Outlet"
                  inputSectionStyles={[
                    baseStyles.inputSectionStyle,

                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  inputTextStyle={[
                    baseStyles.inputText,
                    {paddingLeft: SizeConfig.width * 5},
                  ]}
                  onDropdownChange={handleDropdownOutlet}
                  iconStyle={baseStyles.iconStyle}
                  iconColor={theme.dark ? '#FFFFFF' : '#1C1B1F'}
                  containerStyles={styles.containerStyles}
                  onChangeText={handleOutletChange}
                  isLoading={isOutletDetailsLoading}
                />
              </View>
            </View>
            <View>
              <Text style={styles.title}>Address</Text>
              <View>
                <TouchableOpacity onPress={handleAddressFieldPress}>
                  <TextField
                    placeholder="Select Address"
                    keyboardType="default"
                    value={formattedAddress}
                    editable={false}
                    textStyle={baseStyles.textFiledtitle}
                    conatinerStyle={[
                      baseStyles.textFiledInputContainer,
                      baseStyles.textFeildBackgroundColor,
                      {borderRadius: SizeConfig.height * 2.2},
                    ]}
                    icon={<AddressIcon color={theme.colors.inputIconColor} />}
                    prefixIcon={
                      <ExpandMoreIcon
                        size={SizeConfig.height * 2.8}
                        color={theme.colors.text}
                      />
                    }
                    errorMessage="Invalid Address"
                    multiline={true}
                    onChangeText={() => console.log('address selected')}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View style={{marginVertical: SizeConfig.width}}>
              <DiverBar />
            </View>

            <View>
              <Text style={[styles.title, {marginBottom: SizeConfig.height}]}>
                Referred By
              </Text>
              <View>
                <TextField
                  value={empName}
                  icon={<PersonIcon color={theme.colors.inputIconColor} />}
                  placeholder="Employee Name"
                  keyboardType="default"
                  onChangeText={handleEmpChange}
                  textStyle={baseStyles.textFiledtitle}
                  conatinerStyle={[
                    baseStyles.textFiledInputContainer,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  errorMessage="Invalid Employee Name"
                />
              </View>
              <View>
                <TextField
                  value={empId}
                  icon={<IdCardIcon color={theme.colors.inputIconColor} />}
                  placeholder="Employee ID"
                  keyboardType="numeric"
                  onChangeText={handleEmpIdChange}
                  textStyle={baseStyles.textFiledtitle}
                  conatinerStyle={[
                    baseStyles.textFiledInputContainer,
                    baseStyles.textFeildBackgroundColor,
                    {borderRadius: SizeConfig.height * 2.2},
                  ]}
                  errorMessage="Invalid Employee Id"
                />
              </View>
            </View>
            <View style={{marginVertical: SizeConfig.width}}>
              <DiverBar />
            </View>
            <View>
              <Text style={styles.title}>Select Slot</Text>

              <View>
                <TouchableOpacity onPress={showDatePicker}>
                  <TextField
                    value={date}
                    icon={<CalendarIcon color={theme.colors.inputIconColor} />}
                    placeholder="Select Date"
                    onChangeText={date => handleChangeDate(date)}
                    textStyle={baseStyles.textFiledtitle}
                    conatinerStyle={[
                      baseStyles.textFiledInputContainer,
                      baseStyles.textFeildBackgroundColor,
                      {borderRadius: SizeConfig.height * 2.2},
                    ]}
                    errorMessage="Invalid Date"
                    keyboardType="default"
                    editable={false}
                  />
                  <DateTimePickerModal
                    isVisible={showDate}
                    mode="date"
                    onConfirm={handleConfirmDate}
                    onCancel={hideDatePicker}
                    minimumDate={today}
                  />
                </TouchableOpacity>
              </View>
              <View>
                <TouchableOpacity onPress={showTimePicker}>
                  <TextField
                    placeholder="Select Time"
                    textStyle={baseStyles.textFiledtitle}
                    conatinerStyle={[
                      baseStyles.textFiledInputContainer,
                      baseStyles.textFeildBackgroundColor,
                      {borderRadius: SizeConfig.height * 2.2},
                    ]}
                    icon={<ClockIcon color={theme.colors.inputIconColor} />}
                    value={time}
                    onChangeText={time => handleChangeTime(time)}
                    validation={handleValidation}
                    editable={false}
                  />
                  <DateTimePickerModal
                    isVisible={showTime}
                    mode="time"
                    locale="en_US"
                    date={new Date()}
                    onConfirm={handleConfirmTime}
                    onCancel={hideTimePicker}
                    minimumDate={new Date()}
                    is24Hour={false}
                    display="spinner"
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <Text style={[styles.title, styles.acceptHeader]}>
                Accept and Continue :
              </Text>
              <Text style={styles.acceptText}>
                I agree that by clicking the 'Submit' button below, I am
                explicitly soliciting a call and message via Whatsapp and any
                other medium from Kalyani Motors Pvt Ltd. or its partners on my
                'Mobile'.
              </Text>
              <Text style={styles.acceptText}>
                * Prices/Schemes prevailing at the time of invoice /bill shall
                be applicable.
              </Text>
            </View>
          </View>
        </ScrollView>
        {!keyboardVisible && (
          <View style={styles.buttonView}>
            <Button
              text="Submit"
              style={[styles.button1, {backgroundColor: '#6060EF'}]}
              textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
              onPress={() => handleSubmit()}
              loading={bookingIsLoading}
            />
          </View>
        )}
        <ThankYouModuleComponent
          isVisible={modalVisible}
          onClose={handleCloseModal}
          message="Thanks! Your service enquiry is received. Our team will confirm your appointment soon"
        />
        <AddressModal
          visible={isAddressModalVisible}
          address={address!}
          onClose={() => setIsAddressModalVisible(false)}
          onSelect={handleAddressSelect}
        />
      </SafeAreaView>
    </View>
  );
};

export default ConfirmBooking;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: '5%',
      marginBottom: SizeConfig.height * 2,
    },
    mainContainer: {flex: 1, backgroundColor: theme.colors.mainBackground},
    title: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Regular',
      paddingHorizontal: SizeConfig.height * 1,
      paddingVertical: SizeConfig.width * 1.5,
      color: theme.colors.text,
    },
    acceptHeader: {
      fontSize: SizeConfig.fontSize * 3.4,
      color: theme.dark ? theme.colors.text : '#1C1B1F',
      fontFamily: 'Outfit-Regular',
    },
    button1: {
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: '#E1E1FF',
      borderRadius: SizeConfig.width * 3.5,
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 50,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
      paddingVertical: SizeConfig.height,
    },
    btnText1: {
      color: '#1E2839',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },

    acceptText: {
      fontSize: SizeConfig.fontSize * 3.2,
      fontFamily: 'outfit-Medium',
      paddingHorizontal: SizeConfig.height * 1,
      color: theme.dark ? '#D9D9D9' : '#8A8A8A',
      fontWeight: '500',
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },
    icon: {
      marginHorizontal: SizeConfig.width * 4,
    },
    containerStyles: {
      backgroundColor: theme.colors.background,
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.dark ? '#51556C' : '#DBDBDB',
      borderRadius: SizeConfig.height * 1.5,
      marginTop: SizeConfig.height * 2,
      overflow: 'hidden',
    },
    iconStyle: {
      height: SizeConfig.height * 3,
      width: SizeConfig.width * 6,
      color: theme.colors.text,
      // color: 'red',
      marginRight: SizeConfig.width * 4.5,
    },
    SellTextFiledContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 2.5,
      paddingHorizontal: SizeConfig.width * 3,
      paddingVertical: SizeConfig.height * 0.8,
      backgroundColor: theme.colors.textFiledBg01,
      marginTop: SizeConfig.height,
    },
    addressSlectedText: {
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      paddingVertical: SizeConfig.height,
    },
    buttonView: {
      borderTopRightRadius: SizeConfig.width * 5.5,
      borderTopLeftRadius: SizeConfig.width * 5.5,
      alignItems: 'center',
      paddingVertical: SizeConfig.height * 1.5,
      backgroundColor: theme.colors.background,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
    },
  });
