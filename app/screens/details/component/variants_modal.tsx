import React, {useRef, useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, Image, Pressable} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';

import {formatPrice} from '../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '../../../theme/Theme';
import {VariantsCardsData} from '../../../redux/types/detailsType';
import FastImage from 'react-native-fast-image';

interface Props {
  isVisible: boolean;
  onHide: () => void;
  cardsData: VariantsCardsData[];
  onClick: (id: number, title: string, variantId: number) => void;
}

const VariantModalSheet: React.FC<Props> = ({
  isVisible,
  onHide,
  cardsData,
  onClick,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  type RBSheetRef = {
    open: () => void;
    close: () => void;
  };

  const refRBSheet = useRef<RBSheetRef>(null);

  useEffect(() => {
    console.log(cardsData, 'carddata');

    if (refRBSheet.current) {
      if (isVisible) {
        refRBSheet.current.open();
      } else {
        refRBSheet.current.close();
      }
    }
  }, [isVisible]);

  const renderItem = ({item}: {item: VariantsCardsData}) => (
    <Pressable
      onPress={() => {
        onHide();
        onClick(item.id, item.title, item.itemlist.id);
      }}>
      <View style={styles.card}>
        <View style={{height: SizeConfig.height * 6}}>
          <Text style={styles.cardText} numberOfLines={2} ellipsizeMode="clip">
            {item.title}
          </Text>
        </View>
        <FastImage
          source={{uri: item.images[0]}}
          style={styles.cardImage}
          resizeMode="contain"
        />
        <Text style={styles.cardPrice}>{formatPrice(item.ex_price)}</Text>
      </View>
    </Pressable>
  );

  return (
    <View>
      <RBSheet
        ref={refRBSheet}
        closeOnPressMask={true}
        useNativeDriver={false}
        draggable={true}
        closeOnPressBack={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.1)',
          },
          container: {
            borderTopLeftRadius: SizeConfig.width * 5,
            borderTopRightRadius: SizeConfig.width * 5,
            paddingTop: SizeConfig.height * 1,
            paddingBottom: SizeConfig.height * 3,
            backgroundColor: theme.colors.background,
            height: '35%',
          },
          draggableIcon: {
            width: SizeConfig.width * 18,
            height: SizeConfig.height * 0.4,
            backgroundColor: theme.dark ? '#fff' : '#D9D9D9',
            alignItems: 'center',
          },
        }}
        customModalProps={{
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}
        onClose={onHide}>
        <View style={styles.modalContent}>
          <Text style={styles.header}>VARIANTS</Text>
          <FlatList
            data={cardsData}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingVertical: SizeConfig.width * 2,
              paddingLeft: SizeConfig.width * 2.5,
            }}
          />
        </View>
      </RBSheet>
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modalContent: {
      alignItems: 'center',
    },
    divder: {
      width: SizeConfig.width * 20,
      height: SizeConfig.height * 0.4,
      backgroundColor: theme.dark ? theme.colors.cardBg02 : '#D9D9D9',
      alignItems: 'center',
      marginBottom: SizeConfig.height * 2,
    },
    header: {
      fontSize: SizeConfig.width * 4.1,
      color: '#6060EF',
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      textAlign: 'center',
      paddingBottom: SizeConfig.height,
    },
    card: {
      width: SizeConfig.width * 45,
      alignItems: 'center',
      borderRadius: SizeConfig.width * 3,
      borderColor: theme.colors.cardBg03,
      backgroundColor: theme.colors.cardBg03,
      shadowColor: '#000000',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.25,
      elevation: 4,
      shadowRadius: 1,
      textAlign: 'center',
      marginRight: SizeConfig.width * 2.3,
      paddingVertical: SizeConfig.height * 2,
      paddingHorizontal: SizeConfig.width * 2,
      alignContent: 'center',
    },
    cardImage: {
      width: SizeConfig.width * 38,
      height: SizeConfig.width * 19,
      resizeMode: 'contain',
    },
    cardText: {
      fontSize: SizeConfig.width * 3.5,
      color: theme.colors.text,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      textAlign: 'center',
    },
    cardPrice: {
      fontSize: SizeConfig.width * 3.8,
      color: theme.colors.text,
      fontFamily: 'Outfit-SemiBold',
      fontWeight: '600',
      textAlign: 'center',
      paddingTop: SizeConfig.height * 1.5,
    },
  });

export default VariantModalSheet;
