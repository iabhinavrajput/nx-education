import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const genericApi = createApi({
    reducerPath: 'genericApi',
    baseQuery: baseQueryWithAuth,
    endpoints: (builder) => ({
        getSliderImages: builder.query<any, void>({
            query: () => ({
                url: 'https://nxeducation.com/api/slider_images',
                method: 'GET',
            }),
            keepUnusedDataFor: 300,
        }),

        // Example: add more generic endpoints
        // getBanners: builder.query<any, void>({
        //   query: () => ({ url: '/banners', method: 'GET' }),
        // }),
    }),
});

export const { useGetSliderImagesQuery } = genericApi;
