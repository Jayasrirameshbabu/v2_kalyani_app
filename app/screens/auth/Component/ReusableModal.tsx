import React, {useRef, useEffect, useState} from 'react';
import {
  DimensionValue,
  Pressable,
  View,
  StyleSheet,
  Keyboard,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {LoginBackgroundImageModal} from './helper';

type RBSheetRef = {
  open: () => void;
  close: () => void;
};

interface Props {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  heightPercentage?: DimensionValue;
  onPress?: () => void;
}

const ReusableBottomSheet = ({
  isVisible,
  onClose,
  children,
  heightPercentage,
  onPress,
}: Props) => {
  const {theme} = useTheme();
  const refRBSheet = useRef<RBSheetRef>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  return (
    <RBSheet
      ref={refRBSheet}
      onClose={onClose}
      closeOnPressMask={true}
      useNativeDriver={true}
      draggable={false}
      dragOnContent={false}
      customAvoidingViewProps={{enabled: true}}
      customModalProps={{
        statusBarTranslucent: false,
      }}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.1)',
        },
        container: {
          borderTopLeftRadius: SizeConfig.width * 5,
          borderTopRightRadius: SizeConfig.width * 5,
          paddingBottom: SizeConfig.height * 3,
          backgroundColor: theme.colors.background,
          height: heightPercentage,
        },
        draggableIcon: {
          width: SizeConfig.width * 18,
          height: SizeConfig.height * 0.4,
          backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
          alignItems: 'center',
        },
      }}
      closeOnPressBack>
      <Pressable onPress={onPress} style={{flex: 1}}>
        <View style={{flex: 1, paddingHorizontal: SizeConfig.width * 6}}>
          {children}
        </View>
        {!isKeyboardVisible && (
          <View style={styles.backgroundImageContainer}>
            <LoginBackgroundImageModal />
          </View>
        )}
      </Pressable>
    </RBSheet>
  );
};

const styles = StyleSheet.create({
  backgroundImageContainer: {
    position: 'absolute',
    bottom: SizeConfig.height * -5,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});

export default ReusableBottomSheet;
