import React, {useState, useEffect} from 'react';
import {Text, View, TouchableOpacity, Pressable} from 'react-native';
import TextField from '../../../../globalComponents/TextField';
import {
  Button,
  showSnackbar,
} from '../../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../../assets/size/size';
import {useTheme} from '../../../../theme/ThemeContext';
import {createStyles} from '../../style';
import {nameRegex, phoneNumberRegex} from '../../../../constants/regex';
import {useUser} from '../../../../hooks/authContext';
import {AddressFetchData} from '../../../../redux/types/addressType';
import {Keyboard} from 'react-native';
import AddressModal, {
  formatAddress,
} from '../../../../globalComponents/addressModal';
import {AddressIcon, LocationIcon} from '../../../../constants/icons';

export interface PersonalDetails {
  name: string;
  number: string;
  // address: AddressFetchData;
  address: any;
}

interface Props {
  onPersonalDetails: (details: PersonalDetails) => void;
  personalDetails: PersonalDetails | null;
  handleBack: () => void;
}

const PersonalDetailsComponent: React.FC<Props> = ({
  onPersonalDetails,
  personalDetails,
  handleBack,
}) => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {theme} = useTheme();
  const {userName, userNumber, userId} = useUser();
  const styles = createStyles(theme);
  const isNameValid = (text: string) => nameRegex.test(text);
  const isPhoneNumberValid = (text: string) => phoneNumberRegex.test(text);
  const [address, setAddress] = useState<AddressFetchData>();
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const handleAddressFieldPress = () => setIsAddressModalVisible(true);
  const [addressId, setAddressId] = useState<number>();
  const [newAddress, setNewAddress] = useState<string>('');
  const [newPincode, setPincode] = useState<string>('');

  useEffect(() => {
    if (personalDetails) {
      setName(personalDetails.name);
      setNumber(personalDetails.number);
      setAddress(personalDetails.address);
    } else {
      setName(userName!);
      setNumber(userNumber!);
    }
  }, [personalDetails]);

  const handleNameChange = (text: string) => setName(text);

  const handleAddressSelect = (selectedAddress: AddressFetchData) => {
    setAddress(selectedAddress);
    setIsModalVisible(false);
    setAddressId(selectedAddress.id);
  };

  const handleContactNumberChange = (text: string) => {
    const formattedNumber = text.replace(/[^0-9]/g, '');
    setNumber(formattedNumber);
    if (formattedNumber.length === 10) {
      Keyboard.dismiss();
    }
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

  const sendPersonalDetails = () => {
    if (userId === '' && !newAddress && !newPincode && !name && !number) {
      return showSnackbar('Please fill all deatils', theme);
    }
    if (userId !== '') {
      if (!address) {
        return showSnackbar('Please select an address', theme);
      }
    } else {
      if (!name) {
        return showSnackbar('Please Enter Name', theme);
      }
      if (!number) {
        return showSnackbar('Please Enter Mobile Number', theme);
      }
      if (!newAddress) {
        return showSnackbar('Please Enter Address', theme);
      }
      if (!newPincode || newPincode.length !== 6) {
        return showSnackbar('Please Enter a valid Pincode', theme);
      }
    }

    const details = {
      name,
      number,
      address:
        userId !== '' ? address : {address: newAddress, pincode: newPincode},
    };

    onPersonalDetails(details);
    // onPersonalDetails({name, number, address});
  };

  return (
    <View style={{flex: 1, alignItems: 'center'}}>
      <Text style={styles.stepperHeader}>Personal Details</Text>
      <View style={styles.stepperBody}>
        <TextField
          title="Name"
          placeholder="Enter Your Name"
          keyboardType="default"
          value={name}
          onChangeText={handleNameChange}
          validation={isNameValid}
          textStyle={styles.SellTextFiledtitle}
          conatinerStyle={styles.SellTextFiledContainer}
        />
        <TextField
          title="Mobile Number"
          placeholder="Enter Mobile Number"
          keyboardType="numeric"
          value={number}
          onChangeText={handleContactNumberChange}
          validation={isPhoneNumberValid}
          textStyle={styles.SellTextFiledtitle}
          conatinerStyle={styles.SellTextFiledContainer}
          maxLength={10}
        />
        {userId !== '' ? (
          <TouchableOpacity onPress={handleAddressFieldPress}>
            <Pressable
              onPress={() => {
                setIsModalVisible(true);
              }}>
              {address === undefined ? (
                <TextField
                  title="Address"
                  placeholder="Select Address"
                  keyboardType="default"
                  value={address}
                  editable={false}
                  textStyle={styles.SellTextFiledtitle}
                  conatinerStyle={styles.SellTextFiledContainer}
                  onChangeText={() => {}}
                />
              ) : (
                <View style={styles.SellTextFiledContainer}>
                  <Text style={styles.addressSlectedText}>
                    {formatAddress(address)}
                  </Text>
                </View>
              )}
            </Pressable>
          </TouchableOpacity>
        ) : (
          <>
            {/* <Text style={styles.prefernceBodyHeader}>Enter Your Address</Text> */}
            <TextField
              icon={<AddressIcon color={theme.colors.inputIconColor} />}
              placeholder="Enter your Address"
              value={newAddress}
              multiline={true}
              onChangeText={handleAddressChange}
              textStyle={styles.SellTextFiledtitle}
              conatinerStyle={styles.SellTextFiledContainer}
              errorMessage="Enter your full address"
              title="Enter Your Address"
            />
            <TextField
              placeholder="Enter your Pincode"
              value={newPincode}
              onChangeText={handlePincodeChange}
              keyboardType="numeric"
              textStyle={styles.SellTextFiledtitle}
              conatinerStyle={styles.SellTextFiledContainer}
              icon={<LocationIcon color={theme.colors.inputIconColor} />}
              maxLength={6}
              errorMessage="Enter your Pincode"
            />
          </>
        )}
      </View>
      <View
        style={{flexDirection: 'row', marginVertical: SizeConfig.height * 3.5}}>
        <Button
          text="Previous"
          onPress={handleBack}
          textStyle={[styles.submitbuttonText, {color: theme.colors.text}]}
          style={[
            styles.buttonConatiner,
            {backgroundColor: theme.colors.previousButtonBg},
          ]}
        />
        <View style={{marginHorizontal: SizeConfig.width * 2}} />
        <Button
          text="Next"
          onPress={sendPersonalDetails}
          textStyle={styles.submitbuttonText}
          style={styles.buttonConatiner}
          // disabled={isSubmitDisabled}
        />
      </View>
      {userId !== '' && (
        <AddressModal
          visible={isModalVisible}
          address={address!}
          onClose={() => setIsModalVisible(false)}
          onSelect={handleAddressSelect}
        />
      )}
    </View>
  );
};

export default PersonalDetailsComponent;
