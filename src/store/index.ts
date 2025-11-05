import { configureStore } from '@reduxjs/toolkit';

import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from '../services/auth';
import { blogsApi } from '../services/blogs';
import { webinarsApi } from '../services/webinar';
import { genericApi } from '../services/genericApi';


export const store = configureStore({
    reducer: {
        // Add RTK Query API reducers
        [authApi.reducerPath]: authApi.reducer,
        [blogsApi.reducerPath]: blogsApi.reducer,
        [webinarsApi.reducerPath]: webinarsApi.reducer,
        [genericApi.reducerPath]: genericApi.reducer,
    },
    // Middleware for caching, re-fetching, etc.
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authApi.middleware, blogsApi.middleware, webinarsApi.middleware, genericApi.middleware),
});

// Required for refetching data when app state changes
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
