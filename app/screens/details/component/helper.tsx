import React, {FC, useEffect, ReactNode, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Image,
  Pressable,
  ImageBackground,
  PermissionsAndroid,
  Dimensions,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';
import {Theme} from '../../../theme/Theme';
import TextField from '../../../globalComponents/TextField';
import {Colors} from '../../../constants/Colors';
import {CurrencyRupeeIcon} from '../../../constants/icons';
import {ItemDetails} from '../../../redux/types/detailsType';
import {useTheme} from '../../../theme/ThemeContext';
import {createStyles} from '../style';
import YoutubePlayer, {YoutubeIframeRef} from 'react-native-youtube-iframe';
import {Icon} from 'react-native-basic-elements';
import FastImage from 'react-native-fast-image';
import {extractVideoIdFromUrl} from '../../../globalComponents/GlobalComponents';

interface SliderComponentProps {
  title: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onValueChange: (value: number) => void;
  theme: Theme;
  styles: any;
  valueProp?: ReactNode;
}
interface TextFiledProps {
  onChangeText: (text: string) => void;
  validation?: (text: string) => boolean;
  value?: string;
  theme: Theme;
  styles: any;
  placeholderText: string;
  title: string;
  editable?: boolean;
}

interface CustomSwitchProps {
  value: boolean;
  onValueChange: () => void;
  theme: Theme;
  styles: any;
}
interface ColorCarCardItemProps {
  item: ItemDetails;
  selectedId: number;
  onPress: () => void;
  styles: any;
  theme: Theme;
}
interface VideoPlayer {
  videoUrl: string;
  thumbImg: string;
  scrollY: any;
}

export const CustomSwitch: FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  styles,
}) => {
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: value ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value, animation]);

  const animatedStyle = {
    transform: [
      {
        translateX: animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, SizeConfig.width * 12],
        }),
      },
    ],
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: Colors.color_white,
        borderWidth: 1,
        borderRadius: SizeConfig.width * 5,
        borderColor: '#EDEDED',
        width: SizeConfig.width * 24,
        position: 'relative',
        height: SizeConfig.height * 4,
      }}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            backgroundColor: '#6563FF',
            elevation: 5,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowRadius: 0.5,
            shadowOpacity: 1,
            borderRadius: SizeConfig.width * 5,
            borderColor: '#FFFFFF',
            borderWidth: 2,
            width: '50%',
            height: SizeConfig.height * 5,
            top: -4,
          },
          animatedStyle,
        ]}
      />
      <TouchableOpacity
        style={[
          styles.option,
          {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
        onPress={value ? onValueChange : undefined}>
        <Text
          style={[
            {
              color: value ? '#000' : '#FFFFFF',
              fontFamily: 'Outfit-Regular',
              fontWeight: '400',
              fontSize: SizeConfig.fontSize * 3,
            },
          ]}>
          M
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.option,
          {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
        onPress={!value ? onValueChange : undefined}>
        <Text
          style={[
            {
              color: value ? '#FFFFFF' : '#000',
              fontFamily: 'Outfit-Regular',
              fontWeight: '400',
              fontSize: SizeConfig.fontSize * 3,
            },
          ]}>
          Y
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const SliderComponent: FC<SliderComponentProps> = ({
  title,
  styles,
  valueProp,
}) => {
  return (
    <View style={styles.sliderContainer}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}>
        <Text style={styles.subheaderText}>{title}</Text>
        {valueProp && <View>{valueProp}</View>}
      </View>
      {/* <Slider
        style={{
          width: '100%',
          height: SizeConfig.height * 4,
        }}
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#BDBDE8"
        maximumTrackTintColor="#D9D9D9"
        thumbTintColor="#6060EF"
      /> */}
    </View>
  );
};

export const EmiTextFiledConatiner: FC<TextFiledProps> = ({
  styles,
  theme,
  value,
  onChangeText,
  title,
  placeholderText,
  editable,
}) => {
  return (
    <View>
      <View style={styles.textfiledRowConatiner}>
        <Text style={styles.subheaderText}>{title}</Text>
        <TextField
          placeholder={placeholderText}
          keyboardType="decimal-pad"
          value={value}
          onChangeText={onChangeText}
          textStyle={styles.headerText}
          conatinerStyle={styles.textFiledContainer}
          maxLength={editable ? 7 : 15}
          editable={editable}
          icon={
            <CurrencyRupeeIcon size={SizeConfig.width * 4} color="#6060ef" />
          }
          prefixIcon={<Text style={styles.prefixIcon}>/-</Text>}
        />
      </View>
    </View>
  );
};

export const ColorCarCardItem: React.FC<ColorCarCardItemProps> = ({
  item,
  selectedId,
  onPress,
  styles,
  theme,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          styles.circle,
          {
            borderWidth:
              selectedId === item.id
                ? SizeConfig.width * 1
                : SizeConfig.width * 0.4,
            borderColor:
              selectedId === item.id ? '#8484DF' : theme.colors.secondaryborder,
          },
        ]}>
        <FastImage
          style={styles.image}
          source={{uri: item.images[0]}}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
};

export const VideoPlayerComponent: FC<VideoPlayer> = ({
  thumbImg,
  videoUrl,
  scrollY,
}) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [loading, setLoading] = useState(false);
  const [shouldDisplayYoutube, setShouldDisplayYoutube] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const handlePress = () => {
    setShouldDisplayYoutube(true);
    setLoading(true);
    setIsMuted(false);
  };

  const startThreshold = SizeConfig.height * 55;
  const endThreshold = SizeConfig.height * 125;

  useEffect(() => {
    if (scrollY >= startThreshold && scrollY <= endThreshold) {
      setShouldDisplayYoutube(true);
      setIsMuted(true);
    } else {
      setShouldDisplayYoutube(false);
    }
  }, [scrollY]);

  console.log(extractVideoIdFromUrl(videoUrl));

  return (
    <View>
      <Pressable onPress={handlePress}>
        <View style={styles.reviewContainer}>
          {shouldDisplayYoutube ? (
            <YoutubePlayer
              videoId={extractVideoIdFromUrl(videoUrl)!}
              contentScale={1}
              play={true}
              webViewStyle={{
                backgroundColor: theme.colors.backgroundColor03,
              }}
              webViewProps={{
                injectedJavaScript: `
                var element = document.getElementsByClassName('container')[0];
                element.style.position = 'unset';
                element.style.paddingBottom = 'unset';
                true;
              `,
              }}
              height={SizeConfig.height * 25}
              width={SizeConfig.width * 90}
              mute={isMuted}
            />
          ) : (
            <ImageBackground
              style={styles.reviewCardsImage}
              source={{uri: thumbImg}}>
              <Icon
                name="play-circle"
                type="FontAwesome5"
                color={'#FFFFFF'}
                size={SizeConfig.height * 7}
              />
            </ImageBackground>
          )}
        </View>
      </Pressable>
    </View>
  );
};
