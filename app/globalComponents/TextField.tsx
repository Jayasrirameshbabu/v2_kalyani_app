import React, {ReactNode, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  ImageSourcePropType,
  KeyboardTypeOptions,
  TextStyle,
  ViewStyle,
  StyleProp,
} from 'react-native';
import {SizeConfig} from '../assets/size/size';
import {useTheme} from '../theme/ThemeContext';

interface TextFieldProps {
  title?: string;
  logo?: ImageSourcePropType;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  onChangeText: (text: string) => void;
  validation?: (text: string) => boolean;
  textStyle?: TextStyle;
  conatinerStyle?: StyleProp<ViewStyle>;
  icons?: ImageSourcePropType;
  value?: string;
  editable?: boolean;
  maxLength?: number;
  icon?: ReactNode;
  prefixIcon?: ReactNode;
  marginBool?: boolean;
  errorMessage?: string;
  autoCapitalize?: 'none' | 'characters' | 'sentences' | 'words' | undefined;
  multiline?: boolean;
  autoFocus?: boolean;
  onBlur?: () => boolean;
}

const TextField: React.FC<TextFieldProps> = ({
  value,
  title,
  logo,
  placeholder,
  keyboardType,
  onChangeText,
  validation,
  textStyle,
  conatinerStyle,
  icons,
  editable,
  maxLength,
  icon,
  prefixIcon,
  marginBool,
  errorMessage,
  autoCapitalize,
  multiline,
  autoFocus,
  onBlur,
}) => {
  const [error, setError] = useState<string | undefined>(undefined);
  const theme = useTheme();

  const handleTextChange = (text: string) => {
    onChangeText(text);
    if (validation) {
      const isValid = validation(text);
      setError(
        isValid
          ? undefined
          : title
          ? `Invalid ${title}`
          : errorMessage || 'Invalid input',
      );
    }
  };

  return (
    <View style={!marginBool && styles.container}>
      {title && (
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={textStyle}>{title}</Text>
          {icons && <Image source={icons} style={styles.logo} />}
        </View>
      )}

      <View style={conatinerStyle}>
        {icon && (
          <View style={{marginRight: SizeConfig.width * 2}}>{icon}</View>
        )}
        {logo && <Image source={logo} style={styles.logo} />}
        <TextInput
          style={[
            value ? styles.input : styles.inputPlaceHolder,
            {color: theme.theme.colors.text},
          ]}
          placeholder={placeholder}
          placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
          keyboardType={keyboardType}
          onChangeText={handleTextChange}
          value={value}
          editable={editable}
          maxLength={maxLength}
          cursorColor={theme.theme.colors.text}
          autoFocus={false}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          onBlur={onBlur}
        />
        {prefixIcon && <View>{prefixIcon}</View>}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SizeConfig.height * 2,
  },

  logo: {
    width: SizeConfig.width * 4,
    height: SizeConfig.width * 4,
    marginRight: SizeConfig.width * 3,
  },
  input: {
    flex: 1,
    paddingVertical: SizeConfig.height * 0.8,
    fontSize: SizeConfig.width * 3.6,
    fontFamily: 'Outfit-Regular',
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  inputPlaceHolder: {
    flex: 1,
    paddingVertical: SizeConfig.height * 0.8,
    fontSize: SizeConfig.width * 3.4,
    fontFamily: 'Outfit-Regular',
    fontWeight: '400',
  },
  error: {
    color: 'red',
    fontSize: SizeConfig.width * 3.2,
    marginTop: SizeConfig.height * 0.5,
    fontFamily: 'Outfit-Regular',
    fontWeight: '400',
    paddingHorizontal: SizeConfig.width * 2,
  },
});

export default TextField;
