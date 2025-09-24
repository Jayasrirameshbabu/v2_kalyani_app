export interface AddressFetchData {
  profile: number;
  type_of_address: string;
  door_no: string;
  street: string;
  area: string;
  city: string;
  landmark: string;
  lat: string;
  long: string;
  pincode: string;
  id: number;
}
export interface AddressList {
  data: {
    profile_address: AddressFetchData[];
  };
}

export interface Address {
  profile: number;
  type_of_address: string;
  door_no: string;
  street: string;
  area: string;
  city: string;
  landmark: string;
  lat: string;
  long: string;
  pincode: string;
}

export interface AddressList {
  addresses: Address[];
}
