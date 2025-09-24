import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  BookingBuyUsedCardPayload,
  UserSellCarsPayload,
} from '../types/userCarsType';

export const usedCarsSlice = createApi({
  reducerPath: 'usedCarsSlice',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  endpoints: builder => ({
    makeBooking: builder.mutation<void, BookingBuyUsedCardPayload>({
      query: payload => ({
        url: 'bookings/make_booking/',
        method: 'POST',
        body: payload,
      }),
    }),
    makeCarsSelling: builder.mutation<void, UserSellCarsPayload>({
      query: carSellingPlayload => ({
        url: 'bookings/create_usedcarsell_enq/',
        method: 'POST',
        body: carSellingPlayload,
      }),
    }),
  }),
});

export const {useMakeBookingMutation, useMakeCarsSellingMutation} =
  usedCarsSlice;
