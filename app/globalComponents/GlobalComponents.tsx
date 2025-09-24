import React, {FC, ReactNode} from 'react';
import {
  TouchableOpacity,
  ViewStyle,
  Text,
  TouchableOpacityProps,
  TextStyle,
  View,
  ColorValue,
  StyleProp,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {createStyles} from './style';
import {SizeConfig} from '../assets/size/size';
import {useTheme} from '../theme/ThemeContext';
import {CheckBox, Icon} from 'react-native-basic-elements';
import Snackbar from 'react-native-snackbar';
import {Theme} from '../theme/Theme';
import {ActivityIndicator} from 'react-native';
import {format, parseISO} from 'date-fns';

interface ButtonProps extends TouchableOpacityProps {
  style?: StyleProp<ViewStyle>;
  text?: string;
  textStyle?: StyleProp<TextStyle>;
  icon?: ReactNode;
  loading?: boolean;
  suffixIcon?: ReactNode;
}

interface appBar {
  text: string;
  StyleProp?: ViewStyle;
  textStyle?: TextStyle;
  buttonVisible?: boolean;
  number?: number;
}

interface CustomCheckBoxProps {
  label: string;
  value: boolean;
  onValueChange: (newValue: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

export const BackButton: React.FC = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();

  return (
    <TouchableOpacity
      hitSlop={30}
      onPress={() => {
        navigation.goBack();
      }}>
      <Icon
        name={'arrowleft'}
        type="AntDesign"
        color={theme.colors.text}
        size={SizeConfig.width * 5.5}
      />
    </TouchableOpacity>
  );
};

// export const formatPrice = (value: number | undefined): string => {
//   if (typeof value !== 'number') {
//     return '₹0';
//   }
//   return '₹ ' + value.toLocaleString('en-IN');
// };

export const formatPrice = (value: number | undefined): string => {
  if (typeof value !== 'number') {
    return '₹0';
  }
  const roundedValue = Math.round(value);
  return '₹ ' + roundedValue.toLocaleString('en-IN');
};

export const Button: React.FC<ButtonProps> = ({
  text,
  style,
  textStyle,
  loading,
  icon,
  suffixIcon,
  ...props
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity style={[styles.button, style]} {...props}>
      {loading === true ? (
        <ActivityIndicator size="small" color={'#FFFFFF'} />
      ) : (
        <>
          {icon && <View>{icon}</View>}
          <Text style={[styles.buttonText, textStyle]}>{text}</Text>
          {suffixIcon && <View>{suffixIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};

export const AppBarComponent: FC<appBar> = ({
  text,
  StyleProp,
  textStyle,
  buttonVisible = true,
  number,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={[styles.appBarConatiner]} {...StyleProp}>
      {buttonVisible && <BackButton />}

      <Text
        style={[
          styles.appBarText,
          {textAlign: 'center', flex: 1},
          {...textStyle},
        ]}
        numberOfLines={number}>
        {text.toUpperCase()}
      </Text>
    </View>
  );
};

export const showSnackbar = (text: string, theme: Theme) => {
  Snackbar.show({
    text: text,
    duration: Snackbar.LENGTH_SHORT,
    backgroundColor: '#FF0000',
    textColor: '#FFFFFF',
    fontFamily: 'Outfit-Regular',
  });
};

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formattedDateStr = (date: string) => {
  let parsedDate = parseISO(date);
  return format(parsedDate, 'dd/MM/yyyy hh:mm a');
};

export const capitalizeFirstRemingLowerLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const convertDateTime = (datetimeStr: string): string => {
  let datetimeObj = new Date(datetimeStr);
  let options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  let formattedStr = datetimeObj.toLocaleString('en-US', options);

  formattedStr = formattedStr.replace(',', '');
  return formattedStr;
};

export const CustomCheckBox: React.FC<CustomCheckBoxProps> = ({
  label,
  value,
  onValueChange,
  style,
}) => {
  const {theme} = useTheme();
  return (
    <View style={style}>
      <CheckBox
        checked={value}
        onChange={onValueChange}
        inactiveBackgroundColor={theme.dark ? '#353A50' : '#D9D9D9'}
        tintColor={'#FFFFFF'}
        activeColor={'#6563FF'}
        containerStyle={{
          borderWidth: SizeConfig.width * 0,
          borderRadius: SizeConfig.width * 1.25,
        }}
        size={SizeConfig.width * 5.5}></CheckBox>

      {label && (
        <Text
          style={{
            color: theme.dark ? 'white' : '#6D6E71',
            fontFamily: 'Outfit-Regular',
            fontWeight: '400',
            textAlign: 'center',
            fontSize: SizeConfig.width * 3.8,
            marginLeft: SizeConfig.width * 4,
          }}>
          {label}
        </Text>
      )}
    </View>
  );
};

export const extractVideoIdFromUrl = (url: string): string | null => {
  const regex = /youtu\.be\/([^?]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

export const formatDateTime = (isoString: string): string => {
  const date = new Date(isoString);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    hour12: true,
  };
  return date.toLocaleString(undefined, options);
};

export const convertTo24HourFormat = (formattedDateTime: string): string => {
  const [datePart, timePart, ampmPart] = formattedDateTime.split(' ');

  let ampm = ampmPart;
  let time = timePart;

  let [hours, minutes, seconds] = time.split(':');

  let hoursNumber = parseInt(hours);
  if (ampm === 'PM' && hoursNumber < 12) {
    hoursNumber += 12;
  }
  if (ampm === 'AM' && hoursNumber === 12) {
    hoursNumber = 0;
  }

  const formattedHours =
    hoursNumber < 10 ? '0' + hoursNumber : hoursNumber.toString();
  const formattedMinutes =
    parseInt(minutes) < 10 ? '0' + parseInt(minutes) : minutes;
  const formattedSeconds =
    parseInt(seconds) < 10 ? '0' + parseInt(seconds) : seconds;

  const convertedDateTime = `${datePart} ${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  return convertedDateTime;
};

export const getCurrentDate = (): string => {
  const date = new Date();
  const day: string =
    date.getDate() < 10 ? `0${date.getDate()}` : `${date.getDate()}`;
  const month: string =
    date.getMonth() + 1 < 10
      ? `0${date.getMonth() + 1}`
      : `${date.getMonth() + 1}`;
  const year: number = date.getFullYear();
  return `${day}-${month}-${year}`;
};
