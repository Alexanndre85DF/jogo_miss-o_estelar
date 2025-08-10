import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const RankingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start; /* Align items to the start to leave space for the list */
  min-height: 100vh;
  padding: 20px;
  text-align: center;
  color: white; /* Default text color */
`;

const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  width: 100%;
  max-width: 600px; /* Slightly wider card for the list */
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-top: 2rem; /* Space from the top */
`;

const Title = styled.h1`
  font-size: 3rem;
  color: #ff6b6b;
  margin-bottom: 2rem;
`;

const RankingList = styled.ul`
  list-style: none;
  padding: 0;
  width: 100%;
`;

const RankingItem = styled.li`
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem;
  margin-bottom: 0.5rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  font-size: 1.2rem;
  color: white;
`;

const EmptyMessage = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
`;

const HomeButton = styled(motion.button)`
  margin-top: 2rem;
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #6bafff, #8ecaff);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(107, 175, 255, 0.3);
`;

function Ranking() {
  const [rankingData, setRankingData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Read ranking data from localStorage
    const savedRanking = JSON.parse(localStorage.getItem('ranking')) || [];
    console.log('Ranking lido do localStorage:', savedRanking);
    setRankingData(savedRanking);
  }, []);

  return (
    <RankingContainer>
      <Card
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Ranking</Title>
        {rankingData.length > 0 ? (
          <RankingList>
            {rankingData.map((entry, index) => (
              <RankingItem key={index}>
                <span>{index + 1}. {entry.name}</span>
                <span>{entry.score} pontos</span>
              </RankingItem>
            ))}
          </RankingList>
        ) : (
          <EmptyMessage>Nenhuma pontuação registrada ainda.</EmptyMessage>
        )}
        <HomeButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
        >
          Voltar ao Início
        </HomeButton>
      </Card>
    </RankingContainer>
  );
}

export default Ranking; 