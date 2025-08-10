import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const GameOverContainer = styled.div`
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
  max-width: 500px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  color: #ff6b6b;
  margin-bottom: 2rem;
  font-size: 2.5rem;
`;

const Score = styled.div`
  font-size: 3rem;
  color: white;
  margin: 2rem 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const Message = styled.p`
  color: white;
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const Button = styled(motion.button)`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
  margin: 0.5rem;
`;

const WhatsAppButton = styled(motion.button)`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #25D366, #128C7E);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
  margin: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const EmailButton = styled(motion.button)`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #0078D4, #005A9E);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 120, 212, 0.4);
  margin: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 1rem;
`;

const ShareMessage = styled.div`
  color: white;
  font-size: 1rem;
  margin-top: 1rem;
  opacity: 0.8;
`;

const NameInput = styled.input`
  padding: 0.8rem;
  font-size: 1.1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 1.5rem;
  width: calc(100% - 1.6rem);
  max-width: 300px;
  background-color: rgba(255, 255, 255, 0.9);
  color: #333;
`;

const SaveButton = styled(motion.button)`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: linear-gradient(45deg, #4caf50, #81c784);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
  margin: 0.5rem;
`;

function GameOver() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [userData, setUserData] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [scoreSaved, setScoreSaved] = useState(false);
  const [quizReport, setQuizReport] = useState([]);

  useEffect(() => {
    const finalScore = localStorage.getItem('finalScore');
    const savedUserData = localStorage.getItem('userData');
    const savedQuizReport = localStorage.getItem('quizReport');

    if (finalScore) setScore(parseInt(finalScore));
    if (savedUserData) {
      const parsedData = JSON.parse(savedUserData);
      setUserData(parsedData);
      if (parsedData.nome) {
        setPlayerName(parsedData.nome);
      }
    }
    if (savedQuizReport) {
      setQuizReport(JSON.parse(savedQuizReport));
    }

  }, []);

  const getMessage = () => {
    if (score >= 2500) return "Incrível! Você é um mestre da língua portuguesa!";
    if (score >= 1500) return "Muito bom! Você tem um ótimo conhecimento!";
    if (score >= 500) return "Bom trabalho! Continue praticando!";
    return "Não desanime! Continue estudando!";
  };

  const formatQuizReport = () => {
    if (quizReport.length === 0) return "";

    let reportString = "\n\nRelatório do Quiz:\n";
    quizReport.forEach((item, index) => {
      const status = item.isCorrect ? "✅ Correto" : "❌ Incorreto";
      reportString += `\nQuestão ${index + 1}: ${item.question}\n`;
      reportString += `Sua resposta: ${item.answered} (${status})\n`;
      if (!item.isCorrect) {
        reportString += `Resposta correta: ${item.correct}\n`;
      }
    });
    return reportString;
  };

  const handleSaveScore = () => {
    if (!playerName.trim()) {
      alert('Por favor, digite seu nome para salvar a pontuação.');
      return;
    }

    let savedRanking = JSON.parse(localStorage.getItem('ranking')) || [];
    console.log('Ranking antes de salvar (simplificado):', savedRanking);

    savedRanking.push({ name: playerName.trim(), score: score });

    savedRanking.sort((a, b) => b.score - a.score);

    const topN = 10;
    const finalRanking = savedRanking.slice(0, topN);
    console.log('Ranking final antes de salvar no localStorage (simplificado):', finalRanking);

    localStorage.setItem('ranking', JSON.stringify(finalRanking));
    localStorage.setItem('userData', JSON.stringify({ nome: playerName.trim() }));
    setScoreSaved(true);
    alert('Pontuação salva com sucesso!');
  };

  const handleShare = () => {
    const report = formatQuizReport();
    const message = `🎮 Quiz Língua Portuguesa 🎮\n\n${playerName || 'Jogador'} fez ${score} pontos!\n\n${getMessage()}${report}\n\nVenha testar seus conhecimentos também!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  const handleShareByEmail = () => {
    const report = formatQuizReport();
    const subject = encodeURIComponent('Minha Pontuação e Relatório do Quiz Língua Portuguesa!');
    const body = encodeURIComponent(
      `Olá!\n\nAcabei de fazer ${score} pontos no Quiz Língua Portuguesa!\n${getMessage()}${report}\n\nVenha testar seus conhecimentos e veja se consegue me superar!\n\nLink do jogo: ${window.location.origin}`
    );
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  return (
    <GameOverContainer>
      <Card
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Game Over!</Title>
        <Message>
          {playerName || 'Jogador'}, você fez:
        </Message>
        <Score>{score} pontos</Score>
        <Message>{getMessage()}</Message>

        {!scoreSaved && (
          <>
            <NameInput
              type="text"
              placeholder="Digite seu nome"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
            />
            <SaveButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSaveScore}
            >
              Salvar Pontuação
            </SaveButton>
          </>
        )}

        <ButtonContainer>
          <Button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
          >
            Voltar ao Início
          </Button>
          <WhatsAppButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
          >
            📱 Compartilhar no WhatsApp
          </WhatsAppButton>
          <EmailButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShareByEmail}
          >
            📧 Compartilhar via E-mail
          </EmailButton>
        </ButtonContainer>
        <ShareMessage>
          Compartilhe sua pontuação e desafie seus amigos!
        </ShareMessage>
      </Card>
    </GameOverContainer>
  );
}

export default GameOver; 