# Quiz Nave - Jogo Educativo

Um jogo educativo sobre a língua portuguesa, onde você controla uma nave espacial, coleta estrelas e responde perguntas.

## Instalação

### Método 1 - Usando o Executável (Recomendado)
1. Baixe o arquivo `QuizNave.exe` da pasta `dist`
2. Dê duplo clique no arquivo para executar o jogo

### Método 2 - Usando o Código Fonte
1. Instale o Python 3.8 ou superior
2. Instale as dependências:
   ```
   pip install -r requirements.txt
   ```
3. Execute o jogo:
   ```
   python quiz_nave.py
   ```

## Como Jogar
- Use as setas ← e → para mover a nave
- Pressione ESPAÇO para atirar
- Colete as estrelas azuis
- Desvie dos asteroides vermelhos
- Responda as perguntas corretamente para avançar

## Controles
- Setas ← → : Movimentar a nave
- Espaço : Atirar
- 1,2,3,4 : Responder perguntas do quiz

## Requisitos do Sistema
- Windows 7 ou superior
- 100MB de espaço em disco
- Resolução mínima: 800x600

## Características

- Interface moderna e responsiva
- Animações suaves e efeitos visuais
- Sistema de pontuação
- Questões aleatórias
- Feedback imediato
- Design atraente para estudantes

## Como Executar

1. Certifique-se de ter o Node.js instalado em seu computador
2. Clone este repositório
3. Abra o terminal na pasta do projeto
4. Execute os seguintes comandos:

```bash
npm install
npm start
```

O aplicativo será aberto automaticamente no seu navegador padrão.

## Tecnologias Utilizadas

- React
- React Router
- Styled Components
- Framer Motion
- React Confetti

## Estrutura do Projeto

- `/src/pages` - Componentes das páginas principais
- `/src/components` - Componentes reutilizáveis
- `/public` - Arquivos estáticos

## Contribuindo

Sinta-se à vontade para contribuir com o projeto! Você pode:

1. Adicionar mais questões ao banco de dados
2. Melhorar o design
3. Adicionar novas funcionalidades
4. Reportar bugs
5. Sugerir melhorias

## Licença

Este projeto está sob a licença MIT. 

## Atualiação das questões 

Toda vez que tiver que inserir novas questões e ter que carregá-la para depois enviar ao Netlify deverá realizar no terminal este comando.


npm run build

Este comando irá gerar uma nova pasta build (ou atualizar a existente) com suas alterações incluídas.
Finalmente, você faz o deploy no Netlify subindo o conteúdo desta nova pasta build.