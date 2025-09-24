import {NavigationProp} from '@react-navigation/native';

export const navigateToScreen = (
  navigation: NavigationProp<any>,
  item: any,
  images?: any,
) => {
  if (item.page_navigation === 'details') {
    navigation.navigate('DetailScreen', {
      id: item.id,
      title: item.title,
      varaiantId: item.itemlist.id,
    });
  } else if (item.page_navigation === 'service details') {
    navigation.navigate('ServiceDetails', {
      id: item.id,
      itemId: item.itemlist.id,
      title: item.title,
      itemList: item.itemlist.id,
    });
  } else if (item.page_navigation === 'varients') {
    navigation.navigate('VaraiantsList', {
      modalName: item.name,
      variantId: item.id,
      modalImage: item.images[0],
    });
  } else {
  }
};

export const promtionScreenNavigate = (
  navigation: NavigationProp<any>,
  item: any,
  imageData: any,
) => {
  if (item.page_navigation === 'Service') {
    navigation.navigate('Service', {id: 4});
  } else if (item.page_navigation === 'Insurance') {
    navigation.navigate('InsuranceRegistation');
  } else if (item.page_navigation === 'Payment Request') {
    navigation.navigate('Payment');
  } else {
  }
};
