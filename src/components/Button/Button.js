import React from 'react'
import { StyledButton } from './StyledButton'

// Dentro de um link, use as="span": botão dentro de <a> é HTML inválido.
const Button = ({ as, onClick, children }) => {
    return (
      <StyledButton as={as} type={as ? undefined : 'button'} onClick={onClick}>
        {children}
      </StyledButton>
    );
  };

  export default Button;