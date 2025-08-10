import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Instructions from './pages/Instructions';
import Quiz from './pages/Quiz';
import GameOver from './pages/GameOver';
import Presentation from './pages/Presentation';
import SpaceGame from './pages/SpaceGame';
import Ranking from './pages/Ranking';
import { questions } from './questions';

const AppContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  color: white;
  position: relative;
  background:
    linear-gradient(135deg, rgba(26,26,46,0) 0%, rgba(22,33,62,0) 100%),
    url('/capa.png') no-repeat center center fixed;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
`;

// Novo componente para controlar o fluxo entre SpaceGame e Quiz
function GameFlow() {
  const [fase, setFase] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [lastSpaceScore, setLastSpaceScore] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Gerar e salvar um sessionId único para esta sessão de jogo
    if (!sessionStorage.getItem('sessionId')) {
      sessionStorage.setItem('sessionId', Date.now().toString());
    }
  }, []);

  // Quando terminar o SpaceGame, vai para o Quiz
  const handleSpaceFinish = (score) => {
    setLastSpaceScore(score);
    setTotalScore(prev => prev + score);
    setShowQuiz(true);
  };

  // Quando terminar o Quiz, volta para o SpaceGame (próxima fase)
  const handleQuizFinish = (score) => {
    setQuizScore(prev => prev + score);
    setFase(prev => prev + 1);
    setShowQuiz(false);
  };

  // Se for Game Over, resetar tudo
  React.useEffect(() => {
    if (location.pathname === '/game-over') {
      setFase(1);
      setTotalScore(0);
      setQuizScore(0);
      setShowQuiz(false);
    }
  }, [location.pathname]);

  return (
    <>
      {!showQuiz ? (
        <SpaceGame
          fase={fase}
          totalScore={totalScore + quizScore}
          onFinish={handleSpaceFinish}
        />
      ) : (
        <Quiz
          fase={fase}
          totalScore={totalScore + quizScore}
          onFinish={handleQuizFinish}
          questions={questions}
        />
      )}
    </>
  );
}

function App() {
  const audioRef = useRef(new Audio('/espaco.mp3'));

  const playBackgroundAudio = () => {
    if (audioRef.current.paused) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(e => console.error("Erro ao reproduzir áudio de fundo:", e));
    }
  };

  useEffect(() => {
    // Pausar e resetar o áudio ao desmontar o componente App (ao fechar o app)
    return () => {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    };
  }, []);

  return (
    <Router>
      <AppContainer>
        <Routes>
          <Route path="/" element={<Home playAudio={playBackgroundAudio} />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/instructions" element={<Instructions />} />
          <Route path="/game-flow" element={<GameFlow />} />
          <Route path="/game-over" element={<GameOver />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="/ranking" element={<Ranking />} />
        </Routes>
      </AppContainer>
    </Router>
  );
}

export default App; 