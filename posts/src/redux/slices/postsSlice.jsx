import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { postsAPI } from '../../api/postsAPI'
import { createSelector } from '@reduxjs/toolkit';

const initialState = {
    postsList: [],
    localPosts: [],
    postForView: {
        post: null,
        loading: false,
        error: null
    },
    freshPosts: {
        posts: null,
        loading: false,
        error: null,
        loaded: false
    },
    pagination: {
        currentPage: 1,
        totalPages: 1,
        totalCount: 0,
        limit: 10
    },
    loading: false,
    loaded: false,
    error: null
}

export const getPostById = createAsyncThunk(
    'posts/fetchById',
    async (postId, { rejectWithValue }) => {
        try {
            return await postsAPI.fetchById(postId)
        } catch (error) {
            return rejectWithValue(error.message || 'Не удалось загрузить пост')
        }
    }
)

export const getPosts = createAsyncThunk(
    'posts/fetchAll',
    async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
        try {
            return await postsAPI.fetchPosts(page, limit)
        } catch (error) {
            return rejectWithValue(error.message || 'Не удалось загрузить посты')
        }
    }
)

export const getFreshPosts = createAsyncThunk(
    'posts/getFreshPosts',
    async (limit, { rejectWithValue }) => {
        try {
            return await postsAPI.fetchFreshPosts(limit)
        } catch (error) {
            return rejectWithValue(error.message || 'Не удалось загрузить свежие посты')
        }
    }
)

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        editPost: (state, action) => {
            state.localPosts = state.localPosts.map((post) => {
                if (post.id === action.payload.id) {
                    return action.payload;
                }
                return post;
            });

            state.postsList = state.postsList.map((post) => {
                if (post.id === action.payload.id) {
                    return action.payload;
                }
                return post;
            });
        },

        addPost: (state, action) => {
            const newPost = {
                ...action.payload,
                id: new Date().getTime(),
                isLocal: true
            };

            state.localPosts = [newPost, ...state.localPosts];
        },

        showPost: (state, action) => {
            state.postForView = {
                post: action.payload,
                loading: false,
                error: null
            }
        },

        deletePost: (state, action) => {
            const postId = action.payload;

            state.localPosts = state.localPosts.filter(post => post.id !== postId);
            state.postsList = state.postsList.filter(post => post.id !== postId);

            if (state.freshPosts.posts) {
                state.freshPosts.posts = state.freshPosts.posts.filter(post => post.id !== postId);
            }

            if (state.postForView.post && state.postForView.post.id === postId) {
                state.postForView = {
                    post: null,
                    loading: false,
                    error: null
                }
            }
        },

        setPage: (state, action) => {
            state.pagination.currentPage = action.payload;
        },

        setLimit: (state, action) => {
            state.pagination.limit = action.payload;
            state.pagination.currentPage = 1;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getPosts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.loaded = true;
                state.postsList = action.payload.posts;
                state.pagination = {
                    ...state.pagination,
                    totalCount: action.payload.totalCount,
                    totalPages: Math.ceil(action.payload.totalCount / state.pagination.limit),
                    currentPage: action.payload.page
                };
            })
            .addCase(getPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getFreshPosts.pending, (state) => {
                state.freshPosts = {
                    posts: null,
                    loading: true,
                    error: null
                }
            })
            .addCase(getFreshPosts.fulfilled, (state, action) => {
                state.freshPosts = {
                    posts: action.payload,
                    loading: false,
                    error: null,
                    loaded: true
                }
            })
            .addCase(getFreshPosts.rejected, (state, action) => {
                state.freshPosts = {
                    posts: null,
                    loading: false,
                    error: action.payload || "Не удалось загрузить свежие посты"
                }
            })
    }
})

export const {
    editPost,
    addPost,
    showPost,
    deletePost,
    setPage,
    setLimit
} = postsSlice.actions

export const selectAllPosts = createSelector(
    [
        (state) => state.posts.postsList || [],
        (state) => state.posts.localPosts || []
    ],
    (serverPosts, localPosts) => {
        return [...localPosts, ...serverPosts];
    }
);


export const selectFilteredAndSortedPosts = createSelector(
    [
        selectAllPosts,
        (state) => state.filters?.searchQuery || '',
        (state) => state.filters?.sortBy || 'title',
        (state) => state.filters?.sortOrder || 'asc'
    ],
    (allPosts, searchQuery, sortBy, sortOrder) => {

        let filteredPosts = allPosts;

        if (searchQuery.trim()) {
            filteredPosts = allPosts.filter(post =>
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (post.body && post.body.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        const sortedPosts = [...filteredPosts].sort((a, b) => {
            let aValue, bValue;

            switch (sortBy) {
                case 'title':
                    aValue = a.title.toLowerCase();
                    bValue = b.title.toLowerCase();
                    break;
                case 'id':
                    aValue = a.id;
                    bValue = b.id;
                    break;
                default:
                    aValue = a.title.toLowerCase();
                    bValue = b.title.toLowerCase();
            }

            if (sortOrder === 'asc') {
                return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
            } else {
                return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
            }
        });

        return sortedPosts;
    }
);

export const selectFilteredPostsCount = createSelector(
    [selectFilteredAndSortedPosts],
    (filteredPosts) => filteredPosts.length
);

export const selectPostForView = (state) => state.posts.postForView;
export const selectFreshPosts = (state) => state.posts.freshPosts;
export const selectLocalPosts = (state) => state.posts.localPosts;
export const selectServerPosts = (state) => state.posts.postsList;
export const selectPagination = (state) => state.posts.pagination;

export const selectPostsLoading = (state) => state.posts.loading;
export const selectPostsLoaded = (state) => state.posts.loaded;
export const selectPostsError = (state) => state.posts.error;

export default postsSlice.reducer