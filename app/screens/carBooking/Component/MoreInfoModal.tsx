import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import {useTheme} from '../../../theme/ThemeContext';
import {Button} from '../../../globalComponents/GlobalComponents';
import RBSheet from 'react-native-raw-bottom-sheet';

type RBSheetRef = {
  open: () => void;
  close: () => void;
};
const MoreInfoModal = ({isInfoVisible, setIsInfoVisible}: any) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const refRBSheet = useRef<RBSheetRef>(null);
  useEffect(() => {
    if (refRBSheet.current) {
      if (isInfoVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isInfoVisible]);
  const closeModale = () => {
    setIsInfoVisible(false);
  };
  return (
    <RBSheet
      ref={refRBSheet}
      onClose={closeModale}
      closeOnPressMask={true}
      useNativeDriver={false}
      draggable={true}
      customModalProps={{
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.1)',
        },
        container: {
          borderTopLeftRadius: SizeConfig.width * 6,
          borderTopRightRadius: SizeConfig.width * 6,
          paddingBottom: SizeConfig.height * 3,
          backgroundColor: theme.colors.background,
          height: '60%',
          paddingHorizontal: SizeConfig.width * 4,
        },
        draggableIcon: {
          width: SizeConfig.width * 18,
          height: SizeConfig.height * 0.4,
          backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
          alignItems: 'center',
        },
      }}
      closeOnPressBack>
      <View style={styles.modalContainer}>
        <View>
          <Text style={styles.header}>Convenience Charges</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{marginHorizontal: SizeConfig.width * 2.5}}>
              <Text style={styles.content}>
                Convenience charges may be applied by your bank or the
                third-party payment gateway provider, aimed at ensuring smooth
                and secure transactions. These charges are not directly or
                indirectly related to Kalyani Motors services or the Kalyani
                Motors app.
              </Text>
              <Text style={styles.content}>
                Our commitment to transparency means we strive to provide clear
                information regarding these charges.
              </Text>
              <Text style={styles.content}>
                We, Kalyani Motors Private Limited ('Kalyani motors", "We”,
                “us", or "Our") won't collect or store the any of your Credit
                Card, Debit Card, or Banking Credentials. For more information
                about the payment gateway, Please read the terms and conditions
                defined by Paytm or Cashfree.
              </Text>
            </View>
            <Text style={styles.footer}>
              Thank you for your understanding and support.
            </Text>
            <Button
              text="I Understand"
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => setIsInfoVisible(false)}
            />
          </ScrollView>
        </View>
      </View>
    </RBSheet>
  );
};

export default MoreInfoModal;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    modalContainer: {
      width: '100%',
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: SizeConfig.width * 7,
      borderTopRightRadius: SizeConfig.width * 7,
      alignItems: 'center',
    },
    header: {
      fontSize: SizeConfig.fontSize * 4.25,
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
      alignSelf: 'center',
      marginVertical: SizeConfig.height,
      fontWeight: '500',
    },
    content: {
      fontSize: SizeConfig.fontSize * 3.25,
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      marginTop: SizeConfig.width * 2.5,
      textAlign: 'justify',
      fontWeight: '400',
    },
    footer: {
      fontSize: SizeConfig.fontSize * 3.7,
      fontFamily: 'Outfit-Medium',
      color: theme.colors.text,
      marginTop: SizeConfig.height * 3,
      alignSelf: 'center',
      fontWeight: '500',
    },
    button: {
      backgroundColor: '#6060EF',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SizeConfig.width * 3.3,
      marginTop: SizeConfig.width * 6,
      marginHorizontal: SizeConfig.width * 2.5,
      paddingVertical: SizeConfig.height * 1.8,
      marginBottom: SizeConfig.height,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 3.8,
      fontFamily: 'Outfit-Medium',
      color: '#F2F2F2',
      fontWeight: '500',
    },
  });
