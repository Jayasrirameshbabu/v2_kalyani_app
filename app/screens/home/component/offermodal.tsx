import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import Modal from 'react-native-modal';
import Carousel from 'react-native-reanimated-carousel';
import LinearGradient from 'react-native-linear-gradient';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import FastImage from 'react-native-fast-image';
import {Theme} from '../../../theme/Theme';

interface OfferZoneModalProps {
  visible: boolean;
  onClose: () => void;
  images: any;
}

const OfferZoneModal: React.FC<OfferZoneModalProps> = ({
  visible,
  onClose,
  images,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Modal
      hideModalContentWhileAnimating={true}
      backdropColor={theme.dark ? '#060d1b' : '#F4F4F4'}
      isVisible={visible}
      animationIn="fadeInDown"
      animationOut="slideOutUp"
      animationInTiming={600}
      backdropOpacity={0.5}
      statusBarTranslucent={true}
      avoidKeyboard={true}
      style={styles.modal}
      coverScreen={true}
      onBackdropPress={onClose}>
      <LinearGradient
        style={styles.modalContainer}
        start={{x: 0, y: 0.1}}
        end={{x: 1, y: 0}}
        locations={[0.2, 1, 0.5]}
        colors={['#E9C5FF', '#91B1D7', '#FFFFFF']}>
        <Text style={styles.headerText}>OFFERS JUST FOR YOU</Text>
        <Carousel
          loop
          width={SizeConfig.width * 100}
          height={SizeConfig.height * 26}
          vertical={false}
          autoPlay={true}
          data={images}
          scrollAnimationDuration={1000}
          modeConfig={{
            parallaxScrollingOffset: 80,
          }}
          mode="parallax"
          // onSnapToItem={index => console.log('current index:', index)}
          renderItem={({index}) => (
            <Image
              source={require('../../../assets/images/home/banner.png')}
              style={styles.imageContainer}
            />
          )}
        />
        <View style={styles.row_container}>
          <View style={styles.line}></View>
          <Text style={styles.saveText}>SAVE NOW</Text>
          <View style={styles.line}></View>
        </View>
        <View style={styles.imagesRow}>
          <View style={styles.rowConatinerOne}>
            <View style={{alignItems: 'flex-end'}}>
              <Image
                style={styles.image1}
                source={require('../../../assets/images/home/offerZoneIcon1.png')}
              />
            </View>
            <Text style={styles.rowWordText1}>25% off on{'\n'}Accessories</Text>
          </View>
          <View style={styles.rowConatinerTwo}>
            <FastImage
              style={styles.image2}
              source={require('../../../assets/images/home/offerZoneIcon2.png')}
            />
            <Text style={styles.rowwordText}>Use your Reward {'\n'}Points</Text>
          </View>
        </View>
      </LinearGradient>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal: {
      justifyContent: 'flex-start',
      margin: 0,
    },

    modalContainer: {
      borderBottomLeftRadius: SizeConfig.width * 6,
      borderBottomRightRadius: SizeConfig.width * 6,
      height: SizeConfig.height * 58,
      paddingTop: SizeConfig.height * 2,
    },

    imageContainer: {
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      width: SizeConfig.width * 100,
      height: SizeConfig.height * 26,
      borderRadius: SizeConfig.width * 6,
      objectFit: 'fill',
    },
    headerText: {
      textAlign: 'center',
      alignItems: 'center',
      fontSize: SizeConfig.fontSize * 4.5,
      color: '#000000',
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      paddingTop: SizeConfig.height * 4,
    },

    row_container: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 5,
    },
    line: {
      flex: 1,
      borderBottomWidth: 1,
      borderBottomColor: 'white',
    },
    saveText: {
      paddingHorizontal: 10,
      fontSize: SizeConfig.width * 3.6,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      color: '#590000',
    },
    imagesRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: SizeConfig.height * 2,
      marginBottom: SizeConfig.height * 2.8,
      paddingHorizontal: 18,
    },
    image1: {
      width: SizeConfig.width * 10,
      height: SizeConfig.width * 10,
      resizeMode: 'contain',
    },
    image2: {
      width: SizeConfig.width * 14,
      height: SizeConfig.width * 14,
      resizeMode: 'contain',
    },
    rowConatinerOne: {
      paddingHorizontal: SizeConfig.width * 1,
      paddingTop: SizeConfig.height * 0.5,
      paddingBottom: SizeConfig.height * 1.5,
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.background,
      borderWidth: 1,
      flex: 1,
      borderRadius: SizeConfig.width * 4.5,
      height: SizeConfig.height * 15,
    },
    rowConatinerTwo: {
      paddingHorizontal: SizeConfig.width * 4,
      paddingTop: SizeConfig.height * 1,
      backgroundColor: theme.colors.background,
      height: SizeConfig.height * 15,
      borderColor: theme.colors.background,
      borderWidth: 1,
      marginLeft: SizeConfig.width * 4,
      borderRadius: SizeConfig.width * 4.5,
      alignItems: 'center',
      paddingBottom: SizeConfig.height * 1.5,
    },
    rowwordText: {
      fontSize: SizeConfig.fontSize * 3,
      fontFamily: 'Outfit-SemiBold',
      color: theme.colors.text,
      textAlign: 'center',
    },
    rowWordText1: {
      fontSize: SizeConfig.fontSize * 5.5,
      fontFamily: 'Outfit-SemiBold',
      color: theme.colors.text,
      paddingLeft: SizeConfig.width * 8,
      paddingRight: SizeConfig.width * 8,
      paddingBottom: SizeConfig.height * 0.2,
      bottom: SizeConfig.height * 1.5,
    },
  });

export default OfferZoneModal;
