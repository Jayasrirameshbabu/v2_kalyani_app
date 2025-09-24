import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';

export interface WishListItems {
  id: number;
  profile: number;
  item: wishlistItem;
}

export interface wishlistItem {
  id: number;
  title: string;
  subtitle: string;
  channel: number;
  itemlist: Itemlist;
  color: string;
  price: number;
  ex_price: number;
  images: string[];
}

export interface Itemlist {
  id: number;
  title: string;
  name: string;
  images: string[];
  category: Category;
}

export interface Category {
  id: number;
  title: string;
}

export interface wishlistItemsResponse {
  data: WishListItems[];
}

export const wishlistService = createApi({
  reducerPath: 'wishlistApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  tagTypes: ['Wishlist'],
  endpoints: builder => ({
    getWishlistItems: builder.query<wishlistItemsResponse, any>({
      query: (userId: number) => `utilities/get_wishlisted_items/${userId}`,
      providesTags: ['Wishlist'],
      // providesTags: (result, error, userId) => [{type: 'Wishlist', id: userId}],
    }),
    createWishlist: builder.mutation<any, {profile: string; item: string}>({
      query: wishlistData => ({
        url: 'utilities/make_wishlist/',
        method: 'POST',
        body: wishlistData,
      }),
      invalidatesTags: [{type: 'Wishlist', id: 'LIST'}],
    }),
    removeWishlist: builder.mutation({
      query: (wishlistId: number) => ({
        url: `utilities/remove_wishlist/${wishlistId}/`,
        method: 'PUT',
      }),
      invalidatesTags: [{type: 'Wishlist', id: 'LIST'}],
    }),
  }),
});

export const {
  useGetWishlistItemsQuery,
  useCreateWishlistMutation,
  useRemoveWishlistMutation,
} = wishlistService;
