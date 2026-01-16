import { describe, test, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import SearchResults from "../components/SearchResults/SearchResults";
import { renderWithProviders } from "./test-utils";

describe("SearchResults", () => {
  test("renderiza la lista de álbumes", () => {
    renderWithProviders(<SearchResults />, {
      preloadedState: {
        search: {
          results: [
            {
              idAlbum: "1",
              strAlbum: "Parachutes",
              strArtist: "Coldplay",
            },
          ],
          loading: false,
          error: null,
        },
        library: [],
      },
    });

    expect(screen.getByText(/Parachutes/i)).toBeInTheDocument();
    expect(screen.getByText(/Coldplay/i)).toBeInTheDocument();
  });

  test("agrega un álbum a la biblioteca al hacer clic", () => {
    const store = renderWithProviders(<SearchResults />, {
      preloadedState: {
        search: {
          results: [
            {
              idAlbum: "1",
              strAlbum: "Parachutes",
              strArtist: "Coldplay",
            },
          ],
          loading: false,
          error: null,
        },
        library: [],
      },
    }).store;

    fireEvent.click(
      screen.getByText(/Agregar a mi biblioteca/i)
    );

    const state = store.getState();

    expect(state.library.length).toBe(1);
    expect(state.library[0].title).toBe("Parachutes");
  });
});
