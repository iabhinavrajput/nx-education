// src/api/webinarsApi.ts
import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQueryWithAuth} from './baseQueryWithAuth';

export const webinarsApi = createApi({
  reducerPath: 'webinarsApi',
  baseQuery: baseQueryWithAuth,
  endpoints: builder => ({
    // Get list of upcoming webinars
    getWebinars: builder.query<any, {webinarFilter: string}>({
      query: ({webinarFilter}) => ({
        url: `https://www.nxeducation.com/api/app_api/webinars?filter=${webinarFilter}`,
        method: 'GET',
      }),
    }),
    getUpcomingWebinars: builder.query<any, void>({
      query: () => ({
        url: 'https://www.nxeducation.com/api/webinar',
        method: 'GET',
      }),
    }),

    // Get list of previous webinars
    getPreviousWebinars: builder.query<any, void>({
      query: () => ({
        url: '/previous_webinars',
        method: 'GET',
      }),
    }),

    // Register for a webinar
    registerForWebinar: builder.mutation<
      any,
      {
        user_id: string;
        webinar_id: string;
        username: string;
        email: string;
        mobile: string;
      }
    >({
      query: data => {
        console.log('Data received in mutation:', data);

        const fd = new FormData();
        fd.append('user_id', data.user_id);
        fd.append('webinar_id', data.webinar_id);
        fd.append('name', data.username);
        fd.append('email', data.email);
        fd.append('mobile', data.mobile);

        console.log('FormData being sent:', fd);

        return {
          url: 'https://education.nxgmarkets.com/api/webinar_form',
          method: 'POST',
          body: fd,
        };
      },
    }),
    getRegisteredWebinars: builder.query<any, void>({
      query: () => ({
        url: '/all_registered_webinars',
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useGetUpcomingWebinarsQuery,
  useGetRegisteredWebinarsQuery,
  useGetPreviousWebinarsQuery,
  useRegisterForWebinarMutation,
  useGetWebinarsQuery,
} = webinarsApi;
