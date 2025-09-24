import {
  LayoutAnimation,
  SafeAreaView,
  StatusBar,
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {capitalizeFirstLetter} from '../../../globalComponents/GlobalComponents';
import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../styles';
import React, {useState} from 'react';
import {SizeConfig} from '../../../assets/size/size';
import LottieView from 'lottie-react-native';
import TruncatedTextComponent from '../../details/component/truncated_text';
export interface HeaderSectionProps {
  channel?: string;
  name: string;
  styles: any;
  TextStyle1: TextStyle;
  TextStyle2: TextStyle;
  viewStyle1: StyleProp<ViewStyle>;
  viewStyle2?: StyleProp<ViewStyle>;
  readMore?: boolean;
}

export interface paymentItem {
  type: string;
  value: string;
  textStyles?: TextStyle;
  readMore?: boolean;
  viewStyle?: ViewStyle;
}
interface Props {
  text: string;
  buttonStyle?: TextStyle;
  count: number;
  textStyle?: TextStyle;
  viewStyle: ViewStyle;
}

export const HeaderSection = ({
  channel,
  name,
  styles,
  TextStyle1,
  TextStyle2,
  viewStyle1,
  viewStyle2,
  readMore = false,
}: HeaderSectionProps) => {
  const {theme} = useTheme();
  const style = createStyles(theme);
  return (
    <View style={style.helperContainer}>
      <View style={viewStyle1}>
        <Text style={TextStyle1}>{channel}</Text>
      </View>
      <View style={[style.subBoldText, {marginRight: 5}]}>
        <Text style={{color: theme.colors.text}}>:</Text>
      </View>
      <View style={viewStyle2}>
        {readMore ? (
          <TruncatedTextComponent
            text={capitalizeFirstLetter(name)}
            buttonStyle={style.readMore}
            count={70}
            textStyle={styles.truncatedText}
            readLess={false}
          />
        ) : (
          <Text style={TextStyle2} numberOfLines={2} ellipsizeMode="tail">
            {capitalizeFirstLetter(name)}
          </Text>
        )}
      </View>
    </View>
  );
};

export const getPaymentStatusColor = (status: string) => {
  const lowerCaseStatus = status.toLowerCase();

  if (lowerCaseStatus === 'failed' || lowerCaseStatus === 'expired') {
    return '#FF0000';
  } else if (lowerCaseStatus === 'pending') {
    return '#FB923C';
  } else {
    return '#079F04';
  }
};

const TruncatedTextColoumComponent: React.FC<Props> = ({
  text,
  buttonStyle,
  count,
  textStyle,
  viewStyle,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const toggleText = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
    setIsExpanded(!isExpanded);
  };
  const truncatedText = text.length > 100 ? text.slice(0, count) + '...' : text;
  const renderText = () => {
    if (isExpanded) {
      return (
        <View style={viewStyle}>
          <Text style={[styles.text, textStyle]}>{text}</Text>
        </View>
      );
    }
    return (
      <View
        style={
          text.length > 100 ? viewStyle : {paddingRight: SizeConfig.width * 2}
        }>
        <Text style={[styles.text, textStyle]}>{truncatedText}</Text>
        {text.length > 100 && (
          <Text style={[buttonStyle]} onPress={toggleText}>
            Read More
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={{paddingTop: SizeConfig.height * 0.5}}>{renderText()}</View>
  );
};

export const PaymentItems = ({
  type,
  value,
  textStyles,
  readMore = false,
  viewStyle,
}: paymentItem) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.paymentsItemContainer}>
      <Text style={[styles.PaymentSuccessBodyText, {width: '40%'}]}>
        {type}
      </Text>
      <View style={viewStyle}>
        {readMore ? (
          <TruncatedTextColoumComponent
            text={capitalizeFirstLetter(value)}
            buttonStyle={styles.readMore}
            count={60}
            textStyle={styles.truncatedText}
            viewStyle={{
              flex: 1,
              width: '80%',
              paddingRight: SizeConfig.width * 2,
            }}
          />
        ) : (
          <Text
            style={[
              styles.PaymentSuccessBodyText,
              {color: theme.colors.text, textAlign: 'right'},
              textStyles,
            ]}>
            {value}
          </Text>
        )}
      </View>
    </View>
  );
};

export const GatewayScreen = () => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: SizeConfig.width * 6.5,
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <StatusBar animated backgroundColor={'#fff'} barStyle={'dark-content'} />
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <LottieView
          source={require('../../../assets/images/lottie_files/payment.json')}
          style={{width: SizeConfig.width * 60, height: SizeConfig.width * 60}}
          autoPlay
          loop
        />
      </View>
      <Text style={styles.processText}>
        We Are Processing Your Transaction.
      </Text>
      <Text style={[styles.processText, {paddingTop: SizeConfig.height * 0.5}]}>
        Please Don't Press Back Button.
      </Text>
    </SafeAreaView>
  );
};
