import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../../../../theme/ThemeContext';
import {SizeConfig} from '../../../../assets/size/size';
import {Button} from '../../../../globalComponents/GlobalComponents';
import {Theme} from '../../../../theme/Theme';

export interface selectCityProp {
  image: any;
  city: string;
}

export const SelectCity: selectCityProp[] = [
  {
    image: require('../../../../assets/images/details/city1.png'),
    city: 'Bangalore',
  },
  {
    image: require('../../../../assets/images/details/city2.png'),
    city: 'Hyderabad',
  },
  {
    image: require('../../../../assets/images/details/city3.png'),
    city: 'Mysore',
  },
];

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  onPress: (city: selectCityProp) => void;
}

const FetchSelectCityModalComponent: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  title,
  onPress,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [selectedCity, setSelectedCity] = useState<selectCityProp | null>(null);

  const handleCitySelect = (city: selectCityProp) => {
    setSelectedCity(city);
  };

  const handleButtonPress = () => {
    if (selectedCity?.city) {
      onPress(selectedCity);
    }
    setSelectedCity(null);
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>Select City</Text>
          <FlatList
            data={SelectCity}
            horizontal={true}
            contentContainerStyle={styles.flatListContent}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <TouchableOpacity
                style={[
                  styles.imageContainer,
                  selectedCity === item && styles.selectedCityContainer,
                ]}
                onPress={() => handleCitySelect(item)}>
                <View style={styles.imageViewContainer}>
                  <Image style={styles.image} source={item.image} />
                </View>

                <Text
                  style={[
                    styles.cityText,
                    selectedCity === item && styles.selectedCityText,
                  ]}>
                  {item.city}
                </Text>
              </TouchableOpacity>
            )}
          />
          <Text
            style={[styles.modalSubText, {fontSize: SizeConfig.width * 3.2}]}>
            We will send an enquiry to your nearest outlet for
          </Text>
          <Text style={styles.modalSubText}>{title}</Text>

          <Button
            text="Send Enquiry"
            onPress={handleButtonPress}
            textStyle={selectedCity ? styles.moduleButtonText : styles.btnText1}
            style={selectedCity ? styles.moduleButton : styles.button1}
          />
        </View>
      </View>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      padding: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      width: '90%',
    },
    modalText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4.5,
      textAlign: 'center',
      color: theme.colors.text,
      paddingBottom: SizeConfig.height * 3,
    },
    modalSubText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.7,
      textAlign: 'center',
      color: theme.colors.text,
      paddingTop: SizeConfig.height * 2,
    },
    flatListContent: {
      alignItems: 'center',
    },
    imageContainer: {
      alignItems: 'center',
      marginVertical: SizeConfig.height * 2,
      backgroundColor: theme.colors.cardBg03,
      marginHorizontal: SizeConfig.width * 1,
      borderWidth: 1,
      borderColor: theme.colors.secondaryborder,
      borderRadius: SizeConfig.width * 3,
      padding: SizeConfig.width * 2.2,
      width: SizeConfig.width * 24,

      position: 'relative',
      elevation: 0.5,
    },
    selectedCityContainer: {
      backgroundColor: theme.dark ? '#353A50' : '#6060EF',
      borderColor: theme.dark ? '#8484DF' : '#6060EF',
      borderWidth: theme.dark ? SizeConfig.width * 0.5 : 0,
    },
    imageViewContainer: {
      width: SizeConfig.width * 16,
      height: SizeConfig.width * 16,
      alignItems: 'center',
      alignContent: 'center',
      justifyContent: 'center',
    },
    image1: {
      width: SizeConfig.width * 9,
      height: SizeConfig.width * 9,
      objectFit: 'contain',
      tintColor: theme.dark ? '#fff' : '#000',
    },
    image: {
      width: SizeConfig.width * 11,
      height: SizeConfig.width * 11,
      objectFit: 'contain',
    },
    cityText: {
      fontSize: SizeConfig.width * 3.5,
      textAlign: 'center',
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
    },
    selectedCityText: {
      color: 'white',
    },
    moduleButton: {
      borderRadius: SizeConfig.width * 3,
      borderWidth: 1,
      borderColor: '#006FD7',
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 10,
      backgroundColor: '#6060EF',
      marginTop: SizeConfig.height * 3,
      alignItems: 'center',
      width: '100%',
    },
    moduleButtonText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.8,
      color: 'white',
    },
    button1: {
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: theme.dark ? '#353A50' : '#DCDCDC',
      borderRadius: SizeConfig.width * 3.3,
      width: '100%',

      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.4,
      shadowRadius: 2,
      elevation: 2,
      paddingVertical: SizeConfig.height * 2,
      marginTop: SizeConfig.height * 3,
    },
    btnText1: {
      color: theme.dark ? '#51556C' : '#A0ACEA',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
  });

export default FetchSelectCityModalComponent;
