import AsyncStorage from '@react-native-async-storage/async-storage';

const FREQUENTLY_SEARCHED_KEY = 'frequently_searched';

export const getFrequentlySearchedItems = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(FREQUENTLY_SEARCHED_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const addFrequentlySearchedItem = async (item: string) => {
  if (item.trim() === '') return;
  try {
    const currentItems = await getFrequentlySearchedItems();
    if (!currentItems.includes(item)) {
      const updatedItems = [item, ...currentItems].slice(0, 7);
      await AsyncStorage.setItem(
        FREQUENTLY_SEARCHED_KEY,
        JSON.stringify(updatedItems),
      );
    }
  } catch (e) {
    console.error(e);
  }
};
