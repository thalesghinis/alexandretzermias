import React from 'react'
import { StyledHeader, StyledUl, StyledLi, StyledLogo, StyledTeste } from './StyledHeader'
import {Link} from 'react-router-dom';

const Header = () => {
    return (
        <StyledTeste>
            <StyledHeader>
            <Link style={{ textDecoration: 'none'}} to="/" aria-label="Dr. Alexandre Tzermias, página inicial">
                <StyledLogo/>
            </Link>
            <nav aria-label="Principal">
                <StyledUl>
                    <StyledLi><Link to="/">Home</Link></StyledLi>
                    <StyledLi><Link to="/sobre">Sobre</Link></StyledLi>
                    <StyledLi><Link to="/contato">Contato</Link></StyledLi>
                </StyledUl>
            </nav>
            </StyledHeader>
        </StyledTeste>
    )
}

export default Header;