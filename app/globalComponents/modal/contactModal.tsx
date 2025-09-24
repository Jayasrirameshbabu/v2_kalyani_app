import React, {useRef, useEffect, useState} from 'react';
import {Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native';
import ReusableBottomSheet from '../../screens/auth/Component/ReusableModal';
import {SizeConfig} from '../../assets/size/size';
import TextField from '../TextField';
import {IdCardIcon, PersonIcon, PhoneIcon} from '../../constants/icons';
import {Button, CustomCheckBox, showSnackbar} from '../GlobalComponents';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {useUser} from '../../hooks/authContext';
import {nameRegex, phoneNumberRegex} from '../../constants/regex';
import ReusableGlobalBottomSheet from './customBottomSheet';

export interface contactInfo {
  name: string;
  phoneNumber: string;
  employeeName: string;
  employeeId: string;
}

interface Props {
  onClose: () => void;
  onPress?: () => void;
  handleSubmit: (contactInfo: contactInfo) => void;
  isVisible: boolean;
}

const EnterContactModal = ({onClose, handleSubmit, isVisible}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId, userName, userNumber} = useUser();
  const [Name, setName] = useState(userName);
  const [Number, setNumber] = useState(userNumber);
  const [EmployName, setEmployName] = useState('');
  const [EmployID, setEmployID] = useState('');
  const [check, setCheck] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [loading, setLoading] = useState(false);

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
  const isNameValid = (text: string) => nameRegex.test(text);
  const isNumberValid = (text: string) => phoneNumberRegex.test(text);

  const handleFormSubmit = () => {
    if (!isNameValid(Name ?? '')) {
      return showSnackbar('Invalid name', theme);
    }

    if (Number?.length != 10) {
      return showSnackbar('Invalid mobile number', theme);
    }
    const contactInfoData: contactInfo = {
      name: Name ?? '',
      phoneNumber: Number ?? '',
      employeeName: EmployName,
      employeeId: EmployID,
    };
    handleSubmit(contactInfoData);
    setLoading(true);
  };
  console.log('height', SizeConfig.deviceHeight);

  const handleContactNumberChange = (text: string) => {
    const formattedNumber = text.replace(/[^0-9]/g, '');
    setNumber(formattedNumber);
    if (formattedNumber.length === 10) {
      Keyboard.dismiss();
    }
  };

  return (
    <ReusableGlobalBottomSheet
      isVisible={isVisible}
      onClose={onClose}
      onPress={Keyboard.dismiss}
      heightPercentage={`${isKeyboardVisible ? '85%' : check ? '75%' : '55%'}`}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.modaltitletext}>Enter contact Details</Text>
        <View style={{marginVertical: SizeConfig.height * 2}}>
          <TextField
            icon={
              <PersonIcon
                size={SizeConfig.height * 2.5}
                color={theme.dark ? '#8484DF' : '#6060EF'}
              />
            }
            placeholder="Name"
            keyboardType="default"
            onChangeText={t => setName(t)}
            value={Name ?? ''}
            conatinerStyle={styles.modalContainerStyle}
            validation={isNameValid}
          />
          <TextField
            icon={
              <PhoneIcon
                size={SizeConfig.height * 2.5}
                color={theme.dark ? '#8484DF' : '#6060EF'}
              />
            }
            placeholder="Phone Number"
            keyboardType="number-pad"
            maxLength={10}
            onChangeText={handleContactNumberChange}
            value={Number ?? ''}
            conatinerStyle={styles.modalContainerStyle}
          />
          <View
            style={{
              flexDirection: 'row',
              alignContent: 'center',
              gap: SizeConfig.width * 4,
            }}>
            <CustomCheckBox
              label=""
              value={check}
              onValueChange={() => setCheck(!check)}
              style={{
                flexDirection: 'row',
                alignContent: 'center',
              }}
            />

            <Text style={styles.checkBoxText}>
              Have You Been Referred By Our Employee ?
            </Text>
          </View>
          {check && (
            <View>
              <Text style={styles.ReferText}>Referred By</Text>
              <TextField
                icon={
                  <PersonIcon
                    size={SizeConfig.height * 2.5}
                    color={theme.dark ? '#8484DF' : '#6060EF'}
                  />
                }
                placeholder="Employee Name"
                keyboardType="default"
                onChangeText={t => setEmployName(t)}
                value={EmployName}
                conatinerStyle={styles.modalContainerStyle}
              />
              <TextField
                icon={
                  <IdCardIcon
                    size={SizeConfig.height * 1.8}
                    color={theme.dark ? '#8484DF' : '#6060EF'}
                  />
                }
                placeholder="Employee ID"
                keyboardType="default"
                onChangeText={t => setEmployID(t)}
                value={EmployID}
                conatinerStyle={styles.modalContainerStyle}
              />
            </View>
          )}
        </View>
        <View style={{alignItems: 'center'}}>
          <Button
            text="Submit"
            onPress={handleFormSubmit}
            style={styles.button}
            textStyle={styles.buttonText}
            loading={loading}
          />
        </View>
      </ScrollView>
    </ReusableGlobalBottomSheet>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modaltitletext: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 4.1,
      alignSelf: 'center',
      color: theme.colors.text,
      marginVertical: SizeConfig.height * 2,
      fontWeight: '500',
    },
    modalContainerStyle: {
      backgroundColor: theme.colors.textFiledBg,
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.height * 2,
      height: SizeConfig.height * 7,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1,
    },
    checkBoxText: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.4,
      alignSelf: 'center',
      color: theme.colors.text,
      marginBottom: SizeConfig.height * 2,
    },
    ReferText: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.6,
      color: theme.colors.text,
      marginVertical: SizeConfig.height * 2,
      paddingLeft: SizeConfig.width * 2,
    },
    closeImage: {
      height: SizeConfig.height * 0.5,
      width: SizeConfig.width * 18,
      color: '#D9D9D9',
      marginTop: SizeConfig.height * -1.5,
    },
    button: {
      backgroundColor: '#6060EF',
      justifyContent: 'center',
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 49.5,
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      marginTop: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1,
      marginBottom: SizeConfig.height * 2,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
  });

export default EnterContactModal;
