import React, {useRef, useState, useEffect} from 'react';
import Modal from 'react-native-modal';
import {
  View,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import {SizeConfig} from '../../../assets/size/size';
import {useTheme} from '../../../theme/ThemeContext';
import {Theme} from '@react-navigation/native';
import ImageViewer from 'react-native-image-zoom-viewer';
import FastImage from 'react-native-fast-image';

interface Props {
  isVisible: boolean;
  onHide: () => void;
  data: any[];
  indexNumber: number;
}

const ImageModal: React.FC<Props> = ({
  isVisible,
  onHide,
  data,
  indexNumber,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(indexNumber);
  const flatListRef = useRef<FlatList>(null);
  const {theme} = useTheme();

  const styles = createStyles(theme);
  useEffect(() => {
    setCurrentImageIndex(indexNumber);
    if (indexNumber && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index: indexNumber,
        animated: true,
      });
    }
  }, [indexNumber]);

  const onTouchThumbnail = (index: number) => {
    setCurrentImageIndex(index);
    flatListRef.current?.scrollToIndex({index, animated: true});
  };

  const handleChangeImage = (index: number) => {
    if (index) {
      setCurrentImageIndex(index);
      flatListRef.current?.scrollToIndex({index, animated: true});
    }
  };

  const getItemLayout = (_: any, index: number) => ({
    length: SizeConfig.width * 20,
    offset: SizeConfig.width * 20 * index,
    index,
  });

  return (
    <Modal
      isVisible={isVisible}
      style={styles.modal}
      onBackButtonPress={onHide}
      onBackdropPress={onHide}
      backdropOpacity={theme.dark ? 0.3 : 0.1}
      animationIn="fadeIn"
      animationOut="fadeOut">
      <View style={styles.container}>
        <View
          style={{
            // justifyContent: 'center',
            // alignItems: 'center',
            width: SizeConfig.width * 100,
            height: SizeConfig.width * 90,
          }}>
          <ImageViewer
            imageUrls={data.map(url => ({url}))}
            index={currentImageIndex}
            onChange={index => handleChangeImage(index!)}
            // enableSwipeDown
            // onSwipeDown={onHide}
            renderIndicator={() => <></>}
            maxOverflow={300}
            enableImageZoom={true}
            backgroundColor={theme.colors.background}
            useNativeDriver={true}
          />
        </View>

        {/* <View style={styles.fullImageContainer}>
          <FastImage
            source={{uri: data[currentImageIndex]}}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </View> */}
        <FlatList
          ref={flatListRef}
          horizontal
          data={data}
          initialScrollIndex={indexNumber}
          renderItem={({item, index}) => (
            <TouchableOpacity
              onPress={() => onTouchThumbnail(index)}
              style={[
                styles.thumbnail,
                index === currentImageIndex && styles.selectedThumbnail,
              ]}>
              <FastImage
                source={{uri: item}}
                style={[styles.thumbnailImage]}
                resizeMode={FastImage.resizeMode.cover}
              />
            </TouchableOpacity>
          )}
          keyExtractor={(_, index) => index.toString()}
          getItemLayout={getItemLayout}
          contentContainerStyle={styles.thumbnailContainer}
        />
      </View>
    </Modal>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    modal: {
      marginBottom: SizeConfig.height * 22,
      marginHorizontal: SizeConfig.height * 2,
      borderRadius: SizeConfig.width * 5,
      marginTop: SizeConfig.height * 10,
      overflow: 'hidden',
    },
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    thumbnailContainer: {
      position: 'absolute',
      bottom: SizeConfig.height * 5,
    },

    thumbnail: {
      width: SizeConfig.width * 20,
      height: SizeConfig.width * 20,
      marginHorizontal: SizeConfig.width,
      borderWidth: 2,
      borderColor: 'transparent',
      borderRadius: SizeConfig.width * 2,
      overflow: 'hidden',
    },
    thumbnailImage: {
      width: '100%',
      height: '100%',

      overflow: 'hidden',
      borderColor: 'transparent',
      borderRadius: SizeConfig.width * 2,
    },
    selectedThumbnail: {
      borderColor: theme.colors.text,
    },
    fullImageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: SizeConfig.width * 100,
      height: SizeConfig.width * 90,

      position: 'relative',
    },
    fullImage: {
      width: '100%',
      height: '100%',

      objectFit: 'contain',
    },
    closeButton: {
      position: 'absolute',
      top: SizeConfig.height * 2,
      left: SizeConfig.width * 5,
      zIndex: 1,
    },
    closeIcon: {
      width: SizeConfig.width * 6,
      height: SizeConfig.height * 4,
      resizeMode: 'contain',
    },
  });

export default ImageModal;
