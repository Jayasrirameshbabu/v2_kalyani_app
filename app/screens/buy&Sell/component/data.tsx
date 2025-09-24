export interface StepsTypeListItem {
  image: any;
  text: string;
  subText: string;
}

export interface ItemType {
  mainType: string;
  name: string;
  items: {id: number; name: string; logo: any}[];
}

export interface HederTypesItem {
  mainType: string;
  name: string;
  id: number;
}

export interface SubmitItemType {
  mainType: string;
  selectedName: string;
  id: any;
}

export interface SellCarBrandSelect {
  data: brandItems[];
}

export interface brandItems {
  id: number;
  title: string;
  name: null;
  description: null;
  price: number;
  category: number;
  page_navigation: string;
  images: string[];
}

export interface SellCarModuleSelect {
  data: moduleItem[];
}

export interface moduleItem {
  id: number;
  title: string;
}

export interface selectSoltItem {
  time: any;
  id: number;
}

export const StepsButTypeList: StepsTypeListItem[] = [
  {
    image: require('../../../assets/images/buy_sell/step1.png'),
    text: 'Find Your Car',
    subText: 'Search for car until you find a car of your choice.',
  },
  {
    image: require('../../../assets/images/buy_sell/buy_it_the_way.png'),
    text: 'Buy It The Way You Want',
    subText: 'Pay fully or get it financed.',
  },
  {
    image: require('../../../assets/images/buy_sell/step2.png'),
    text: 'Free Test Drive',
    subText: 'Experience it to believe it. Drive before you buy.',
  },
];

export const StepsSellTypeList: StepsTypeListItem[] = [
  {
    image: require('../../../assets/images/buy_sell/book_appointment.png'),
    text: 'Book Appointment',
    subText:
      'Provide basic details about your vehicle and contact information.',
  },
  {
    image: require('../../../assets/images/buy_sell/doorstep_evaluation.png'),
    text: 'Free Doorstep Evaluation',
    subText:
      'Get your vehicle evaluated at your convenience to get the best price.',
  },
  {
    image: require('../../../assets/images/buy_sell/sell_your_car.png'),
    text: 'Sell Your Car',
    subText: 'Hassle-free paper and Quick payments.',
  },
];

export const WhyBuyList: StepsTypeListItem[] = [
  {
    image: require('../../../assets/images/buy_sell/car_history.png'),
    text: 'Car History Verified',
    subText:
      'We ensure that the car you are buying has complete details of the ownership, kilometers run and service record to make sure that you have a clear vision about the car and its history.',
  },
  {
    image: require('../../../assets/images/buy_sell/brisk_documentation.png'),
    text: 'Brisk Documentation',
    subText:
      "We have made your paperwork easier so you don't have to worry. Documents associated with car including registration and insurance everything will be taken care by our relationship officer.",
  },
  {
    image: require('../../../assets/images/buy_sell/quality_check.png'),
    text: 'Quality Check',
    subText:
      'We undergo a process inspecting and evaluating a vehicle to determine its condition, safety,exterior, interior and other functionality of the car to ensure you are getting a vehicle that is safe to drive.',
  },
  {
    image: require('../../../assets/images/buy_sell/hassle_free.png'),
    text: 'Hassle Free',
    subText:
      'Now buying a used car has become hassle free with us. Book a test drive to see how the car works on road. Experience a trouble-free buying.',
  },
];

export const WhySellList: StepsTypeListItem[] = [
  {
    image: require('../../../assets/images/buy_sell/door_step.png'),
    text: 'Door Step Evaluation',
    subText:
      'We make sure your car selling is made easy. Get door step evaluation and provide details of your car so it will help buyers identify the car of their interest. Added you can use our app or website to sell your car.',
  },
  {
    image: require('../../../assets/images/buy_sell/easy_based.png'),
    text: 'Easy RC Transfer',
    subText:
      'Rc transfer at true value is hassle free. Provide the required documents and leave the rest to us.',
  },
  {
    image: require('../../../assets/images/buy_sell/ai_based.png'),
    text: 'AI Based Pricing',
    subText:
      'At True Value we use AI based Pricing to help you provide the most accurate price for your car and avoid human errors.',
  },
  {
    image: require('../../../assets/images/buy_sell/on_time.png'),
    text: 'On-time Payment',
    subText:
      'On-time Payment we make sure that you receive the full amount owned for the car and will establish a smooth transaction in future. We ensure that the transaction is complete on time and in professional manner.',
  },
  {
    image: require('../../../assets/images/buy_sell/car_exchange.png'),
    text: 'Car Exchange',
    subText:
      'In True Value we go through a process where the profiles can exchange their current car and the value of the old car is applied towards the purchase of new car.',
  },
];

