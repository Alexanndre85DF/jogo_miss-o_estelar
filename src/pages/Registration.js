import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const RegistrationContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
`;

const Form = styled(motion.form)`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  width: 100%;
  max-width: 400px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  color: #ff6b6b;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const InputGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #fff;
  font-size: 1.1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #ff6b6b;
    background: rgba(255, 255, 255, 0.15);
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  margin-top: 1rem;
`;

function Registration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    escola: '',
    serie: '',
    turma: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Salvar dados do usuário (pode ser implementado com localStorage ou backend)
    localStorage.setItem('userData', JSON.stringify(formData));
    navigate('/instructions');
  };

  return (
    <RegistrationContainer>
      <Form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
      >
        <Title>Registro do/a Astronauta</Title>
        
        <InputGroup>
          <Label>Nome Completo</Label>
          <Input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
        </InputGroup>

        <InputGroup>
          <Label>Escola</Label>
          <Input
            type="text"
            name="escola"
            value={formData.escola}
            onChange={handleChange}
            required
          />
        </InputGroup>

        <InputGroup>
          <Label>Série</Label>
          <Input
            type="text"
            name="serie"
            value={formData.serie}
            onChange={handleChange}
            required
          />
        </InputGroup>

        <InputGroup>
          <Label>Turma</Label>
          <Input
            type="text"
            name="turma"
            value={formData.turma}
            onChange={handleChange}
            required
          />
        </InputGroup>

        <SubmitButton
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
        >
          Seguir
        </SubmitButton>
      </Form>
    </RegistrationContainer>
  );
}

export default Registration; 