import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Keyboard} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {LoginBackgroundImageModal, MainHeader} from '../Component/helper';
import ReusableBottomSheet from '../Component/ReusableModal';
import {Theme} from '../../../theme/Theme';
import OTPTextInput from '../Component/OTPTextInput';
import {Button, showSnackbar} from '../../../globalComponents/GlobalComponents';
import {ArrowRightIcon} from '../../../constants/icons';
import DeviceInfo from 'react-native-device-info';
import {useUserLoginMutation} from '../../../redux/slice/profileSlice';
import {storeUserDetails} from '../../../utils/Utils';
import {useUser} from '../../../hooks/authContext';

interface Props {
  isVisible: boolean;
  setActiveModal: (modal: string) => void;
  onHide: () => void;
  number: string;
  onLoginSuccess: (userId: string) => void;
}

const PasswordEnterModal = ({
  isVisible,
  setActiveModal,
  onHide,
  number,

  onLoginSuccess,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [password, setPassword] = useState('');
  const deviceVersion = DeviceInfo.getVersion();
  const {setUserDetails} = useUser();
  const [loginUser, {isLoading, data}] = useUserLoginMutation();

  const handleChangePassword = async (password: string) => {
    setPassword(password);
  };

  const handlePasswordFilled = () => {
    if (isValidPassword) {
      Keyboard.dismiss();
    }
  };

  const isValidPassword = password.length === 6;

  const handleSubmit = async () => {
    try {
      await loginUser({
        phone: number,
        password: password,
        app_version: deviceVersion,
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  useEffect(() => {
    const handleLoginResponse = async () => {
      if (data !== undefined) {
        if (data?.status === 200) {
          const userDetails = {
            id: data?.data[0].id,
            number: data?.data[0].user.username,
            name: `${data?.data[0].user.first_name} ${data?.data[0].user.last_name}`,
          };
          await storeUserDetails(userDetails);
          setUserDetails(userDetails.id, userDetails.name, userDetails.number);
          onLoginSuccess(userDetails.id);
          onHide();
        } else {
          showSnackbar('Invalid password Entered, please try again.', theme);
        }
      } else {
        // showSnackbar('Something went wrong, please try again', theme);
      }
    };

    handleLoginResponse();
  }, [isLoading]);

  return (
    <ReusableBottomSheet
      isVisible={isVisible}
      onClose={() => {
        onHide();
        setActiveModal('phoneNumber');
      }}
      heightPercentage={'70%'}
      onPress={Keyboard.dismiss}>
      <View style={{width: '100%', alignItems: 'center'}}>
        <View style={styles.dragIcon} />
      </View>
      <MainHeader
        header={`ENTER \nPASSWORD`}
        subHeader="Enter Login Password"
        style={{paddingTop: SizeConfig.height * 3.5}}
      />
      <OTPTextInput
        value={password}
        onChange={handleChangePassword}
        onTextFilled={handlePasswordFilled}
        textContentType={'none'}
      />
      <View style={styles.buttonContainer}>
        <Button
          style={[
            styles.secondaryButton,
            {paddingVertical: SizeConfig.height * 2.2},
          ]}
          textStyle={[
            styles.secondaryBtnText,
            {
              fontSize: isValidPassword
                ? SizeConfig.fontSize * 3.2
                : SizeConfig.fontSize * 3.4,
            },
          ]}
          text={'Forgot Password?'}
          onPress={() => {
            setActiveModal('forgetPassword');
          }}
        />
        {isValidPassword && (
          <Button
            style={[styles.secondaryButton, {backgroundColor: '#6060EF'}]}
            textStyle={[styles.secondaryBtnText, {color: '#FFFFFF'}]}
            onPress={handleSubmit}
            text={'Continue'}
            loading={isLoading}
            suffixIcon={
              <ArrowRightIcon color="#FFFFFF" size={SizeConfig.width * 5} />
            }
          />
        )}
      </View>
    </ReusableBottomSheet>
  );
};

export default PasswordEnterModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: SizeConfig.height * 0.3,
      gap: SizeConfig.width * 4,
    },
    secondaryButton: {
      backgroundColor: theme.dark ? '#FFFFFF' : '#EBEBEB',
      borderRadius: SizeConfig.width * 3.5,
      paddingVertical: SizeConfig.height * 2,
      alignItems: 'center',
      alignContent: 'center',
      paddingHorizontal: SizeConfig.width * 4.2,
      flexDirection: 'row',
      flex: 1,
      maxWidth: '50%',
    },
    secondaryBtnText: {
      color: '#6060EF',
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Regular',
      marginRight: SizeConfig.width * 4,
      fontWeight: '500',
    },
    dragIcon: {
      width: SizeConfig.width * 18,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
      alignItems: 'center',
      marginTop: SizeConfig.height * 1.5,
    },
  });
