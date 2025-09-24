import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const LoginSlice = createApi({
  reducerPath: 'LoginSlice',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.in.kaleyra.io/v1/HXIN1756628118IN',
    prepareHeaders: headers => {
      headers.set('api-key', 'Afb321cdf738fcaeb559af67cb91f6749');
      return headers;
    },
  }),
  endpoints: builder => ({
    sendOtp: builder.mutation<string, {mobileNumber: string}>({
      query: ({mobileNumber}) => ({
        url: '/verify',
        method: 'POST',
        body: {
          flow_id: '2079031d-a1ac-4bbe-bf58-2495bd6e5703',
          to: {
            mobile: `+91${mobileNumber}`,
            email: 'test@gmail.com',
          },
        },
      }),
      transformResponse: (response: any) => response.data.verify_id,
    }),
    verifyOtp: builder.mutation<any, {verify_id: string; otp: string}>({
      query: ({verify_id, otp}) => ({
        url: '/verify/validate',
        method: 'POST',
        body: {
          verify_id,
          otp,
        },
      }),
    }),
  }),
});

export const {useSendOtpMutation, useVerifyOtpMutation} = LoginSlice;
