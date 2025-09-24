import React, {useState, useEffect} from 'react';
import {
  View,
  Button,
  Modal,
  StyleSheet,
  Platform,
  Share,
  Text,
  TouchableOpacity,
} from 'react-native';
import Pdf from 'react-native-pdf';
import ReactNativeBlobUtil from 'react-native-blob-util';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {SizeConfig} from '../../../../assets/size/size';
import {Icon} from 'react-native-basic-elements';
import LinearGradient from 'react-native-linear-gradient';
import {showSnackbar} from '../../../../globalComponents/GlobalComponents';
import {useTheme} from '../../../../theme/ThemeContext';
import {shimmerColorsLight} from '../../../../globalComponents/shimmerPlaceholder/homePlaceholderLayout';

interface PdfViewerProps {
  uri: string;
  title: string;
  visible: boolean;
  onHide: () => void;
}

const PdfViewer: React.FC<PdfViewerProps> = ({uri, title, visible, onHide}) => {
  const {theme} = useTheme();
  const handleDownload = async () => {
    let dirs = ReactNativeBlobUtil.fs.dirs;
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'pdf',
      path: `${dirs.DocumentDir}/downloaded.pdf`,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        title: title,
        mime: 'application/pdf',
      },
    })
      .fetch('GET', uri)
      .then(res => {
        if (Platform.OS === 'ios') {
          const filePath = res.path();
          let options = {
            type: 'application/pdf',
            url: filePath,
            saveToFiles: true,
          };
          Share.share(options)
            .then(resp => console.log(resp))
            .catch(err => console.log(err));
        } else {}
      })
      .catch(err => {
        showSnackbar('Something went wrong, please try again', theme);
      });
  };

  return (
    <View style={styles.container}>
      <Modal visible={visible} onRequestClose={onHide} animationType="slide">
        <View style={styles.modal}>
          <View style={styles.header}>
            <View style={{width: '80%'}}>
              <Text style={styles.title}>{title}</Text>
            </View>
            <TouchableOpacity onPress={onHide} style={styles.closeButton}>
              <Icon
                name="close"
                size={SizeConfig.width * 6}
                color="#000"
                type="MaterialCommunityIcon"
              />
            </TouchableOpacity>
          </View>

          <Pdf
            trustAllCerts={false}
            enableDoubleTapZoom={true}
            renderActivityIndicator={() => {
              return (
                <View style={{flex: 1}}>
                  <ShimmerPlaceholder
                    style={styles.shimmer}
                    shimmerColors={shimmerColorsLight}
                    LinearGradient={LinearGradient}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {marginTop: SizeConfig.height * 1}]}
                    shimmerColors={shimmerColorsLight}
                    LinearGradient={LinearGradient}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {marginTop: SizeConfig.height * 1}]}
                    shimmerColors={shimmerColorsLight}
                    LinearGradient={LinearGradient}
                  />
                </View>
              );
            }}
            source={{uri}}
            onError={error => {
              showSnackbar('Something went wrong, please try again', theme);
            }}
            style={styles.pdf}
          />
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={handleDownload}>
            <Icon
              name="file-download"
              size={SizeConfig.width * 5}
              color="#fff"
              type="MaterialCommunityIcon"
            />
            <Text style={styles.downloadButtonText}>Download Brochure</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SizeConfig.width * 4,
    borderBottomWidth: SizeConfig.height * 0.1,
    borderBottomColor: '#ddd',
    justifyContent: 'center',
    gap: SizeConfig.width * 4,
    paddingVertical: SizeConfig.height * 2.5,
  },
  closeButton: {
    position: 'absolute',
    right: SizeConfig.width * 5,
  },
  title: {
    fontSize: SizeConfig.fontSize * 3.8,
    fontFamily: 'Outfit-SemiBold',
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  shimmer: {
    width: SizeConfig.width * 100,
    height: SizeConfig.height * 30,
  },
  pdf: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
  },
  downloadButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6060EF',
    padding: SizeConfig.width * 4.5,
    borderRadius: SizeConfig.width * 3.5,
    gap: SizeConfig.width,
    marginHorizontal: SizeConfig.width * 5,
    marginVertical: SizeConfig.height * 1.5,
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: SizeConfig.fontSize * 3.8,
    fontFamily: 'Outfit-Regular',
    fontWeight: '400',
  },
});

export default PdfViewer;
