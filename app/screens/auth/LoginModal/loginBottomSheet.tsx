import React, {FC, useEffect, useState} from 'react';
import {View} from 'react-native';
import PhoneNumberEnterModal from './phoneNumberModal';
import OtpEnterModal from './otpEnterModal';
import PasswordEnterModal from './passwordEnter';
import CreatePasswordModal from './createPasswordModal';
import ForgetPasswordEnterModal from './forgetPasswordModal';

export type ActiveModalType =
  | 'phoneNumber'
  | 'otpEntry'
  | 'enterPassword'
  | 'forgetPassword'
  | 'setPassword'
  | null;

interface Props {
  onHide: () => void;
  onLoginSuccess: (userId: string) => void;
}

const LoginBottomSheetModal: FC<Props> = ({onHide, onLoginSuccess}) => {
  const [activeModal, setActiveModal] = useState('phoneNumber');
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <View>
      {activeModal === 'phoneNumber' && (
        <PhoneNumberEnterModal
          isVisible={activeModal === 'phoneNumber'}
          setActiveModal={setActiveModal}
          setPhoneNumber={setPhoneNumber}
          onHide={onHide}
        />
      )}
      {activeModal === 'otpEntry' && (
        <OtpEnterModal
          isVisible={activeModal === 'otpEntry'}
          setActiveModal={setActiveModal}
          number={phoneNumber}
          onHide={onHide}
        />
      )}
      {activeModal === 'enterPassword' && (
        <PasswordEnterModal
          isVisible={activeModal === 'enterPassword'}
          onLoginSuccess={onLoginSuccess}
          number={phoneNumber}
          onHide={onHide}
          setActiveModal={setActiveModal}
        />
      )}
      {activeModal === 'setPassword' && (
        <CreatePasswordModal
          isVisible={activeModal === 'setPassword'}
          number={phoneNumber}
          onHide={onHide}
          setActiveModal={setActiveModal}
          onLoginSuccess={onLoginSuccess}
        />
      )}
      {activeModal === 'forgetPassword' && (
        <ForgetPasswordEnterModal
          isVisible={activeModal === 'forgetPassword'}
          setActiveModal={setActiveModal}
          number={phoneNumber}
          onHide={onHide}
          onLoginSuccess={onLoginSuccess}
        />
      )}
    </View>
  );
};

export default LoginBottomSheetModal;
