import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";

import SearchBar from "../components/SearchBar/SearchBar";
import searchReducer from "../redux/slices/searchSlice";
import theme from "../styles/theme";

const renderWithProviders = () => {
  const store = configureStore({
    reducer: {
      search: searchReducer,
    },
  });

  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <SearchBar />
      </ThemeProvider>
    </Provider>
  );
};

describe("SearchBar", () => {
  test("renderiza el input de búsqueda", () => {
    renderWithProviders();

    expect(
      screen.getByPlaceholderText("Busca un artista...")
    ).toBeInTheDocument();
  });

  test("permite escribir en el input", () => {
    renderWithProviders();

    const input = screen.getByPlaceholderText("Busca un artista...");
    fireEvent.change(input, { target: { value: "Coldplay" } });

    expect(input.value).toBe("Coldplay");
  });

  test("permite hacer clic en el botón Buscar", () => {
    renderWithProviders();

    const input = screen.getByPlaceholderText("Busca un artista...");
    const button = screen.getByText("Buscar");

    fireEvent.change(input, { target: { value: "Muse" } });
    fireEvent.click(button);

    // No validamos API, solo que no truene
    expect(input.value).toBe("Muse");
  });
});
