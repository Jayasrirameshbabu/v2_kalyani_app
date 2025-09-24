import React, {useState, useMemo, useCallback, useEffect} from 'react';
import {
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  View,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {createStyles} from './style';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';
import {Icon} from 'react-native-basic-elements';
import {SizeConfig} from '../../assets/size/size';
import {
  CategoryComponentSearch,
  FrequentlySearched,
  GridCategoryCardComponents,
  renderEmptyComponent,
} from './component/helper';
import {addFrequentlySearchedItem} from './component/frequently_searched';
import LottieView from 'lottie-react-native';
import Voice, {SpeechResultsEvent} from '@react-native-voice/voice';
import {useSearchItemQuery} from '../../redux/slice/searchSlice';
import {ErrorComponent} from '../../globalComponents/errorComponent';
import {SearchItems} from '../../redux/types/searchType';
import {useUser} from '../../hooks/authContext';
import {navigateToScreen} from '../../globalComponents/navigationComponent';

const debounce = (func: (...args: any[]) => void, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

interface SearchScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'SearchScreen'>;
  route: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({navigation, route}) => {
  const {theme} = useTheme();
  const {userId} = useUser();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const categoryList = route.params.category ?? [];
  const images = route.params.images ?? [];

  const {data, isError, isLoading, refetch} = useSearchItemQuery({
    keyword: input,
    profile_id: userId,
    page,
    limit: 10,
  });

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStartHandler;
    Voice.onSpeechEnd = onSpeechEndHandler;
    Voice.onSpeechResults = onSpeechResultsHandler;
    Voice.onSpeechError = onSpeechErrorHandler;
    return () => {
      destroyRecognizer();
    };
  }, []);

  const destroyRecognizer = async () => {
    try {
      await Voice.destroy().then(Voice.removeAllListeners);
    } catch (e) {
      console.error(e);
    }
  };

  const onSpeechStartHandler = () => {
    setIsListening(true);
  };

  const onSpeechEndHandler = () => {
    setIsListening(false);
  };

  const onSpeechResultsHandler = (event: SpeechResultsEvent) => {
    const {value} = event;
    if (value && value.length > 0) {
      const text = value[0];
      setIsListening(false);
      setInput(text);
      handleInputChange(text);
    }
  };

  const onSpeechErrorHandler = (error: any) => {
    console.error(error);
    setError(error.message);
    setIsListening(false);
  };

  const requestMicrophonePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const startVoiceRecognition = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission) {
        setError('Microphone permission not granted');
        return;
      }
    }
    try {
      await Voice.start('en-US');
      setIsListening(true);
    } catch (error) {
      console.error(error);
      setIsListening(false);
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
    } catch (error) {
      console.error('Failed to stop voice recognition: ', error);
    } finally {
      setIsListening(false);
    }
  };

  const handleInputChange = (text: string) => {
    setInput(text);
    setIsTyping(true);
    setIsSearching(true);
    debouncedFilterData(text);
  };

  const filterData = (text: string) => {
    setIsTyping(false);
    addFrequentlySearchedItem(text);
    refetch().finally(() => setIsSearching(false));
  };

  const debouncedFilterData = useCallback(debounce(filterData, 500), []);

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setPage(prevPage => prevPage + 1);
    }
  };

  useEffect(() => {
    if (data?.data && data.data.length > 0) {
      setHasMore(data.data.length === 10);
    }
  }, [data]);

  console.log(data, 'search data');
  console.log(isLoading, 'isloading');

  const renderItem = ({item}: {item: SearchItems}) => {
    if (!item || typeof item !== 'object') {
      console.warn('Invalid item:', item);
      return null;
    }
    return (
      <GridCategoryCardComponents
        item={item}
        onPress={() => {
          navigateToScreen(navigation, item, images);
        }}
      />
    );
  };

  return (
    <View style={{flex: 1}}>
      <StatusBar
        animated
        backgroundColor={theme.colors.mainBackground}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.mainBackground}}>
        <View>
          <AppBarComponent
            text=""
            StyleProp={{
              elevation: 0,
              backgroundColor: theme.colors.mainBackground,
            }}
          />
          <View style={{paddingHorizontal: SizeConfig.width * 4.5}}>
            <View style={styles.searchContainer}>
              <Icon
                name="search-sharp"
                type="Ionicon"
                size={SizeConfig.height * 2.5}
                color={theme.colors.text}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Search for cars, services and more"
                placeholderTextColor={'rgba(153, 153, 153, 0.8)'}
                value={input}
                onChangeText={handleInputChange}
              />
              <TouchableOpacity onPress={startVoiceRecognition}>
                <Icon
                  name="mic"
                  type="Ionicon"
                  size={SizeConfig.height * 2.5}
                  color={theme.colors.text}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.container}>
          <View>
            {input === '' ? (
              <View>
                <FrequentlySearched
                  onItemPress={item => {
                    setInput(item);
                    setIsTyping(true);
                    setIsSearching(true);
                    debouncedFilterData(item);
                  }}
                />
                <View style={{marginVertical: SizeConfig.height * 2}}>
                  <Text
                    style={[
                      styles.inputFiledText,
                      {
                        paddingHorizontal: SizeConfig.width * 7,
                        fontSize: SizeConfig.width * 3.6,
                      },
                    ]}>
                    POPULAR CATEGORIES
                  </Text>
                  <CategoryComponentSearch
                    TypeCategoryList={categoryList}
                    navigation={navigation}
                    images={images}
                    nexaData={route.params.nexaData}
                    arenaData={route.params.arenaData}
                  />
                </View>
              </View>
            ) : (
              <View style={{paddingHorizontal: SizeConfig.width * 4.5}}>
                <Text
                  style={[
                    styles.inputFiledText,
                    {
                      paddingHorizontal: SizeConfig.width * 2.5,
                      paddingBottom: SizeConfig.height,
                      fontSize: SizeConfig.width * 3.6,
                    },
                  ]}>
                  Results for "{input.toUpperCase()}"
                </Text>
                {isSearching ? (
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: SizeConfig.height * 5,
                    }}>
                    <ActivityIndicator size="large" color={theme.colors.text} />
                  </View>
                ) : isError ? (
                  <ErrorComponent />
                ) : (
                  <FlatList
                    data={data?.data ?? []}
                    renderItem={renderItem}
                    keyExtractor={item => item?.id?.toString() ?? ''}
                    ListEmptyComponent={renderEmptyComponent(styles)}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    initialNumToRender={10}
                    ListFooterComponent={
                      isLoading && !isSearching ? (
                        <ActivityIndicator
                          size="large"
                          color={theme.colors.text}
                        />
                      ) : null
                    }
                    showsVerticalScrollIndicator={false}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    maxToRenderPerBatch={10}
                    removeClippedSubviews
                  />
                )}
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isListening}
        onRequestClose={() => {
          setIsListening(false);
          stopListening();
        }}>
        <View style={styles.modalContainer}>
          <LottieView
            source={require('../../assets/images/lottie_files/recorder.json')}
            autoPlay
            loop
            style={styles.voiceReorder}
          />
          <Text style={styles.listeningText}>Listening...</Text>
        </View>
      </Modal>
    </View>
  );
};

export default SearchScreen;
