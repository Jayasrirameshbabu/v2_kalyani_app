import React, {FC} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useTheme} from '../theme/ThemeContext';
import {SizeConfig} from '../assets/size/size';
import HomeScreen from '../screens/home';
import Cart from '../screens/cart';
import Payment from '../screens/payment';
import Profile from '../screens/profile/Profile';

const Tab = createBottomTabNavigator();

const BottomTabBar: FC = () => {
  const {theme} = useTheme();
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          ...styles.tabBar,
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.mainBackground,
          shadowColor: theme.dark ? theme.colors.background : '#000',
          position: 'absolute',
        },
        tabBarIcon: ({focused}) => {
          let iconName;
          let IconComponent = MaterialCommunityIcons;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home-variant' : 'home-variant-outline';
              break;
            case 'Cart':
              iconName = focused ? 'cart' : 'cart-outline';
              break;
            case 'Payment':
              iconName = focused ? 'wallet' : 'wallet-outline';
              IconComponent = Ionicons;
              break;
            case 'Profile':
              iconName = focused ? 'account' : 'account-outline';
              break;
            default:
              iconName = 'home-variant-outline';
          }

          return (
            <IconComponent
              name={iconName}
              size={SizeConfig.width * 5.5}
              color={focused ? '#7676dc' : '#A9A9A9'}
            />
          );
        },
        tabBarLabel: ({focused}) => {
          let label;
          switch (route.name) {
            case 'Home':
              label = 'Home';
              break;
            case 'Cart':
              label = 'Cart';
              break;
            case 'Payment':
              label = 'Payment';
              break;
            case 'Profile':
              label = 'Profile';
              break;
            default:
              label = 'Home';
          }
          return (
            <Text
              style={[
                styles.iconText,
                {color: focused ? '#7676dc' : '#A9A9A9'},
              ]}>
              {label}
            </Text>
          );
        },
        tabBarLabelStyle: {
          paddingTop: SizeConfig.height * 0.5,
        },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Payment" component={Payment} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default BottomTabBar;

const styles = StyleSheet.create({
  tabBar: {
    height: SizeConfig.height * 9,
    borderTopLeftRadius: SizeConfig.width * 4.5,
    borderTopRightRadius: SizeConfig.width * 4.5,
    shadowOffset: {
      width: 0,
      height: -9,
    },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 10,
    overflow: 'hidden',
    borderWidth: SizeConfig.width * 0.2,
    left: 0,
    bottom: 0,
    right: 0,
    paddingBottom: SizeConfig.height * 1.8,
    paddingTop: SizeConfig.height * 2,
  },
  iconText: {
    fontFamily: 'Outfit-Regular',
    fontWeight: '400',
    fontSize: SizeConfig.width * 3.2,
  },

  icon: {
    width: SizeConfig.width * 5,
    height: SizeConfig.width * 5,
    alignSelf: 'center',
  },
});
