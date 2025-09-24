import React, {FC} from 'react';
import {
  Image,
  Pressable,
  Text,
  StyleSheet,
  View,
  ImageBackground,
} from 'react-native';
import {useTheme} from '../../../../../theme/ThemeContext';
import {Theme} from '../../../../../theme/Theme';
import {SizeConfig} from '../../../../../assets/size/size';
import {
  Button,
  formatPrice,
} from '../../../../../globalComponents/GlobalComponents';
import {VariantsCardsData} from '../../../../../redux/types/detailsType';
import FastImage from 'react-native-fast-image';

interface GridCardProps {
  onPress: () => void;
  item: VariantsCardsData;
}

export const GridCategoryCardComponents: FC<GridCardProps> = ({
  onPress,
  item,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable style={styles.subCardsContainer} onPress={onPress}>
      <View style={styles.imageContainer}>
        <FastImage
          style={styles.subCardsImage}
          source={{uri: item.images[1]}}
          resizeMode="cover"
        />
      </View>
      <View style={{paddingHorizontal: SizeConfig.width * 4.5}}>
        <Text
          style={styles.subCardHeader}
          numberOfLines={2}
          ellipsizeMode="tail">
          {item.title}
        </Text>
        <View style={styles.categoryRow}>
          <View>
            <Text
              style={[
                styles.priceText,
                {paddingVertical: SizeConfig.height * 0.5},
              ]}>
              Starts from {formatPrice(item.price)}
            </Text>
            <Text
              style={[
                styles.priceText,
                {
                  fontSize: SizeConfig.fontSize * 3,
                  textAlign: 'left',
                },
              ]}>
              (Ex- Showroom)
            </Text>
          </View>
          <Button
            onPress={onPress}
            text="Know More"
            style={styles.categoryButton}
            textStyle={styles.categoryButtonText}
          />
        </View>
      </View>
    </Pressable>
  );
};

export const VariaiantsCategoryCardComponents: FC<GridCardProps> = ({
  onPress,
  item,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  return (
    <Pressable style={styles.subVaraiantsCardsContainer} onPress={onPress}>
      <View style={{height: SizeConfig.height * 6}}>
        <Text
          style={{
            textAlign: 'left',
            fontSize: SizeConfig.fontSize * 3.2,
            color: theme.colors.text,
            fontFamily: 'Outfit-Regular',
            fontWeight: '400',
          }}
          numberOfLines={2}
          ellipsizeMode="tail">
          {item.title}
        </Text>
      </View>
      <FastImage
        style={styles.subVaraiantsCardsImage}
        source={{uri: item.images[0]}}
        resizeMode="cover"
      />
      <Text style={styles.subVaraiantsCardPrice} ellipsizeMode="tail">
        {formatPrice(item.price)}
      </Text>
    </Pressable>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    subVaraiantsCardsContainer: {
      borderRadius: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1.5,
      paddingHorizontal: SizeConfig.width * 3,
      borderColor: theme.colors.border,
      borderWidth: SizeConfig.width * 0.25,
      backgroundColor: theme.dark ? theme.colors.cardbg : '#FFFFFF',
      flex: 1,
      elevation: theme.dark ? 0 : 1,
      maxWidth: '48%',
    },

    subVaraiantsCardPrice: {
      paddingTop: SizeConfig.height * 2,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      fontSize: SizeConfig.width * 3.7,
      textAlign: 'center',
      bottom: SizeConfig.height * 0.2,
      left: 0,
      right: 0,
    },
    subVaraiantsCardsImage: {
      resizeMode: 'cover',
      aspectRatio: 18 / 9,
      width: '100%',
    },

    priceText: {
      color: theme.colors.text,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.width * 3.6,
      textAlign: 'center',
    },

    subCardsContainer: {
      borderRadius: SizeConfig.width * 4,
      borderColor: theme.colors.border,
      borderWidth: theme.dark ? 0 : SizeConfig.width * 0.3,
      backgroundColor: theme.colors.cardbg,
      flex: 1,
      margin: SizeConfig.width * 2,
      paddingBottom: SizeConfig.height * 2.5,
    },
    imageContainer: {
      width: '100%',
      height: SizeConfig.height * 25,
      justifyContent: 'center',
      alignItems: 'center',
      borderTopLeftRadius: SizeConfig.width * 4,
      borderTopRightRadius: SizeConfig.width * 4,
      overflow: 'hidden',
    },
    subCardsImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'stretch',
    },
    subCardHeader: {
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      fontSize: SizeConfig.width * 3.6,
      textAlign: 'left',
      paddingTop: SizeConfig.height * 2.5,
    },
    categoryRow: {
      flexDirection: 'row',
      alignContent: 'center',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    categoryButton: {
      paddingVertical: SizeConfig.width * 3.5,
      paddingHorizontal: SizeConfig.width * 6,
      borderRadius: SizeConfig.width * 3.5,
    },
    categoryButtonText: {
      fontWeight: '500',
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.6,
    },
  });
