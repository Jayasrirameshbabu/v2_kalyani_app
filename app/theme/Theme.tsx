import {ColorValue, useColorScheme} from 'react-native';
import {Colors} from '../constants/Colors';

interface ThemeColors {
  background: string;
  border: string;
  card: string;
  notification: string;
  text: string;
  primary: string;
  mainBackground: string;
  cardbg: string;
  buttonText: string;
  subHeaderText: string;
  variantCardBg: string;
  specificationText: string;
  seemoreText: string;
  specificationValue: string;
  seeMoreIcon: string;
  secondaryborder: string;
  detailsHeaders: string;
  secondaryText: string;
  seconadaryBackground: string;
  userCarbg: string;
  chooseModelBorder: string;
  chooseModuleTypeCardBg: string;
  chooseModuleTypeCardBgSlected: string;
  card_color: string;
  toggleButtonColor: string;
  smallButtonColor: string;
  secondaryBackground01: string;
  seconadaryBackground02: string;
  emibg: string;
  emiText: ColorValue;
  selectedCardBg: string;
  cardBg02: string;
  cardBg03: string;
  textFiledBg: string;
  textFiledBgBorder: string;
  textFiledPalceHolder: string;
  cardBorder: string;
  textColor01: string;
  textFiledBg01: string;
  iconColor: ColorValue;
  previousButtonBg: string;
  searchScreenText: string;
  arrowbtn: string;
  headerText: string;
  inputBackground: string;
  inputBorder: string;
  resendText: string;
  buttonBackground: string;
  imageBackground: string;
  textColor: string;
  backgroundColor03: string;
  inputIconColor: string;
  buttonBackgroundColor: string;
  brocherButtonColor: string;
  brocherTextColor: string;
  toggleButtonBgColor: string;
  selectItemBackground: string;
}

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
}

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: Colors.light_background,
    border: Colors.light_border,
    card: Colors.light_text,
    notification: Colors.light_card,
    primary: Colors.themeColor,
    text: Colors.color_black,
    mainBackground: Colors.main_light_background,
    cardbg: Colors.light_card_bg,
    buttonText: Colors.color_white,
    subHeaderText: Colors.sub_header_text,
    variantCardBg: Colors.color_f2f2f2,
    specificationText: Colors.color_black,
    specificationValue: Colors.color_666666,
    seemoreText: Colors.color_red,
    seeMoreIcon: Colors.color_black,
    secondaryborder: Colors.border_color,
    detailsHeaders: Colors.color_3836FF,
    secondaryText: Colors.color_white,
    seconadaryBackground: Colors.color_f5f5f5,
    userCarbg: Colors.color_white,
    chooseModelBorder: Colors.color_D7D7D7,
    chooseModuleTypeCardBg: Colors.color_F8F4FF,
    chooseModuleTypeCardBgSlected: Colors.color_white,
    card_color: Colors.ligh_card_color,
    toggleButtonColor: Colors.light_button,
    smallButtonColor: Colors.lightSmall_button,
    secondaryBackground01: Colors.second_background,
    emibg: Colors.color_E1E1FF,
    emiText: Colors.color_2C2C7F,
    selectedCardBg: Colors.color_D7D7D7,
    seconadaryBackground02: Colors.color_f5f5f5,
    cardBg02: Colors.light_card_bg,
    cardBg03: Colors.color_white,
    textFiledBg: Colors.color_white,
    textFiledBgBorder: Colors.color_E3DDDD,
    textFiledPalceHolder: Colors.color_8A8A8A,
    cardBorder: Colors.color_E3DDDD,
    textColor01: Colors.color_23006F,
    textFiledBg01: Colors.color_f2f2f2,
    iconColor: Colors.color_black,
    previousButtonBg: Colors.color_D7D7D7,
    searchScreenText: Colors.color_1E1E1E,
    arrowbtn: Colors.light_arrow_btn,
    headerText: Colors.color_010068,
    inputBackground: Colors.light_input_background,
    inputBorder: Colors.light_input_border,
    resendText: Colors.light_resend_text,
    buttonBackground: Colors.light_button_bg,
    imageBackground: Colors.light_image_background,
    textColor: Colors.light_text_color,
    backgroundColor03: Colors.color_f5f5f5,
    inputIconColor: Colors.light_input_iconColor,
    buttonBackgroundColor: Colors.lightSmall_button,
    brocherButtonColor: Colors.color_E1E1FF,
    brocherTextColor: Colors.light_input_iconColor,
    toggleButtonBgColor: Colors.light_background,
    selectItemBackground: Colors.light_select_item,
  },
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: Colors.dark_background,
    border: Colors.dark_card_bg,
    card: Colors.dark_text,
    notification: Colors.dark_card,
    primary: Colors.themeColor,
    text: Colors.color_white,
    mainBackground: Colors.main_dark_background,
    cardbg: Colors.dark_card_bg,
    buttonText: Colors.color_black,
    subHeaderText: Colors.color_white,
    variantCardBg: Colors.dark_background,
    specificationText: Colors.color_white,
    specificationValue: Colors.color_D9D9D9,
    seemoreText: Colors.color_9C9CFF,
    seeMoreIcon: Colors.color_C6BEE0,
    secondaryborder: Colors.dark_border,
    detailsHeaders: Colors.color_9C9CFF,
    secondaryText: Colors.color_black,
    seconadaryBackground: Colors.dark_background,
    userCarbg: Colors.main_dark_background,
    chooseModelBorder: Colors.main_dark_background,
    chooseModuleTypeCardBg: Colors.color_353A50,
    chooseModuleTypeCardBgSlected: Colors.color_313180,
    card_color: Colors.dark_card_color,
    toggleButtonColor: Colors.dark_button,
    smallButtonColor: Colors.darkSmall_butoon,
    secondaryBackground01: Colors.main_dark_background,
    emibg: Colors.color_2C2C7F,
    emiText: Colors.color_E1E1FF,
    selectedCardBg: Colors.color_white,
    seconadaryBackground02: Colors.dark_background,
    cardBg02: Colors.color_353A50,
    cardBg03: Colors.color_353A50,
    textFiledBg: Colors.color_51556C,
    textFiledBgBorder: Colors.color_51556C,
    textFiledPalceHolder: Colors.color_white,
    cardBorder: Colors.dark_border,
    textColor01: Colors.color_8484DF,
    textFiledBg01: Colors.color_51556C,
    iconColor: Colors.color_white,
    previousButtonBg: Colors.color_313180,
    searchScreenText: Colors.color_white,
    arrowbtn: Colors.dark_arrow_btn,
    headerText: Colors.color_white,
    inputBackground: Colors.color_182334,
    inputBorder: Colors.dark_input_border,
    resendText: Colors.dark_resend_text,
    buttonBackground: Colors.dark_button_bg,
    imageBackground: Colors.dark_image_background,
    textColor: Colors.dark_text_color,
    backgroundColor03: Colors.main_dark_background,
    inputIconColor: Colors.dark_input_iconColor,
    buttonBackgroundColor: Colors.dark_background,
    brocherButtonColor: Colors.color_313180,
    brocherTextColor: Colors.color_white,
    toggleButtonBgColor: Colors.color_51556C,
    selectItemBackground: Colors.dark_select_Item,
  },
};

export const useCustomTheme = (): Theme => {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
};
