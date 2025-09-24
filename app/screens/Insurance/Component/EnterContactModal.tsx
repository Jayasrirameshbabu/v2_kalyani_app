// import React, { useRef, useEffect, useState } from 'react';
// import { DimensionValue, Keyboard, Pressable, ScrollView, Text, View } from 'react-native';
// import RBSheet from 'react-native-raw-bottom-sheet';
// import { useTheme } from '../../../theme/ThemeContext';
// import { SizeConfig } from '../../../assets/size/size';
// import { createStyles } from '../Style';
// import TextField from '../../../globalComponents/TextField';
// import { IdCardIcon, PersonIcon, PhoneIcon } from '../../../constants/icons';
// import { CustomCheckBox } from '../../buy&Sell/sell/component/helper';
// import { CheckBox } from 'react-native-basic-elements';
// import { Button, showSnackbar } from '../../../globalComponents/GlobalComponents';
// import { useCreateInsuranceMutation, useGetRegnoQuery } from '../../../redux/slice/InsuranceSlice';
// import { StackNavigationProp } from '@react-navigation/stack';
// import { RootStackParamList } from '../../../navigation/RouteTypes';
// import { useNavigation } from '@react-navigation/native';

// type NavigationProp = StackNavigationProp<RootStackParamList, 'EnterContactModal'>;

// type RBSheetRef = {
//   open: () => void;
//   close: () => void;
// };

// interface Props {
//   isVisible?: boolean;
//   onClose?: () => void;
//   children?: React.ReactNode;
//   heightPercentage?: DimensionValue;
//   onPress?: () => void;
//   visible?: boolean;
//   insurance?: string;
//   onSelect?: (selectedAddress: string) => void;
//   modal: string;
//   variant: string;
//   fuelType: string;
//   redgNo: string;
//   year: string;
//   month: string;
//   selectedOption: string;
//   date: string;
//   rto_name: string
//   // formattedData:string
// }
// const EnterContactModal = ({
//   onClose,
//   heightPercentage,
//   insurance,
//   visible,
//   modal,
//   variant,
//   fuelType,
//   redgNo,
//   year,
//   month,
//   selectedOption,
//   date,
//   rto_name
//   // formattedData
// }: Props) => {
//   const { theme } = useTheme();
//   const refRBSheet = useRef<RBSheetRef>(null);
//   const styles = createStyles(theme);
//   const [Name, setName] = useState('');
//   const [Number, setNumber] = useState('');
//   const [EmployName, setEmployName] = useState('');
//   const [EmployID, setEmployID] = useState('');
//   const [check, setCheck] = useState(false);
//   const [createInsurance, { data, error, isLoading }] = useCreateInsuranceMutation();
//   const navigation = useNavigation<NavigationProp>();
//   const [isKeyboardVisible, setKeyboardVisible] = useState(false);

//   useEffect(() => {
//     const keyboardDidShowListener = Keyboard.addListener(
//       'keyboardDidShow',
//       () => setKeyboardVisible(true),
//     );
//     const keyboardDidHideListener = Keyboard.addListener(
//       'keyboardDidHide',
//       () => setKeyboardVisible(false),
//     );

//     return () => {
//       keyboardDidHideListener.remove();
//       keyboardDidShowListener.remove();
//     };
//   }, []);

//   useEffect(() => {
//     if (refRBSheet.current) {
//       if (visible) {
//         refRBSheet.current.open();
//       } else {
//         refRBSheet.current.close();
//       }
//     }
//   }, [visible]);

//   const handleCreateInsurance = async (): Promise<void> => {
//     if (!Name || !Number) {
//       showSnackbar('Name and Mobile are mandatory fields. Please fill them in.', theme);
//       return;
//     }
//     try {
//       const result = await createInsurance({
//         fuel: fuelType,
//         last_claim_status: selectedOption,
//         mobile: Number,
//         model: modal,
//         name: Name,
//         policy_expire_date: date,
//         reg_date: `${month} ${year}`,
//         registered_city: rto_name,
//         registered_number: redgNo,
//         source: "Insurance",
//         variant: variant
//       });
//       if (result) {
//         navigation.navigate('Home');
//       }
//     } catch (err: any) {
//       showSnackbar('Failed to create insurance. Please try again later.', theme);
//     }
//   };

