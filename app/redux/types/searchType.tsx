import {Itemlist} from './homeType';

export interface SearchItems {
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
  keyvalue?: string;
}
export interface SearchList {
  data: SearchItems[];
}
