import styled from "styled-components";

export const BarContainer = styled.div`
  display: flex;
  gap: 10px;
  padding: 20px;
  background-color: ${({ theme }) => theme.colors.card};
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  border-radius: 10px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 6px;
  color: ${({ theme }) => theme.colors.text};
  background-color: "#b3b3b3";
`;

export const Button = styled.button`
  padding: 10px 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
  }
`;
