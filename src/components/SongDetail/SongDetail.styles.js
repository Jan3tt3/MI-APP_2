import styled from 'styled-components';
import { Link } from "react-router-dom"; 

export const Container = styled.div`
  padding: 1.5rem;
`;

export const DetailContainer = styled.div`
padding: 40px;
background-color: ${({ theme }) => theme.colors.card};
margin: 20px;
border-radius: 10px;
box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

export const BackButton = styled(Link)`
  display: inline-block;
  margin-bottom: 1rem;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: bold;
`;

export const Card = styled.div`
background-color: ${({ theme }) => theme.colors.card};
padding: 15px;
border-radius: 10px;
box-shadow: ${({ destacado }) => destacado ? '0 0 10px gold' : '0 2px 5px rgba(0,0,0,0.1)'};
cursor: pointer;
`;