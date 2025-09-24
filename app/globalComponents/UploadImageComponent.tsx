import {
  StyleSheet,
  Text,
  View,
  Alert,
  Image,
  Pressable,
  PermissionsAndroid,
} from 'react-native';
import React, {useState} from 'react';

import {useTheme} from '../theme/ThemeContext';
import {Button} from './GlobalComponents';
import {CaptureIcon, DeleteIcon, UploadIcon} from '../constants/icons';
import {
  CameraOptions,
  ImageLibraryOptions,
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import {Theme} from '../theme/Theme';
import {SizeConfig} from '../assets/size/size';

interface Props {
  title: string;
  titleStyles: object;
  base64ImageUrl?: React.Dispatch<React.SetStateAction<string | null>>;
}

const UploadImageComponent = ({
  title,
  titleStyles,
  base64ImageUrl = () => {},
}: Props) => {
  const [image, setImage] = useState<string | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const openPicker = async (): Promise<void> => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      includeBase64: true,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    launchImageLibrary(options, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('Image picker error: ', response.errorCode);
      } else if (response.assets && response.assets.length > 0) {
        const imageUri = response.assets[0].uri;
        const base64 = response.assets[0].base64;
        console.log(response.assets[0]);
        setImage(imageUri ?? null);
        base64ImageUrl(base64 ?? null);
      }
    });
  };

  const openCamera = async (): Promise<void> => {
    const options: CameraOptions = {
      mediaType: 'photo',
      includeBase64: true,
      maxHeight: 1000,
      maxWidth: 1000,
    };

    try {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );

      if (result === PermissionsAndroid.RESULTS.GRANTED) {
        launchCamera(options, (response: ImagePickerResponse) => {
          if (response.didCancel) {
            console.log('User cancelled image picker');
            Alert.alert('Cancelled', 'Camera was cancelled');
          } else if (response.errorCode) {
            console.log('Image picker error: ', response.errorCode);
            Alert.alert('Error', 'An error occurred while opening the camera');
          } else if (response.assets && response.assets.length > 0) {
            const imageUri = response.assets[0].uri;
            const base64 = response.assets[0].base64;
            console.log(response.assets[0]);
            setImage(imageUri ?? null);
            base64ImageUrl(base64 ?? null);
          }
        });
      } else {
        console.log('Camera permission denied');
      }
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      Alert.alert(
        'Error',
        'An error occurred while requesting camera permission',
      );
    }
  };

  const clearImage = () => {
    setImage(null);
    base64ImageUrl(null);
  };

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          alignContent: 'center',
          paddingHorizontal: SizeConfig.width,
        }}>
        <Text style={titleStyles}>{title}</Text>
        {image || base64Image ? (
          <Pressable hitSlop={20}>
            <DeleteIcon
              size={SizeConfig.width * 5}
              color="red"
              onPress={clearImage}
              style={styles.deleteIcon}
            />
          </Pressable>
        ) : null}
      </View>
      {image || base64Image ? (
        <View style={styles.panImageContainer}>
          <Image
            style={styles.panImage}
            source={{uri: image ?? `data:image/jpeg;base64,${base64Image}`}}
          />
        </View>
      ) : (
        <View style={styles.uploadImageContainer}>
          <Button
            text="Upload"
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={openPicker}
            icon={<UploadIcon color={theme.colors.inputIconColor} />}
          />
          <Button
            text="Capture"
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={openCamera}
            icon={<CaptureIcon color={theme.colors.inputIconColor} />}
          />
        </View>
      )}
    </View>
  );
};

export default UploadImageComponent;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    uploadImageContainer: {
      height: SizeConfig.height * 16,
      marginHorizontal: SizeConfig.width * 1,
      marginTop: SizeConfig.width * 2.7,
      borderRadius: SizeConfig.width * 4.4,
      elevation: 0,
      borderWidth: SizeConfig.width * 0.25,
      borderStyle: 'dotted',
      borderColor: theme.dark ? '#51556C' : '#DBDBDB',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      flexDirection: 'row',
      backgroundColor: theme.colors.mainBackground,
      marginBottom: SizeConfig.height * 1.3,
    },
    upload_main_card: {
      height: SizeConfig.height * 16.5,
      marginHorizontal: SizeConfig.width * 4.1,
      marginTop: SizeConfig.width * 2.7,
      borderRadius: SizeConfig.width * 4.4,
      elevation: 0,
      borderWidth: SizeConfig.width * 0.48,
      resizeMode: 'contain',
      borderStyle: 'dashed',
      borderColor: theme.dark ? '#51556C' : '#DBDBDB',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      flexDirection: 'row',
      backgroundColor: theme.colors.mainBackground,
    },
    button: {
      height: SizeConfig.height * 6.5,
      width: SizeConfig.width * 32,
      borderRadius: SizeConfig.width * 3.5,
      borderWidth: SizeConfig.width * 0.3,
      borderColor: theme.dark ? '#313180' : '#6060EF',
      backgroundColor: theme.dark ? '#313180' : '#FFFFFF',
      alignItems: 'center',
      paddingVertical: SizeConfig.height * 1,
      flexDirection: 'row',
      justifyContent: 'center',
      elevation: 0,
      gap: SizeConfig.width * 2,
    },
    buttonText: {
      fontSize: SizeConfig.width * 3.5,
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      color: theme.colors.text,
    },
    button1: {
      justifyContent: 'center',
      backgroundColor: '#E1E1FF',
      borderRadius: SizeConfig.width * 3.5,
      height: SizeConfig.height * 7,
      width: SizeConfig.width * 50,
      elevation: 3,
      alignSelf: 'center',
    },
    btnText1: {
      color: '#1E2839',
      fontSize: SizeConfig.fontSize * 4,
      fontFamily: 'Outfit-SemiBold',
    },
    panImageContainer: {
      backgroundColor: theme.colors.background,
      borderRadius: SizeConfig.width * 3,
      borderColor: theme.dark ? '' : '#DBDBDB',
      height: SizeConfig.height * 20,
      marginTop: SizeConfig.height * 2,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    panImage: {
      width: '100%',
      height: SizeConfig.height * 20,
      resizeMode: 'stretch',
      borderRadius: SizeConfig.width * 3,
    },
    deleteIcon: {
      // position: 'absolute',
      // top: 10,
      // right: 10,
      // zIndex: 1,
    },
  });
