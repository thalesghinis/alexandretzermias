import styled from 'styled-components';
import Photo from '../../images/landscape.png'

export const StyledTitle = styled.h1`
    position: relative;
    margin: 0 auto;
    transform: translate(-200px, -100px);
    color: #fff;
    font-size: 30px;
    font-family: 'Open Sans', sans-serif;
    @media (max-width: 844px) {
        margin: 30px auto;
        transform: none;
        color: #002D4C;
    }
`;

export const StyledImg = styled.div`
    background-image: url(${Photo});
    background-position: center;
    background-size: 100%;
    background-repeat: no-repeat;
    border-radius: 0 0 400px 0 ;
    width: 100%; 
    height: 200px;
    @media (max-width: 844px) {
        display: none;
    }
`;

export const StyledAbout = styled.div`
    color: #002D4C;
    font-family: 'Open Sans', sans-serif;
    margin: 0 auto;
    padding: 0 100px;
    display: flex;
    flex-direction: column;
    width: 100%;
    a {
        color: #3A75A5;
        text-decoration: underline;
    }
    h2 {
        margin-bottom: 0px;
    }
    &.aboutGap {
        gap: 15px;
    }
    &:last-child {
        margin-bottom: 50px;
    }
    @media (max-width: 844px) {
        padding: 0 24px;
        box-sizing: border-box;
        overflow-wrap: anywhere;
    }
`;

export const StyledCV = styled.span`
    font-weight: bold;
`;