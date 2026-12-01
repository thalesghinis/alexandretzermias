import React  from 'react'
import Photo from '../../images/ale2.png'
import { 
  StyledHome, 
  StyledBox, 
  StyledWhoAmI, 
  StyledContent, 
  StyledSubject, 
  StyledContact,
  StyledSpan,
  StyledLink,
  StyledTitle,
  StyledAddress,
  StyledBold,
  StyledInsta,
  StyledSpanLink
} from './StyledContact'
import Button from '../Button/Button'


const Contact = () => {

    return (
      <>
        <StyledHome>
          <StyledBox>
          <StyledContent>
            <h1>Contato</h1>
            <span><b>aletzermias@icloud.com</b></span>
            <StyledLink className="rowType" href='https://www.instagram.com/alexandretzermias'>
              <StyledSpanLink>
                  <StyledInsta />Link do Instagram
              </StyledSpanLink>
            </StyledLink>
            
            <StyledAddress>
              <StyledSpan>Consultas presenciais:</StyledSpan>
              <StyledTitle>Clínica Sereny</StyledTitle>
                <span><b><a href='tel:+5511943495073'>(11) 94349-5073</a></b></span>
                  R. Ceará, 112, Jaguariúna - SP
              <StyledLink href='https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Sereny%2C+R.+Cear%C3%A1%2C+112%2C+Jaguari%C3%BAna+-+SP%2C+13911-058'> Endereço no Google Maps <Button as="span">Ver no mapa</Button></StyledLink>
              <hr></hr>
              <StyledTitle>Consultas on-line:</StyledTitle>
                <span><b><a href='tel:+5511943495073'>(11) 94349-5073</a></b></span>
              <hr></hr>
              <StyledSpan>DBT Campinas:</StyledSpan>
              <StyledTitle>Rua Salvador Penteado, 83, Campinas - SP</StyledTitle>
                <span><b><a href='tel:+551931131518'>(19) 3113-1518</a></b></span>
            </StyledAddress>
          
          
           <StyledLink href='https://api.whatsapp.com/send?phone=5511943495073'>
              Entre em contato diretamente pelo WhatsApp
              <Button as="span">Chamar no WhatsApp</Button>
            </StyledLink>
          </StyledContent>
          </StyledBox>
        </StyledHome>
     </>
    )
}

export default Contact;

