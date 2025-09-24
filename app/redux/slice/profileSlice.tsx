import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BaseUrl} from '../api';
import {
  CarOrdersData,
  CheckUserExistsRequest,
  CreateProfileDetailsRequest,
  ForgotPasswordRequest,
  LayaltyClause,
  PointsUpgradePayload,
  ProfileData,
  ProfileDataList,
  ProfilePanDataResponse,
  RegisterProfileRequest,
  rewardsData,
  ServiceOrdersData,
  ServiceOrdersRequest,
  UpdateUserPanPayLoad,
  UserLoginRequest,
} from '../types/profileType';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BaseUrl,
  }),
  endpoints: builder => ({
    registerProfile: builder.mutation<any, RegisterProfileRequest>({
      query: profileData => ({
        url: 'auth/users/',
        method: 'POST',
        body: profileData,
      }),
      transformResponse: (response: any) => response.id,
    }),
    createProfileDetails: builder.mutation<any, CreateProfileDetailsRequest>({
      query: profileDetails => ({
        url: 'utilities/profile_detail/',
        method: 'POST',
        body: profileDetails,
      }),
    }),
    userLogin: builder.mutation<any, UserLoginRequest>({
      query: loginUser => ({
        url: 'utilities/login/',
        method: 'POST',
        body: loginUser,
      }),
    }),
    forgotPassword: builder.mutation<any, ForgotPasswordRequest>({
      query: forgotPassword => ({
        url: 'utilities/forgot_password/',
        method: 'PUT',
        body: forgotPassword,
      }),
    }),
    checkUserExists: builder.mutation<any, CheckUserExistsRequest>({
      query: checkUserExist => ({
        url: 'utilities/get_user/',
        method: 'POST',
        body: checkUserExist,
      }),
    }),
    getRewardsData: builder.query<rewardsData, string>({
      query: id => `loyalty/loyalti_summary/${id}`,
    }),
    getServiceOrdersData: builder.query<any, ServiceOrdersRequest>({
      query: ({id, type}) =>
        `bookings/get_transaction_record/${id}?type=${type}`,
    }),
    updateUserPan: builder.mutation<
      ProfilePanDataResponse,
      UpdateUserPanPayLoad
    >({
      query: body => ({
        url: 'utilities/update_user_pan/',
        method: 'POST',
        body,
      }),
    }),
    getProfile: builder.query<ProfileDataList, number>({
      query: profileId => `utilities/get_profile/${profileId}`,
    }),
    getLayaltyClause: builder.query<LayaltyClause, void>({
      query: () => `loyalty/loyalti-clause/`,
    }),
    pointsUpgrade: builder.mutation<any, PointsUpgradePayload>({
      query: forgotPassword => ({
        url: 'loyalty/points_upgrade/',
        method: 'POST',
        body: forgotPassword,
      }),
    }),
  }),
});

export const {
  useRegisterProfileMutation,
  useCreateProfileDetailsMutation,
  useUserLoginMutation,
  useCheckUserExistsMutation,
  useForgotPasswordMutation,
  useGetRewardsDataQuery,
  useGetServiceOrdersDataQuery,
  useUpdateUserPanMutation,
  useGetProfileQuery,
  useGetLayaltyClauseQuery,
  usePointsUpgradeMutation,
} = profileApi;
