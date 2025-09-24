export interface PaymentHistoryItem {
  id: number;
  register_no_or_cust_id: string;
  phone: string;
  name: string;
  payment_status: string;
  payment_gateway: string;
  gateway_order_id: string | null;
  gateway_charges: number;
  gateway_session_id: string | null;
  gateway_message: string | null;
  item: string | null;
  loyalti_transaction_type: string | null;
  gross_amount: number;
  special_coupon: number;
  e_point: number;
  i_point: number;
  cgst_sgst: number;
  net_paid: number;
  amount: number;
  purpose: string;
  crmId: string;
  transaction_number: string | null;
  billNumberOrInvoiceNumber: string;
  transactionReferenceNumber: string | null;
  requested_employee_id: string;
  requested_employee_name: string;
  requested_employee_mobile: string;
  requested_employee_location: string;
  region: string | null;
  channel: string;
  created_at: string;
  modified_at: string;
  dont_show: boolean;
  callBackUrl: string | null;
  internal_profile: number;
}

export interface PaymentHistoryResponse {
  status: number;
  data: PaymentHistoryItem[];
}

export interface BookingStatusResponse {
  status: number;
  data: PaymentVerfiyData;
}

export interface PaymentVerfiyData {
  name: string;
  email: string;
  mobile: string;
  cust_id_or_reg_no: null;
  profile: number;
  address: number;
  item_description: ItemDescription;
  booking_id: BookingID;
  city: string;
  outlets: string;
  item_price: number;
  employee_id: string;
  referred_by: string;
  booking_status: string;
  payment_status: string;
  e_point: number;
  i_point: number;
  payment_verified_at: Date;
  amount: number;
  net_paid: number;
  mode_of_payment: string;
  gross_amount: number;
  id: number;
  gateway_charges: number;
}

export interface BookingID {
  id: number;
  booked_at: Date;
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
  callBackUrl: string;
  payment_verified_at: Date;
  profile: number;
  itemlist: number;
  item_description: number;
}

export interface ItemDescription {
  id: number;
  itemlist: Itemlist;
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

export interface TransactionLogPayload {
  transaction_reference_no: string;
  transaction_status: string;
  mode_of_payment: string;
  transaction_charge: number;
  gross_amount: number;
  total_transaction_amount: number;
  remarks: string;
  crm_profile: number;
  payment_instance: string;
  booking_instance: number;
}

export interface PaymentLoyaltyTransaction {
  loyalti_transaction_type: string;
  gross_amount: string;
  special_coupon: string;
  e_point: string;
  i_point: string;
  cgst_sgst: string;
  net_paid: number;
  amount: number;
}
export interface MakeLoyaltyTransactionArgs {
  id: string;
  transaction: PaymentLoyaltyTransaction;
}

export interface PaymentStatusResponse {
  status: number;
  data: PaymentHistoryItem;
}
