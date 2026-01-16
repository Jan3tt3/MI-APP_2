import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import Header from "../components/Header/Header";
import theme from "../styles/theme";

const renderWithTheme = () =>
  render(
    <ThemeProvider theme={theme}>
      <Header />
    </ThemeProvider>
  );

describe("Header component", () => {
  test("se renderiza correctamente el título de la aplicación", () => {
    renderWithTheme();

    expect(
      screen.getByText("Biblioteca Musical")
    ).toBeInTheDocument();
  });

  test("no muestra contenido adicional no esperado", () => {
    renderWithTheme();

    expect(screen.queryByText("Buscar")).not.toBeInTheDocument();
    expect(screen.queryByText("Eliminar")).not.toBeInTheDocument();
  });
});
