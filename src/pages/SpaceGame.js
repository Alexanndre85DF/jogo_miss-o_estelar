import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const WIDTH = 800;
const HEIGHT = 600;
const NAVESPEED = 3;
const ASTEROID_SPEED = 2;
const STAR_SPEED = 1;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function SpaceGame({ onFinish, fase = 1, totalScore = 0 }) {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('playing'); // 'playing', 'done', 'gameover'
  const [estrelasPegas, setEstrelasPegas] = useState(0);
  const [estrelasParaPegar, setEstrelasParaPegar] = useState(fase + 2);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [invincible, setInvincible] = useState(true);
  const [keys, setKeys] = useState({});
  const asteroidsRef = useRef([]);
  const starsRef = useRef([]);
  const naveRef = useRef({ x: WIDTH/2-20, y: HEIGHT-60, w: 40, h: 30, dx: 0, dy: 0 });
  const navigate = useNavigate();

  // Inicializa asteroides, estrelas e nave
  useEffect(() => {
    let asts = [];
    let navePos = { x: WIDTH/2-20, y: HEIGHT-60, w: 40, h: 30, dx: 0, dy: 0 };
    const numAsteroides = 6 + fase; // mais asteroides a cada fase
    const numEstrelas = 3; // sempre 3 estrelas simultâneas
    const maxAsteroidSpeed = ASTEROID_SPEED + (fase > 5 ? (fase - 5) * 0.7 : 0); // increases only from fase 6 onwards
    for (let i = 0; i < numAsteroides; i++) {
      let tries = 0;
      let a;
      do {
        const angle = Math.random() * 2 * Math.PI;
        const speed = 1 + Math.random() * maxAsteroidSpeed;
        a = {
          x: randomInt(0, WIDTH-30),
          y: randomInt(-100, HEIGHT / 2),
          r: 15,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed
        };
        tries++;
      } while (
        Math.abs((a.x + a.r) - (navePos.x + navePos.w/2)) < a.r + navePos.w/2 + 10 &&
        Math.abs((a.y + a.r) - (navePos.y + navePos.h/2)) < a.r + navePos.h/2 + 10 &&
        tries < 10
      );
      asts.push(a);
    }
    let sts = [];
    for (let i = 0; i < numEstrelas; i++) {
      sts.push({
        x: randomInt(0, WIDTH-20),
        y: randomInt(-150, -40),
        r: 10,
        speed: STAR_SPEED
      });
    }
    asteroidsRef.current = asts;
    starsRef.current = sts;
    naveRef.current = { x: WIDTH/2-20, y: HEIGHT-60, w: 40, h: 30, dx: 0, dy: 0 };
    setScore(0);
    setEstrelasPegas(0);
    setEstrelasParaPegar(fase + 2);
    setKeys({});
    setLives(3);
    setInvincible(true);
    setTimeout(() => setInvincible(false), 1000);
    // eslint-disable-next-line
  }, [fase]);

  // Controle do teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeys(k => ({ ...k, [e.key]: true }));
    };
    const handleKeyUp = (e) => {
      setKeys(k => ({ ...k, [e.key]: false }));
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Loop do jogo
  useEffect(() => {
    if (gameState !== 'playing') return;
    const ctx = canvasRef.current.getContext('2d');
    let animation;
    let estrelasPegasState = estrelasPegas;
    let scoreState = score;
    function draw() {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.save();
      ctx.translate(naveRef.current.x + naveRef.current.w/2, naveRef.current.y + naveRef.current.h/2);
      ctx.beginPath();
      ctx.moveTo(-naveRef.current.w/2, naveRef.current.h/2);
      ctx.lineTo(0, -naveRef.current.h/2);
      ctx.lineTo(naveRef.current.w/2, naveRef.current.h/2);
      ctx.closePath();
      ctx.fillStyle = invincible ? '#6bafff88' : '#6bafff';
      ctx.fill();
      ctx.restore();
      asteroidsRef.current.forEach(a => {
        ctx.beginPath();
        ctx.arc(a.x + a.r, a.y + a.r, a.r, 0, 2*Math.PI);
        ctx.fillStyle = '#ff6b6b';
        ctx.fill();
      });
      starsRef.current.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x + s.r, s.y + s.r, s.r, 0, 2*Math.PI);
        ctx.fillStyle = '#ffe066';
        ctx.fill();
      });
      ctx.fillStyle = '#fff';
      ctx.font = '20px Arial';
      ctx.fillText(`Estrelas: ${estrelasPegasState}/${fase + 2}`, 30, 30);
      ctx.fillText(`Nível: ${fase}`, 30, 60);
      ctx.fillText(`Vidas: ${lives}`, WIDTH/2 - 50, 30);
      ctx.fillText(`Pontuação: ${totalScore + scoreState}`, WIDTH-200, 30);
      ctx.fillText('Use as setas para mover. Pegue as estrelas e desvie dos asteroides!', WIDTH/2-250, HEIGHT-20);
    }
    function update() {
      // Nave
      let dx = 0, dy = 0;
      if (keys['ArrowLeft']) dx = -NAVESPEED;
      if (keys['ArrowRight']) dx = NAVESPEED;
      if (keys['ArrowUp']) dy = -NAVESPEED;
      if (keys['ArrowDown']) dy = NAVESPEED;
      naveRef.current.x = Math.max(0, Math.min(WIDTH-naveRef.current.w, naveRef.current.x + dx));
      naveRef.current.y = Math.max(0, Math.min(HEIGHT-naveRef.current.h, naveRef.current.y + dy));
      // Asteroides
      asteroidsRef.current.forEach(a => {
        a.x += a.speedX;
        a.y += a.speedY;
        // Quica nas bordas
        if (a.x < 0 || a.x > WIDTH-30) a.speedX *= -1;
        if (a.y < 0 || a.y > HEIGHT-30) a.speedY *= -1;
      });
      // Estrelas: sempre manter 3 caindo
      while (starsRef.current.length < 3) {
        starsRef.current.push({
          x: randomInt(0, WIDTH-20),
          y: randomInt(-150, -40),
          r: 10,
          speed: STAR_SPEED
        });
      }
      starsRef.current.forEach(s => {
        s.y += s.speed;
      });
      // Remover estrelas que saíram da tela
      starsRef.current = starsRef.current.filter(s => s.y <= HEIGHT);
      // Colisão nave-asteroide
      if (!invincible) {
        for (let a of asteroidsRef.current) {
          let cx = naveRef.current.x + naveRef.current.w/2;
          let cy = naveRef.current.y + naveRef.current.h/2;
          let ax = a.x + a.r;
          let ay = a.y + a.r;
          let dist = Math.sqrt((cx-ax)**2 + (cy-ay)**2);
          if (dist < a.r + naveRef.current.w/2 - 5) {
            setLives(prevLives => {
              if (prevLives - 1 <= 0) {
                setGameState('gameover');
                return 0;
              } else {
                setInvincible(true);
                setTimeout(() => setInvincible(false), 1500);
                return prevLives - 1;
              }
            });
            return;
          }
        }
      }
      // Colisão nave-estrela (qualquer toque)
      let pegou = false;
      starsRef.current = starsRef.current.filter(s => {
        let cx = naveRef.current.x + naveRef.current.w/2;
        let cy = naveRef.current.y + naveRef.current.h/2;
        let sx = s.x + s.r;
        let sy = s.y + s.r;
        let dist = Math.sqrt((cx-sx)**2 + (cy-sy)**2);
        if (dist < naveRef.current.w/2 + s.r) {
          pegou = true;
          return false;
        }
        return true;
      });
      if (pegou) {
        estrelasPegasState++;
        scoreState += 100;
        setEstrelasPegas(estrelasPegasState);
        setScore(scoreState);
      }
      // Fim da fase
      if (estrelasPegasState >= fase + 2) {
        setScore(scoreState);
        setEstrelasPegas(estrelasPegasState);
        setTimeout(() => setGameState('done'), 500);
        return;
      }
    }
    function loop() {
      update();
      draw();
      if (gameState === 'playing') {
        animation = requestAnimationFrame(loop);
      }
    }
    loop();
    return () => cancelAnimationFrame(animation);
    // eslint-disable-next-line
  }, [gameState, keys, fase, invincible, totalScore, lives]);

  // Quando termina a fase
  useEffect(() => {
    if (gameState === 'done') {
      setTimeout(() => {
        onFinish(score);
      }, 800);
    }
    // eslint-disable-next-line
  }, [gameState]);

  // Game Over
  useEffect(() => {
    if (gameState === 'gameover') {
      localStorage.setItem('finalScore', totalScore + score);
      setTimeout(() => {
        navigate('/game-over');
      }, 1200);
    }
    // eslint-disable-next-line
  }, [gameState]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} style={{ border: '3px solid #fff', background: 'transparent', borderRadius: 16, marginTop: 32 }} />
      {gameState === 'gameover' && <h2 style={{ color: '#ff6b6b', marginTop: 24 }}>Game Over!</h2>}
    </div>
  );
}

export default SpaceGame; 