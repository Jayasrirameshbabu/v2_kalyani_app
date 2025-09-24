import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {useTheme} from '../../theme/ThemeContext';
import {createStyles} from './Style';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {Card, Icon, RadioButton, StatusBar} from 'react-native-basic-elements';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  AppBarComponent,
  Button,
  capitalizeFirstLetter,
  CustomCheckBox,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../assets/size/size';
import {StackNavigationProp} from '@react-navigation/stack';
import DropDownComp from '../../globalComponents/DropDown';
import {CalendarIcon} from '../../constants/icons';
import TextField from '../../globalComponents/TextField';
import {format} from 'date-fns';
import EnterContactModal, {
  contactInfo,
} from '../../globalComponents/modal/contactModal';
import {useCreateInsuranceMutation} from '../../redux/slice/InsuranceSlice';
import {useUser} from '../../hooks/authContext';
import ThankYouModuleComponent from '../../globalComponents/modal/thank_you_module';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'InsuranceSubmit'>;
  route: any;
}
interface Year {
  id: number;
  title: string;
}
const months: Months[] = [
  {id: 1, title: 'January'},
  {id: 2, title: 'February'},
  {id: 3, title: 'March'},
  {id: 4, title: 'April'},
  {id: 5, title: 'May'},
  {id: 6, title: 'June'},
  {id: 7, title: 'July'},
  {id: 8, title: 'August'},
  {id: 9, title: 'September'},
  {id: 10, title: 'October'},
  {id: 11, title: 'November'},
  {id: 12, title: 'December'},
];
interface Months {
  id: number;
  title: string;
}

interface vehicleDetails {
  iconName: any;
  iconType: any;
  vehicleType: string;
  vehicleValue: string;
}

