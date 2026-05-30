import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE = 'https://fakestoreapi.com'

export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${BASE}/products`)
    return data
  } catch (err) { return rejectWithValue(err.message) }
})

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${BASE}/products/categories`)
    return data
  } catch (err) { return rejectWithValue(err.message) }
})

export const fetchProductsByCategory = createAsyncThunk('products/fetchByCategory', async (category, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${BASE}/products/category/${category}`)
    return data
  } catch (err) { return rejectWithValue(err.message) }
})

export const fetchProductById = createAsyncThunk('products/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${BASE}/products/${id}`)
    return data
  } catch (err) { return rejectWithValue(err.message) }
})

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    selectedProduct: null,
    loading: false,
    error: null,
    searchQuery: '',
    selectedCategory: 'all',
    sortBy: 'default',
  },
  reducers: {
    setSearchQuery: (state, action) => { state.searchQuery = action.payload },
    setSelectedCategory: (state, action) => { state.selectedCategory = action.payload },
    setSortBy: (state, action) => { state.sortBy = action.payload },
    clearSelectedProduct: (state) => { state.selectedProduct = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.items = action.payload })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload })
      .addCase(fetchProductsByCategory.pending, (state) => { state.loading = true })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => { state.loading = false; state.items = action.payload })
      .addCase(fetchProductsByCategory.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(fetchProductById.pending, (state) => { state.loading = true })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.loading = false; state.selectedProduct = action.payload })
      .addCase(fetchProductById.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  },
})

export const { setSearchQuery, setSelectedCategory, setSortBy, clearSelectedProduct } = productSlice.actions
export default productSlice.reducer
