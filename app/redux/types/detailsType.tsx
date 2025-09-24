import {Itemlist} from './homeType';

export interface ItemDetailsSpec {
  item_spec: string;
  value: string;
}

export interface ItemDetails {
  id: number;
  title: string;
  subtitle: string;
  itemlist: Itemlist;
  color: string;
  price: number;
  ex_price: number;
  images: string[];
  description: string;
  about: string;
  page_navigation: string;
  spec: ItemDetailsSpec[];
  channel: number;
}

export interface ItemDetailsResponse {
  data: ItemDetails[];
}

export interface VariantsCardsItem {
  data: VariantsCardsData[];
}

export interface VariantsCardsData {
  id: number;
  title_for_price: string;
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
  itemlist: Itemlist;
  channel: number;
}

export interface CitiesItem {
  id: number;
  title: string;
}

export interface CitiesData {
  data: CitiesItem[];
}

export interface OutletItem {
  id: number;
  title: string;
}

export interface OutletData {
  data: {id: number; name: string}[];
}

export interface EnquiryAllData {
  profile: number;
  type_of_enq: string;
  item_description: string;
  mobile: string;
  email: string;
  lat: string;
  long: string;
  profile_address: string;
  name: string;
  region: string;
}

export interface AdvanceAmountItem {
  id: number;
  price: number;
  status: string;
  channel: number;
}

export interface amountData {
  status: number;
  data: AdvanceAmountItem[];
}
