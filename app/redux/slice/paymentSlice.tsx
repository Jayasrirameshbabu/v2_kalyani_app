import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  BookingStatusResponse,
  MakeLoyaltyTransactionArgs,
  PaymentHistoryItem,
  PaymentHistoryResponse,
  PaymentLoyaltyTransaction,
  PaymentStatusResponse,
  TransactionLogPayload,
} from '../types/paymentType';

export const paymentApiService = createApi({
  reducerPath: 'paymentApiService',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  endpoints: builder => ({
    getPayments: builder.query<PaymentHistoryResponse, number>({
      query: profileId => `utilities/instantiate_payment/${profileId}`,
    }),

    getIndividualPayments: builder.query<PaymentHistoryItem, number>({
      query: id => `utilities/instantiate_payment/${id}`,
    }),
    BookingStatus: builder.query<BookingStatusResponse, string>({
      query: token => ({
        url: `bookings/verify_booking_id/${token}`,
        method: 'POST',
      }),
    }),
    MakeTransactionLog: builder.mutation<any, TransactionLogPayload>({
      query: transactionLog => ({
        url: 'utilities/make_transaction_log/',
        method: 'POST',
        body: transactionLog,
      }),
    }),
    PaymentStatus: builder.query<PaymentStatusResponse, string>({
      query: token => ({
        url: `utilities/payment_status/${token}`,
        method: 'POST',
      }),
    }),
    makeLoyaltyTransaction: builder.mutation<any, MakeLoyaltyTransactionArgs>({
      query: ({id, transaction}) => ({
        url: `utilities/make_pr_session/${id}`,
        method: 'POST',
        body: transaction,
      }),
    }),
  }),
});

export const {
  useGetPaymentsQuery,
  useBookingStatusQuery,
  useMakeTransactionLogMutation,
  usePaymentStatusQuery,
  useMakeLoyaltyTransactionMutation,
  useGetIndividualPaymentsQuery,
} = paymentApiService;