export const types: ItemType[] = [
  {
    mainType: 'Brand',
    name: 'Brand',
    items: [],
  },
  {
    mainType: 'Model',
    name: 'Model',
    items: [],
  },
  {
    mainType: 'Fuel',
    name: 'Fuel',
    items: [
      {id: 1, name: 'Petrol', logo: null},
      {id: 2, name: 'CNG', logo: null},
      {id: 3, name: 'Diesel', logo: null},
      {id: 4, name: 'Electric', logo: null},
    ],
  },
  {
    mainType: 'Transmission',
    name: 'Transmission',
    items: [
      {id: 1, name: 'Manual', logo: null},
      {id: 2, name: 'Automatic', logo: null},
    ],
  },
  {
    mainType: 'Year',
    name: 'Year',
    items: [],
  },
  {
    mainType: 'Kilometers',
    name: 'Kilometers',
    items: [
      {id: 1, name: '600-1000KM', logo: null},
      {id: 2, name: '1000-2000KM', logo: null},
      {id: 3, name: '2000-3000KM', logo: null},
      {id: 4, name: '3000-4000KM', logo: null},
      {id: 5, name: '4000-5000KM', logo: null},
      {id: 6, name: '5000-6000KM', logo: null},
      {id: 7, name: '7000-8000KM', logo: null},
      {id: 8, name: '8000-9000KM', logo: null},
      {id: 9, name: '9000-10000KM', logo: null},
      {id: 10, name: 'Above 10000KM', logo: null},
    ],
  },
  {
    mainType: 'Price',
    name: 'Price',
    items: [
      {id: 1, name: 'Upto 2Lakhs', logo: null},
      {id: 2, name: 'Upto 4Lakhs', logo: null},
      {id: 3, name: 'Upto 6Lakhs', logo: null},
      {id: 4, name: 'Upto 8Lakhs', logo: null},
      {id: 5, name: 'Upto 12Lakhs', logo: null},
      {id: 6, name: 'Upto 20Lakhs', logo: null},
      {id: 7, name: 'Upto 25Lakhs', logo: null},
    ],
  },
];

export const HederTypes: HederTypesItem[] = [
  {
    mainType: 'Brand',
    name: 'Brand',
    id: 1,
  },
  {
    mainType: 'Model',
    name: 'Model',
    id: 2,
  },
  {
    mainType: 'Fuel',
    name: 'Fuel',
    id: 3,
  },
  {
    mainType: 'Transmission',
    name: 'Transmission',
    id: 4,
  },
  {
    mainType: 'Year',
    name: 'Year',
    id: 5,
  },
  {
    mainType: 'Kilometers',
    name: 'Kilometers',
    id: 6,
  },
  {
    mainType: 'Price',
    name: 'Price',
    id: 7,
  },
];

export const slectedtypes: SubmitItemType[] = [
  {
    mainType: 'Brand',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Model',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Fuel',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Transmission',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Year',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Kilometers',
    selectedName: '',
    id: null,
  },
  {
    mainType: 'Price',
    selectedName: '',
    id: null,
  },
];

export const imageSources: any[] = [
  require('../../../assets/images/buy_sell/icon7.png'),
  require('../../../assets/images/buy_sell/icon1.png'),
  require('../../../assets/images/buy_sell/icon2.png'),
  require('../../../assets/images/buy_sell/icon3.png'),
  require('../../../assets/images/buy_sell/icon4.png'),
  require('../../../assets/images/buy_sell/icon5.png'),
  require('../../../assets/images/buy_sell/icon6.png'),
];

export const selectSlotList: selectSoltItem[] = [
  {
    time: '9 AM - 10 AM',
    id: 1,
  },
  {
    time: '10 AM - 11 AM',
    id: 2,
  },
  {
    time: '11 AM - 12 PM',
    id: 3,
  },
  {
    time: '12 PM - 1 PM',
    id: 4,
  },
  {
    time: '2 PM - 3 PM',
    id: 5,
  },
  {
    time: '3 PM - 4 PM',
    id: 6,
  },
  {
    time: '4 PM - 5 PM',
    id: 7,
  },
  {
    time: '5 PM - 6 PM',
    id: 8,
  },
];
