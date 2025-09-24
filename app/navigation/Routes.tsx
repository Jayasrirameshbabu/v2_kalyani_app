import React from 'react';
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import StackNavigator from './StackNavigator';
import {UserProvider} from '../hooks/authContext';
import {NetworkProvider} from '../hooks/networkProvider';

const Routes: React.FC = () => {
  const {theme} = useTheme();

  const MyTheme = {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      background: theme.colors.mainBackground,
      text: theme.colors.text,
      card: theme.colors.card,
      border: theme.colors.border,
      notification: theme.colors.notification,
      primary: theme.colors.primary,
    },
  };

  return (
    <SafeAreaProvider>
      <NetworkProvider>
        <UserProvider>
          <NavigationContainer theme={MyTheme}>
            <StackNavigator />
          </NavigationContainer>
        </UserProvider>
      </NetworkProvider>
    </SafeAreaProvider>
  );
};

export default Routes;
