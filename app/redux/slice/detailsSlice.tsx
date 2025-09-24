import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  AdvanceAmountItem,
  amountData,
  CitiesData,
  CitiesItem,
  EnquiryAllData,
  ItemDetailsResponse,
  OutletData,
  OutletItem,
  VariantsCardsItem,
} from '../types/detailsType';

export const detailsApiServices = createApi({
  reducerPath: 'detailsApiService',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  tagTypes: ['ItemDetails', 'colorItems', 'variantItems'],
  endpoints: builder => ({
    getItemDetails: builder.query<ItemDetailsResponse, number>({
      query: (id: number) => `showcases/get_itemdesc/${id}`,
      providesTags: ['ItemDetails'],
    }),
    getColoredItems: builder.query<ItemDetailsResponse, {title: string}>({
      query: ({title}) => ({
        url: 'showcases/get_color_itemdesc/',
        method: 'POST',
        body: {title},
      }),
      providesTags: ['colorItems'],
    }),
    getItemVariants: builder.query<VariantsCardsItem, number>({
      query: (id: number) => `showcases/get_dist_itemdesc/${id}`,
    }),

    getOutlet: builder.query<CitiesItem[], void>({
      query: () => 'utilsdata/get_city/',
      transformResponse: (response: CitiesData) => response.data,
    }),

    getOutletDetails: builder.query<
      OutletItem[],
      {cityId: number; channel: number}
    >({
      query: ({cityId, channel}) =>
        `utilsdata/get_outlets/${cityId}?channel=${channel}`,
      transformResponse: (response: OutletData) =>
        response.data.map(outlet => ({id: outlet.id, title: outlet.name})),
    }),
    createEnquiry: builder.mutation<any, EnquiryAllData>({
      query: enquiryData => ({
        url: 'utilities/create_enquiry/',
        method: 'POST',
        body: enquiryData,
      }),
    }),
    advanceAmount: builder.query<
      {items: AdvanceAmountItem[]; status: number},
      {channel: number}
    >({
      query: ({channel}) => `utilsdata/advance_price_list/${channel}`,
      transformResponse: (response: amountData) => ({
        items: response.data.map(amount => ({
          channel: amount.channel,
          id: amount.id,
          price: amount.price,
          status: amount.status,
        })),
        status: response.status,
      }),
    }),
  }),
});

export const {
  useGetItemDetailsQuery,
  useGetColoredItemsQuery,
  useGetItemVariantsQuery,
  useGetOutletQuery,
  useGetOutletDetailsQuery,
  useCreateEnquiryMutation,
  useAdvanceAmountQuery,
} = detailsApiServices;
