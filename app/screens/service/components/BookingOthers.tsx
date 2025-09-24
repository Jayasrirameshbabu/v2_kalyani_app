import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  StatusBar,
  Image,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {useTheme} from '../../../theme/ThemeContext';
import {
  AppBarComponent,
  Button,
  formatPrice,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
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
  UsersIcon,
  VehicleModalIcon,
  VehicleRedgIcon,
  VehicleVarientIcon,
} from '../../../constants/icons';
import {useGetItemVariantsQuery} from '../../../redux/slice/detailsSlice';
import {retrieveUserDetails} from '../../../utils/Utils';
import {DropdownItem} from '../types';
import FastImage from 'react-native-fast-image';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'BookingOthers'>;
  route: any;
}

const BookingOthers = (props: Props) => {
  const {navigation, route} = props;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleRegNo, setVehicleRegNo] = useState('');
  const [model, setModel] = useState('');
  const [variant, setVariant] = useState('');
  const [relationship, setRelationship] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [selectedModel, setSelectedModel] = useState<DropdownItem | null>(null);
  const [userId, setUserId] = useState<number>();

  const validateEmail = (emailAddress: any) => {
    return emailRegex.test(emailAddress);
  };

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
  const handleEmailChange = (text: string) => {
    setEmail(text);
  };

  const handleRedgNoChange = (text: string) => {
    setVehicleRegNo(text);
  };

  const handleVariantChange = (text: string) => {
    setVariant(text);
  };
  const handleRelationShipChange = (text: string) => {
    if (text === '' || nameRegex.test(text)) {
      setRelationship(text);
    }
  };
  const handleContinue = () => {
    if (
      !validateEmail(email) ||
      !vehicleRegNo ||
      !model ||
      !variant ||
      !relationship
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
      relationship: relationship,
      itemList: route.params.itemList,
      channel: route.params.channel,
    });
  };
  const handleValidation = (text: string) => {
    return /^[a-zA-Z ]+$/.test(text);
  };
  const {theme} = useTheme();
  const styles = commonStyles(theme);

  const handleDropdownChange = (item: DropdownItem) => {
    setSelectedModel({id: item.id, title: item.title});
    if (item) {
      setModel(item.title);
    }
  };

  const {
    data: variantsItemData,
    isLoading: isVariantsItemLoading,
    isError: isVariantsItemError,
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
        <ScrollView>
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
              <TextField
                value={name}
                icon={<PersonIcon color={theme.colors.inputIconColor} />}
                placeholder="Enter your Name"
                keyboardType="default"
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                errorMessage="Invalid Name"
                onChangeText={handleNameChange}
                autoCapitalize="characters"
                validation={handleValidation}
              />

              <TextField
                value={email}
                icon={<MailIcon color={theme.colors.inputIconColor} />}
                placeholder="E Mail ID"
                keyboardType="default"
                onChangeText={handleEmailChange}
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                validation={validateEmail}
                errorMessage="Invalid Email Id"
              />
              <TextField
                value={phone}
                icon={<PhoneIcon color={theme.colors.inputIconColor} />}
                placeholder="Phone Number"
                keyboardType="number-pad"
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                maxLength={10}
                errorMessage="Invalid Phone Number"
                onChangeText={handleMobileNumberChange}
              />
              <TextField
                value={relationship}
                icon={<UsersIcon color={theme.colors.inputIconColor} />}
                placeholder="Relationship"
                keyboardType="default"
                onChangeText={handleRelationShipChange}
                textStyle={styles.textFiledtitle}
                conatinerStyle={[
                  styles.textFiledInputContainer,
                  {marginBottom: 0},
                ]}
                validation={handleValidation}
                errorMessage="Invalid Relationship"
              />
            </View>
            <Text style={[styles.title, styles.detailsHeader]}>
              Vehicle Details
            </Text>
            <View style={styles.personalDetailsSection}>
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

              <DropDownComp
                inputSectionStyles={[
                  styles.inputSectionStyle,
                  styles.dropdownBg,
                ]}
                placeholder="Model"
                inputTextStyle={styles.inputText}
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
                isLoading={isVariantsItemLoading}
                itemContainerStyle={styles.itemContainer}
                mode="modal"
              />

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
                autoCapitalize="characters"
              />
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

export default BookingOthers;
