import styled from 'styled-components';
import Logo from '../../images/logo-simples.png'

export const StyledHeader = styled.div`
width: 100%;
max-width: 1000px;
height: 70px;
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
background: #fff;
color: #002D4C;
margin: 0 auto;
span {
font-size: 14px;
font-weight: 500;
}

@media (max-width: 844px) {
    padding: 0 16px;
    box-sizing: border-box;
    max-width: 480px;
  }
`;

export const StyledUl = styled.ul`
display: flex;
list-style-type: none;
@media (max-width: 844px) {
    padding: 0;
}
`;

export const StyledLi = styled.li`
margin-left: 10px;
font-family: 'Open Sans', sans-serif;
font-weight: 800;
color: #002D4C;
cursor: pointer;
font-size: 14px;
a {
    color: inherit;
    text-decoration: none;
}
:hover {
    opacity: 0.3;
    transition: all 0.4s ease-in-out;
}
`;

export const StyledLogo = styled.div`
width: 56px;
background-image: url(${Logo});
background-position: center;
height: 64px;
background-size: contain;
background-repeat: no-repeat;
border: none;
`;

export const StyledTeste = styled.header`
padding: 12px 0;
background: #fff;

`;
