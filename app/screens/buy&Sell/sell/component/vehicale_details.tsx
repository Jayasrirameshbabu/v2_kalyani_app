import React, {useState, useEffect} from 'react';
import {View, Text, LayoutAnimation} from 'react-native';
import {
  BrandSelectionList,
  ModuleSelectionList,
  SelectItemsHeaderComponent,
} from './helper';
import {brandItems, moduleItem} from '../../component/data';
import TextField from '../../../../globalComponents/TextField';
import {SizeConfig} from '../../../../assets/size/size';
import {
  Button,
  showSnackbar,
} from '../../../../globalComponents/GlobalComponents';
import {useTheme} from '../../../../theme/ThemeContext';
import {createStyles} from '../../style';
import {useGetItemListQuery} from '../../../../redux/slice/homeSlice';
import {useGetItemVariantsQuery} from '../../../../redux/slice/detailsSlice';
import {SellUsedCardModalPlaceHolder} from '../../../../globalComponents/shimmerPlaceholder/placeholderLayout';
import {DatePickerTextField} from './date_picker';

export interface VehicleDetails {
  vehicleNumber: string;
  brand: brandItems | null;
  module: moduleItem | null;
  variant: string;
  year: string;
}

interface Props {
  onVehicleDetails: (details: VehicleDetails) => void;
  vehicleDetails: VehicleDetails | null;
}

const VehicleComponent: React.FC<Props> = ({
  onVehicleDetails,
  vehicleDetails,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [selectedBrand, setSelectedBrand] = useState<brandItems | null>(null);
  const [isModuleExpanded, setModuleIsExpanded] = useState<boolean>(false);
  const [selectedModule, setSelectedModule] = useState<moduleItem | null>(null);
  const [vehicleNumber, setVehicleNumber] = useState<string>('');
  const [variant, setVariant] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [brandSelectedId, setBrandSelectedId] = useState<number | null>(null);

  const {data, isLoading, isError, isSuccess} = useGetItemListQuery(3);
  const {
    data: variantsData,
    isSuccess: isVariantsSuccess,
    refetch,
    isLoading: isVariantLoading,
    isFetching: isVariantFetching,
  } = useGetItemVariantsQuery(brandSelectedId!, {
    skip: !brandSelectedId,
  });

  useEffect(() => {
    if (vehicleDetails) {
      setVehicleNumber(vehicleDetails.vehicleNumber);
      setSelectedBrand(vehicleDetails.brand);
      setSelectedModule(vehicleDetails.module);
      setVariant(vehicleDetails.variant);
      setYear(vehicleDetails.year);
    }
  }, [vehicleDetails]);

  const toggleBrandExpansion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(prev => !prev);
    setModuleIsExpanded(false);
  };

  const handleVehicleNumChange = (text: string) => {
    const regex = /^[A-Z0-9]*$/;
    const filteredText = text
      .split('')
      .filter(char => regex.test(char))
      .join('');

    setVehicleNumber(filteredText);
  };
  const validateVehicleNumber = (text: string): boolean => {
    const regex = /^[A-Z0-9]*$/;
    return regex.test(text);
  };

  const handleVariantChange = (text: string) => {
    setVariant(text);
  };

  const handleModulePress = () => {
    if (!selectedBrand) {
      showSnackbar('Please select a brand', theme);
      return;
    }
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(false);

    setModuleIsExpanded(true);
  };

  const handleBrandSelect = (brand: brandItems) => {
    setSelectedBrand(brand);
    setIsExpanded(false);
    setSelectedModule(null);
    setModuleIsExpanded(true);
    setBrandSelectedId(brand.id);
  };

  useEffect(() => {
    if (brandSelectedId != null) {
      refetch();
    }
  }, [brandSelectedId]);

  const handleModuleSelect = (module: moduleItem) => {
    setSelectedModule(module);
    setModuleIsExpanded(false);
  };

  useEffect(() => {
    if (vehicleDetails) {
      setVehicleNumber(vehicleDetails.vehicleNumber);
      setSelectedBrand(vehicleDetails.brand);
      setSelectedModule(vehicleDetails.module);
      setVariant(vehicleDetails.variant);
      setYear(vehicleDetails.year);
    }
  }, [vehicleDetails]);

  const sendVehicleDetails = () => {
    if (
      !selectedBrand ||
      !selectedModule ||
      !vehicleNumber ||
      !variant ||
      !year
    ) {
      return showSnackbar('Please fill all details', theme);
    }
    onVehicleDetails({
      vehicleNumber,
      brand: selectedBrand,
      module: selectedModule,
      variant,
      year,
    });
  };

  return (
    <View style={{flex: 1, alignItems: 'center'}}>
      <Text style={styles.stepperHeader}>Vehicle Details</Text>
      <View style={styles.stepperBody}>
        <TextField
          title="Vehicle Reg. Number"
          placeholder="Enter Reg. Number"
          keyboardType="default"
          value={vehicleNumber}
          onChangeText={handleVehicleNumChange}
          validation={validateVehicleNumber}
          textStyle={styles.SellTextFiledtitle}
          conatinerStyle={styles.SellTextFiledContainer}
          autoCapitalize="characters"
          maxLength={10}
        />
        <SelectItemsHeaderComponent
          title="Brand"
          subTitle={selectedBrand ? selectedBrand.title : 'Select Brand'}
          onPress={toggleBrandExpansion}
          visible={!isExpanded}
        />
        {isExpanded && (
          <BrandSelectionList
            selectedBrand={selectedBrand}
            onSelect={handleBrandSelect}
            brandItem={data!}
          />
        )}
        <SelectItemsHeaderComponent
          title="Model"
          subTitle={selectedModule ? selectedModule.title : 'Select Model'}
          onPress={handleModulePress}
          visible={!isModuleExpanded}
        />
        {isModuleExpanded &&
          (isVariantLoading || isVariantFetching ? (
            <View style={{marginVertical: SizeConfig.height * 1.5}}>
              <SellUsedCardModalPlaceHolder />
            </View>
          ) : (
            <ModuleSelectionList
              selectedModule={selectedModule}
              onSelect={handleModuleSelect}
              modalItem={variantsData!}
            />
          ))}

        <TextField
          title="Variant"
          placeholder="Enter Variant"
          keyboardType="default"
          value={variant}
          onChangeText={handleVariantChange}
          validation={text => text.length !== 0}
          textStyle={styles.SellTextFiledtitle}
          conatinerStyle={styles.SellTextFiledContainer}
        />

        <DatePickerTextField
          value={year}
          onChange={setYear}
          textStyle={styles.SellTextFiledtitle}
          containerStyle={styles.textFieldContainer}
        />
      </View>
      <View
        style={{
          flex: 1,
          width: '100%',
          alignItems: 'flex-end',
          marginTop: SizeConfig.height * 3.5,
        }}>
        <Button
          text="Next"
          onPress={sendVehicleDetails}
          textStyle={styles.submitbuttonText}
          style={styles.buttonConatiner}
        />
      </View>
    </View>
  );
};

export default VehicleComponent;
