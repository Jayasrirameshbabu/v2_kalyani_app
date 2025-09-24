import {StyleSheet, Text, View, Image} from 'react-native';
import React, {useRef} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';

import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {Button} from '../../../globalComponents/GlobalComponents';

interface Props {
  onPressMyself: () => void;
  onPressOthers: () => void;
  text: string;
  isVisible: boolean;
  setIsVisible: (isVisible: boolean) => void;
}
const BookingModal = ({
  onPressMyself,
  onPressOthers,
  text,
  isVisible,
  setIsVisible,
}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  type RBSheetRef = {
    open: () => void;
    close: () => void;
  };
  const refRBSheet = useRef<RBSheetRef>(null);

  React.useEffect(() => {
    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);
  return (
    <RBSheet
      ref={refRBSheet}
      onClose={() => setIsVisible(false)}
      customStyles={{
        container: styles.modalContainer,
        draggableIcon: styles.closeImage,
      }}
      closeOnPressMask={true}
      useNativeDriver={false}
      draggable={true}
      customModalProps={{
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}>
      <View>
        <View style={styles.headContainer}>
          <Text style={styles.modalHeader}>WHO ARE YOU MAKING THIS</Text>
          <Text style={styles.modalHeader}>BOOKING FOR ?</Text>
        </View>
        <View>
          <Image
            style={styles.modalImage}
            source={require('../../../assets/images/Services/BookingModal.png')}
          />
        </View>
        <View style={styles.btnContainer}>
          <Button
            text="Myself"
            style={[styles.button1, {backgroundColor: '#6060EF'}]}
            textStyle={styles.btnText1}
            onPress={onPressMyself}
          />
          <View style={{marginHorizontal: SizeConfig.width * 3.2}} />
          <Button
            text="Others"
            style={[
              styles.button1,
              {backgroundColor: theme.dark ? '#313180' : '#E1E1FF'},
            ]}
            textStyle={[
              styles.btnText1,
              {color: theme.dark ? theme.colors.text : '#6563FF'},
            ]}
            onPress={onPressOthers}
          />
        </View>
        <View
          style={{
            marginHorizontal: SizeConfig.width * 2.5,
            marginVertical: SizeConfig.height * 2,
          }}>
          <Text style={styles.footerText}>
            Note:
            <Text
              style={[
                styles.footerText,
                {color: theme.dark ? '#D9D9D9' : '#8A8A8A'},
              ]}>
              {''} {text}
            </Text>
          </Text>
        </View>
      </View>
    </RBSheet>
  );
};

export default BookingModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modalContainer: {
      height: '55%',
      width: '100%',
      padding: SizeConfig.width * 5.2,
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: SizeConfig.width * 7,
      borderTopRightRadius: SizeConfig.width * 7,

      alignItems: 'center',
    },
    closeImage: {
      height: SizeConfig.height * 0.5,
      width: SizeConfig.width * 18,
      color: '#D9D9D9',
      marginTop: SizeConfig.height * -1.5,
    },
    headContainer: {
      paddingVertical: SizeConfig.height * 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalImage: {
      width: SizeConfig.width * 36,
      height: SizeConfig.height * 18,
      objectFit: 'contain',
      alignSelf: 'center',
    },
    modalHeader: {
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
    },
    btnContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginVertical: SizeConfig.height * 1.5,
      marginHorizontal: SizeConfig.width * 1.5,
    },
    button1: {
      justifyContent: 'center',
      backgroundColor: '#E1E1FF',
      paddingVertical: SizeConfig.width * 4,
      paddingHorizontal: SizeConfig.width * 3,
      borderRadius: SizeConfig.width * 4,
      alignItems: 'center',
      maxWidth: '50%',
      flex: 1,
      elevation: 0,
    },
    btnText1: {
      color: theme.dark ? theme.colors.text : '#F2F2F2',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    footerText: {
      fontSize: SizeConfig.fontSize * 3.3,
      fontFamily: 'Outfit-Regular',
      color: '#6563FF',
      fontWeight: '400',
    },
  });
