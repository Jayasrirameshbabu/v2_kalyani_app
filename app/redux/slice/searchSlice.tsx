import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {SearchList} from '../types/searchType';

export const SearchService = createApi({
  reducerPath: 'SearchService',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  endpoints: builder => ({
    searchItem: builder.query<SearchList, any>({
      query: ({keyword, profile_id, page, limit}) => ({
        url: 'showcases/search_item/',
        method: 'POST',
        body: {keyword, profile_id, page, limit},
      }),
    }),
  }),
});

export const {useSearchItemQuery} = SearchService;
