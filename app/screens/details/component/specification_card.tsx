import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {Icon} from 'react-native-basic-elements';
import {ItemDetailsSpec} from '../../../redux/types/detailsType';

interface Props {
  specifications: ItemDetailsSpec[];
}

const SpecificationsCard: React.FC<Props> = ({specifications}) => {
  const [expanded, setExpanded] = useState(false);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const toggleExpansion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const renderSpecifications = () => {
    const specsToShow = expanded ? specifications : specifications.slice(0, 6);

    return (
      <View style={styles.specContainer}>
        {specsToShow.map((spec, index) => (
          <View key={index} style={styles.specItem}>
            <Text style={styles.specType}>{spec.item_spec}</Text>
            <Text style={styles.specValue}>{spec.value}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderSpecifications()}
      {specifications.length > 6 && !expanded && (
        <TouchableOpacity onPress={toggleExpansion} style={styles.button}>
          <Text style={styles.buttonText}>See More</Text>
          <Icon
            name={'keyboard-double-arrow-down'}
            type="MaterialIcon"
            color={theme.colors.seeMoreIcon}
            size={SizeConfig.width * 4.8}
          />
        </TouchableOpacity>
      )}
      {expanded && (
        <TouchableOpacity onPress={toggleExpansion} style={styles.button}>
          <Text style={styles.buttonText}>See Less</Text>
          <Icon
            name={'keyboard-double-arrow-up'}
            type="MaterialIcon"
            color={theme.colors.seeMoreIcon}
            size={SizeConfig.width * 4.8}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      overflow: 'hidden',
    },
    specContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    specItem: {
      width: '49%',
      paddingHorizontal: SizeConfig.width * 5,
      marginBottom: SizeConfig.height * 0.8,
      borderRadius: SizeConfig.width * 3,
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.colors.secondaryborder,
      backgroundColor: theme.colors.variantCardBg,
      paddingVertical: SizeConfig.height * 2,
    },
    specType: {
      color: theme.colors.specificationValue,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'left',
      fontSize: SizeConfig.width * 3.2,
    },
    specValue: {
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'left',
      fontSize: SizeConfig.width * 3.4,
      color: theme.colors.specificationText,
      paddingTop: SizeConfig.height * 1,
    },
    button: {
      paddingVertical: SizeConfig.height * 1.5,
      paddingHorizontal: SizeConfig.width * 5,
      borderRadius: SizeConfig.width * 3,
      borderColor: theme.colors.secondaryborder,
      backgroundColor: theme.colors.variantCardBg,
      borderWidth: SizeConfig.width * 0.3,
      alignItems: 'center',
      marginVertical: SizeConfig.height * 0.5,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    buttonText: {
      color: theme.colors.seemoreText,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.6,
    },
    seemoreImg: {
      resizeMode: 'contain',
      height: SizeConfig.height * 2,
      marginTop: SizeConfig.height * 0.3,
    },
  });

export default SpecificationsCard;
