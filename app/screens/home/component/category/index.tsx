import React, {FC, useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  ScrollView,
  Text,
} from 'react-native';
import {GlobalStyles} from '../../../../styles/GlobalStyles';
import {useTheme} from '../../../../theme/ThemeContext';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../../navigation/RouteTypes';
import {AppBarComponent} from '../../../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../../../assets/size/size';
import {Theme} from '../../../../theme/Theme';
import {GridCategoryCardComponents} from './component/helper';

interface CategorListProps {
  navigation: StackNavigationProp<RootStackParamList, 'CategorList'>;
  route: any;
}

const CategorList: FC<CategorListProps> = ({navigation, route}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const data = route.params.data;
  const modalName = route.params.type;

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.mainBackground}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}>
          <AppBarComponent text={modalName} StyleProp={{elevation: 2}} />
          <View style={styles.container}>
            <FlatList
              data={data}
              horizontal={false}
              scrollEnabled={false}
              numColumns={1}
              renderItem={({item}) => (
                <GridCategoryCardComponents
                  item={item}
                  onPress={() => {
                    navigation.navigate('VaraiantsList', {
                      modalName: item.name,
                      variantId: item.id,
                      modalImage: item.images[0],
                    });
                  }}
                />
              )}
              keyExtractor={(item, index) => index.toString()}
              ListEmptyComponent={() => (
                <Text style={styles.emptyText}>No Items Available</Text>
              )}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default CategorList;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: SizeConfig.width * 2,
    },
    columnWrapper: {
      justifyContent: 'space-between',
    },
    emptyText: {
      textAlign: 'center',
      color: theme.colors.text,
      fontSize: SizeConfig.width * 4,
      fontFamily: 'Outfit-Medium',
      fontWeight: '600',
    },
  });
