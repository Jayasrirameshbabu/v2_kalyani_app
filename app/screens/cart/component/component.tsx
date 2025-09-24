import React from 'react';
import {View, FlatList, Text} from 'react-native';
import {Swipeable} from 'react-native-gesture-handler';
import {createStyles} from '../styles';
import {useTheme} from '../../../theme/ThemeContext';
import {SizeConfig} from '../../../assets/size/size';
import {WishListItems} from '../../../redux/slice/wishlistSlice';
import {formatPrice} from '../../../globalComponents/GlobalComponents';
import {Icon} from 'react-native-basic-elements';
import FastImage from 'react-native-fast-image';
import {DeleteIcon} from '../../../constants/icons';
import {NavigationProp} from '@react-navigation/native';
import {Pressable} from 'react-native';
import {navigateToScreen} from '../../../globalComponents/navigationComponent';

interface Props {
  data: any[];
  onRemove: (id: number) => void;
  type: string;
  navigation: NavigationProp<any>;
}

const renderDeleteActions = (theme: any, styles: any) => (
  <View style={styles.deleteContainer}>
    <DeleteIcon
      size={SizeConfig.width * 5.5}
      color={theme.dark ? '#FF6E6E' : '#FF0000'}
    />
    <Text style={styles.deleteText}>Delete</Text>
  </View>
);

const ItemList = ({data, onRemove, type, navigation}: Props) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const handleRemove = (id: number) => {
    onRemove(id);
  };

  const renderItem = ({item}: {item: WishListItems}) => (
    <Swipeable
      renderLeftActions={() => renderDeleteActions(theme, styles)}
      renderRightActions={() => renderDeleteActions(theme, styles)}
      onSwipeableOpen={() => handleRemove(item.id)}>
      <Pressable
        style={styles.mainContainer}
        onPress={() => navigateToScreen(navigation, item.item, [])}>
        <View
          style={
            type === 'Cars'
              ? styles.listImageContainerCars
              : styles.listImageContainer
          }>
          <FastImage
            source={{uri: item.item.images[0]!}}
            style={type === 'Cars' ? styles.listImageCars : styles.listImage}
            resizeMode={'contain'}
          />
        </View>
        <View style={{flex: 1}}>
          <Text style={styles.listHeader}>{item.item.title}</Text>
          <Text style={styles.price}>{formatPrice(item.item.price)} /-</Text>
        </View>
      </Pressable>
    </Swipeable>
  );

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        scrollEnabled={false}
      />
      <View style={styles.list}>
        <Icon
          name="gesture-swipe"
          type="MaterialCommunityIcon"
          color={'#8A8A8A'}
          size={SizeConfig.width * 4}
        />
        <Text style={styles.removeText}>Swipe to remove</Text>
      </View>
    </View>
  );
};

const ServiceContainer = (props: Props) => <ItemList {...props} />;
const CarsContainer = (props: Props) => <ItemList {...props} />;

export {ServiceContainer, CarsContainer};
