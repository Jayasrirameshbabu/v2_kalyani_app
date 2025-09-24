import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {
  AppBarComponent,
  Button,
  formatPrice,
} from '../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../assets/size/size';
import TextField from '../../../globalComponents/TextField';
import {CustomSwitch, EmiTextFiledConatiner} from './helper';
import {Icon} from 'react-native-basic-elements';
import {GlobalStyles} from '../../../styles/GlobalStyles';
import {CalculatorIcon} from '../../../constants/icons';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'EmiCalculatorScreen'>;
  route: any;
}

const EmiCalculatorScreen: FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const onroadPrice = route.params.onRoadPrice;
  const defaultDownPayment = 100000;
  const defaultInterest = 9.5;
  const defaultTenure = 24;
  const [onRoadPrice, setOnRoadPrice] = useState(onroadPrice);
  const [onDownPayment, setOnDownPayment] = useState(
    defaultDownPayment.toString(),
  );
  const [interest, setInterest] = useState(defaultInterest.toString());
  const [loanAmount, setLoanAmount] = useState(0);
  const [duration, setDuration] = useState(defaultTenure);
  const [durationInput, setDurationInput] = useState(defaultTenure.toString());
  const [isYear, setIsYear] = useState(false);
  const [totalInterestAmount, setTotalInterestAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [emiPerMonth, setEmiPerMonth] = useState(0);

  useEffect(() => {
    calculateLoanAmount();
  }, [onDownPayment, interest, duration, onRoadPrice]);

  const handleDurationChange = (value: string) => {
    setDurationInput(value);
    const newDuration = parseFloat(value);
    if (!isNaN(newDuration)) {
      setDuration(isYear ? newDuration * 12 : newDuration);
    }
  };

  const handleToggle = () => {
    const newIsYear = !isYear;
    setIsYear(newIsYear);
    const newDurationInput = newIsYear
      ? (duration / 12).toFixed(1)
      : duration.toString();
    setDurationInput(newDurationInput);
  };

  const handleDownPaymentChange = (value: string) => {
    const downPaymentValue = parseFloat(value);
    const onRoadPriceValue = parseFloat(onRoadPrice);
    if (downPaymentValue > onRoadPriceValue) {
      setOnDownPayment(onRoadPrice);
    } else {
      setOnDownPayment(value);
    }
  };

  const calculateLoanAmount = () => {
    let downPayment = parseFloat(onDownPayment);
    const onRoadPriceValue = parseFloat(onRoadPrice);

    if (downPayment > onRoadPriceValue) {
      downPayment = onRoadPriceValue;
      setOnDownPayment(onRoadPrice.toString());
    }

    const loanAmount = onRoadPriceValue - downPayment;
    const convertedInterest = parseFloat(interest) / 100;
    const tenureMonths = duration;
    const totalInterest = (convertedInterest / 12) * tenureMonths;
    const loanAmountWithInterest = loanAmount * (1 + totalInterest);
    const emiAmount = loanAmountWithInterest / tenureMonths;
    const updatedEmiAmount = Math.round(emiAmount).toFixed(0);
    const updatedLoanWithInterestAmount = Math.round(
      loanAmountWithInterest - loanAmount,
    ).toFixed(0);
    const updatedLoanAmount = Math.round(loanAmount).toFixed(0);
    const updatedLoanAmountTotal = Math.round(loanAmountWithInterest).toFixed(
      0,
    );

    setLoanAmount(parseFloat(updatedLoanAmount));
    setTotalInterestAmount(parseFloat(updatedLoanWithInterestAmount));
    setEmiPerMonth(parseFloat(updatedEmiAmount));
    setTotalAmount(parseFloat(updatedLoanAmountTotal));
  };

  //  const calculateLoanAmount = () => {
  //    let downPayment = parseFloat(onDownPayment);
  //    const onRoadPriceValue = parseFloat(onRoadPrice);

  //    if (downPayment > onRoadPriceValue) {
  //      downPayment = onRoadPriceValue;
  //      setOnDownPayment(onRoadPrice.toString());
  //    }

  //    const loanAmount = onRoadPriceValue - downPayment;
  //    const annualInterestRate = parseFloat(interest) / 100;
  //    const monthlyInterestRate = annualInterestRate / 12;
  //    const tenureMonths = isYear ? duration * 12 : duration;

  //    const emiAmount =
  //      (loanAmount *
  //        monthlyInterestRate *
  //        Math.pow(1 + monthlyInterestRate, tenureMonths)) /
  //      (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1);

  //    const totalInterestAmount = emiAmount * tenureMonths - loanAmount;
  //    const totalAmount = loanAmount + totalInterestAmount;

  //    setLoanAmount(loanAmount);
  //    setTotalInterestAmount(totalInterestAmount);
  //    setEmiPerMonth(emiAmount);
  //    setTotalAmount(totalAmount);
  //  };

  const resetCalculator = () => {
    setOnRoadPrice(onroadPrice.toString());
    setOnDownPayment(defaultDownPayment.toString());
    setInterest(defaultInterest.toString());
    setDuration(defaultTenure);
    setDurationInput(defaultTenure.toString());
  };

  return (
    <View>
      <StatusBar
        backgroundColor={theme.colors.background}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}></StatusBar>
      <SafeAreaView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}>
          <AppBarComponent
            text="Plan your loans smarter with our EMI Calculator"
            StyleProp={{
              elevation: 0,
              backgroundColor: theme.colors.background,
            }}
            textStyle={{fontSize: SizeConfig.fontSize * 3.5}}
          />
          <View style={styles.container}>
            <View style={styles.cardConatiner}>
              <Text
                style={[
                  styles.headerText,
                  {marginBottom: SizeConfig.height * 2},
                ]}>
                EMI CALCULATOR
              </Text>
              <EmiTextFiledConatiner
                title="On Road Price"
                placeholderText="On Road Price"
                styles={styles}
                theme={theme}
                value={route.params.onRoadPrice.toLocaleString('en-IN')}
                onChangeText={value => {}}
                editable={false}
              />

              <EmiTextFiledConatiner
                title="Down Payment"
                placeholderText="Down Payment"
                styles={styles}
                theme={theme}
                value={onDownPayment}
                onChangeText={handleDownPaymentChange}
                editable={true}
              />
              <View style={styles.textfiledRowConatiner}>
                <Text style={styles.subheaderText}>Interest</Text>
                <TextField
                  placeholder={'Enter value'}
                  keyboardType="decimal-pad"
                  value={interest}
                  onChangeText={value => {
                    setInterest(value);
                  }}
                  textStyle={styles.headerText}
                  conatinerStyle={styles.textFiledContainer}
                  maxLength={5}
                  prefixIcon={<Text style={styles.prefixIcon}>%</Text>}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  alignContent: 'center',
                  width: '100%',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.subheaderText}>Tenure</Text>
                <TextField
                  placeholder={'Enter value'}
                  keyboardType="decimal-pad"
                  value={durationInput}
                  onChangeText={handleDurationChange}
                  textStyle={styles.headerText}
                  conatinerStyle={[
                    styles.textFiledContainer,
                    {
                      width: SizeConfig.width * 20,
                      marginHorizontal: SizeConfig.width * 4,
                    },
                  ]}
                  maxLength={3}
                  marginBool={true}
                />
                <CustomSwitch
                  value={isYear}
                  onValueChange={handleToggle}
                  theme={theme}
                  styles={styles}
                />
              </View>
              <View style={styles.buttonConatiner}>
                {/* <Button
                  text="Calculate"
                  icon={
                    <CalculatorIcon
                      size={SizeConfig.height * 2.2}
                      color={'#FFFFFF'}
                    />
                  }
                  style={styles.buttonStyle}
                  textStyle={styles.buttonText}
                  onPress={calculateLoanAmount}
                /> */}
                <Button
                  onPress={resetCalculator}
                  text="Reset"
                  style={[
                    styles.buttonStyle,
                    {backgroundColor: theme.dark ? '#313180' : '#e6e7e8'},
                  ]}
                  textStyle={[
                    styles.buttonText,
                    {color: theme.dark ? '#FFFFFF' : '#6060ef'},
                  ]}
                  icon={
                    <Icon
                      name="refresh"
                      type="MaterialIcon"
                      size={SizeConfig.height * 2.2}
                      color={theme.dark ? '#FFFFFF' : '#000'}
                    />
                  }
                />
              </View>
            </View>
            <View style={styles.cardConatiner}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: SizeConfig.height * 0.5,
                }}>
                <Text
                  style={[
                    styles.headerText,
                    {
                      fontSize: SizeConfig.width * 5.8,
                    },
                  ]}>
                  EMI
                </Text>
                <Text
                  style={[
                    styles.headerText,
                    {
                      fontSize: SizeConfig.width * 3.5,
                      paddingLeft: SizeConfig.width,
                    },
                  ]}>
                  (Per/Month)
                </Text>
              </View>
              <Text
                style={[
                  styles.headerText,
                  {
                    fontSize: SizeConfig.width * 6,
                    color: '#6060EF',
                    fontFamily: 'Outfit-Regular',
                  },
                ]}>
                {formatPrice(emiPerMonth)}
              </Text>
              <View
                style={[
                  GlobalStyles.divder,
                  {backgroundColor: theme.dark ? '#353A50' : '#D9D9D9'},
                ]}
              />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                }}>
                <View style={{alignItems: 'center'}}>
                  <Text style={styles.subheaderPriceText}>
                    Loan{'\n'}Amount
                  </Text>
                  <Text style={styles.subheaderPriceText1}>
                    {formatPrice(loanAmount)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.subheaderPriceText,
                    {textAlign: 'center', marginBottom: SizeConfig.height * 4},
                  ]}>
                  +
                </Text>
                <View>
                  <Text style={styles.subheaderPriceText}>
                    Interest{'\n'}Payable
                  </Text>
                  <Text style={styles.subheaderPriceText1}>
                    {formatPrice(totalInterestAmount)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.subheaderPriceText,
                    {textAlign: 'center', marginBottom: SizeConfig.height * 4},
                  ]}>
                  =
                </Text>
                <View>
                  <Text style={styles.subheaderPriceText}>
                    Total{'\n'}Amount
                  </Text>
                  <Text style={styles.subheaderPriceText1}>
                    {formatPrice(totalAmount)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default EmiCalculatorScreen;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: SizeConfig.width * 4.5,
      backgroundColor: theme.colors.mainBackground,
    },

    cardConatiner: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowRadius: 0.5,
      elevation: 4,
      shadowOpacity: 1,
      borderRadius: SizeConfig.width * 3,
      backgroundColor: theme.colors.seconadaryBackground02,
      borderStyle: 'solid',
      borderColor: theme.dark ? theme.colors.seconadaryBackground02 : '#e4e4e4',
      borderWidth: SizeConfig.width * 0.2,
      width: '100%',
      padding: SizeConfig.width * 4,
      alignContent: 'center',
      alignItems: 'center',
      marginBottom: SizeConfig.height * 4,
    },
    headerText: {
      fontSize: SizeConfig.width * 3.8,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    subheaderText: {
      fontSize: SizeConfig.width * 3.6,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    subheaderPriceText: {
      fontSize: SizeConfig.width * 3.6,
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'center',
    },
    subheaderPriceText1: {
      fontSize: SizeConfig.width * 4,
      color: '#6060EF',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'center',
      paddingTop: SizeConfig.height * 2,
    },
    textFiledContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: SizeConfig.width * 0.25,
      borderColor: theme.colors.textFiledBgBorder,
      borderRadius: SizeConfig.width * 2.8,
      paddingHorizontal: SizeConfig.width * 3,
      paddingVertical: SizeConfig.height * 0.1,
      backgroundColor: theme.colors.textFiledBg,
      width: SizeConfig.width * 48,
    },
    prefixIcon: {
      fontSize: SizeConfig.width * 4,
      color: '#6060ef',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    textfiledRowConatiner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    option: {
      width: SizeConfig.width * 12,
      paddingVertical: SizeConfig.height * 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 5,
    },
    selected: {
      backgroundColor: '#6563FF',
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowRadius: 0.5,
      shadowOpacity: 1,
      borderRadius: SizeConfig.width * 5,
      borderColor: '#FFFFFF',
      borderWidth: 2,
      width: SizeConfig.width * 14,
    },
    unselected: {
      // backgroundColor: theme.colors.textFiledBg,
    },
    text: {
      fontSize: SizeConfig.width * 3.6,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    buttonConatiner: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: SizeConfig.width * 3,
      marginVertical: SizeConfig.height * 2,
    },
    buttonStyle: {
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 2,
      flexDirection: 'row',
      flex: 1,
      marginHorizontal: SizeConfig.width * 2,
      borderRadius: SizeConfig.width * 3.5,
    },
    buttonText: {
      fontSize: SizeConfig.width * 3.8,
      marginLeft: SizeConfig.width * 2,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
  });
