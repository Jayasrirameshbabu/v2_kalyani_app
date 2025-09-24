import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';
import {Theme} from '../../theme/Theme';
import Modal from 'react-native-modal';

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const ErrorModal: React.FC<ModalProps> = ({isVisible, onClose}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      hideModalContentWhileAnimating={true}
      backdropColor={theme.dark ? '#060d1b' : '#F4F4F4'}
      isVisible={isVisible}
      animationIn="bounceIn"
      animationOut="bounceOut"
      animationInTiming={600}
      backdropOpacity={0.5}
      avoidKeyboard={true}
      style={{justifyContent: 'flex-start', margin: 0}}
      coverScreen={true}
      onBackdropPress={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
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
              Oops
            </Text>
            <View style={styles.imageConatiner}>
              <Image
                style={styles.image}
                source={require('../../../app/assets/images/global/errorImage.png')}></Image>
            </View>
            <Text
              style={[
                styles.modalText,
                {
                  paddingTop: SizeConfig.height * 1.5,
                  paddingBottom: SizeConfig.height * 2,
                },
              ]}>
              Something went wrong
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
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
      padding: SizeConfig.width * 7,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      backgroundColor: theme.colors.background,
    },
    modalText: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.8,
      textAlign: 'center',
      color: theme.colors.text,
      // marginBottom: 20,
    },
    imageConatiner: {
      width: SizeConfig.width * 70,
      height: SizeConfig.width * 35,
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
      borderWidth: SizeConfig.width * 0.3,
      borderColor: '#006FD7',
      padding: SizeConfig.width * 2,
      width: SizeConfig.width * 80,
      marginTop: SizeConfig.height * 3.8,
      elevation: 0,
      paddingVertical: SizeConfig.height * 2,
    },
    moduleButtonText: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 4,
      color: '#FFFFFF',
    },
  });

export default ErrorModal;
