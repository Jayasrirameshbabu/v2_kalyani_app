import React from 'react';
import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  Platform,
  Keyboard,
} from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {Theme} from '../../../theme/Theme';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';

const CELL_COUNT = 6;

interface Props {
  value: string;
  onChange: (value: string) => void;
  onTextFilled: (value: string) => void;
  textContentType?: any;
}

const OTPTextInput = ({
  value,
  onChange,
  onTextFilled,
  textContentType = 'oneTimeCode',
}: Props) => {
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: newValue => {
      const numericValue = newValue.replace(/[^0-9]/g, '');
      onChange(numericValue);
      if (numericValue.length === CELL_COUNT) {
        onTextFilled(numericValue);
      }
    },
  });
  const {theme} = useTheme();
  const styles = createStyles(theme);

  return (
    <SafeAreaView>
      <CodeField
        {...props}
        value={value}
        onChangeText={(text: string) => {
          const numericText = text.replace(/[^0-9]/g, '');
          onChange(numericText);
          if (numericText.length === CELL_COUNT) {
            onTextFilled(numericText);
            Keyboard.dismiss();
          }
        }}
        cellCount={CELL_COUNT}
        rootStyle={{marginVertical: SizeConfig.height * 2}}
        keyboardType="number-pad"
        textContentType={textContentType}
        renderCell={({index, symbol, isFocused}) => (
          <View
            onLayout={getCellOnLayoutHandler(index)}
            key={index}
            style={[styles.cellRoot, isFocused && styles.focusCell]}>
            <Text style={styles.cellText}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default OTPTextInput;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    cellRoot: {
      width: SizeConfig.width * 12,
      height: SizeConfig.height * 6,
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: theme.dark ? '#353A50' : '#D7D6D6',
      borderWidth: 1,
      borderRadius: SizeConfig.width * 3,
      marginHorizontal: SizeConfig.width,
      backgroundColor: theme.colors.cardBg03,
    },
    cellText: {
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 6,
      fontFamily: 'Outfit-Regular',
      textAlign: 'center',
    },
    focusCell: {
      borderColor: '#007AFF',
      borderWidth: SizeConfig.width * 0.4,
      borderRadius: SizeConfig.width * 3,
      shadowColor: '#007AFF',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.2,
      shadowRadius: 0.4,
      elevation: 4,
      backgroundColor: theme.colors.cardBg03,
    },
  });
