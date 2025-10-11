import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    searchQuery: '',
    sortBy: 'title',
    sortOrder: 'asc' 
};

export const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
        setSortOrder: (state, action) => {
            state.sortOrder = action.payload;
        },
        resetFilters: (state) => {
            state.searchQuery = '';
            state.sortBy = 'title';
            state.sortOrder = 'asc';
        }
    }
});

export const {
    setSearchQuery,
    setSortBy,
    setSortOrder,
    resetFilters
} = filtersSlice.actions;

export const selectSearchQuery = (state) => state.filters.searchQuery;
export const selectSortBy = (state) => state.filters.sortBy;
export const selectSortOrder = (state) => state.filters.sortOrder;
export const selectAllFilters = (state) => state.filters;

export default filtersSlice.reducer;