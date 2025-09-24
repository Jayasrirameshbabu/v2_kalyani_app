import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {SizeConfig} from '../../../../assets/size/size';
import {selectSlotList} from '../../component/data';
import {
  Button,
  CustomCheckBox,
  showSnackbar,
} from '../../../../globalComponents/GlobalComponents';
import {useTheme} from '../../../../theme/ThemeContext';
import {createStyles} from '../../style';
import {SelectDatePicker} from './date_picker';

export interface ConfromSlotDetails {
  selectedOption: string;
  selectedDate: string;
  selectedSlotTime: string;
  selectedSlot: number;
}

interface Props {
  onSlotDetails: (details: ConfromSlotDetails) => void;
  slotDetails: ConfromSlotDetails | null;
  handleBack: () => void;
}

const ConformationComponent: React.FC<Props> = ({
  onSlotDetails,
  slotDetails,
  handleBack,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedSlotTime, setSelectedSlotTime] = useState<string | null>(null);
  const {theme} = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    if (slotDetails) {
      setSelectedOption(slotDetails.selectedOption);
      setSelectedDate(slotDetails.selectedDate);
      setSelectedSlot(slotDetails.selectedSlot);
      setSelectedSlotTime(slotDetails.selectedSlotTime);
    }
  }, [slotDetails]);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleSlotSelect = (slotId: number, slotTime: string) => {
    // if (!selectedDate) {
    //   return showSnackbar('Please select an evaluation date first.', theme);
    // }
    setSelectedSlot(slotId);
    setSelectedSlotTime(slotTime);
  };

  const sendSlotDetails = () => {
    if (
      !selectedOption ||
      !selectedDate ||
      !selectedSlotTime ||
      !selectedSlot
    ) {
      return showSnackbar('Please fill all details', theme);
    }
    onSlotDetails({
      selectedOption,
      selectedDate,
      selectedSlotTime,
      selectedSlot,
    });
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}>
      <View style={{alignItems: 'center'}}>
        <Text style={styles.stepperHeader}>
          How do you want your car evaluated?
        </Text>
        <View style={styles.confromationDateConatiner}>
          <CustomCheckBox
            label="Doorstep Evaluation"
            value={selectedOption === 'Doorstep Evaluation'}
            onValueChange={() => handleOptionSelect('Doorstep Evaluation')}
            style={styles.checkBoxRow}
          />
          <CustomCheckBox
            label="Showroom Evaluation"
            value={selectedOption === 'Showroom Evaluation'}
            onValueChange={() => handleOptionSelect('Showroom Evaluation')}
            style={styles.checkBoxRow}
          />
          {selectedOption != null && (
            <>
              <View style={styles.pickdateContainer}>
                <Text
                  style={[
                    styles.stepperHeader,
                    {fontSize: SizeConfig.width * 3.8},
                  ]}>
                  Choose Evaluation Date
                </Text>
                <SelectDatePicker onDateSelect={handleDateSelect} />
              </View>
              {selectedDate && (
                <View
                  style={{
                    backgroundColor: theme.colors.background,
                    borderRadius: SizeConfig.width * 3,
                    borderColor: theme.colors.secondaryborder,
                    borderWidth: SizeConfig.width * 0.3,
                    paddingHorizontal: SizeConfig.width * 3.5,
                    paddingTop: SizeConfig.width * 1,
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.stepperHeader,
                      {
                        paddingBottom: SizeConfig.height * 1.2,
                        paddingHorizontal: SizeConfig.width * 1.5,
                        fontSize: SizeConfig.width * 3.8,
                      },
                    ]}>
                    Select Time Slot
                  </Text>
                  <FlatList
                    scrollEnabled={false}
                    data={selectSlotList}
                    keyExtractor={item => item.id.toString()}
                    numColumns={2}
                    renderItem={({item}) => (
                      <Pressable
                        style={[
                          styles.selectSlotCardContainer,
                          {
                            backgroundColor:
                              selectedSlot === item.id
                                ? theme.dark
                                  ? '#313180'
                                  : '#E1E1FF'
                                : theme.colors.cardBg03,
                            borderColor:
                              selectedSlot === item.id
                                ? theme.dark
                                  ? '#fff'
                                  : ''
                                : theme.colors.cardBorder,
                            borderWidth:
                              selectedSlot === item.id
                                ? theme.dark
                                  ? 0.8
                                  : 0
                                : SizeConfig.width * 0.3,
                          },
                        ]}
                        onPress={() => handleSlotSelect(item.id, item.time)}>
                        <Text
                          style={[
                            styles.brandTitle,
                            {
                              color:
                                selectedSlot === item.id
                                  ? theme.dark
                                    ? '#fff'
                                    : '#6060EF'
                                  : theme.dark
                                  ? theme.colors.text
                                  : '#000',
                            },
                          ]}>
                          {item.time}
                        </Text>
                      </Pressable>
                    )}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={{
                      gap: SizeConfig.width * 5,
                      justifyContent: 'space-between',
                      marginBottom: SizeConfig.height * 2,
                    }}
                  />
                </View>
              )}
            </>
          )}
        </View>
      </View>

      <View
        style={[
          styles.buttonViewContainer,
          {
            marginTop:
              selectedOption === null && selectedDate === null
                ? SizeConfig.height * 50
                : selectedOption !== null && selectedDate === null
                ? SizeConfig.height * 42
                : SizeConfig.height * 3,
          },
        ]}>
        <Button
          text="Previous"
          onPress={handleBack}
          textStyle={[styles.submitbuttonText, {color: theme.colors.text}]}
          style={[
            styles.buttonConatiner,
            {backgroundColor: theme.colors.previousButtonBg},
          ]}
        />
        <View style={{marginHorizontal: SizeConfig.width * 2}} />
        <Button
          text="Submit"
          onPress={sendSlotDetails}
          textStyle={styles.submitbuttonText}
          style={styles.buttonConatiner}
        />
      </View>
    </SafeAreaView>
  );
};

export default ConformationComponent;
