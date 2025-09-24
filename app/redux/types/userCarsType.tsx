export interface BookingBuyUsedCardPayload {
  source: string;
  itemlist: number;
  item_description: number;
  name: string;
  pincode: string;
  scheduled_at: string;
  model: string;
  brand: string;
  transmission: string;
  fuel: string;
  year: string;
  kms_driven_starting: string;
  kms_driven_ending: string;
  price: string;
  phone: string;
  employee_id: string;
  referred_by: string;
  profile: any;
  address: number | null;
  lat: string;
  long: string;
  email: string;
}

export interface UserSellCarsPayload {
  address: string;
  evaluation_type: string;
  mobile_no: string;
  name: string;
  pincode: string;
  scheduled_at: string;
  vehicle_model: string;
  vehicle_number: string;
  vehicle_variant: string;
  year_of_registration: string;
  brand: string;
  phone: string;
}
