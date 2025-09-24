import {Address} from './addressType';
import {ItemDescription} from './bookingType';
export interface RegisterProfileRequest {
  username: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface CreateProfileDetailsRequest {
  phone: string;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  year_of_birth: string;
  lat: string;
  long: string;
  user: number;
  app_version: string;
}

export interface UserLoginRequest {
  phone: string;
  password: string;
  app_version: string;
}

export interface ForgotPasswordRequest {
  phone: string;
  password: string;
}

export interface CheckUserExistsRequest {
  phone: string;
}

export interface RegisterProfileResponse {
  id: number;
}

export interface rewardsData {
  status: number;
  loyalty_data: LoyaltyData;
  transactions_data: TransactionsData[];
}

export interface LoyaltyData {
  id: number;
  total_earned_points: string;
  balance_points: string;
  last_updated_points: Date;
  business_turnover: string;
  inaugural_points: string;
  inaugural_points_eligible: boolean;
  profile: number;
}

export interface TransactionsData {
  id: number;
  grand_total: string;
  amount: string;
  transaction_number: null;
  points_used: string;
  added_points: string;
  status: string;
  time_of_transaction: string;
  transaction_type: string;
  purpose: string;
  profile: number;
  loyalti: number;
  app_booking: number;
  payment_request: null;
}

export interface ServiceOrdersRequest {
  id: number;
  type: string;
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

export interface ServiceOrdersData {
  data: ServiceOrederItem[];
}

export interface UpdateUserPanPayLoad {
  profile_id: string;
  name_as_per_pan: string;
  pan_number: string;
  dob: string;
  pan_image: string;
  type: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface ProfileData {
  id: number;
  user: User;
  phone: string;
  gender: string | null;
  year_of_birth: string | null;
  membership: string;
  profile_address: Address[];
  profile_fb: any[];
  profile_preference: any[];
  profile_aoi: any[];
  profile_search: any[];
  app_version: string | null;
  verified_profile: boolean;
  pan_number: string | null;
  active_status: string;
}

export interface ProfileDataList {
  status: number;
  data: ProfileData[];
}

export interface ProfilePanData {
  father_name: string;
  message: string;
  name_provided: string;
  pan: string;
  reference_id: number;
  registered_name: string;
  type: string;
  valid: boolean;
}

export interface ProfilePanDataResponse {
  status: number;
  data: {
    pan_data: ProfilePanData;
    pan_status: string;
  };
}

export interface BookingID {
  id: number;
  booked_at: string;
  payment_status: string;
  booking_status: string;
  payment_id: string;
  gatewayError: string;
  source: string;
  amount: number;
  loyalti_transaction_type: string;
  gross_amount: number;
  special_coupon: number;
  e_point: number;
  i_point: number;
  cgst_sgst: number;
  net_paid: number;
  cust_id_or_reg_no: null;
  mode_of_payment: string;
  gateway_session_id: string;
  gateway_order_id: string;
  gateway_charges: number;
  gateway_message: null;
  crmId: null;
  callBackUrl: null;
  payment_verified_at: null;
  profile: number;
  itemlist: number;
  item_description: number;
}
export interface CarOrderItem {
  id: number;
  name: string;
  email: string;
  mobile: string;
  cust_id_or_reg_no: null;
  profile: number;
  address: number;
  booking_id: BookingID;
  city: string;
  outlets: string;
  item_price: number;
  employee_id: string;
  referred_by: string;
  booking_status: string;
  item_description: ItemDescription;
}

export interface CarOrdersData {
  data: CarOrderItem[];
}

export interface LayaltyClause {
  status: number;
  data: LayaltyClauseData[];
}

export interface LayaltyClauseData {
  id: number;
  category: string;
  points_add_per_100: number;
  points_upgrade: number;
  time_of_update: Date;
  status: boolean;
}

export interface PointsUpgradePayload {
  profile_id: number;
  ipoints: number;
  epoints: number;
}
