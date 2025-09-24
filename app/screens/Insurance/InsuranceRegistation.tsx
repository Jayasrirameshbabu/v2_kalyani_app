import {
  Alert,
  Image,
  Keyboard,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {createStyles} from './Style';
import {useTheme} from '../../theme/ThemeContext';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {Card} from 'react-native-basic-elements';
import {SizeConfig} from '../../assets/size/size';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import TextField from '../../globalComponents/TextField';
import {useGetRegnoQuery} from '../../redux/slice/InsuranceSlice';
import {panRegex, vehicleNoRegex} from '../../constants/regex';

type RegistationPage = NativeStackScreenProps<
  RootStackParamList,
  'InsuranceRegistation'
>;
const InsuranceRegistation = ({navigation}: RegistationPage) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [redgNo, setRedgNo] = useState<string>('');
  const [formattedRedgNo, setFormattedRedgNo] = useState<string>('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const isValidRegd = (text: string) => vehicleNoRegex.test(text);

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

  const handleRedgNoChange = (text: string) => {
    const filteredText = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
    let formattedText = '';
    const lettersPart = filteredText.slice(0, 2).replace(/[^A-Z]/g, '');
    formattedText += lettersPart;
    const numbersPart = filteredText.slice(2, 4).replace(/[^0-9]/g, '');
    formattedText += numbersPart;
    const remainingPart = filteredText.slice(4);

    setFormattedRedgNo(lettersPart + '-' + numbersPart);
    setRedgNo(formattedText + remainingPart);
  };

  const {data, isError, isLoading} = useGetRegnoQuery(formattedRedgNo, {
    skip: !formattedRedgNo,
  });

  const handleContinue = () => {
    if (!isValidRegd(redgNo)) {
      return showSnackbar('Invalid registration number format', theme);
    }
    console.log('DATA', data);

    // if (data && data?.data.length !== 0) {
    navigation.navigate('VehicleDetails', {
      redgNo: formattedRedgNo,
      rto_name: data?.data?.[0]?.rto_name || '',
    });
    // } else if (isError) {
    //   showSnackbar('Invalid registration number or State not found', theme);
    // }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <StatusBar
          animated
          backgroundColor={theme.colors.background}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <AppBarComponent text="INSURANCE" StyleProp={{elevation: 1}} />
        <ScrollView
          showsVerticalScrollIndicator={false}
          ref={scrollViewRef}
          onContentSizeChange={() => {
            if (scrollViewRef.current) {
              scrollViewRef.current.scrollToEnd({animated: true});
            }
          }}
          style={{
            // backgroundColor: theme.colors.secondaryBackground01,
            paddingHorizontal: SizeConfig.width * 2,
          }}>
          <Text style={styles.unloack_text}>
            Unlock Quick & Convenient {'\n'}Insurance with Maruti Suzuki {'\n'}(
            Kalyani Motors )
          </Text>
          <Image
            source={require('../../assets/images/insurance/insurance1.png')}
            style={styles.insurance_Img}
          />
          <View
            style={{
              ...styles.regPage_card_view,
              marginHorizontal: SizeConfig.width * 3,
              paddingHorizontal: SizeConfig.width * 2,
            }}>
            <View
              style={{
                paddingHorizontal: SizeConfig.width * 2.5,
                marginVertical: SizeConfig.width * 3,
              }}>
              <Text style={styles.getExit_text}>
                Get Exciting Offers On Car Insurance
              </Text>
              <Text style={styles.regNumber_text}>Registration Number</Text>
              <TextField
                value={redgNo}
                placeholder="KA52VF0120"
                keyboardType="default"
                onChangeText={handleRedgNoChange}
                // validation={handleValidate}
                textStyle={styles.textFiledtitle}
                conatinerStyle={styles.textFiledInputContainer}
                autoFocus={true}
                autoCapitalize="characters"
                maxLength={10}
              />
            </View>
          </View>

          {/* {!isKeyboardVisible && ( */}
          <View style={{alignItems: 'center'}}>
            <Button
              text="Get Quotation"
              onPress={handleContinue}
              style={styles.button}
              textStyle={styles.buttonText}
              loading={isLoading}
            />
          </View>
          {/* )} */}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default InsuranceRegistation;
