import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  InsuranceAllDataSubmit,
  InsuranceModelData,
  InsuranceRegNumber,
  InsuranceVariantData,
} from '../types/insuranceType';

export const InsuranceSlice = createApi({
  reducerPath: 'InsuranceSlice',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  endpoints: builder => ({
    getModel: builder.query<InsuranceModelData, void>({
      query: () => 'showcases/insurance_car_data',
    }),
    getVariant: builder.query<
      InsuranceVariantData,
      {id: number; fuelType: string}
    >({
      query: ({id, fuelType}) => ({
        url: `showcases/insurance_car_data/${id}?type=${fuelType}`,
        method: 'GET',
      }),
    }),
    createInsurance: builder.mutation<any, InsuranceAllDataSubmit>({
      query: finalData => ({
        url: 'bookings/make_booking/',
        method: 'POST',
        body: finalData,
      }),
    }),
    getRegno: builder.query<InsuranceRegNumber, any>({
      query: (id: number) => ({
        url: `utilsdata/get_rto/${id}`,
        method: 'GET',
      }),
    }),
  }),
});
export const {
  useGetModelQuery,
  useGetVariantQuery,
  useCreateInsuranceMutation,
  useGetRegnoQuery,
} = InsuranceSlice;
