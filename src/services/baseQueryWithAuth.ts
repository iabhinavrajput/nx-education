// src/api/baseQueryWithAuth.ts
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://nxeducation.com/api/app_api';

const baseQuery = fetchBaseQuery({ baseUrl: BASE_URL });

export const baseQueryWithAuth: typeof baseQuery = async (args, api, extraOptions) => {
    const userData = await AsyncStorage.getItem('userData');

    const token = userData ? JSON.parse(userData)?.access_token : null;

    if (token) {
        if (typeof args === 'string') {
            args = { url: args };
        }

        args.headers = {
            ...args.headers,
            Authorization: `${token}`,
        };
    }

    return baseQuery(args, api, extraOptions);
};
