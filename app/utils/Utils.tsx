import * as Keychain from 'react-native-keychain';

export const storeUserDetails = async (userDetails: {
  number: string;
  name: string;
  id: string;
}) => {
  try {
    const userDetailsString = JSON.stringify(userDetails);
    console.log(userDetailsString, 'local store');

    await Keychain.setGenericPassword('user', userDetailsString, {
      service: 'userDetails',
    });
    console.log('User details stored successfully');
  } catch (error) {
    console.log('Could not store user details!', error);
  }
};

export const retrieveUserDetails = async () => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: 'userDetails',
    });
    return credentials ? JSON.parse(credentials.password) : null;
  } catch (error) {
    console.log('Could not retrieve user details!', error);
    return null;
  }
};

export const removeUserDetails = async () => {
  try {
    await Keychain.resetGenericPassword({service: 'userDetails'});
    console.log('User details removed successfully');
  } catch (error) {
    console.log('Could not remove user details!', error);
  }
};

// export const storeUserId = async (userId: string) => {
//   try {
//     await Keychain.setGenericPassword('userId', userId, {service: 'userId'});
//     console.log('User ID stored successfully');
//   } catch (error) {
//     console.log('Could not store user ID!', error);
//   }
// };

// export const retrieveUserId = async () => {
//   try {
//     const credentials = await Keychain.getGenericPassword({service: 'userId'});
//     return credentials ? credentials.password : null;
//   } catch (error) {
//     console.log('Could not retrieve user ID!', error);
//     return null;
//   }
// };

// export const removeUserId = async () => {
//   try {
//     await Keychain.resetGenericPassword({service: 'userId'});
//     console.log('User ID removed successfully');
//   } catch (error) {
//     console.log('Could not remove user ID!', error);
//   }
// };
