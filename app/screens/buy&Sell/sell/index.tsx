import React, {useEffect, useState} from 'react';
import {View, StatusBar, SafeAreaView, ScrollView, Image} from 'react-native';

import * as Animatable from 'react-native-animatable';

import VehicleComponent, {VehicleDetails} from './component/vehicale_details';
import PersonalDetailsComponent, {
  PersonalDetails,
} from './component/personal_details';
import ConfromationComponent, {
  ConfromSlotDetails,
} from './component/confromation';
import {
  AppBarComponent,
  showSnackbar,
} from '../../../globalComponents/GlobalComponents';
import ThankYouModuleComponent from '../../../globalComponents/modal/thank_you_module';
import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../style';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../navigation/RouteTypes';
import {useMakeCarsSellingMutation} from '../../../redux/slice/truevalueSlice';
import {useUser} from '../../../hooks/authContext';

interface sellUsedCars {
  navigation: StackNavigationProp<RootStackParamList, 'SellUsedCars'>;
}
const SellUsedCars: React.FC<sellUsedCars> = ({navigation}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const {userId} = useUser();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [vehicleDetails, setVehicleDetails] = useState<VehicleDetails | null>(
    null,
  );
  const [personalDetails, setPersonalDetails] =
    useState<PersonalDetails | null>(null);
  const [slotDetails, setSlotDetails] = useState<ConfromSlotDetails | null>(
    null,
  );

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleVehicleDetails = (details: VehicleDetails) => {
    setVehicleDetails(details);
    setCurrentStep(2);
  };

  const handlePersonalDetails = (details: PersonalDetails) => {
    setPersonalDetails(details);
    setCurrentStep(3);
  };

  const handleSlotlDetails = (details: ConfromSlotDetails) => {
    setSlotDetails(details);
    setIsModalVisible(true);
    setCurrentStep(4);
  };

  const [makeSellBooking, {isSuccess, isError}] = useMakeCarsSellingMutation();

  const handleCloseModal = async () => {
    const FormatedAddress = `${personalDetails?.address?.door_no} ${personalDetails?.address?.area}${personalDetails?.address?.landmark}${personalDetails?.address?.city}${personalDetails?.address?.pincode}`;

    const evaluationType = slotDetails?.selectedOption.split(' ')[0];
    await makeSellBooking({
      address:
        userId !== '' ? FormatedAddress : personalDetails?.address.address,
      evaluation_type: evaluationType!,
      mobile_no: personalDetails?.number!,
      name: personalDetails?.name!,
      pincode: personalDetails?.address?.pincode!,
      scheduled_at: `${slotDetails?.selectedDate} between ${slotDetails?.selectedSlotTime}`,
      vehicle_model: vehicleDetails?.module?.title!,
      vehicle_number: vehicleDetails?.vehicleNumber!,
      vehicle_variant: vehicleDetails?.variant!,
      year_of_registration: vehicleDetails?.year!,
      brand: vehicleDetails?.brand?.title!,
      phone: personalDetails?.number!,
    });
  };

  useEffect(() => {
    if (isSuccess) {
      navigation.navigate('Home');
      setIsModalVisible(false);
    } else if (isError) {
      showSnackbar('Something went wrong, please try again', theme);
    } else {
    }
  }, [isSuccess, isError]);

  const renderStepCircle = (step: number) => {
    if (currentStep > 3 || step < currentStep) {
      return (
        <Image
          style={styles.stepperImg}
          source={require('../../../assets/images/buy_sell/checkbox-circle.png')}
        />
      );
    } else if (step === currentStep) {
      return (
        <View style={styles.stepeActiveCicle}>
          <View style={styles.stepeInActiveCicle} />
        </View>
      );
    } else {
      return <View style={styles.stepeInActiveCicle} />;
    }
  };

  return (
    <View style={{flex: 1}}>
      <StatusBar
        backgroundColor={theme.dark ? theme.colors.mainBackground : '#f5f5f5'}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.dark ? theme.colors.mainBackground : '#FFFFFF',
        }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled
          stickyHeaderIndices={[0]}>
          <AppBarComponent
            text="SELL USED CAR"
            StyleProp={{
              backgroundColor: theme.dark
                ? theme.colors.mainBackground
                : '#f5f5f5',
              elevation: 1,
            }}
          />
          <View style={styles.SellCarConatiner}>
            <View style={styles.stepperContainer}>
              {renderStepCircle(1)}
              <View style={styles.line} />
              {renderStepCircle(2)}
              <View style={styles.line} />
              {renderStepCircle(3)}
            </View>

            <Animatable.View
              animation="fadeIn"
              duration={500}
              style={styles.contentContainer}>
              {currentStep === 1 && (
                <VehicleComponent
                  onVehicleDetails={handleVehicleDetails}
                  vehicleDetails={vehicleDetails}
                />
              )}
              {currentStep === 2 && (
                <PersonalDetailsComponent
                  onPersonalDetails={handlePersonalDetails}
                  personalDetails={personalDetails}
                  handleBack={handleBack}
                />
              )}

              {currentStep === 3 && (
                <ConfromationComponent
                  onSlotDetails={handleSlotlDetails}
                  slotDetails={slotDetails}
                  handleBack={handleBack}
                />
              )}
            </Animatable.View>
          </View>
        </ScrollView>
      </SafeAreaView>
      <ThankYouModuleComponent
        isVisible={isModalVisible}
        onClose={handleCloseModal}
        message={`Thanks! Your enquiry to sell a used car is received.\nWe’ll contact you shortly.`}
      />
    </View>
  );
};

export default SellUsedCars;
