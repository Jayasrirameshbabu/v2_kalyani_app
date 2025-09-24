import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {StackNavigationProp} from '@react-navigation/stack';
import {Icon, StatusBar} from 'react-native-basic-elements';
import {RootStackParamList} from '../../navigation/RouteTypes';
import {useTheme} from '../../theme/ThemeContext';
import {Theme} from '../../theme/Theme';
import {SizeConfig} from '../../assets/size/size';
import MemberShipComp from './Component/MemberShipComp';
import {AppBarComponent} from '../../globalComponents/GlobalComponents';

type MembershipLevel =
  | 'Silver Member'
  | 'Gold Member'
  | 'Platinum Member'
  | 'Titanium Member';

interface HowWorkPage {
  navigation: StackNavigationProp<RootStackParamList, 'HowItWork'>;
  onPress?: () => void;
  img?: string;
}

type DataType = {
  id: number;
  name: string;
  price?: number;
  img?: any;
  info?: string;
};

const membershipLevels: MembershipLevel[] = [
  'Silver Member',
  'Gold Member',
  'Platinum Member',
  'Titanium Member',
];

const validateMembershipLevel = (name: string): MembershipLevel => {
  if (membershipLevels.includes(name as MembershipLevel)) {
    return name as MembershipLevel;
  }
  throw new Error(`Invalid membership level: ${name}`);
};

const data: DataType[] = [
  {
    id: 1,
    name: 'Membership Pathway',
    img: null,
    info: '',
  },
  {
    id: 2,
    name: 'New Car & Accessories',
    img: require('../../assets/images/profile/Group652.png'),
    info: 'When you book a car through our application,you become eligible  to earn reward points',
  },
  {
    id: 3,
    name: 'Used Car',
    img: require('../../assets/images/profile/UsedCar.png'),
    info: 'When you book a car through our application,you become eligible  to earn reward points',
  },
  {
    id: 4,
    name: 'Service',
    img: require('../../assets/images/profile/ServieImage.png'),
    info: 'For service booking, you will get 2000 as inaugural points and Assurance 1000 points respectively.',
  },
];

const memberData = [
  {
    point: 10,
    point_img: require('../../assets/images/profile/coin.png'),
    member_shipName: 'Silver Member',
    details: 'You will receive a reward equivalent to',
    persentage_point: ' 1 %',
    detailsNext: ' of the amount they have paid.',
    type_img: require('../../assets/images/profile/silver.png'),
    line_image: require('../../assets/images/profile/Rectangl952.png'),
  },
  {
    point: 10000,
    point_img: require('../../assets/images/profile/coin.png'),
    member_shipName: 'Gold Member',
    details: 'Accumulate',
    pointsBold: ' 10000',
    persentage_pointsecnd: ' 2 %',
    detailsNextsecnd:
      ' points in order to qualify.You will receive a reward equivalent to',
    detailsThrird: ' of the amount they have paid.',
    type_img: require('../../assets/images/profile/gold.png'),
    line_image: require('../../assets/images/profile/Rectangl952.png'),
  },
  {
    point: 20000,
    point_img: require('../../assets/images/profile/coin.png'),
    member_shipName: 'Platinum Member',
    details: 'Accumulate',
    pointsBold: ' 20000',
    persentage_pointsecnd: ' 3 %',
    detailsNextsecnd:
      ' points in order to qualify.You will receive a reward equivalent to',
    detailsThrird: ' of the amount they have paid.',
    type_img: require('../../assets/images/profile/silver.png'),
    line_image: require('../../assets/images/profile/Rectangl952.png'),
  },
  {
    point: 50000,
    point_img: require('../../assets/images/profile/coin.png'),
    member_shipName: 'Titanium Member',
    details: 'Accumulate',
    pointsBold: ' 50000',
    persentage_pointsecnd: ' 4 %',
    detailsNextsecnd:
      ' points in order to qualify.You will receive a reward equivalent to',
    detailsThrird: ' of the amount they have paid.',
    type_img: require('../../assets/images/profile/titanium.png'),
  },
];

