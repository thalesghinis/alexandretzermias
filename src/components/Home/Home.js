import React  from 'react'
import { 
  StyledHome, 
  StyledBox, 
  StyledWhoAmI, 
  StyledContent, 
  StyledSubject, 
  StyledLink,
  StyledPhoto, 
  StyledWhats,
  StyledPhoto2,
  StyledWhoAmITwo,
  StyledWhoAmIThree,
  StyledGreek,
  StyledCard,
  StyledCardLogo,
  StyledCardText
} from './StyledHome'
import Button from '../Button/Button'
import Logo from '../../images/logo-simples.png'
import {Link} from 'react-router-dom';

const TEXTS = [
  'ὁ βίος βραχὺς, ἡ δὲ τέχνη μακρὴ, ὁ δὲ καιρὸς ὀξὺς, ἡ δὲ πεῖρα σφαλερὴ,  ἡ δὲ κρίσις χαλεπή.',
  'A vida é breve, A arte é longa, A oportunidade passageira, A experiência enganosa, O julgamento difícil',
];

const Home = () => {

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const intervalId = setInterval(() =>
      setIndex(index => index + 1),
      4000 // every 3 seconds
    );
    return () => clearTimeout(intervalId);
  }, []);

    return (
      <>
        <StyledHome>
          <StyledBox>
            <StyledGreek>
                ὁ βίος βραχὺς <span>A vida é breve</span>
            </StyledGreek>
            <StyledGreek>
              ἡ δὲ τέχνη μακρὴ  <span>A arte é longa</span>
            </StyledGreek>
            <StyledGreek>
              ὁ δὲ καιρὸς ὀξὺς  <span>A oportunidade passageira</span>
            </StyledGreek>
            <StyledGreek>
              ἡ δὲ πεῖρα σφαλερὴ <span> A experiência enganosa</span>
            </StyledGreek>
            <StyledGreek>
              ἡ δὲ κρίσις χαλεπή   <span>O julgamento difícil</span>
            </StyledGreek>
            <StyledGreek><cite>- Hipócrates, primeiro aforismo</cite></StyledGreek>
          </StyledBox>
        </StyledHome>
      
        <StyledWhoAmI>
          
        <StyledPhoto role="img" aria-label="Dr. Alexandre Tzermias sorrindo" />
        
          <StyledContent>
            <h1>Dr Alexandre Tzermias</h1>
            <span>Atendimento psiquiátrico humanizado e baseado em evidências científicas para tratamento de pessoas (crianças, adolescentes e adultos) com problemas psiquiátricos (transtornos mentais).</span><br />
            <span>
            A minha marca é enxergar a pessoa, e não apenas  o diagnóstico, mas também não evitar dar diagnósticos quando eles são necessários e sabê-los pode auxiliar a escolher tratamentos que funcionem e ajudem a aliviar o sofrimento.</span><br />
            <span>
            É minha missão contribuir com a disseminação do conhecimento atual, acurado e não pejorativo sobre o Transtorno de Personalidade Borderline e com o desenvolvimento de tratamentos efetivos, baseados em evidência e compassivos como a Terapia Comportamental Dialética (DBT) para esse transtorno, que é um dos mais estigmatizados na saúde mental.</span><br />
              <Link to="/sobre">
                <Button as="span">Conheça minha formação</Button>
              </Link>
          </StyledContent>
        </StyledWhoAmI>
       
        <StyledSubject>
          <StyledContent>
            <h2>Atuação</h2>
              <span className='sectionUp'>
              • Avaliação e tratamento psiquiátrico de crianças e adolescentes 
                (transtornos do neurodesenvolvimento, atraso do desenvolvimento e 
                transtornos mentais da infância e adolescência);
              </span>
              <span className='sectionUp'>
              • Desregulação emocional (pervasiva em adolescentes);
              </span>
              <span className='sectionUp'>
              • Avaliação e tratamento psiquiátrico de adultos 
              (transtornos mentais diversos; especialista em desregulação 
              emocional pervasiva/Transtorno de Personalidade Borderline em adultos; 
              </span>
              <span className='sectionUp'>
              • Tratamento baseado nas guidelines atuais e utilizando, especialmente, 
              princípios da DBT e tratamento com DBT Padrão). 
              </span>
              <span className='sectionUp'>
              Em geral não tenho especialidade na avaliação e tratamento psiquiátrico 
              de idosos (p. ex., casos específicos, doenças neurodegenerativas, 
              síndrome demencial). Porém faço também avaliação e tratamento de casos 
              menos específicos (transtornos mentais comuns, como transtorno de 
              ansiedade e depressão).
            </span>
            <span className='sectionDown'>
              <b>Co-fundador da DBT Campinas</b>
            </span>
          </StyledContent>
        </StyledSubject>

        <StyledWhoAmITwo>
            <StyledContent>
              <StyledCard>
                <StyledCardLogo src={Logo} alt="" />
                <StyledCardText>
                  <strong>Dr. Alexandre<br />Tzermias</strong>
                  <em>Psiquiatra</em>
                  <small>Psicoterapeuta em DBT</small>
                </StyledCardText>
              </StyledCard>
              <StyledWhats>
                <Link to="/contato">
                  <Button as="span">Entrar em contato</Button>
                </Link>
              </StyledWhats>
            </StyledContent>
          <StyledPhoto2 role="img" aria-label="Dr. Alexandre Tzermias sentado em uma poltrona" />
        </StyledWhoAmITwo>
     </>
    )
}

export default Home;