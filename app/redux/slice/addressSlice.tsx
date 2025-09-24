import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {Address, AddressList} from '../types/addressType';
import {BaseUrl} from '../api';

export const addressService = createApi({
  reducerPath: 'addressService',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  tagTypes: ['Address'],
  endpoints: builder => ({
    createAddress: builder.mutation<
      Address,
      {profile: number; addressData: Partial<Address>}
    >({
      query: ({profile, addressData}) => ({
        url: `utilities/profile_address_create_get/${profile}`,
        method: 'POST',
        body: addressData,
      }),
      invalidatesTags: ['Address'],
    }),
    getAddress: builder.query<AddressList, number>({
      query: profile => ({
        url: `utilities/profile_address_create_get/${profile}`,
        method: 'GET',
      }),
      providesTags: ['Address'],
    }),
  }),
});

export const {useCreateAddressMutation, useGetAddressQuery} = addressService;
