import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  BookingInfo,
  RetryBookingPayLoad,
  ServiceBookingData,
  TokenData,
} from '../types/bookingType';

export const ServiceBookingApi = createApi({
  reducerPath: 'ServiceBookingApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
    prepareHeaders: headers => {
      headers.set('X-CSRFToken', 'Nyefw0mEXWtBONnM1p0AO02zpYINmuD6');
      return headers;
    },
  }),
  endpoints: builder => ({
    ServiceBooking: builder.mutation<ServiceBookingData, TokenData>({
      query: ({token}) => ({
        url: 'bookings/create_decode_booking/',
        method: 'POST',
        body: {
          token: token,
        },
      }),
    }),
    RetryBooking: builder.mutation<ServiceBookingData, RetryBookingPayLoad>({
      query: retryBooking => ({
        url: 'bookings/retry_booking/',
        method: 'POST',
        body: retryBooking,
      }),
    }),
  }),
});

export const {useServiceBookingMutation, useRetryBookingMutation} =
  ServiceBookingApi;
