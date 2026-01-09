// src/redux/slices/searchSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSongs = createAsyncThunk(
  "search/fetchSongs",
  async (artist) => {
    const res = await fetch(
      `/api/searchalbum.php?s=${artist}`
    );
    const data = await res.json();
    return data.album || [];
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState: {
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetResults: (state) => {
      state.results = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchSongs.rejected, (state) => {
        state.loading = false;
        state.error = "Error al buscar canciones";
      });
  },
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;
