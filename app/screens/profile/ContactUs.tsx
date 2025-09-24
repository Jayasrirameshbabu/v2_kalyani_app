import {
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useRef} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {SizeConfig} from '../../assets/size/size';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {Card, Icon} from 'react-native-basic-elements';
import RBSheet from 'react-native-raw-bottom-sheet';
import {AppBarComponent, Button} from '../../globalComponents/GlobalComponents';
import {GlobalStyles} from '../../styles/GlobalStyles';

type ContactPage = NativeStackScreenProps<RootStackParamList, 'ContactUs'>;

type RBSheetRef = {
  open: () => void;
  close: () => void;
};

const data = [
  {
    text: `Bangalore (Main Branch) Mysore Road Junction 24/1 & 25/1, Nayandanahalli Near Nayandanahalli Signal, Bengaluru, Karnataka 560039`,
  },
  {
    text: `Hyderabad (Main Branch) P.No 2, Raghavendra Nagar, near Vyjayanthi Theatre, Nacharam, Hyderabad, Telangana 500076`,
  },
  {
    text: `Mysore (Main Branch) 922, New Kantharaj Urs Road, Lakshmipuram, Mysore, Karnataka - 570004`,
  },
];

const place = [
  {
    place_name: 'Bangalore',
    number: '9590990011',
  },
  {
    place_name: 'Hyderabad',
    number: '9014600700',
  },
  {
    place_name: 'Mysore',
    number: '9590960011',
  },
];
const ContactUs = ({navigation}: ContactPage) => {
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const refRBSheet = useRef<RBSheetRef>(null);
  const handleOpen = () => {
    if (refRBSheet.current) {
      refRBSheet.current.open();
    }
  };

  const makePhoneCall = (phoneNumber: string): void => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(err => console.error('An error occurred', err));
  };

  const sendMail = (email: string): void => {
    const url = `mailto:${email}`;
    Linking.openURL(url).catch(err => console.error('An error occurred', err));
  };

  return (
    <View style={GlobalStyles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <AppBarComponent
        text="Contact Us"
        StyleProp={{
          borderBottomColor: '#f2f2f2',
          borderBottomWidth: theme.dark ? 0 : 1,
          elevation: 2,
        }}
      />
      <SafeAreaView
        style={{flex: 1, backgroundColor: theme.colors.mainBackground}}>
        <ScrollView>
          <View style={{marginHorizontal: SizeConfig.width * 5}}>
            <View style={styles.main_image_view}>
              <Image
                source={require('../../assets/images/profile/Rectangl34625294.png')}
                style={styles.image_view}
              />
              <Text style={styles.Reach_out_text}>
                Reach out to us for support or enquiries
              </Text>
            </View>
            <Text style={styles.our_office_text}>Our Offices</Text>

            <Card style={styles.card_view}>
              {data.map((item, index) => {
                const isLastItem = index === data.length - 1;
                return (
                  <View key={index} style={styles.item_container}>
                    <View style={styles.item_row}>
                      <Icon
                        type="MaterialIcon"
                        name="location-on"
                        size={SizeConfig.width * 6}
                        color={'#8484DF'}
                      />
                      <View style={{flex: 1}}>
                        <Text style={styles.location_text}>{item.text}</Text>
                      </View>
                    </View>
                    {!isLastItem && <View style={styles.divider} />}
                  </View>
                );
              })}
            </Card>

            <View>
              <RBSheet
                ref={refRBSheet}
                useNativeDriver={false}
                height={SizeConfig.height * 60}
                closeOnPressMask={true}
                closeOnPressBack={true}
                customStyles={{
                  wrapper: {
                    backgroundColor: theme.dark
                      ? 'rgba(0, 0, 0, 0.8)'
                      : 'rgba(42, 42, 42, 0.5)',
                  },
                  container: {
                    borderTopLeftRadius: SizeConfig.width * 7,
                    borderTopRightRadius: SizeConfig.width * 7,
                    backgroundColor: theme.dark ? '#1E2839' : '#fff',
                  },
                  draggableIcon: {
                    backgroundColor: 'transparent',
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    padding: SizeConfig.height * 1.3,
                  },
                }}
                customModalProps={{
                  statusBarTranslucent: true,
                }}
                customAvoidingViewProps={{
                  enabled: false,
                }}>
                <Pressable
                  onPress={() => refRBSheet.current?.close()}
                  style={styles.draggableContainer}>
                  <View style={styles.draggableIcon} />
                </Pressable>
                <Text style={styles.modal_text_support}>Support</Text>
                <Text style={styles.our_support}>
                  Our support team will assist you on your queries.
                </Text>

                <View style={{marginTop: 20}}>
                  {place.map((item, index) => {
                    return (
                      <Card key={index} style={styles.modal_cardView}>
                        <Pressable onPress={() => makePhoneCall(item.number)}>
                          <View style={styles.flexDirect_row}>
                            <View style={styles.text_view}>
                              <Icon
                                type="MaterialIcon"
                                name="apartment"
                                size={SizeConfig.width * 6.5}
                                color={'#8484DF'}
                              />
                              <View
                                style={{paddingLeft: SizeConfig.width * 4.1}}>
                                <Text style={styles.place_name}>
                                  {item.place_name}
                                </Text>
                                <Text style={styles.number_text}>
                                  {item.number}
                                </Text>
                              </View>
                            </View>

                            <Icon
                              type="FontAwesome"
                              name="phone"
                              size={SizeConfig.width * 5.5}
                              color={theme.dark ? '#8484DF' : '#000'}
                            />
                          </View>
                        </Pressable>
                      </Card>
                    );
                  })}
                </View>
                <Text
                  style={{
                    ...styles.our_support,
                    marginTop: SizeConfig.height * 2,
                    textAlign: 'left',
                    paddingHorizontal: SizeConfig.width * 7.2,
                  }}>
                  For technical support or query related to our app
                </Text>

                <View style={styles.mail_box_View}>
                  <Text style={styles.our_support}>
                    Contact us through mail :
                  </Text>

                  <Button
                    text="Mail Us"
                    onPress={() => sendMail('devopskalyani21@gmail.com')}
                    style={styles.mail_view}
                    icon={
                      <Icon
                        type="Ionicon"
                        name="mail"
                        size={SizeConfig.width * 4.4}
                        color={'#fff'}
                      />
                    }
                    textStyle={styles.mail_us_text}
                  />
                </View>
              </RBSheet>
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            alignItems: 'center',
            paddingBottom: SizeConfig.height * 2,
          }}>
          <Button
            text="Contact Us"
            onPress={handleOpen}
            style={styles.button}
            textStyle={styles.buttonText}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ContactUs;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    main_image_view: {
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: SizeConfig.height * 2,
    },
    modal_view: {
      backgroundColor: theme.dark ? '#1E2839' : '#fff',
    },
    button_elevation_view: {
      elevation: SizeConfig.width * 2.7,
      height: SizeConfig.height * 1.3,
      bottom: SizeConfig.height * 3.4,
      width: '46%',
      alignSelf: 'center',
      borderRadius: SizeConfig.width * 3.8,
    },
    image_view: {
      height: SizeConfig.height * 19,
      width: SizeConfig.width * 42,
      marginTop: SizeConfig.height * 2.5,
    },
    Reach_out_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.8,
      color: theme.colors.textFiledPalceHolder,
      fontWeight: '400',
    },
    our_office_text: {
      fontFamily: 'Outfit-Regular',
      fontWeight: '400',
      fontSize: SizeConfig.fontSize * 4.2,
      color: theme.colors.text,
      marginTop: SizeConfig.height * 4,
      marginHorizontal: SizeConfig.width * 1,
    },
    card_view: {
      backgroundColor: theme.colors.card_color,
      marginTop: SizeConfig.height * 2,
      elevation: 0,
      borderRadius: SizeConfig.width * 3.2,
    },
    location_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      color: theme.colors.text,
      fontWeight: '400',
    },
    item_container: {
      marginBottom: SizeConfig.height * 1.4,
    },
    item_row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: SizeConfig.width * 4,
    },
    divider: {
      borderWidth: 0.5,
      borderColor: theme.dark ? '#353A50' : '#E3E3E3',
      marginTop: SizeConfig.height * 1.3,
      marginHorizontal: SizeConfig.width * 3,
    },
    modal_text_support: {
      fontSize: SizeConfig.fontSize * 5,
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
      color: theme.colors.text,
      alignSelf: 'center',
      marginTop: SizeConfig.height * 1.3,
    },
    draggableContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    draggableIcon: {
      width: SizeConfig.width * 11.5,
      height: SizeConfig.height * 0.55,
      backgroundColor: '#ccc',
      borderRadius: SizeConfig.width * 0.6,
      marginTop: SizeConfig.height * 1,
    },
    our_support: {
      fontSize: SizeConfig.fontSize * 3.5,
      fontFamily: 'Outfit-Regular',
      color: '#8A8A8A',
      marginTop: SizeConfig.height * 2,
      textAlign: 'center',
    },
    modal_cardView: {
      backgroundColor: theme.dark ? '#353A50' : '#F0F4F9',
      marginTop: SizeConfig.height * 1.2,
      marginHorizontal: SizeConfig.width * 5,
      elevation: 0,
      justifyContent: 'center',
      borderRadius: SizeConfig.width * 4,
    },
    flexDirect_row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: SizeConfig.width * 2.5,
    },
    text_view: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    place_name: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.6,
      color: theme.colors.text,
      fontWeight: '500',
    },
    number_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      color: theme.dark ? '#D9D9D9' : '#919191',
    },

    mail_box_View: {
      flexDirection: 'row',
      marginTop: SizeConfig.height * 2,
      marginHorizontal: SizeConfig.width * 7.2,
      justifyContent: 'space-between',
    },

    mail_view: {
      paddingHorizontal: SizeConfig.width * 4,
      paddingVertical: SizeConfig.height * 1.5,
      borderRadius: SizeConfig.width * 2.5,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.5,
      shadowRadius: 3.84,
      elevation: 5,
    },
    mail_us_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.width * 3.6,
      color: '#fff',
      paddingLeft: SizeConfig.width * 2,
    },
    buttonText: {
      fontSize: SizeConfig.fontSize * 4,
      color: '#FFFFFF',
      fontFamily: 'Outfit-Medium',
      fontWeight: '500',
    },
    button: {
      backgroundColor: '#6060EF',
      justifyContent: 'center',
      height: SizeConfig.height * 7.5,
      width: SizeConfig.width * 49.5,
      alignItems: 'center',
      borderRadius: SizeConfig.width * 4,
      // marginTop: SizeConfig.width * 5,
      paddingVertical: SizeConfig.height * 1,
      elevation: SizeConfig.width * 1.3,
    },
  });