const HowItWork = ({navigation}: HowWorkPage) => {
  const [check, setCheck] = useState<number | null>(data[0]?.id || null);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  const handleToggle = (id: number) => {
    setCheck(prevState => (prevState === id ? null : id));
  };

  const renderFlatList = () => (
    <FlatList
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.flatListContent}
      data={memberData}
      keyExtractor={item => item.member_shipName}
      renderItem={({item}) => {
        const validatedMembershipName = validateMembershipLevel(
          item.member_shipName,
        );
        return (
          <MemberShipComp
            point={item.point}
            point_img={item.point_img}
            member_shipName={validatedMembershipName}
            details={item.details}
            type_img={item.type_img}
            line_image={item.line_image}
            persentage_point={item.persentage_point}
            detailsNext={item.detailsNext}
            pointsBold={item.pointsBold}
            persentage_pointsecnd={item.persentage_pointsecnd}
            detailsNextsecnd={item.detailsNextsecnd}
            detailsThrird={item.detailsThrird}
          />
        );
      }}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar
        animated
        backgroundColor={theme.colors.background}
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView style={styles.safeArea}>
        <AppBarComponent text="SAVINGS CORNER" />
        <ScrollView showsVerticalScrollIndicator={false}>
          <Image
            source={require('../../assets/images/profile/howtowork.png')}
            style={styles.img_view}
          />
          <Text style={styles.details_text}>
            Kalyani Motors gives you reward points to transact & save for all
            your transactions with us. Earn rewards for every transaction and
            redeem them while you pay for car booking, services, insurance etc
          </Text>
          <Text style={styles.how_work_text}>How it Works ?</Text>

          <View style={styles.contentContainer}>
            {data.map((item, index) => {
              const isFirstItem = index === 0;
              const isLastItem = index === data.length - 1;
              return (
                <View key={item.id} style={styles.card_View}>
                  <TouchableOpacity
                    onPress={() => handleToggle(item.id)}
                    hitSlop={30}>
                    <View style={styles.up_down_view}>
                      <Text style={styles.member_text}>{item.name}</Text>

                      <Icon
                        name={check === item.id ? 'chevron-up' : 'chevron-down'}
                        size={SizeConfig.width * 6.5}
                        color={theme.colors.card}
                        type="MaterialCommunityIcon"
                      />
                    </View>
                  </TouchableOpacity>
                  {item.img && check === item.id && (
                    <View>
                      <Image
                        source={item.img}
                        style={styles.image}
                        resizeMode="contain"
                      />
                      <Text
                        numberOfLines={2}
                        style={[
                          styles.new_car_image_text,
                          {marginBottom: SizeConfig.height * 1},
                        ]}>
                        {item.info}
                      </Text>
                    </View>
                  )}
                  {isFirstItem && check === item.id && renderFlatList()}
                  {!isLastItem && <View style={styles.separator} />}
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HowItWork;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.mainBackground,
    },
    safeArea: {
      flex: 1,
    },
    img_view: {
      height: SizeConfig.width * 34,
      width: SizeConfig.width * 34,
      alignSelf: 'center',
      marginTop: SizeConfig.width * 8.3,
    },
    new_car_image_text: {
      fontFamily: 'Outfit-Regular',
      color: theme.colors.text,
      fontSize: SizeConfig.fontSize * 2.9,
      paddingHorizontal: SizeConfig.width * 2.7,
      paddingTop: SizeConfig.height * 1,
    },
    title_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
    },
    membership_mainView: {
      flexDirection: 'row',
      alignContent: 'center',
      marginHorizontal: SizeConfig.width * 2.7,
      marginTop: SizeConfig.width * 2.7,
    },
    details_text: {
      fontFamily: 'Outfit-Regular',
      fontSize: SizeConfig.fontSize * 3.4,
      color: theme.colors.card,
      marginTop: SizeConfig.width * 5.5,
      paddingHorizontal: SizeConfig.width * 4.1,
    },
    how_work_text: {
      color: theme.dark
        ? theme.colors.textColor01
        : theme.colors.inputIconColor,
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.8,
      alignSelf: 'center',
      marginTop: SizeConfig.width * 2.7,
    },
    card_View: {
      backgroundColor: theme.dark ? theme.colors.mainBackground : '#fff',
      paddingVertical: SizeConfig.height * 1.5,
      borderRadius: SizeConfig.width * 1.3,
      justifyContent: 'center',
    },
    member_text: {
      fontFamily: 'Outfit-Medium',
      fontSize: SizeConfig.fontSize * 3.5,
      color: theme.colors.card,
      alignSelf: 'center',
    },
    up_down_view: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: SizeConfig.height * 0.6,
    },
    contentContainer: {
      marginTop: SizeConfig.width * 4.5,
      paddingHorizontal: SizeConfig.width * 4.1,
    },
    image: {
      height: SizeConfig.height * 30,
      width: '100%',
      marginTop: SizeConfig.height * 0.5,
    },
    flatListContent: {
      paddingTop: SizeConfig.height * 2.8,
    },
    separator: {
      borderWidth: 0.3,
      borderColor: theme.dark ? '#353A50' : '#F2EEEE',
      marginTop: SizeConfig.height * 1.3,
    },
  });
