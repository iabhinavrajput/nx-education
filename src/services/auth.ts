import AsyncStorage from '@react-native-async-storage/async-storage';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define API base URL as https://nxeducation.com
const BASE_URL = 'https://nxeducation.com';

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        prepareHeaders: async (headers) => {
            const userJson = await AsyncStorage.getItem('userData');
            const token = userJson ? JSON.parse(userJson)?.access_token : null;
            // Only include Authorization header if token exists
            console.log("access token prep headers", token)
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        },
        fetchFn: async (...args) => {
            return fetch(...args).catch((error) => {
                console.error("Fetch failed:", error);
                throw error;
            });
        },
    }),
    tagTypes: ['Profile'],
    endpoints: (builder) => ({
        login: builder.mutation<
            { token: string; user: { id: string; email: string } },
            { email: string; password: string }
        >({
            query: (credentials) => {
                const formData = new FormData();
                formData.append('email', credentials.email);
                formData.append('password', credentials.password);

                return {
                    url: '/api/User/login',
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        register: builder.mutation<
            { message: string },
            { firstname: string; lastname: string; email: string; mobile_no: string; password: string }
        >({
            query: (userData) => {
                const formData = new FormData();
                formData.append('firstname', userData.firstname);
                formData.append('lastname', userData.lastname);
                formData.append('email', userData.email);
                formData.append('mobile', userData.mobile_no);
                formData.append('password', userData.password);

                return {
                    url: '/api/User/register',
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        logout: builder.mutation<void, void>({
            query: () => ({
                url: '/api/User/logout',
                method: 'POST',
            }),
        }),

        fetchPublicData: builder.query<any, void>({
            query: () => ({
                url: 'https://fxsignals.ae/admin/api/trade_api/trade', // External public API
                method: 'GET',
            }),
        }),

        verifyOtp: builder.mutation<
            { message: string; token?: string; user?: any },
            { email: string; otp: string }
        >({
            query: ({ email, otp }) => {
                const formData = new FormData();
                formData.append('email', email);
                formData.append('otp', otp);

                return {
                    url: '/api/User/verify_otp',
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        forgotPassword: builder.mutation<
            { message: string },
            { email: string }
        >({
            query: ({ email }) => {
                const formData = new FormData();
                formData.append('email', email);

                return {
                    url: '/api/User/forgot_password',
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        setNewPassword: builder.mutation<
            { message: string },
            { email: string; otp: string; new_password: string }
        >({
            query: ({ email, otp, new_password }) => {
                const formData = new FormData();
                formData.append('email', email);
                formData.append('otp', otp);
                formData.append('new_password', new_password);

                return {
                    url: '/api/User/verify_forgot_password',
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        updateProfile: builder.mutation<
            { message: string },
            { firstname: string; lastname: string; mobile: string }
        >({
            query: (userData) => {
                const formData = new FormData();
                formData.append('firstname', userData.firstname);
                formData.append('lastname', userData.lastname);
                formData.append('mobile', userData.mobile);

                return {
                    url: '/api/User/update_profile',
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                    },
                };
            },
        }),

        getProfile: builder.query<any, void>({
            query: () => ({
                url: '/api/User/get_profile',
                method: 'GET',
            }),
            providesTags: ['Profile'],
        }),

        updateEmail: builder.mutation<
            { message: string },
            { new_email: string }
        >({
            query: ({ new_email }) => {
                const formData = new FormData();
                formData.append('new_email', new_email);

                return {
                    url: '/api/User/request_email_update',
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                    },
                };
            },
            invalidatesTags: ['Profile'],
        }),

        newEmailOtp: builder.mutation<any, { otp: string }>({
            query: ({ otp }) => {
                const formData = new FormData();
                formData.append('otp', otp);

                return {
                    url: '/api/User/verify_email_update',
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                    },
                };
            },
            invalidatesTags: ['Profile'],
        }),

        deleteAccount: builder.mutation<
            { message: string },
            void
        >({
            query: () => ({
                url: '/api/User/delete_account',
                method: 'POST',
            }),
        }),

        getUnreadNotifications: builder.query<any, void>({
            query: () => ({
                url: '/api/get-unread-notifications', // Use relative URL
                method: 'GET',
            }),
            transformResponse: (response) => {
                // Log the response for debugging
                console.log("Notifications API response:", response);
                return response;
            },
        }),
        getUserMessages: builder.query<any, void>({
            query: () => ({
                url: '/api/app_api/get_user_messages',
                method: 'GET',
            }),
        }),
        sendMessage: builder.mutation<
            { message: string },
            { sender_id: string; message: string | null; file: any | null }
        >({
            query: ({ sender_id, message, file }) => {
                const formData = new FormData();
                formData.append('sender_id', sender_id);
                if (message && !file) {
                    formData.append('message', message); // Add message
                } else if (file && !message) {
                    formData.append('file', {
                        uri: file.uri, // File URI
                        type: file.type, // MIME type (image/jpeg, application/pdf, etc.)
                        name: file.name, // File name (if available)
                    });
                } else {
                    throw new Error("Message and file cannot both be sent");
                }

                return {
                    url: '/api/app_api/send_message', // Endpoint to send message
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),

        submitSupportQuery: builder.mutation<
            { message: string },
            { user_id: string; query: string }
        >({
            query: ({ user_id, query }) => {
                const formData = new FormData();
                formData.append('user_id', user_id);
                formData.append('query', query);
                console.log("formData", formData)
                return {
                    url: '/api/submit-support-query',
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
                };
            },
        }),


    }),
});

// Export hooks to use in components
export const {
    useLoginMutation,
    useRegisterMutation,
    useLogoutMutation,
    useFetchPublicDataQuery,
    useVerifyOtpMutation,
    useForgotPasswordMutation,
    useSetNewPasswordMutation,
    useUpdateProfileMutation,
    useGetProfileQuery,
    useUpdateEmailMutation,
    useNewEmailOtpMutation,
    useDeleteAccountMutation,
    useGetUnreadNotificationsQuery,
    useGetUserMessagesQuery,
    useSendMessageMutation,
    useSubmitSupportQueryMutation
} = authApi;
