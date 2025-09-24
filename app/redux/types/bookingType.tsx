export interface ServiceBookingData {
  data: BookingInfo;
  status: number;
}

export interface BookingInfo {
  amount: number;
  api_key: string;
  callBackUrl: string;
  email: string;
  gatewayError: string;
  gateway_order_id: string;
  gateway_session_id: string;
  id: number;
  mobile: string;
  mode_of_payment: string;
  name: string;
  payment_status: string;
  productinfo: null;
  source: string;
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

export interface ProfileDetails {
  id: number;
  user: UserDetails;
  phone: string;
  gender: null;
  lat: null;
  long: null;
  year_of_birth: null;
  active_status: string;
  membership: string;
  verified_profile: boolean;
  pan_number: null;
  app_version: null;
}

export interface UserDetails {
  id: number;
  password: string;
  last_login: Date;
  is_superuser: boolean;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  is_staff: boolean;
  is_active: boolean;
  date_joined: Date;
  groups: any[];
  user_permissions: any[];
}

export interface TokenData {
  token: string;
}

export interface RetryBookingPayLoad {
  booking_id: number;
  loyalti_transaction_type: string;
  gross_amount: number;
  special_coupon: number;
  e_point: number;
  i_point: number;
  cgst_sgst: number;
  net_paid: number;
  amount: number;
}
