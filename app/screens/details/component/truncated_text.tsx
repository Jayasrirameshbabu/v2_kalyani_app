import React, {useState} from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  View,
  TextStyle,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';

interface Props {
  text: string;
  buttonStyle?: TextStyle;
  count: number;
  textStyle?: TextStyle;
  readLess?: boolean;
}

const TruncatedTextComponent: React.FC<Props> = ({
  text,
  buttonStyle,
  count,
  textStyle,
  readLess,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const toggleText = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
    setIsExpanded(!isExpanded);
  };
  const truncatedText = text.length > 100 ? text.slice(0, count) + '...' : text;
  const renderText = () => {
    if (isExpanded) {
      return (
        <>
          <Text style={[styles.text, textStyle]}>{text}</Text>
          {readLess ? (
            <TouchableOpacity
              onPress={toggleText}
              style={styles.button}
              hitSlop={50}>
              <Text style={[styles.buttonText, buttonStyle]}>Read Less</Text>
            </TouchableOpacity>
          ) : null}
        </>
      );
    }
    return (
      <Text style={[styles.text, textStyle]}>
        {truncatedText}
        {text.length > 100 && (
          <Text style={[styles.buttonText, buttonStyle]} onPress={toggleText}>
            Read More
          </Text>
        )}
      </Text>
    );
  };

  return (
    <View style={{paddingTop: SizeConfig.height * 0.5}}>{renderText()}</View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    text: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      textAlign: 'justify',
      fontSize: SizeConfig.width * 3.6,
    },
    button: {
      marginTop: SizeConfig.height * 0.5,
    },
    buttonText: {
      color: '#079F04',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'justify',
      fontSize: SizeConfig.width * 3.6,
    },
  });

export default TruncatedTextComponent;
