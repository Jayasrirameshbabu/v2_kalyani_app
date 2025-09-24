import React, {useEffect} from 'react';
import {Modal, View, Text, StyleSheet} from 'react-native';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import LottieView from 'lottie-react-native';

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  message: string;
}

const CelebrationModal: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  message,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.imageConatiner}>
            <LottieView
              source={require('../../../assets/images/lottie_files/celebration.json')}
              style={styles.image}
              autoPlay
              loop
            />
          </View>
          <Text style={[styles.modalText]}>Congratulations!</Text>
          <Text style={[styles.modalSubText]}>{message}</Text>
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
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalContent: {
      padding: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      height: SizeConfig.height * 30,
      width: '90%',
    },
    modalText: {
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      fontSize: SizeConfig.width * 4,
      textAlign: 'center',
      color: '#fff',
    },
    modalSubText: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.6,
      textAlign: 'center',
      color: '#fff',
      paddingVertical: SizeConfig.height,
    },
    imageConatiner: {
      width: SizeConfig.width * 66,
      height: SizeConfig.width * 33,
      alignItems: 'center',
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain',
    },
  });

export default CelebrationModal;
