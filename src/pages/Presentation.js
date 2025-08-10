import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end; /* Alinhar o conteúdo ao fundo para o efeito de rolagem */
  min-height: 100vh;
  width: 100%;
  height: 100%;
  padding: 20px;
  overflow: hidden; /* Esconder o overflow para o texto que rola */
  position: relative; /* Para posicionar o texto de forma absoluta */
  perspective: 400px; /* Perspectiva para o efeito 3D */
  color: #feda4a; /* Cor de texto clássica de Star Wars */
  font-family: 'Arial', sans-serif; /* Manter uma fonte legível, pode ser ajustado com fontes customizadas */
`;

const crawl = keyframes`
  0% {
    top: 100%;
    transform: rotateX(20deg) scale(1);
  }
  100% {
    top: -300%; /* Ajuste para garantir que o texto saia completamente da tela */
    transform: rotateX(20deg) scale(0.8); /* Reduzir um pouco para dar profundidade */
  }
`;

const CrawlContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: auto; /* A altura será determinada pelo conteúdo */
  transform-origin: 50% 100%;
  animation: ${crawl} 60s linear forwards; /* Ajuste a duração conforme o tamanho do texto */
  text-align: center;
  font-size: 2.5em; /* Tamanho da fonte grande para o efeito */
  line-height: 1.5;
  font-weight: bold;
  padding-bottom: 20vh; /* Espaço extra no final para o texto sumir */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7); /* Sombra para melhorar a legibilidade */
`;

const ContentParagraph = styled.p`
  margin-bottom: 1em; /* Espaço entre os parágrafos */
  font-size: 0.8em; /* Ajuste para o tamanho da fonte */
`;

const SkipButton = styled(motion.button)`
  position: absolute;
  bottom: 20px;
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;
  padding: 0.8rem 2rem;
  font-size: 1.2rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
  z-index: 100; /* Garantir que o botão apareça acima do texto */
`;

function Presentation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSkipButton, setShowSkipButton] = useState(false);

  const originText = [
    `Missão Estelar da Língua Portuguesa" é uma proposta gamificada de aprendizagem desenvolvida com o objetivo de engajar os estudantes da rede estadual do Tocantins e contribuir para a melhoria da qualidade do ensino de Língua Portuguesa nas escolas públicas.`,
    "",
    `A ideia nasceu durante uma reunião entre o Técnico de Currículo da Superintendência Regional de Educação de Gurupi, Alexandre Tolentino, e os professores da Escola Estadual Hercília Carvalho da Silva. Neste encontro, o professor Samuel Rodrigues Barbosa destacou uma importante dificuldade vivenciada por muitos docentes: a baixa motivação dos estudantes diante de atividades avaliativas, especialmente no momento da leitura de textos e resolução de questões. Muitos alunos, por desinteresse ou insegurança, acabam respondendo aleatoriamente, sem se envolver no processo de aprendizagem.`,
    "",
    `Com grande sensibilidade pedagógica, o professor Samuel sugeriu uma estratégia moderna e acessível: a criação de um quiz gamificado de Língua Portuguesa, com perguntas simples e de rápida resposta, com quatro alternativas. O objetivo seria despertar a atenção e o interesse dos alunos, oferecendo uma abordagem mais leve e interativa para, em seguida, permitir que os professores aprofundem os conteúdos em sala de aula.`,
    "",
    `Sensível à escuta dos professores e com o propósito de usar a tecnologia como aliada da aprendizagem, Alexandre Tolentino desenvolveu este jogo como uma ferramenta pedagógica de apoio direto à prática docente. A proposta é oferecer uma experiência divertida, com linguagem próxima da juventude, aproveitando o interesse dos estudantes pelas plataformas digitais, pelos jogos e pelas redes sociais.`,
    "",
    `Mais do que um jogo, esta é uma iniciativa de escuta, parceria e compromisso com a transformação da educação.`,
    "",
    `Aqui, a tecnologia é ponte.`,
    `A gamificação é estratégia.`,
    `O conhecimento... é o destino.`,
    "",
    `Que a força do conhecimento guie sua jornada!`
  ];

  const gameIntroText = [
    `UMA GALÁXIA EM COLAPSO...`,
    "",
    `NO ANO DE 2087, O CONHECIMENTO SOBRE A LÍNGUA PORTUGUESA ESTÁ SE DESFAZENDO EM TODAS AS ESCOLAS DO PLANETA.`,
    "",
    `AS PALAVRAS ESTÃO SUMINDO DOS LIVROS, OS TEXTOS ESTÃO PERDENDO SEU SENTIDO, E NEM OS MEMES FAZEM MAIS RIR...`,
    "",
    `A ORDEM INTERGALÁCTICA DO SABER ENVIA UM ÚLTIMO SINAL:`,
    "",
    `"PRECISAMOS DE UM HERÓI..."`,
    "",
    `VOCÊ, JOVEM ASTRONAUTA, FOI ESCOLHIDO(A) PARA A MAIOR MISSÃO DA HISTÓRIA!`,
    "",
    `A BORDO DA NAVE VERBO 9, SUA MISSÃO É VIAJAR PELOS CONFINS DO UNIVERSO,`,
    `DESVIAR DOS ASTEROIDES DA DESATENÇÃO E CAPTURAR AS ESTRELAS DO CONHECIMENTO.`,
    "",
    `A CADA ESTRELA, UM DESAFIO SERÁ LIBERADO:`,
    `SOMENTE QUEM DOMINA A LÍNGUA PORTUGUESA PODERÁ AVANÇAR PARA O PRÓXIMO NÍVEL.`,
    "",
    `ERRE... E TERÁ QUE RECOMEÇAR SUA JORNADA.`,
    `ACERTE... E SE TORNARÁ UMA LENDA DO SABER.`,
    "",
    `A HORA É AGORA.`,
    `QUE A FORÇA DAS PALAVRAS ESTEJA COM VOCÊ!`
  ];

  const currentText = location.state && location.state.type === 'origin' ? originText : gameIntroText;

  useEffect(() => {
    // Mostrar o botão "Pular" após alguns segundos
    const timer = setTimeout(() => {
      setShowSkipButton(true);
    }, 5000); // Exibir após 5 segundos

    // Navegar para a página inicial após o término da animação
    const animationDuration = 60000; // Deve corresponder à duração da animação no keyframes
    const redirectTimer = setTimeout(() => {
      navigate('/');
    }, animationDuration);

    return () => {
      clearTimeout(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  const handleSkip = () => {
    if (location.state && location.state.type === 'gameIntro') {
      navigate('/game-flow');
    } else {
      navigate('/');
    }
  };

  return (
    <Container>
      <CrawlContainer>
        {currentText.map((paragraph, index) => (
          <ContentParagraph key={index}>{paragraph}</ContentParagraph>
        ))}
      </CrawlContainer>
      {showSkipButton && (
        <SkipButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSkip}
        >
          Pular Apresentação
        </SkipButton>
      )}
    </Container>
  );
}

export default Presentation; 