import styled from 'styled-components';
import Capa from '../../images/landscape2.png'
import Insta from '../../images/instagram.png'
import Ornament from '../../images/ornament.png'

export const StyledHome = styled.div`
width: 100%;
background-image: linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3)), url(${Capa});
background-position: center;
background-repeat: no-repeat;
background-size: cover;
min-height: 100vh;
overflow: hidden;
hr {
    width: 300px;
    height: 2px;
    background-color: #002D4C;
    border: none;
    max-width: 100%;
}
`;

export const StyledBox = styled.div`
width: 100%;
background-image: url(${Ornament});
opacity: 1;
background-position: right;
background-repeat: no-repeat;
background-color: #fff;
width: 500px;
height: 735px;
margin: 50px auto;
border-radius: 50px;
@media (max-width: 844px) {
    width: calc(100% - 32px);
    max-width: 500px;
    height: auto;
    min-height: 700px;
    margin: 24px auto;
    padding: 10px 16px 30px;
    box-sizing: border-box;
    border-radius: 30px;
}
`;

export const StyledContent = styled.div`
margin: 0 auto;
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
gap: 20px;
h1 {
    font-size: 1.5em;
    margin: 0.83em 0;
}
span {
    text-align: center;
}
@media (max-width: 844px) {
    gap: 20px;
}

`;

export const StyledContact = styled.div`
margin: 0 auto;
display: flex;
flex-direction: column;
color: #000;
align-items: center;
`;

export const StyledSpan = styled.span`
font-weight: bold;
color: #000;
`;

export const StyledSpanLink = styled.span`
text-decoration: none;
display: flex;
flex-direction: row;
gap: 10px;
align-items: center;
font-weight: bold;
color: #000;
`;


export const StyledLink = styled.a`
text-align: center;
text-decoration: none;
display: flex;
flex-direction: column;
align-items: center;
font-weight: bold;
color: #000;
  
`;

export const StyledTitle = styled.span`
font-weight: bold;
`;

export const StyledAddress = styled.div`
text-align: center;
border: 1px solid #002D4C;
border-radius: 20px;
display: flex;
flex-direction: column;
padding: 20px;
gap: 10px;
a {
    color: #002D4C;
    text-decoration: none;
}
@media (max-width: 844px) {
    gap: 15px;
    width: 100%;
    max-width: 400px;
    box-sizing: border-box;
    text-align: center;
    background-color: #fff;
}
`;

export const StyledBold = styled.span`
font-weight: bold;
@media (max-width: 844px) {
    
}
`;

export const StyledInsta = styled.span`
display: block;
width: 20px;
background-image: url(${Insta});
background-position: center;
height: 20px;
background-size: 100%;
background-repeat: no-repeat;
border: none;
`;

