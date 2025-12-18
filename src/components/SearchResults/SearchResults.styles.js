import styled from "styled-components";

export const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px;
`;

export const Card = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "destacado",
})`
  background-color: ${({ theme }) => theme.colors.card};
  padding: 15px;
  border-radius: 10px;
  box-shadow: ${({ destacado }) =>
    destacado
      ? "0 0 10px gold"
      : "0 2px 5px rgba(0,0,0,0.1)"};
  cursor: pointer;
`;