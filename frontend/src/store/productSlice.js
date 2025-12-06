import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (params, { rejectWithValue }) => {
    try {
        const response = await api.get('/products/', { params });
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
});

export const fetchProductBySlug = createAsyncThunk('products/fetchProductBySlug', async (slug, { rejectWithValue }) => {
    // Note: My API currently gets by ID. I might need to update API to get by slug or just search.
    // For now assuming get by ID logic isn't fully replaced by slug yet in backend standard get /products/{id}
    // Let's rely on filter by search or add logic later.
    // Wait, the plan said /products/{slug}. Backend has /products/{id}.
    // I should create a get by slug endpoint or search.
    // The current backend product list supports search.
    try {
        // Temporary: Using search to find by slug if needed or just fetch list
        // Actually typical flow: List -> Click -> ID known.
        // If direct link: slug known.
        // Let's just fetch all for now or filter.
        const response = await api.get(`/products?search=${slug}`);
        if (response.data.length > 0) return response.data[0];
        throw new Error("Product not found");
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/categories/');
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
});

const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        categories: [],
        currentProduct: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export default productSlice.reducer;
