import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";

export function renderWithProviders(
  ui,
  {
    preloadedState = {},
    store = configureStore({
      reducer: {
        library: libraryReducer,
        search: searchReducer,
      },
      preloadedState,
    }),
  } = {}
) {
  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
}
