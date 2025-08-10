import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const InstructionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  height: 100%;
  padding: 20px;
  text-align: center;
`;

const Card = styled(motion.div)`
  padding: 2rem;
  border-radius: 15px;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  color: #ff6b6b;
  margin-bottom: 2rem;
  font-size: 2.5rem;
`;

const RuleList = styled.ul`
  list-style: disc inside;
  padding: 0;
  margin: 0 0 2rem 0;
  text-align: left;
`;

const RuleItem = styled(motion.li)`
  color: white;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  display: list-item;
  text-align: left;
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
`;

function Instructions() {
  const navigate = useNavigate();

  const rules = [
    "Antes de cada pergunta, você deverá controlar uma nave no espaço",
    "Você terá 3 vidas. Ao colidir com um asteroide, você perderá uma vida, mas se tornará invencível por um curto período. O jogo termina se você perder todas as vidas.",
    "Colete as estrelas (cada uma vale 100 pontos) e desvie dos asteroides",
    "Ao coletar a quantidade necessária de estrelas, responderá uma pergunta de língua portuguesa",
    "A cada fase, os asteroides ficarão progressivamente mais rápidos.",
    "Cada resposta correta vale 500 pontos",
    "O jogo continua até você errar uma questão",
    "Tente fazer a maior pontuação possível!",
    "Compare sua pontuação com seus amigos"
  ];

  return (
    <InstructionsContainer>
      <Card
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Como Jogar</Title>
        <RuleList>
          {rules.map((rule, index) => (
            <RuleItem
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {rule}
            </RuleItem>
          ))}
        </RuleList>
        <StartButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/presentation', { state: { type: 'gameIntro' } })}
        >
          Começar Quiz!
        </StartButton>
      </Card>
    </InstructionsContainer>
  );
}

export default Instructions; 