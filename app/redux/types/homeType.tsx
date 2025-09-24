export interface HomeItem {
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

export interface Itemlist {
  id: number;
  title: string;
  name: string;
  description: string;
  price: number;
  category: number;
  page_navigation: string;
  images: string[];
  product_link: string[];
  brochure_link: string[];
}

export interface homeCardsItems {
  data: Array<HomeItem[]>;
}

export interface gridCardItem {
  id: number;
  title: string;
  name: string;
  description: string;
  price: number;
  category: number;
  page_navigation: string;
  images: string[];
}

export interface gridCardsItemData {
  data: gridCardItem[];
}

export interface BannerData {
  id: number;
  banner_img: any;
  position: string;
  type: number;
  city: string;
  created_at: null | string;
  updated_at: null | string;
}

export interface ServiceBannerData {
  id: number;
  service_banner: any;
  position: string;
  status: number;
  city: string;
  created_at: null | string;
  updated_at: null | string;
}

export interface CategoryItem {
  id: number;
  title: string;
  description: string;
  image: any;
  position: number;
}

export interface CategoryItemResponse {
  data: CategoryItem[];
}

export interface PromtionTypeResponse {
  data: PromtionType[];
}
export interface PromtionType {
  id: number;
  title: string;
  about: string;
  image: string;
  action: string;
  page_navigation: string;
}

export interface VideoReviewsType {
  title: string;
  thumbnail_img_link: string;
  vehicle_review_link: string;
  platform: string;
  isActive: boolean;
}

export interface VideoReviewsTypeResponce {
  data: VideoReviewsType[];
}

export interface ProfileAnalytics {
  profile: string;
  type: string;
  instance: string;
}
