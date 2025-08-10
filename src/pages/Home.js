import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  text-align: center;
  position: relative; /* Needed for absolute positioning of the video */
  overflow: hidden; /* Hide overflowing video */
`;

const BackgroundVideo = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; /* Cover the entire container */
  z-index: -1; /* Place behind other content */
`;

const ContentContainer = styled.div`
  position: relative; /* Position content above the video */
  z-index: 1; /* Ensure content is layered above the video */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  color: white;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.7), 0 0 20px rgba(255, 255, 255, 0.5), 0 0 30px rgba(255, 255, 255, 0.3);
  margin-bottom: 2rem;
  font-family: 'Arial', sans-serif;
  font-weight: bold;
  letter-spacing: 0.05em;
`;

const Subtitle = styled(motion.p)`
  font-size: 1.5rem;
  color: white;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
  margin-bottom: 3rem;
  font-family: 'Arial', sans-serif;
  font-weight: normal;
  letter-spacing: 0.03em;
`;

const StartButton = styled(motion.button)`
  padding: 1rem 2rem;
  font-size: 1.5rem;
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

const PresentationButton = styled(motion.button)`
  margin-top: 1.5rem;
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  background: linear-gradient(45deg, #6bafff, #8ecaff);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(107, 175, 255, 0.3);
`;

const RankingButton = styled(motion.button)`
  margin-top: 1rem;
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  background: linear-gradient(45deg, #ffaf6b, #ffcf8e);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 175, 107, 0.3);
`;

const Footer = styled.footer`
  position: fixed;
  bottom: 20px;
  font-size: 1.2rem;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  z-index: 1; /* Ensure footer is above the video */
`;

function Home({ playAudio }) {
  const navigate = useNavigate();

  const handleStartGame = () => {
    playAudio();
    navigate('/instructions');
  };

  const handlePresentation = () => {
    playAudio();
    navigate('/presentation', { state: { type: 'origin' } });
  };

  const handleRanking = () => {
    playAudio();
    navigate('/ranking');
  };

  return (
    <HomeContainer>
      <BackgroundVideo autoPlay loop muted>
        <source src="/capa.mp4" type="video/mp4" />
        Seu navegador não suporta o elemento de vídeo.
      </BackgroundVideo>
      <ContentContainer>
        <Title
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Missão Estelar da Língua Portuguesa
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Que a força do conhecimento guie sua jornada.
        </Subtitle>
        <StartButton
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartGame}
        >
          Vamos Começar!
        </StartButton>
        <PresentationButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={handlePresentation}
        >
          Origem do Jogo
        </PresentationButton>
        <RankingButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleRanking}
        >
          Ranking
        </RankingButton>
      </ContentContainer>
      <Footer>
        Criado por Alexandre Tolentino @2025
      </Footer>
    </HomeContainer>
  );
}

export default Home; 
