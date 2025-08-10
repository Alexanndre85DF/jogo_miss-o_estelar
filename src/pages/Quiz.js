import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { questions } from '../questions';

const QuizContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  height: 100%;
  padding: 20px;
`;

const QuestionCard = styled(motion.div)`
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  width: 100%;
  max-width: 800px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Score = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-radius: 10px;
  color: white;
  font-size: 1.2rem;
  backdrop-filter: blur(5px);
`;

const Question = styled.h2`
  color: #ff6b6b;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  text-align: center;
`;

const AnswerGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;
`;

const AnswerButton = styled(motion.button)`
  padding: 1rem;
  background: ${props => props.isSelected ? '#ff6b6b' : 'rgba(255, 255, 255, 0.1)'};
  color: white;
  border: 2px solid ${props => props.isSelected ? '#ff6b6b' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.isSelected ? '#ff6b6b' : 'rgba(255, 255, 255, 0.2)'};
  }
`;

const PositiveFeedback = styled(motion.div)`
  margin-top: 2rem;
  font-size: 1.5rem;
  color: #ffe066;
  text-align: center;
  font-weight: bold;
  text-shadow: 1px 1px 6px #000;
`;

const NextButton = styled(motion.button)`
  margin-top: 2rem;
  padding: 0.8rem 2.2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #6bffb8, #1ed760);
  color: #222;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(30, 215, 96, 0.2);
`;

// Banco de questões removido. As questões devem ser passadas via props para este componente.
// Exemplo: <Quiz questions={questionsFromScript} ... />

const feedbacks = [
  'Muito bem!',
  'Parabéns!',
  'Você está arrasando!',
  'Continue assim!',
  'Ótimo trabalho!',
  'Mandou bem!',
  'Você é fera!',
  'Excelente!',
  'Show de bola!',
  'Incrível!'
];

function Quiz({ onFinish, fase, totalScore, questions }) {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [usedQuestions, setUsedQuestions] = useState(new Set());
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    // Embaralha todas as questões recebidas via props
    const shuffled = [...(questions || [])].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, [questions]);

  const getNextQuestion = () => {
    // Filtra as questões que ainda não foram usadas
    const availableQuestions = shuffledQuestions.filter((_, index) => !usedQuestions.has(index));
    
    if (availableQuestions.length === 0) {
      // Se todas as questões foram usadas, reseta o conjunto de questões usadas
      setUsedQuestions(new Set());
      return shuffledQuestions[0];
    }
    
    // Seleciona uma questão aleatória das disponíveis
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const questionIndex = shuffledQuestions.indexOf(availableQuestions[randomIndex]);
    setUsedQuestions(prev => new Set([...prev, questionIndex]));
    return availableQuestions[randomIndex];
  };

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    if (answerIndex === shuffledQuestions[currentQuestion].correct) {
      setScore(prev => prev + 500);
      setShowConfetti(true);
      const msg = feedbacks[Math.floor(Math.random() * feedbacks.length)];
      setFeedbackMsg(msg);
      setShowFeedback(true);
    } else {
      localStorage.setItem('finalScore', totalScore || score);
      navigate('/game-over');
    }
  };

  const handleNext = () => {
    setShowConfetti(false);
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (onFinish) {
      onFinish(500);
    } else {
      const nextQuestion = getNextQuestion();
      setCurrentQuestion(shuffledQuestions.indexOf(nextQuestion));
    }
  };

  if (shuffledQuestions.length === 0) return null;

  return (
    <QuizContainer>
      {showConfetti && <Confetti />}
      <Score>Pontuação: {totalScore !== undefined ? totalScore : score}</Score>
      <AnimatePresence mode="wait">
        <QuestionCard
          key={currentQuestion}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <Question>
            {shuffledQuestions[currentQuestion].question}
          </Question>
          <AnswerGrid>
            {shuffledQuestions[currentQuestion].answers.map((answer, index) => (
              <AnswerButton
                key={index}
                isSelected={selectedAnswer === index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                {answer}
              </AnswerButton>
            ))}
          </AnswerGrid>
          {showFeedback && (
            <>
              <PositiveFeedback
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {feedbackMsg}
              </PositiveFeedback>
              <NextButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
              >
                Próximo
              </NextButton>
            </>
          )}
        </QuestionCard>
      </AnimatePresence>
    </QuizContainer>
  );
}

export default Quiz; 