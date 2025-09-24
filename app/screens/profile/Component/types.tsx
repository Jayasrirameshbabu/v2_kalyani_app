import {ImageSourcePropType} from 'react-native';

export interface TransactionsData {
  id?: number;
  grand_total?: string;
  amount?: string;
  transaction_number?: null;
  points_used: number;
  added_points: number;
  status?: string;
  time_of_transaction: string;
  transaction_type?: string;
  purpose: string;
  profile?: number;
  loyalti?: number;
  app_booking?: number;
  payment_request?: null;
  img: ImageSourcePropType;
}

export interface ServiceOrederItem {
  id: number;
  booking_id: number;
  itemlist: number;
  profile: number;
  address: number;
  name: string;
  email: string;
  mobile: string;
  cust_id_or_reg_no: string;
  city: string;
  outlet: string;
  model: string;
  varient: string;
  color: string;
  pickup_slot: string;
  item_price: number;
  employee_id: string;
  referred_by: string;
  deliverred_time: null;
  booking_status: string;
  item_description: ItemDescription;
}

export interface ItemDescription {
  id: number;
  title_for_price: null;
  title: string;
  subtitle: string;
  color: string;
  ex_price: number;
  price: number;
  images: string[];
  description: string;
  about: string;
  page_navigation: string;
  isActive: boolean;
  itemlist: number;
  channel: number;
}
