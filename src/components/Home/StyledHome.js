import styled from 'styled-components';
import Capa from '../../images/capa_transparent.jpg'
import Photo from '../../images/alexandre-sorrindo.jpg'
import Photo2 from '../../images/alexandre-sentado.jpg'

export const StyledHome = styled.div`
width: 100%;
background-image: url(${Capa});
background-position: center;
height: 500px;
background-size: 100%;
background-repeat: no-repeat;
border-radius: 0 0 0 400px;
margin-bottom: 50px;
transform: scaleX(-1);
@media (max-width: 844px) {
    height: 56vw;
    background-size: cover;
    margin-bottom: 30px;
    border-radius: 0;
}

`;

export const StyledPhoto = styled.div`
width: 220px;
height: 300px;
background-image: url(${Photo});
background-position: 50% 17%;
background-size: 170%;
background-repeat: no-repeat;
border: 3px solid #002D4C;
@media (max-width: 844px) {
    height: 300px;
}

`;

export const StyledBox = styled.div`
width: 100%;
display: flex;
justify-content: space-between;
padding: 50px;
font-weight: 800;
font-size: 24px;
color: #002D4C;
flex-direction: column;
transform: scaleX(-1);
span {
    color: #002D4C;
    opacity: 0.8;
    font-size: 14px;
}
cite {
    font-size: 18px;
    font-style: normal;
    margin: 10px 0;
}
@media (max-width: 844px) {
        display: none;
  }
`;

export const StyledGreek = styled.p`
font-size: 1.17em;
font-weight: bold;
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0 10px 0 100px;
margin: 5px 0;
`;

export const StyledWhoAmI = styled.div`
width: 80%;
margin: 0 auto;
display: flex;
flex-direction: row;
justify-content: space-around;
color: #002D4C;
align-items: center;

@media (max-width: 844px) {
    display: flex;
    flex-direction: column;
    align-content: center;
    justify-content: center;
    align-items: center;
}
}
`;

export const StyledWhoAmITwo = styled.div`
width: 100%;
margin: 0 auto;
display: flex;
flex-direction: row;
justify-content: space-between;
color: #002D4C;

@media (max-width: 844px) {
    display: flex;
    flex-direction: column;
    align-content: center;
    justify-content: center;
    align-items: center;
}
}
`;

export const StyledWhoAmIThree = styled.div`
width: 100%;
margin: 0 auto;
display: flex;
flex-direction: column;
justify-content: space-between;
color: #002D4C;
span {
    color: red;
}

@media (max-width: 844px) {
    display: flex;
    flex-direction: column;
    align-content: center;
    justify-content: center;
    align-items: center;
}
}
`;


export const StyledContent = styled.div`
width: 50%;
margin-bottom: 30px;
display: flex;
flex-direction: column;
align-items: center;
text-align: center;
justify-content: center;
font-size: 20px;
h1 {
    font-size: 1.5em;
    margin: 0.83em 0;
}
h2 {
    font-size: 2em;
    margin: 0.67em 0;
}
.sectionUp {
    width: 100%;
    margin-bottom: 20px;
    font-size: 18px;
    text-align: initial;
}
.sectionDown {
    width: 100%;
    margin-bottom: 20px;
    font-size: 30px;
}
a {
    color: #002D4C;
    text-decoration: none;
    margin-left: 5px;
}
@media (max-width: 844px) {
    width: 90%;
}
`;

export const StyledSubject = styled.div`
display: flex;
flex-direction: row;
justify-content: space-around;
color: #fff;
width: 100%;
border-radius: 300px 0 0 0;
background-color: #002D4C;
@media (max-width: 844px) {
    border-radius: 0;
}
`;

export const StyledSpan = styled.span`
   font-weight: bold;
   color: #fff;
`;

export const StyledLink = styled.a`
    text-decoration: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    align-content: center;
    justify-content: center;
    font-weight: bold;
    color: #002D4C;
    margin-left: 5px;
`;

export const StyledTitle = styled.span`
    font-weight: bold;
`;

export const StyledWhats = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
   
    a > span {
        font-size: 18px;
        font-weight: 600;
        padding: 14px 36px;
        border-radius: 30px;
    }
    span {
        font-weight: bold;
    }
`;

export const StyledPhoto2 = styled.div`
    background-image: url(${Photo2});
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: inherit;
    width: 500px;
    max-width: 100%;
    box-sizing: border-box;
    height: 548px;
    border: 3px solid #002D4C;
    border-radius: 0 0 0 150px;
`;

export const StyledCard = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(12px, 2vw, 28px);
    margin: 30px 0 20px;
    max-width: 100%;
`;

export const StyledCardLogo = styled.img`
    width: clamp(90px, 13vw, 180px);
    height: auto;
    flex-shrink: 0;
`;

export const StyledCardText = styled.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    padding: 8px 0 8px clamp(12px, 2vw, 28px);
    border-left: 3px solid #4682B4;
    strong {
        font-family: Georgia, 'Times New Roman', serif;
        font-size: clamp(24px, 3vw, 42px);
        font-weight: 600;
        line-height: 1.1;
        color: #002D4C;
    }
    em {
        margin-top: 12px;
        font-style: normal;
        font-weight: 600;
        font-size: clamp(14px, 1.5vw, 20px);
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: #3A75A5;
    }
    small {
        margin-top: 8px;
        font-size: clamp(11px, 1.05vw, 14px);
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #002D4C;
    }
`;