//   return (
//     <RBSheet
//       ref={refRBSheet}
//       onClose={onClose}
//       closeOnPressMask={true}
//       useNativeDriver={false}
//       draggable={true}
//       dragOnContent={false}
//       customAvoidingViewProps={{ enabled: false }}
//       customModalProps={{
//         statusBarTranslucent: true,
//       }}
//       customStyles={{
//         container: {
//           height: `${isKeyboardVisible ? '90%' : check ? '72%' : '50%'}`,
//           width: '100%',
//           backgroundColor: theme.colors.seconadaryBackground,
//           borderTopLeftRadius: SizeConfig.width * 7,
//           borderTopRightRadius: SizeConfig.width * 7,
//           alignItems: 'center',
//           paddingHorizontal: SizeConfig.width * 4.5,
//         },
//         draggableIcon: styles.closeImage,
//       }}
//       closeOnPressBack
//     >
//       <ScrollView showsVerticalScrollIndicator={false}>
//         <Text style={styles.modaltitletext}> Enter contact Details</Text>
//         <View style={{ marginVertical: SizeConfig.height * 2 }}>
//           <TextField
//             icon={
//               <PersonIcon
//                 size={SizeConfig.height * 2.5}
//                 color={theme.dark ? '#FFFFFF' : '#6060EF'}
//               />
//             }
//             placeholder="Name"
//             keyboardType="default"
//             onChangeText={(t) => setName(t)}
//             value={Name}
//             conatinerStyle={styles.modalContainerStyle}
//           />
//           <TextField
//             icon={
//               <PhoneIcon
//                 size={SizeConfig.height * 2.5}
//                 color={theme.dark ? '#FFFFFF' : '#6060EF'}
//               />
//             }
//             placeholder="Phone Number"
//             keyboardType="number-pad"
//             maxLength={10}
//             onChangeText={(t) => setNumber(t)}
//             value={Number}
//             conatinerStyle={styles.modalContainerStyle}
//           />
//           <View style={{ paddingLeft: SizeConfig.width * 2.5, flexDirection: 'row', alignItems: 'center', top: -10 }}>
//             <CheckBox
//               checked={check}
//               onChange={() => setCheck(!check)}
//               size={18}
//             />
//             <Text style={styles.checkBoxText}> Have You Been Referred By Our Employee ?</Text>
//           </View>
//           {check && (
//             <View>
//               <Text style={styles.ReferText}>Referred By</Text>
//               <TextField
//                 icon={
//                   <PersonIcon
//                     size={SizeConfig.height * 2.5}
//                     color={theme.dark ? '#FFFFFF' : '#6060EF'}
//                   />
//                 }
//                 placeholder="Employee Name"
//                 keyboardType="default"
//                 onChangeText={(t) => setEmployName(t)}
//                 value={EmployName}
//                 conatinerStyle={styles.modalContainerStyle}
//               />
//               <TextField
//                 icon={
//                   <IdCardIcon
//                     size={SizeConfig.height * 1.8}
//                     color={theme.dark ? '#FFFFFF' : '#6060EF'}
//                   />
//                 }
//                 placeholder="Employee ID"
//                 keyboardType="default"
//                 onChangeText={(t) => setEmployID(t)}
//                 value={EmployID}
//                 conatinerStyle={styles.modalContainerStyle}
//               />
//             </View>
//           )}
//         </View>
//         <View style={{ alignItems: 'center' }}>
//           <Button
//             text="Submit"
//             onPress={handleCreateInsurance}
//             style={styles.button}
//             textStyle={styles.buttonText}
//             loading={isLoading}
//           />
//         </View>
//       </ScrollView>
//     </RBSheet>
//   );
// };

// export default EnterContactModal;
