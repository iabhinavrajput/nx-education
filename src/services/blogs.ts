// src/api/coursesApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';


export const blogsApi = createApi({
    reducerPath: 'blogsApi',
    baseQuery: baseQueryWithAuth,
    endpoints: (builder) => ({
        getAllBlogs: builder.query<any, void>({
            query: () => ({
                url: '/blogs',
                method: 'GET',
            }),
        }),

        getBlogDetails: builder.query<any, string>({
            query: (blogId) => ({
                url: `/get_blog_by_id/${blogId}`,
                method: 'GET',
            }),
            keepUnusedDataFor: 300,
        }),
    }),
});

export const {
    useGetAllBlogsQuery,

    useGetBlogDetailsQuery,
} = blogsApi;
