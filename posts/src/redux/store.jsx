import { configureStore } from '@reduxjs/toolkit';
import postReducer from './slices/postsSlice';
import authReducer from './slices/authSlice';
import filtersReducer from './slices/filterSlice';

export const store = configureStore({
    reducer: {
        posts: postReducer,
        auth: authReducer,
        filters: filtersReducer
    }
});