import styled from 'styled-components';

export const StyledFooter = styled.footer`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-content: center;
    margin: 0 auto;
    flex-wrap: wrap;
    min-height: 60px;
    background-color: #002D4C;;
`;

export const StyledInfo = styled.span`
    color: #fff;
    font-size: 12px;
    a {
        color: #fff;
        font-weight: bold;
        text-decoration: none;
    }
    a:hover {
        color: #A9C4DA;
    }
    @media (max-width: 844px) {
        padding: 0 50px;
      }
    
`;
