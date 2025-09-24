import React from 'react';
import {Modal, View, Text, StyleSheet, Image} from 'react-native';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {Button} from '../GlobalComponents';
import {Theme} from '../../theme/Theme';

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  message?: string;
}

const ThankYouModuleComponent: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  message,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text
            style={[
              styles.modalText,
              {
                paddingBottom: SizeConfig.height * 2,
                fontSize: SizeConfig.width * 4.5,
              },
            ]}>
            Thank you
          </Text>
          <View style={styles.imageConatiner}>
            <Image
              style={styles.image}
              source={require('../../assets/images/buy_sell/thankyou.png')}></Image>
          </View>
          <Text
            style={[
              styles.modalText,
              {
                paddingTop: SizeConfig.height * 3,
              },
            ]}>
            {message}
          </Text>
          <Button
            text="Back"
            style={styles.moduleButton}
            onPress={onClose}
            textStyle={styles.moduleButtonText}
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
      marginHorizontal: SizeConfig.width,
    },
    modalText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.3,
      textAlign: 'center',
      color: theme.colors.text,
      // marginBottom: 20,
    },
    imageConatiner: {
      width: SizeConfig.width * 70,
      height: SizeConfig.width * 45,
      alignItems: 'center',
      marginVertical: SizeConfig.height * 2,
    },
    image: {
      width: '80%',
      height: '100%',
      objectFit: 'contain',
    },
    moduleButton: {
      borderRadius: SizeConfig.width * 3,
      padding: SizeConfig.width * 2,
      width: SizeConfig.width * 80,
      backgroundColor: '#6060EF',
      marginTop: SizeConfig.height * 3.8,
      elevation: 0,
      paddingVertical: SizeConfig.height * 2,
    },
    moduleButtonText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
      color: '#fff',
    },
  });

export default ThankYouModuleComponent;
