import React, {useRef, useEffect} from 'react';
import {DimensionValue, Pressable} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useTheme} from '../../theme/ThemeContext';
import {SizeConfig} from '../../assets/size/size';

type RBSheetRef = {
  open: () => void;
  close: () => void;
};

interface Props {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  heightPercentage?: DimensionValue;
  onPress: () => void;
}

const ReusableGlobalBottomSheet = ({
  isVisible,
  onClose,
  children,
  heightPercentage,
  onPress,
}: Props) => {
  const {theme} = useTheme();
  const refRBSheet = useRef<RBSheetRef>(null);

  useEffect(() => {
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
          backgroundColor: 'rgba(0,0,0,0.5)',
        },
        container: {
          borderTopLeftRadius: SizeConfig.width * 5,
          borderTopRightRadius: SizeConfig.width * 5,
          paddingBottom: SizeConfig.height * 3,
          backgroundColor: theme.colors.background,
          height: heightPercentage,
          paddingHorizontal: SizeConfig.width * 6,
        },
        draggableIcon: {
          width: SizeConfig.width * 18,
          height: SizeConfig.height * 0.4,
          backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
          alignItems: 'center',
        },
      }}
      closeOnPressBack>
      <Pressable onPress={onPress}>{children}</Pressable>
    </RBSheet>
  );
};

export default ReusableGlobalBottomSheet;
