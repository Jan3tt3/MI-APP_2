// src/test/App.test.jsx
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";

import App from "../App";
import theme from "../styles/theme";

// reducers
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";

const renderApp = () => {
  const store = configureStore({
    reducer: {
      library: libraryReducer,
      search: searchReducer,
    },
  });

  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </Provider>
  );
};

test("renderiza los componentes principales", () => {
  renderApp();

  expect(screen.getByText("Biblioteca Musical")).toBeInTheDocument();
  expect(
    screen.getByPlaceholderText("Busca un artista...")
  ).toBeInTheDocument();
  expect(
    screen.getByText("No hay canciones en tu biblioteca")
  ).toBeInTheDocument();
});
