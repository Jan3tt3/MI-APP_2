import styled from "styled-components";

export const LibraryContainer = styled.div`
  margin-top: 30px;
`;

export const SongCard = styled.div`
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);

  p {
    margin: 5px 0;
  }

  button {
    margin-top: 10px;
    background-color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 6px 12px;
    border-radius: 6px;
    color: white;
    cursor: pointer;

    &:hover {
      background-color: ${({ theme }) => theme.colors.secondary};
    }
  }
`;
