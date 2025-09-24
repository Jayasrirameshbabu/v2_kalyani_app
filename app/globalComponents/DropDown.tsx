import {Dropdown} from 'react-native-element-dropdown';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import React, {useState, useMemo} from 'react';
import {useTheme} from '../theme/ThemeContext';
import {SizeConfig} from '../assets/size/size';
import {Theme} from '../theme/Theme';
import {Icon} from 'react-native-basic-elements';

interface DropdownItem {
  id: number;
  title: string;
}

interface DropDownProps {
  placeholder: string;
  validation?: (text: string) => boolean;
  onChangeText?: (text: any) => void;
  inputTextStyle?: object;
  dropdownData?: DropdownItem[];
  onDropdownChange?: (item: DropdownItem) => void;
  iconStyle?: object;
  value?: string;
  editable?: boolean;
  renderLeftIcon?: () => JSX.Element;
  iconColor?: string;
  containerStyles?: object;
  title?: string;
  titleStyles?: object;
  errorMessage?: string;
  inputSectionStyles?: object;
  labelField?: keyof DropdownItem;
  valueField?: keyof DropdownItem;
  isLoading?: boolean;
  mode?: 'auto' | 'default' | 'modal' | undefined;
  itemContainerStyle?: object;
  onFocus?: () => void;
  backgroundColor?: string;
}

const DropDownComp: React.FC<DropDownProps> = ({
  placeholder,
  inputTextStyle = {},
  dropdownData = [],
  onDropdownChange = () => {},
  iconStyle,
  validation,
  renderLeftIcon,
  iconColor,
  containerStyles,
  errorMessage,
  title,
  titleStyles,
  inputSectionStyles,
  onChangeText,
  value,
  labelField = 'title',
  valueField = 'id',
  isLoading,
  mode,
  itemContainerStyle,
  onFocus,
  backgroundColor,
}) => {
  const [error, setError] = useState<string | undefined>(undefined);
  const {theme} = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const handleDropdownChange = (item: DropdownItem) => {
    onDropdownChange(item);
    if (validation) {
      const isValid = validation(item.title);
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
    <View>
      {title && (
        <View style={styles.container}>
          <Text style={[styles.title, titleStyles]}>{title}</Text>
        </View>
      )}
      <View style={[styles.inputSection, inputSectionStyles]}>
        <Dropdown
          backgroundColor={backgroundColor}
          data={dropdownData}
          labelField={labelField}
          valueField={valueField}
          placeholder={placeholder}
          style={[styles.inputText, inputTextStyle]}
          placeholderStyle={styles.placeHolder}
          selectedTextStyle={styles.selectedText}
          containerStyle={[containerStyles, {borderWidth: 0, shadowOpacity: 0}]}
          onChange={handleDropdownChange}
          iconColor={iconColor}
          iconStyle={iconStyle}
          activeColor={theme.dark ? '#51556C' : '#DEDEDE'}
          itemTextStyle={[
            styles.selectedText,
            {paddingVertical: 0, marginBottom: SizeConfig.width * -2},
          ]}
          autoScroll
          showsVerticalScrollIndicator={false}
          renderLeftIcon={renderLeftIcon}
          onChangeText={onChangeText}
          renderRightIcon={() =>
            isLoading ? (
              <ActivityIndicator
                size="small"
                color="#6060EF"
                style={{left: -10}}
              />
            ) : (
              <Icon
                name="chevron-down"
                size={SizeConfig.width * 4}
                color={theme.colors.text}
                style={{left: -12}}
              />
            )
          }
          mode={mode}
          itemContainerStyle={itemContainerStyle}
          onFocus={onFocus}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

export default DropDownComp;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {flexDirection: 'row', justifyContent: 'space-between'},
    title: {
      color: theme.colors.textFiledPalceHolder,
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
    },
    inputSection: {flexDirection: 'row'},
    error: {
      color: 'red',
      fontSize: SizeConfig.width * 3.2,
      marginTop: SizeConfig.height * 0.5,
    },
    placeHolder: {
      color: '#8A8A8A',
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.5,
    },
    selectedText: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.fontSize * 3.5,
    },
    inputText: {
      flex: 1,
    },
  });
