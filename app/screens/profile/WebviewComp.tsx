import React from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {WebView} from 'react-native-webview';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {SafeAreaView, StatusBar, View} from 'react-native';
import {RouteProp} from '@react-navigation/native';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';

type WebViewScreenRouteProp = RouteProp<RootStackParamList, 'WebViewScreen'>;

type WebViewScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'WebViewScreen'
>;

interface Props {
  navigation: WebViewScreenNavigationProp;
  route: WebViewScreenRouteProp;
}

const WebViewScreen: React.FC<Props> = ({navigation, route}) => {
  const {theme} = useTheme();

  return (
    <View>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{
          width: SizeConfig.deviceWidth,
          height: SizeConfig.deviceHeight,
          backgroundColor: theme.colors.mainBackground,
        }}>
        <AppBarComponent
          text={route.params.title}
          StyleProp={{
            borderBottomColor: '#f2f2f2',
            borderBottomWidth: theme.dark ? 0 : 1,
            elevation: 2,
          }}
        />
        <WebView
          startInLoadingState={true}
          source={{
            uri: route.params.uri,
          }}
          renderError={() => <View />}
        />
      </SafeAreaView>
    </View>
  );
};

export default WebViewScreen;
