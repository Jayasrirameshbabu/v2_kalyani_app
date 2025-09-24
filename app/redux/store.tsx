import {configureStore} from '@reduxjs/toolkit';
import {LoginSlice} from './slice/authSlice';
import {profileApi} from './slice/profileSlice';
import {homeApiServices} from './slice/homeSlice';
import {detailsApiServices} from './slice/detailsSlice';
import {wishlistService} from './slice/wishlistSlice';
import {SearchService} from './slice/searchSlice';
import {ServiceBookingApi} from './slice/bookingSlice';
import {addressService} from './slice/addressSlice';
import {InsuranceSlice} from './slice/InsuranceSlice';
import {usedCarsSlice} from './slice/truevalueSlice';
import {paymentApiService} from './slice/paymentSlice';

export const store = configureStore({
  reducer: {
    [LoginSlice.reducerPath]: LoginSlice.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [homeApiServices.reducerPath]: homeApiServices.reducer,
    [detailsApiServices.reducerPath]: detailsApiServices.reducer,
    [wishlistService.reducerPath]: wishlistService.reducer,
    [SearchService.reducerPath]: SearchService.reducer,
    [ServiceBookingApi.reducerPath]: ServiceBookingApi.reducer,
    [addressService.reducerPath]: addressService.reducer,
    [InsuranceSlice.reducerPath]: InsuranceSlice.reducer,
    [usedCarsSlice.reducerPath]: usedCarsSlice.reducer,
    [paymentApiService.reducerPath]: paymentApiService.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(
      LoginSlice.middleware,
      profileApi.middleware,
      homeApiServices.middleware,
      detailsApiServices.middleware,
      wishlistService.middleware,
      SearchService.middleware,
      ServiceBookingApi.middleware,
      addressService.middleware,
      InsuranceSlice.middleware,
      usedCarsSlice.middleware,
      paymentApiService.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
