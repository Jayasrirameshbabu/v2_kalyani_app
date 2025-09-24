import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  BannerData,
  CategoryItem,
  CategoryItemResponse,
  gridCardsItemData,
  homeCardsItems,
  ProfileAnalytics,
  PromtionTypeResponse,
  ServiceBannerData,
  VideoReviewsTypeResponce,
} from '../types/homeType';

export const homeApiServices = createApi({
  reducerPath: 'homeApiServices',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  tagTypes: ['Banners', 'MainCards', 'GridCards', 'Category', 'ServiceBanner'],
  endpoints: builder => ({
    getBanners: builder.query<BannerData[], void>({
      query: () => 'https://kalyanimotorsapi.kalyanicrm.com/api/banner',
      providesTags: ['Banners'],
    }),
    getServiceBanners: builder.query<ServiceBannerData[], void>({
      query: () => 'https://kalyanimotorsapi.kalyanicrm.com/api/servicebanner',
      providesTags: ['ServiceBanner'],
    }),
    getFeaturedItems: builder.query<homeCardsItems, {title: string}>({
      query: ({title}) => ({
        url: 'promotions/get_featured_item/',
        method: 'POST',
        body: {title},
      }),
      providesTags: ['MainCards'],
    }),
    getItemList: builder.query<gridCardsItemData, number>({
      query: id => `showcases/get_itemlist/${id}`,
      providesTags: ['GridCards'],
    }),
    getCategory: builder.query<CategoryItemResponse, void>({
      query: () => 'showcases/get_category/',
      providesTags: ['Category'],
    }),
    getPromtionDetails: builder.query<PromtionTypeResponse, string>({
      query: userId => `promotions/alerts/?profile=${userId}`,
    }),
    getVideoReviews: builder.query<VideoReviewsTypeResponce, void>({
      query: () => 'utilsdata/reviews/?platform=Native',
    }),
    getProfileAnalytics: builder.mutation<any, ProfileAnalytics>({
      query: profileAnalytic => ({
        url: 'utilities/create_cust_analysis/',
        method: 'POST',
        body: profileAnalytic,
      }),
    }),
  }),
});

export const {
  useGetBannersQuery,
  useGetFeaturedItemsQuery,
  useGetItemListQuery,
  useGetCategoryQuery,
  useGetPromtionDetailsQuery,
  useGetServiceBannersQuery,
  useGetVideoReviewsQuery,
  useGetProfileAnalyticsMutation,
} = homeApiServices;
