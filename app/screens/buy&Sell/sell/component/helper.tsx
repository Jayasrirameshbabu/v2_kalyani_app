import {
  FlatList,
  Image,
  Pressable,
  PressableProps,
  Text,
  View,
} from 'react-native';
import {SizeConfig} from '../../../../assets/size/size';
import {useTheme} from '../../../../theme/ThemeContext';
import {createStyles} from '../../style';
import {ArrowDown} from '../../../../constants/icons';
import {
  gridCardItem,
  gridCardsItemData,
} from '../../../../redux/types/homeType';
import {
  VariantsCardsData,
  VariantsCardsItem,
} from '../../../../redux/types/detailsType';
import FastImage from 'react-native-fast-image';
import {brandItems, moduleItem} from '../../component/data';

interface ItemProps extends PressableProps {
  title: string;
  subTitle: string;
  visible: boolean;
}

export const SelectItemsHeaderComponent: React.FC<ItemProps> = ({
  title,
  subTitle,
  visible,
  ...props
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable {...props}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignContent: 'center',
        }}>
        <Text style={styles.SellTextFiledtitle}>{title}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={styles.selectMenutitle}>{subTitle}</Text>
          <ArrowDown color={theme.colors.iconColor} />
        </View>
      </View>
      {visible && <View style={styles.divder} />}
    </Pressable>
  );
};

export const BrandSelectionList: React.FC<{
  selectedBrand: brandItems | null;
  onSelect: (item: brandItems) => void;
  brandItem: gridCardsItemData;
}> = ({onSelect, selectedBrand, brandItem}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <FlatList
      scrollEnabled={false}
      data={brandItem?.data}
      keyExtractor={item => item.id.toString()}
      numColumns={3}
      renderItem={({item}) => (
        <BrandCard
          {...item}
          onSelect={onSelect}
          isSelected={selectedBrand?.id === item.id}
        />
      )}
      contentContainerStyle={{marginVertical: SizeConfig.height * 2}}
      showsVerticalScrollIndicator={false}
    />
  );
};

export const BrandCard: React.FC<
  gridCardItem & {isSelected: boolean; onSelect: (item: brandItems) => void}
> = ({title, images, id, onSelect, isSelected}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={() => onSelect({title, images, id} as brandItems)}
      style={[
        styles.brandCardContainer,
        {
          backgroundColor: isSelected
            ? theme.dark
              ? '#313180'
              : '#E1E1FF'
            : theme.dark
            ? '#353A50'
            : '#fff',
          borderColor: isSelected
            ? theme.dark
              ? '#fff'
              : ''
            : theme.colors.cardBorder,
          borderWidth: isSelected
            ? theme.dark
              ? 0.8
              : 0
            : SizeConfig.width * 0.3,
        },
      ]}>
      <FastImage
        source={{uri: images[0]}}
        style={styles.brandImage}
        resizeMode={FastImage.resizeMode.contain}
      />
      <Text
        style={[
          styles.brandTitle,
          {
            color: isSelected
              ? theme.dark
                ? '#fff'
                : '#6060EF'
              : theme.dark
              ? theme.colors.text
              : '#000',
            paddingHorizontal: SizeConfig.width,
            textAlign: 'center',
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="clip">
        {title}
      </Text>
    </Pressable>
  );
};

export const ModuleSelectionList: React.FC<{
  selectedModule: moduleItem | null;
  onSelect: (item: moduleItem) => void;
  modalItem: VariantsCardsItem;
}> = ({onSelect, selectedModule, modalItem}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <FlatList
      scrollEnabled={false}
      data={modalItem?.data}
      keyExtractor={item => item.id.toString()}
      numColumns={2}
      renderItem={({item}) => (
        <ModuleCard
          {...item}
          onSelect={onSelect}
          isSelected={selectedModule?.id === item.id}
        />
      )}
      contentContainerStyle={{marginVertical: SizeConfig.height * 2}}
      showsVerticalScrollIndicator={false}
    />
  );
};

export const ModuleCard: React.FC<
  VariantsCardsData & {
    isSelected: boolean;
    onSelect: (item: moduleItem) => void;
  }
> = ({title, id, onSelect, isSelected}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      onPress={() => onSelect({title, id} as moduleItem)}
      style={[
        styles.moduleCardContainer,
        {
          backgroundColor: isSelected
            ? theme.dark
              ? '#313180'
              : '#E1E1FF'
            : theme.dark
            ? '#353A50'
            : '#fff',
          borderColor: isSelected
            ? theme.dark
              ? '#fff'
              : ''
            : theme.colors.cardBorder,
          borderWidth: isSelected
            ? theme.dark
              ? 0.8
              : 0
            : SizeConfig.width * 0.3,
        },
      ]}>
      <Text
        style={[
          styles.brandTitle,
          {
            color: isSelected
              ? theme.dark
                ? '#fff'
                : '#6060EF'
              : theme.dark
              ? theme.colors.text
              : '#000',
            paddingHorizontal: SizeConfig.width,
            textAlign: 'center',
          },
        ]}>
        {title}
      </Text>
    </Pressable>
  );
};
