import { screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import Library from "../components/Library/Library";
import libraryReducer from "../redux/slices/librarySlice";
import { render } from "@testing-library/react";

const theme = {
  colors: {
    card: "#fff",
    text: "#000",
  },
};

const renderWithStore = (libraryState) => {
  const store = configureStore({
    reducer: { library: libraryReducer },
    preloadedState: { library: libraryState },
  });

  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <Library />
      </ThemeProvider>
    </Provider>
  );
};

describe("Library", () => {
  test("muestra mensaje cuando la biblioteca está vacía", () => {
    renderWithStore([]);

    expect(
      screen.getByText("No hay canciones en tu biblioteca")
    ).toBeInTheDocument();
  });

  test("renderiza canciones en la biblioteca", () => {
    renderWithStore([
      { id: "1", title: "Yellow", artist: "Coldplay" },
    ]);

    expect(screen.getByText(/Yellow/i)).toBeInTheDocument();
    expect(screen.getByText(/Coldplay/i)).toBeInTheDocument();
  });

  test("elimina una canción al hacer clic en Eliminar", () => {
    renderWithStore([
      { id: "1", title: "Yellow", artist: "Coldplay" },
    ]);

    fireEvent.click(screen.getByText("Eliminar"));

    expect(
      screen.getByText("No hay canciones en tu biblioteca")
    ).toBeInTheDocument();
  });
});
