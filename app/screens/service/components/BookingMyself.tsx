import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  StatusBar,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {useTheme} from '../../../theme/ThemeContext';
import {commonStyles} from './styles';
import {SizeConfig} from '../../../assets/size/size';
import {
  emailRegex,
  nameRegex,
  phoneNumberRegex,
} from '../../../constants/regex';
import {DiverBar} from '../../../globalComponents/dividerLine';
import TextField from '../../../globalComponents/TextField';
import DropDownComp from '../../../globalComponents/DropDown';
import {
  MailIcon,
  PersonIcon,
  PhoneIcon,
  VehicleModalIcon,
  VehicleRedgIcon,
  VehicleVarientIcon,
} from '../../../constants/icons';
import {useGetItemVariantsQuery} from '../../../redux/slice/detailsSlice';
import {retrieveUserDetails} from '../../../utils/Utils';
import {DropdownItem} from '../types';
import FastImage from 'react-native-fast-image';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'BookingMyself'>;
  route: any;
}

const BookingMyself = (props: Props) => {
  const {navigation, route} = props;
  const {theme} = useTheme();
  const styles = commonStyles(theme);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleRegNo, setVehicleRegNo] = useState('');
  const [model, setModel] = useState('');
  const [variant, setVariant] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [selectedModel, setSelectedModel] = useState<DropdownItem | null>(null);
  const [userId, setUserId] = useState<number>();

  const isNameValid = (text: string) => nameRegex.test(text);
  const isPhoneNumberValid = (text: string) => phoneNumberRegex.test(text);
  const isValidEmail = (text: string) => emailRegex.test(text);

  const logUserDetails = async () => {
    try {
      const userDetails = await retrieveUserDetails();

      if (userDetails != null) {
        setName(userDetails.name);
        setPhone(userDetails.number);
        setUserId(userDetails.id);
      }
    } catch (error) {
      console.log('Error retrieving user details', error);
    }
  };
  useEffect(() => {
    logUserDetails();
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

  const handleContinue = () => {
    if (
      !name ||
      !email ||
      !phone ||
      !isNameValid(name) ||
      !isValidEmail(email) ||
      !isPhoneNumberValid(phone) ||
      !vehicleRegNo ||
      !model ||
      !variant
    ) {
      return showSnackbar('Please fill all details', theme);
    } else if (phone.length !== 10) {
      return showSnackbar('Invalid mobile number', theme);
    }
    navigation.navigate('ConfirmBooking', {
      itemDes: route.params.id,
      userId: userId,
      userName: name,
      mobileNumber: phone,
      email: email,
      vehicleRedgNo: vehicleRegNo,
      modal: model,
      varient: variant,
      amount: route.params.price,
      bookedFor: route.params.bookedFor,
      relationship: '',
      itemList: route.params.itemList,
      channel: route.params.channel,
    });
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
  };

  const handleNameChange = (text: string) => {
    if (text === '' || nameRegex.test(text)) {
      setName(text);
    }
  };
  const handleMobileNumberChange = (text: string) => {
    const formattedNumber = text.replace(/[^0-9]/g, '');
    setPhone(formattedNumber);
    if (formattedNumber.length === 10) {
      Keyboard.dismiss();
    }
  };
  const handleRedgNoChange = (text: string) => {
    setVehicleRegNo(text);
  };
  const handleDropdownChange = (item: DropdownItem) => {
    setSelectedModel({id: item.id, title: item.title});
    if (item) {
      setModel(item.title);
    }
  };

  const handleVariantChange = (title: string) => {
    setVariant(title);
  };

  const {
    data: variantsItemData,
    isLoading: isDataLoading,
    isError,
  } = useGetItemVariantsQuery(45);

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
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                <FastImage
                  style={styles.image}
                  source={{uri: route.params.image}}
                  resizeMode={FastImage.resizeMode.contain}
                />
              </View>
              <View style={styles.content}>
                <Text style={styles.title}>{route.params.title}</Text>
              </View>
            </View>
            <View style={{marginVertical: SizeConfig.height}}>
              <DiverBar />
            </View>

            <Text style={[styles.title, styles.detailsHeader]}>
              Personal Details
            </Text>
            <View style={styles.personalDetailsSection}>
              <View>
                <TextField
                  value={name}
                  icon={<PersonIcon color={theme.colors.inputIconColor} />}
                  placeholder="Enter your Name"
                  keyboardType="default"
                  validation={isNameValid}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  errorMessage="Invalid Name"
                  onChangeText={handleNameChange}
                  autoCapitalize="characters"
                />
              </View>
              <View>
                <TextField
                  value={email}
                  icon={<MailIcon color={theme.colors.inputIconColor} />}
                  placeholder="E Mail ID"
                  keyboardType="default"
                  onChangeText={handleEmailChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  validation={isValidEmail}
                  errorMessage="Invalid Email Id"
                />
              </View>

              <TextField
                value={phone}
                icon={<PhoneIcon color={theme.colors.inputIconColor} />}
                placeholder="Phone Number"
                keyboardType="number-pad"
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                maxLength={10}
                validation={isPhoneNumberValid}
                errorMessage="Invalid Phone Number"
                onChangeText={handleMobileNumberChange}
              />
            </View>
            <Text style={[styles.title, styles.detailsHeader]}>
              Vehicle Details
            </Text>
            <View style={styles.personalDetailsSection}>
              <View>
                <TextField
                  value={vehicleRegNo}
                  icon={<VehicleRedgIcon color={theme.colors.inputIconColor} />}
                  placeholder="Vehicle Registration Number"
                  keyboardType="default"
                  autoCapitalize="characters"
                  onChangeText={handleRedgNoChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  errorMessage="Invalid Vehicle Registration Number"
                />
              </View>
              <View>
                <DropDownComp
                  inputSectionStyles={[
                    styles.inputSectionStyle,
                    styles.dropdownBg,
                  ]}
                  inputTextStyle={styles.inputText}
                  placeholder="Model"
                  value={model}
                  dropdownData={variantsItemData?.data}
                  onDropdownChange={handleDropdownChange}
                  iconStyle={[
                    styles.iconStyle,
                    {color: theme.dark ? '#FFFFFF' : '#B5B5B5'},
                  ]}
                  iconColor={theme.dark ? '#FFFFFF' : '#B5B5B5'}
                  renderLeftIcon={() => (
                    <VehicleModalIcon
                      color={theme.colors.inputIconColor}
                      style={styles.icon}
                    />
                  )}
                  containerStyles={[styles.modalContainer]}
                  isLoading={isDataLoading}
                  itemContainerStyle={styles.itemContainer}
                  mode="modal"
                />
              </View>
              <View>
                <TextField
                  value={variant}
                  icon={
                    <VehicleVarientIcon color={theme.colors.inputIconColor} />
                  }
                  placeholder="Variant"
                  keyboardType="default"
                  onChangeText={handleVariantChange}
                  textStyle={styles.textFiledtitle}
                  conatinerStyle={styles.textFiledInputContainer}
                  errorMessage="Invalid Varient Number"
                />
              </View>
            </View>
          </View>
        </ScrollView>
        {!keyboardVisible && (
          <View style={styles.buttonView}>
            <Button
              text="Continue"
              style={[styles.button1, {backgroundColor: '#6060EF'}]}
              textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
              onPress={handleContinue}
            />
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

export default BookingMyself;
