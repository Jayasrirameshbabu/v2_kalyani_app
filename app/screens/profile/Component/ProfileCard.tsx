import React, {useState, useEffect} from 'react';
import {StyleSheet, Text, View, Animated, Pressable} from 'react-native';
import {Icon} from 'react-native-basic-elements';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {SizeConfig} from '../../../assets/size/size';
import {useIsFocused} from '@react-navigation/native';

interface CardProps {
  title: string;
  onPress?: () => void;
  iconName: string;
  iconType: any;
}

const ProfileCard: React.FC<CardProps> = ({
  title,
  iconName,
  iconType,
  onPress = () => {},
}) => {
  const {theme, toggleTheme} = useTheme();
  const styles = createStyles(theme);
  const [isEnabled, setIsEnabled] = useState<boolean>(theme.dark);
  const offsetX = useState(new Animated.Value(theme.dark ? 28 : 0))[0];
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setIsEnabled(theme.dark);
      offsetX.setValue(theme.dark ? 30 : 0);
    }
  }, [isFocused, theme.dark]);

  const toggleSwitch = () => {
    const newIsEnabled = !isEnabled;
    setIsEnabled(newIsEnabled);
    offsetX.setValue(newIsEnabled ? 30 : 0);
    toggleTheme();
  };

  return (
    <Pressable
      onPress={() => {
        if (title.toLowerCase() === 'theme_check') {
          toggleSwitch();
        } else {
          onPress();
        }
      }}
      style={styles.mainView}>
      <View style={styles.row}>
        <Icon
          name={iconName}
          type={iconType}
          color={theme.dark ? '#8484DF' : '#6563FF'}
          size={SizeConfig.width * 5}
        />
        <Text style={styles.titleText}>
          {title.toLowerCase() === 'theme_check'
            ? theme.dark
              ? 'Dark Mode'
              : 'Light Mode'
            : title}
        </Text>
        {title.toLowerCase() !== 'theme_check' && (
          <View style={styles.iconRightContainer}>
            <Icon
              name={'keyboard-arrow-right'}
              type={'MaterialIcon'}
              color={theme.dark ? '#fff' : '#000'}
              size={SizeConfig.width * 6}
            />
          </View>
        )}
      </View>
      {title.toLowerCase() === 'theme_check' && (
        <View style={styles.switchContainer}>
          <Pressable onPress={toggleSwitch} style={styles.switchTouchable}>
            <Animated.View
              style={[
                styles.switchButton,
                {transform: [{translateX: offsetX}]},
              ]}>
              <Icon
                name={isEnabled ? 'dark-mode' : 'light-mode'}
                type="MaterialIcon"
                size={SizeConfig.height * 3}
                color={isEnabled ? '#fff' : '#000'}
              />
            </Animated.View>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
};

export default ProfileCard;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    mainView: {
      width: '100%',
      backgroundColor: theme.colors.card_color,
      borderRadius: SizeConfig.width * 3.5,
      justifyContent: 'space-between',
      flexDirection: 'row',
      paddingHorizontal: SizeConfig.width * 5.5,
      alignItems: 'center',
      marginBottom: SizeConfig.width * 2.7,
      alignSelf: 'center',
      paddingVertical: SizeConfig.height * 2.5,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    titleText: {
      color: theme.colors.card,
      fontFamily: 'Outfit-Regular',
      paddingLeft: SizeConfig.width * 5.5,
      fontSize: SizeConfig.fontSize * 3.6,
      flex: 1,
    },
    iconRightContainer: {
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    switchContainer: {
      height: SizeConfig.height * 3,
      width: SizeConfig.width * 16,
      backgroundColor: '#DBDBFF',
      borderRadius: SizeConfig.width * 4.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    switchTouchable: {
      height: SizeConfig.height * 2.1,
      width: SizeConfig.width * 16,
      borderRadius: SizeConfig.width * 4.1,
      justifyContent: 'center',
    },
    switchButton: {
      height: SizeConfig.height * 4.5,
      width: SizeConfig.width * 9,
      borderRadius: SizeConfig.width * 9,
      backgroundColor: theme.dark ? '#51556C' : '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
