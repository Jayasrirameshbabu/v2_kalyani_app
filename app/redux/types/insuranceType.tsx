export interface InsuranceModelData {
  data: ModelItemList[];
}

export interface ModelItemList {
  title: string;
  items: InsuranceModelItem[];
}

export interface InsuranceModelItem {
  id: number;
  title: string;
  name: string;
}

export interface InsuranceVariantData {
  data: VariantItemList[];
}

export interface VariantItemList {
  title: string;
  itemlist: InsuranceVariantItem[];
}

export interface InsuranceVariantItem {
  id: number;
  title: string;
  subtitle: string | null;
  spec: Spec[];
}
export interface Spec {
  item_spec: string;
  value: string;
}

export interface InsuranceRegNumber {
  data: {
    display_order: string;
    is_popular: boolean;
    rto_code: string;
    rto_id: string;
    rto_name: string;
  }[];
}

export interface InsuranceAllDataSubmit {
  address: string;
  claim_bonus: string;
  email: string;
  employee_id: string;
  fuel: string;
  item_description: number;
  itemlist: number;
  last_claim_status: string;
  mobile: string;
  model: string;
  name: string;
  policy_expire_date: string;
  profile: any;
  referred_by: string;
  reg_date: string;
  registered_city: string;
  registered_number: string;
  source: string;
  variant: string;
}
