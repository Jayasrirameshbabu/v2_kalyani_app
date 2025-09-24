import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import {retrieveUserDetails, storeUserDetails} from '../utils/Utils';

interface UserContextProps {
  userId: string;
  userName: string;
  userNumber: string;
  setUserDetails: (id: string, name: string, number: string) => void;
}

const UserContext = createContext<UserContextProps | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({children}) => {
  const [userId, setUserId] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [userNumber, setUserNumber] = useState<string>('');

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userDetails = await retrieveUserDetails();
      if (userDetails) {
        setUserId(userDetails.id);
        setUserName(userDetails.name);
        setUserNumber(userDetails.number);
      }
    };

    fetchUserDetails();
  }, []);

  const setUserDetails = (id: string, name: string, number: string) => {
    setUserId(id);
    setUserName(name);
    setUserNumber(number);
    storeUserDetails({
      id: id || '',
      name: name || '',
      number: number || '',
    });
  };

  return (
    <UserContext.Provider
      value={{userId, userName, userNumber, setUserDetails}}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextProps => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