const InsuranceSubmit = ({navigation, route}: Props) => {
  const {modal, variant, fuelType, redgNo, rto_name, variantID, modalID} =
    route.params;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();
  const [years, setYears] = useState<Year[]>([]);
  const [year, setYear] = useState<string>('');
  const [month, setMonth] = useState<string>('');
  const [city, setCity] = useState<string>(rto_name);
  // const [variantType, setVariant] = useState<string>('');
  const [isDatePickerVisible, setDatePickerVisibility] =
    useState<boolean>(false);
  const [date, setDate] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [isthankyouModalVisible, setIsThankyouModalVisible] = useState(false);
  const currentYear = new Date().getFullYear();
  const [createInsurance, {data, error, isLoading, isSuccess, isError}] =
    useCreateInsuranceMutation();

  useEffect(() => {
    let yearsArray = [];
    for (let year = currentYear; year >= 1990; year--) {
      yearsArray.push({id: currentYear - year, title: year.toString()});
    }
    setYears(yearsArray);
  }, []);

  const handleYearChange = (item: Year) => {
    setYear(item.title);
  };
  const handleMonthChange = (it: Months) => {
    setMonth(it.title);
  };
  const showDatePicker = (): void => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = (): void => {
    setDatePickerVisibility(false);
  };
  const handleChangeDate = (newDate: string) => {
    setDate(newDate);
  };
  const handleConfirm = (selectedDate: Date) => {
    const formattedDate = format(selectedDate, 'dd-MM-yyyy');
    setDate(formattedDate);
    hideDatePicker();
  };

  const handleCityChange = (text: string) => {
    setCity(text);
  };
  const handleCreateInsurance = async () => {
    if (!year || !month || !date || !selectedOption) {
      showSnackbar('All details please fill', theme);
      return;
    }
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    navigation.navigate('Home');
    setIsThankyouModalVisible(false);
  };
  const handleCheckBoxChange = (value: string) => {
    setSelectedOption(value);
  };

  const handleContactModal = async (contactInfo: contactInfo) => {
    const {name, phoneNumber, employeeName, employeeId} = contactInfo;

    await createInsurance({
      address: '',
      claim_bonus: '',
      email: '',
      employee_id: employeeId,
      fuel: fuelType,
      item_description: variantID,
      itemlist: modalID,
      last_claim_status: selectedOption,
      mobile: phoneNumber,
      model: modal,
      name: name,
      policy_expire_date: date,
      profile: userId ? Number(userId) : '',
      referred_by: employeeName,
      reg_date: `${month} ${year}`,
      registered_city: rto_name,
      registered_number: redgNo,
      source: 'Insurance',
      variant: variant,
    });

    setIsModalVisible(false);
  };

  useEffect(() => {
    if (isSuccess) {
      setIsThankyouModalVisible(true);
    } else if (isError) {
      showSnackbar('Something went wrong, please try again', theme);
    } else {
    }
  }, [isLoading, isSuccess, isError]);

  const VehicleDetailsComponent: FC<vehicleDetails> = ({
    iconName,
    iconType,
    vehicleType,
    vehicleValue,
  }) => {
    return (
      <View style={styles.vehicleDetails_card}>
        <View style={styles.text_view}>
          <Icon
            name={iconName}
            type={iconType}
            size={SizeConfig.width * 4.3}
            color={'#6563FF'}
          />
          <Text style={styles.model_vihecal_text}>{vehicleType}</Text>
        </View>
        <View style={{alignItems: 'flex-start', flex: 1}}>
          <Text style={styles.madel_name}>{vehicleValue}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.mainBackground}}>
        <StatusBar
          animated
          backgroundColor={theme.colors.background}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <AppBarComponent text="INSURANCE" />
        <ScrollView
          style={{
            paddingHorizontal: SizeConfig.width * 4.5,
            marginBottom: SizeConfig.height * 1.7,
          }}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.vehical_title}>Vehicle Details</Text>

          <View style={styles.detailsShow_card}>
            <VehicleDetailsComponent
              iconName={'car-sport-sharp'}
              iconType={'Ionicon'}
              vehicleType="Model"
              vehicleValue={modal}
            />
            <VehicleDetailsComponent
              iconName={'sort-variant'}
              iconType={'MaterialCommunityIcon'}
              vehicleType="Variant"
              vehicleValue={variant}
            />
            <VehicleDetailsComponent
              iconName={'water-drop'}
              iconType={'MaterialIcon'}
              vehicleType="Fuel Type"
              vehicleValue={fuelType}
            />
          </View>

          <Text
            onPress={() => navigation.goBack()}
            style={styles.edit_details_text}>
            Edit Details
          </Text>

          <View
            style={{
              backgroundColor: theme.colors.cardbg,
              marginTop: SizeConfig.height * 1.3,
              elevation: 0,
              borderRadius: SizeConfig.width * 3.3,
              paddingHorizontal: SizeConfig.width * 4,
              paddingTop: SizeConfig.height * 2.5,
              paddingBottom: SizeConfig.height,
              width: '100%',
              flex: 1,
            }}>
            <View>
              <Text style={[styles.footerText]}>Registration Year</Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: SizeConfig.height * 1.5,
                }}>
                <DropDownComp
                  placeholder="Year"
                  inputSectionStyles={[
                    styles.year_dropdown,
                    {
                      backgroundColor: theme.dark ? '#353A50' : '#FAFAFA',
                      borderColor: theme.dark ? '#353A50' : '#DBDBDB',
                    },
                  ]}
                  inputTextStyle={[
                    styles.inputText,
                    {paddingLeft: SizeConfig.width * 4},
                  ]}
                  editable={false}
                  value={year}
                  dropdownData={years}
                  onDropdownChange={handleYearChange}
                  iconStyle={styles.iconStyle1}
                  iconColor={theme.dark ? '#FFFFFF' : '#B5B5B5'}
                  containerStyles={styles.containerStyles}
                />

                <DropDownComp
                  placeholder="Month"
                  inputSectionStyles={[
                    styles.year_dropdown,
                    {
                      backgroundColor: theme.dark ? '#353A50' : '#FAFAFA',
                      borderColor: theme.dark ? '#353A50' : '#DBDBDB',
                    },
                  ]}
                  inputTextStyle={[
                    styles.inputText,
                    {paddingLeft: SizeConfig.width * 4},
                  ]}
                  value={month}
                  dropdownData={months}
                  onDropdownChange={handleMonthChange}
                  iconStyle={styles.iconStyle1}
                  iconColor={theme.dark ? '#FFFFFF' : '#B5B5B5'}
                  containerStyles={styles.containerStyles}
                />
              </View>
              <Text style={styles.footerText}>Registered City</Text>
              <TextField
                value={city}
                // editable={false}
                placeholder="City"
                onChangeText={handleCityChange}
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                errorMessage="Invalid Varient Number"
              />
              <Text style={[styles.footerText]}>Policy Expiry Date</Text>

              <TouchableOpacity onPress={showDatePicker}>
                <TextField
                  value={date}
                  icon={<CalendarIcon color={theme.colors.inputIconColor} />}
                  placeholder="Select Date"
                  onChangeText={date => handleChangeDate(date)}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={[styles.textFiledInputContainer]}
                  errorMessage="Invalid Date"
                  keyboardType="default"
                  editable={false}
                />

                <DateTimePickerModal
                  isVisible={isDatePickerVisible}
                  mode="date"
                  onConfirm={handleConfirm}
                  onCancel={hideDatePicker}
                />
              </TouchableOpacity>
            </View>
          </View>
          <Text
            style={[
              styles.footerText,
              {
                marginTop: SizeConfig.height,
                marginHorizontal: SizeConfig.width * 3.5,
              },
            ]}>
            Made a claim in previous policy ?
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              marginTop: SizeConfig.height,
              marginBottom: SizeConfig.height * 2,
              gap: SizeConfig.width * 20,
            }}>
            <CustomCheckBox
              label="Yes"
              value={selectedOption === 'yes'}
              onValueChange={() => handleCheckBoxChange('yes')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            />
            <CustomCheckBox
              label="No"
              value={selectedOption === 'no'}
              onValueChange={() => handleCheckBoxChange('no')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            />
            {/* <RadioButtonComponent value="yes" />
            <RadioButtonComponent value="no" /> */}
          </View>
        </ScrollView>
        <View style={styles.fixedButtonView}>
          <Button
            text="Save & Submit"
            onPress={handleCreateInsurance}
            style={styles.submitButton}
            textStyle={styles.buttonText}
            loading={isLoading}
          />
        </View>
        <EnterContactModal
          handleSubmit={handleContactModal}
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        />
        <ThankYouModuleComponent
          isVisible={isthankyouModalVisible}
          onClose={handleCloseModal}
          message={`Thanks! We've received your insurance enquiry. Our team will get back to you shortly`}
        />
      </SafeAreaView>
    </View>
  );
};

export default InsuranceSubmit;
