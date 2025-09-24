import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {createStyles} from './Style';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {Card} from 'react-native-basic-elements';
import {SizeConfig} from '../../assets/size/size';
import {
  AppBarComponent,
  Button,
  showSnackbar,
} from '../../globalComponents/GlobalComponents';
import DropDownComp from '../../globalComponents/DropDown';
import {VehicleModalIcon, VehicleVarientIcon} from '../../constants/icons';
import {
  useGetModelQuery,
  useGetVariantQuery,
} from '../../redux/slice/InsuranceSlice';

type VehicleDetailsPage = NativeStackScreenProps<
  RootStackParamList,
  'VehicleDetails'
>;

interface DropdownItem {
  id: number;
  title: string;
}

const fuelTypes = ['Petrol', 'Diesel', 'CNG'];

const VehicleDetails = ({navigation, route}: VehicleDetailsPage) => {
  const {redgNo, rto_name} = route.params;
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [modal, setModal] = useState<string>('');
  const [variant, setVariant] = useState<string>('');
  const [fuelType, setFuelType] = useState<string>('');
  const [modalID, setModalID] = useState<number | null>(null);
  const [variantID, setVariantID] = useState<number | null>(null);
  const {data, isError, isLoading, refetch} = useGetModelQuery();
  const {
    data: variantData,
    isError: variantError,
    isLoading: variantLoading,
  } = useGetVariantQuery({id: modalID!, fuelType: fuelType.toLowerCase()});

  const handleModalChange = (item: DropdownItem) => {
    setModal(item.title);
    setModalID(item.id);

    setVariant('');
    refetch();
  };
  const handleFuelTypeSelection = (type: string) => {
    setFuelType(type);
  };

  const handleVariantChange = (item: DropdownItem) => {
    setVariant(item.title);
    setVariantID(item.id);
  };
  const handlePress = () => {
    if (!modal && !fuelType) {
      showSnackbar('Please select modal and FuelType', theme);
      return;
    }
    if (!modal) {
      return showSnackbar('Please select modal', theme);
    }
    if (!fuelType) {
      return showSnackbar('Please select fuelType', theme);
    }
  };
  const handleContinue = () => {
    if (!modal || !variant || !fuelType) {
      return showSnackbar('Please fill all details', theme);
    }
    navigation.navigate('InsuranceSubmit', {
      modal,
      variant,
      fuelType: fuelType,
      redgNo,
      rto_name,
      variantID,
      modalID,
    });
  };

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <StatusBar
          animated
          backgroundColor={theme.colors.background}
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <AppBarComponent text="INSURANCE" />
        <View style={{paddingHorizontal: SizeConfig.width * 6}}>
          <Image
            source={require('../../assets/images/insurance/insurance2.png')}
            style={styles.detailsPage_img}
          />
          <Text style={styles.vehicleDetails_text}>Vehicle Details</Text>
          <View
            style={{
              ...styles.regPage_card_view,
              marginTop: SizeConfig.height * 2,
            }}>
            <View style={{marginVertical: SizeConfig.width * 4, top: -4}}>
              <Text style={styles.model_text}>Select Model</Text>
              <DropDownComp
                inputSectionStyles={[
                  styles.inputSectionStyle,
                  styles.dropdownBg,
                ]}
                inputTextStyle={styles.inputText}
                placeholder="Model"
                value={modal}
                dropdownData={data?.data[0].items}
                onDropdownChange={handleModalChange}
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
                isLoading={isLoading}
                itemContainerStyle={styles.itemContainer}
                mode="modal"
                backgroundColor="rgba(0,0,0,0.6)"
              />

              <Text style={styles.fuel_type_text}>Fuel Type</Text>
              <View style={styles.map_view}>
                {fuelTypes.map((type, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleFuelTypeSelection(type)}
                    style={{
                      ...styles.petrol_view,
                      borderColor: theme.dark ? '#fff' : '',
                      borderWidth:
                        fuelType === type ? (theme.dark ? 0.8 : 0) : 0,
                      backgroundColor:
                        fuelType === type
                          ? theme.dark
                            ? '#313180'
                            : '#E1E1FF'
                          : theme.dark
                          ? '#353A50'
                          : '#fff',
                    }}>
                    <Text
                      style={{
                        ...styles.petrol_text,
                        color:
                          fuelType === type
                            ? theme.dark
                              ? '#fff'
                              : '#6060EF'
                            : theme.dark
                            ? theme.colors.text
                            : '#000',
                        fontFamily:
                          fuelType === type
                            ? 'Outfit-Medium'
                            : 'Outfit-Regular',
                      }}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.varient_text}>Select Variant</Text>

              <DropDownComp
                backgroundColor="rgba(0,0,0,0.6)"
                inputSectionStyles={[
                  styles.inputSectionStyle,
                  styles.dropdownBg,
                ]}
                inputTextStyle={styles.inputText}
                placeholder="Variant"
                value={variant}
                dropdownData={variantData?.data[0]?.itemlist}
                onDropdownChange={handleVariantChange}
                iconStyle={[
                  styles.iconStyle,
                  {color: theme.dark ? '#FFFFFF' : '#B5B5B5'},
                ]}
                iconColor={theme.dark ? '#FFFFFF' : '#B5B5B5'}
                renderLeftIcon={() => (
                  <VehicleVarientIcon
                    color={theme.colors.inputIconColor}
                    style={styles.icon}
                  />
                )}
                containerStyles={[styles.modalContainer]}
                isLoading={variantLoading}
                itemContainerStyle={styles.itemContainer}
                mode="modal"
                onFocus={handlePress}
              />
            </View>
          </View>
          <View style={{alignItems: 'center'}}>
            <Button
              text="Continue"
              onPress={handleContinue}
              style={styles.button}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default VehicleDetails;
