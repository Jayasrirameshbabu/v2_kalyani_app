import {
  StyleSheet,
  Text,
  View,
  Image,
  Keyboard,
  ScrollView,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import UploadImageComponent from '../../../globalComponents/UploadImageComponent';
import {panRegex} from '../../../constants/regex';
import TextField from '../../../globalComponents/TextField';
import {
  Button,
  getCurrentDate,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import {PanCardIcon} from '../../../constants/icons';
import {useUpdateUserPanMutation} from '../../../redux/slice/profileSlice';
import {useUser} from '../../../hooks/authContext';
import {Icon} from 'react-native-basic-elements';
import DateTimePicker from 'react-native-modal-datetime-picker';

interface Props {
  isVisible: boolean;
  handleContinue: () => void;
  setIsVisible: (isVisible: boolean) => void;
  panNumber: string;
  setPanNumber: (number: string) => void;
  panBaseUrl?: string;
  setPanBaseurl?: (image: string) => void;
  bookingFor: string;
}

interface RBSheetRef {
  open: () => void;
  close: () => void;
}

const UploadImageModal = ({
  handleContinue,
  isVisible,
  setIsVisible,
  panNumber,
  setPanNumber,
  panBaseUrl,
  setPanBaseurl,
  bookingFor,
}: Props) => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const {userId, userName, userNumber, setUserDetails} = useUser();
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [date, setDate] = useState<string>('');
  const {theme} = useTheme();
  const styles = createStyles(theme, isKeyboardVisible);
  const isPanNumberValid = (text: string) => panRegex.test(text);
  const initialMount = useRef(true);
  const refRBSheet = useRef<RBSheetRef>(null);
  const formattedDate = getCurrentDate();
  const handlePanNumberChange = (text: string) => {
    const filteredText = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
    let formattedText = '';
    const lettersPart = filteredText.slice(0, 5).replace(/[^A-Z]/g, '');
    formattedText += lettersPart;

    const numbersPart = filteredText.slice(5, 9).replace(/[^0-9]/g, '');
    formattedText += numbersPart;
    const lastLetterPart = filteredText.slice(9, 10).replace(/[^A-Z]/g, '');
    formattedText += lastLetterPart;

    setPanNumber(formattedText);

    if (formattedText.length === 10) {
      Keyboard.dismiss();
    }
  };
  const [updateUserPan, {isLoading, isSuccess, error, isError, data}] =
    useUpdateUserPanMutation();

  React.useEffect(() => {
    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);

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

  console.log(formattedDate, 'formattedDate');

  const handleConfirm = async () => {
    if (panNumber.length === 0 && !base64Image && !date) {
      return showSnackbar('Please fill all the details', theme);
    }
    if (!isPanNumberValid(panNumber)) {
      return showSnackbar('Invalid pan number', theme);
    }
    if (!base64Image) {
      return showSnackbar('Please upload pan image', theme);
    }

    try {
      await updateUserPan({
        profile_id: userId!,
        name_as_per_pan: userName!.toUpperCase(),
        pan_number: panNumber,
        dob: formattedDate,
        pan_image: base64Image!,
        type: bookingFor,
      }).unwrap();
    } catch (error) {
      console.log('Error updating PAN:', error);
    }
  };
  useEffect(() => {
    if (base64Image && setPanBaseurl) {
      setPanBaseurl(base64Image);
    }
  }, [base64Image]);

  useEffect(() => {
    if (!initialMount.current) {
      if (!isLoading) {
        if (!isLoading && isSuccess && data!.status === 200) {
          const panData = data!.data!.pan_data;
          if (panData && panData.valid && bookingFor === 'myself') {
            const registeredName = panData.registered_name;
            setUserDetails(String(userId), registeredName, String(userNumber));
          }
          setIsVisible(false);
          handleContinue();
        } else if (data && !isLoading && data!.status === 400) {
          setIsVisible(true);
          showSnackbar('invalid pan details', theme);
        }
      }
    } else {
      initialMount.current = false;
    }
  }, [isSuccess, isError, data, isLoading]);

  useEffect(() => {
    if (!initialMount.current && error && 'status' in error) {
      if (error.status === 400 && error.data) {
        const apiError = error.data as {pan_status?: string[]};
        if (apiError.pan_status && apiError.pan_status.length > 0) {
          const usernameError = apiError.pan_status[0];
          console.log('error:', usernameError);
          showSnackbar('Invalid PAN Number or Name', theme);
        } else {
          showSnackbar('Something went wrong, please try again', theme);
        }
      } else {
        showSnackbar('Something went wrong, please try again', theme);
      }
    }
  }, [error]);
  console.log(data, 'ddd');
  console.log(error, 'ssssssssssssssssss');

  return (
    <RBSheet
      ref={refRBSheet}
      onClose={() => setIsVisible(false)}
      customStyles={{
        container: styles.container,
        draggableIcon: styles.closeImage,
      }}
      useNativeDriver={true}
      draggable={false}
      dragOnContent={false}
      customAvoidingViewProps={{enabled: true}}
      customModalProps={{
        statusBarTranslucent: false,
      }}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            <View>
              <Image
                style={styles.modalImage}
                source={require('../../../assets/images/details/panVerification.png')}
              />
            </View>
            <View style={styles.headContainer}>
              <Text style={[styles.footerText]}>
                Provide the accompanying documents for the individual you're
                booking the car for
              </Text>
            </View>
            <View>
              <TextField
                value={panNumber}
                icon={<PanCardIcon color={theme.colors.inputIconColor} />}
                placeholder="Enter PAN Number"
                keyboardType="default"
                onChangeText={handlePanNumberChange}
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                maxLength={10}
                errorMessage="Invalid Pan Number"
                autoCapitalize="characters"
              />
            </View>
            <View>
              <UploadImageComponent
                title="Upload PAN Image"
                titleStyles={styles.uploadImage}
                base64ImageUrl={setBase64Image}
              />
            </View>

            <View>
              <Button
                text="Continue"
                style={[styles.button1, {backgroundColor: '#6060EF'}]}
                textStyle={[styles.btnText1, {color: '#F2F2F2'}]}
                onPress={handleConfirm}
                loading={isLoading}
              />
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </RBSheet>
  );
};

export default UploadImageModal;

const createStyles = (theme: Theme, isKeyboardVisible: boolean) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingVertical: SizeConfig.height * 2,
    },
    container: {
      height: `${isKeyboardVisible ? '90%' : '75%'}`,
      width: '100%',
      backgroundColor: theme.colors.seconadaryBackground,
      borderTopLeftRadius: SizeConfig.width * 7,
      borderTopRightRadius: SizeConfig.width * 7,
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 4.5,
    },
    modalContainer: {
      height: '75%',
      width: '100%',
      backgroundColor: theme.colors.seconadaryBackground,
      borderTopLeftRadius: SizeConfig.width * 7,
      borderTopRightRadius: SizeConfig.width * 7,
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 4,
    },
    closeImage: {
      height: SizeConfig.height * 0.5,
      width: SizeConfig.width * 18,
      color: '#D9D9D9',
      marginTop: SizeConfig.height * -1.5,
    },
    headContainer: {
      paddingVertical: SizeConfig.height * 1,
    },
    modalImage: {
      width: SizeConfig.width * 30,
      height: SizeConfig.height * 15,
      objectFit: 'contain',
      alignSelf: 'center',
    },

    btnContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginVertical: SizeConfig.height * 1.5,
      marginHorizontal: SizeConfig.width * 1.5,
    },

    footerText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: theme.dark ? '#D9D9D9' : '#505050',
      paddingVertical: SizeConfig.height * 2,
      textAlign: 'center',
      fontWeight: '400',
    },

    textFiledtitle: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
      paddingTop: SizeConfig.height * 1,
      color: theme.colors.text,
      marginBottom: SizeConfig.height,
    },
    textFiledInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 3,
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 0.5,
      backgroundColor: theme.colors.textFiledBg,
      // marginVertical: 2,
    },
    errorText: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: 'red',
      paddingHorizontal: SizeConfig.width * 1.2,
    },

    button1: {
      justifyContent: 'center',
      backgroundColor: '#E1E1FF',
      borderRadius: SizeConfig.width * 3.5,
      paddingHorizontal: SizeConfig.width * 4,
      width: SizeConfig.width * 50,
      elevation: 3,
      alignSelf: 'center',
      paddingVertical: SizeConfig.height * 2.25,
      marginTop: SizeConfig.height * 2,
    },
    btnText1: {
      color: '#1E2839',
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    uploadImage: {
      fontSize: SizeConfig.width * 3.6,
      fontFamily: 'Outfit-Medium',
      color: theme.dark ? '#8484DF' : '#23006F',
      marginLeft: SizeConfig.width * 1,
      paddingTop: SizeConfig.height,
    },
  });
