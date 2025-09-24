import React, {useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {createStyles} from './style';
import {BackButton, Button} from '../../globalComponents/GlobalComponents';
import {SizeConfig} from '../../assets/size/size';
import StepsList from './component/stepsTypes';
import {
  StepsButTypeList,
  StepsSellTypeList,
  WhyBuyList,
  WhySellList,
} from './component/data';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';

interface BuySellCarsProps {
  navigation: StackNavigationProp<RootStackParamList, 'BuySellCars'>;
}

const BuySellCars: React.FC<BuySellCarsProps> = ({navigation}) => {
  const [selected, setSelected] = useState('Buy');
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const handleToggle = (option: string) => {
    if (selected !== option) {
      setSelected(option);
    }
  };

  return (
    <Animated.View style={{flex: 1}}>
      <StatusBar
        backgroundColor={theme.dark ? '#1D3050' : '#FFFFFF'}
        animated
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.backgroundColor03}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <LinearGradient
            colors={
              theme.dark ? ['#1D3050', '#1D3050'] : ['#FFFFFF', '#70A9EE']
            }
            start={{x: 0, y: 0.2}}
            end={{x: 0, y: 2}}
            style={styles.headerConatiner}>
            <ImageBackground
              style={styles.backgroundImg}
              source={require('../../assets/images/buy_sell/background.png')}
            />
            <View style={styles.headerBodyConatiner}>
              <View>
                <BackButton />
                <View>
                  <Text style={styles.headerText}>True Value</Text>
                  <View style={{paddingHorizontal: SizeConfig.width * 7}}>
                    <View style={styles.toggleButtonConatiner}>
                      <TouchableOpacity
                        style={[
                          styles.toggleButton,
                          selected === 'Buy'
                            ? styles.toggleButtonActive
                            : styles.toggleButtonInActive,
                        ]}
                        onPress={() => handleToggle('Buy')}>
                        <Text
                          style={[
                            styles.toggleButtonText,
                            {
                              color:
                                selected === 'Buy' ? '#fff' : theme.colors.text,
                            },
                          ]}>
                          Buy
                        </Text>
                      </TouchableOpacity>
                      <View style={{marginHorizontal: SizeConfig.width}} />
                      <TouchableOpacity
                        style={[
                          styles.toggleButton,
                          selected === 'Sell'
                            ? styles.toggleButtonActive
                            : styles.toggleButtonInActive,
                        ]}
                        onPress={() => handleToggle('Sell')}>
                        <Text
                          style={[
                            styles.toggleButtonText,
                            {
                              color:
                                selected === 'Sell'
                                  ? '#fff'
                                  : theme.colors.text,
                            },
                          ]}>
                          Sell
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View>
                      <Text
                        style={[
                          styles.headerText,
                          {
                            color: theme.colors.text,
                            fontSize: SizeConfig.width * 3.8,
                          },
                        ]}>
                        {selected === 'Buy' ? 'BUY' : 'SELL'} FROM TRUE VALUE IN
                      </Text>
                      <View style={{alignItems: 'center'}}>
                        <View style={styles.stepsTextConatiner}>
                          <Image
                            style={styles.stepsTextImg}
                            source={require('../../assets/images/buy_sell/stepsTextImg.png')}
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
          <Animated.View
            style={styles.bodyConatiner}
            entering={FadeInDown.duration(400).delay(300)}>
            <StepsList
              data={selected === 'Buy' ? StepsButTypeList : StepsSellTypeList}
            />
            <View
              style={{
                paddingHorizontal: SizeConfig.width * 16,
                marginVertical: SizeConfig.height * 3,
              }}>
              <Button
                onPress={() => {
                  if (selected === 'Buy') {
                    navigation.navigate('BuyUsedScreen');
                  } else {
                    navigation.navigate('SellUsedCars');
                  }
                }}
                text={'Continue'}
                textStyle={styles.submitbuttonText}
                style={styles.Submitbutton}
              />
            </View>
            <View
              style={{
                paddingHorizontal: SizeConfig.width * 1.5,
                paddingVertical: SizeConfig.height * 1.5,
              }}>
              <Text
                style={[
                  styles.whyBuyText,
                  {paddingHorizontal: SizeConfig.width * 1.5},
                ]}>
                WHY {selected === 'Buy' ? 'BUY' : 'SELL'} AT TRUE VALUE ?
              </Text>
              <FlatList
                data={selected === 'Buy' ? WhyBuyList : WhySellList}
                scrollEnabled={false}
                horizontal={false}
                renderItem={({item, index}) => (
                  <View style={styles.whyBuyContainer}>
                    <Image
                      style={styles.whyBuyImageConatiner}
                      source={item.image}
                    />
                    <View
                      style={{
                        flex: 1,
                        marginLeft: SizeConfig.width * 3.5,
                        paddingTop: SizeConfig.height * 0.5,
                      }}>
                      <Text style={styles.whyBuyText}>{item.text}</Text>
                      <Text style={styles.whyBuySubText}>{item.subText}</Text>
                    </View>
                  </View>
                )}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </Animated.View>
  );
};
export default BuySellCars;
