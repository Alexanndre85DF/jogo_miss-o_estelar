import pygame
import random
import sys
import os

# Configurações iniciais
# Detectar se está em um dispositivo móvel
is_mobile = False
try:
    import android
    is_mobile = True
except ImportError:
    pass

# Definir FPS (Frames por Segundo)
FPS = 60

# Configurações de tela
if is_mobile:
    # Obter dimensões da tela do dispositivo
    info = pygame.display.Info()
    WIDTH = info.current_w
    HEIGHT = info.current_h
    # Ajustar tamanho da fonte para telas menores
    FONT_SIZE = int(HEIGHT * 0.04)  # 4% da altura da tela
    NAVESPEED = int(WIDTH * 0.01)  # 1% da largura da tela
    ASTEROID_SPEED = int(HEIGHT * 0.007)  # 0.7% da altura da tela
    STAR_SPEED = int(HEIGHT * 0.005)  # 0.5% da altura da tela
    BULLET_SPEED = int(HEIGHT * 0.02)  # 2% da altura da tela
else:
    WIDTH = 800
    HEIGHT = 600
    FONT_SIZE = 28
    NAVESPEED = 5
    ASTEROID_SPEED = 4
    STAR_SPEED = 3
    BULLET_SPEED = 15

# Inicialização do Pygame
pygame.init()
tela = pygame.display.set_mode((WIDTH, HEIGHT), pygame.FULLSCREEN if is_mobile else 0)
pygame.display.set_caption('Quiz Nave - Estilo Atari')
clock = pygame.time.Clock()
font = pygame.font.SysFont('Arial', FONT_SIZE, bold=True)

# Cores
WHITE = (255, 255, 255)
YELLOW = (255, 255, 0)
RED = (255, 0, 0)
BLUE = (0, 120, 255)
BLACK = (0, 0, 0)

# Classes
class Nave(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        # Tamanho da nave proporcional à tela
        nave_size = int(min(WIDTH, HEIGHT) * 0.05)  # 5% do menor lado da tela
        self.image = pygame.Surface((nave_size, nave_size), pygame.SRCALPHA)
        pygame.draw.polygon(self.image, YELLOW, [
            (nave_size//2, 0),
            (0, nave_size),
            (nave_size, nave_size)
        ])
        self.rect = self.image.get_rect()
        self.rect.centerx = WIDTH // 2
        self.rect.bottom = HEIGHT - int(HEIGHT * 0.02)  # 2% da altura da tela
        self.speed = NAVESPEED
        self.last_shot = pygame.time.get_ticks()
        self.shoot_delay = 200

    def update(self):
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT] and self.rect.left > 0:
            self.rect.x -= self.speed
        if keys[pygame.K_RIGHT] and self.rect.right < WIDTH:
            self.rect.x += self.speed

    def shoot(self):
        now = pygame.time.get_ticks()
        if now - self.last_shot > self.shoot_delay:
            self.last_shot = now
            return Tiro(self.rect.centerx, self.rect.top)
        return None

class Asteroide(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        # Tamanho do asteroide proporcional à tela
        ast_size = int(min(WIDTH, HEIGHT) * 0.04)  # 4% do menor lado da tela
        self.image = pygame.Surface((ast_size, ast_size), pygame.SRCALPHA)
        pygame.draw.circle(self.image, RED, (ast_size//2, ast_size//2), ast_size//2)
        # Adicionar detalhes ao asteroide
        for _ in range(5):
            x = random.randint(0, ast_size-1)
            y = random.randint(0, ast_size-1)
            pygame.draw.circle(self.image, (200, 0, 0), (x, y), 2)
        self.rect = self.image.get_rect()
        self.rect.x = random.randint(0, WIDTH - ast_size)
        self.rect.y = random.randint(-100, -20)
        self.speed = ASTEROID_SPEED

    def update(self):
        self.rect.y += self.speed
        if self.rect.top > HEIGHT:
            self.rect.x = random.randint(0, WIDTH - ast_size)
            self.rect.y = random.randint(-100, -20)

class Estrela(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        # Tamanho da estrela proporcional à tela
        star_size = int(min(WIDTH, HEIGHT) * 0.03)  # 3% do menor lado da tela
        self.image = pygame.Surface((star_size, star_size), pygame.SRCALPHA)
        pygame.draw.circle(self.image, BLUE, (star_size//2, star_size//2), star_size//2)
        # Adicionar brilho à estrela
        for _ in range(4):
            x = random.randint(0, star_size-1)
            y = random.randint(0, star_size-1)
            pygame.draw.circle(self.image, (100, 200, 255), (x, y), 2)
        self.rect = self.image.get_rect()
        self.rect.x = random.randint(0, WIDTH - star_size)
        self.rect.y = random.randint(-100, -20)
        self.speed = STAR_SPEED

    def update(self):
        self.rect.y += self.speed
        if self.rect.top > HEIGHT:
            self.rect.x = random.randint(0, WIDTH - star_size)
            self.rect.y = random.randint(-100, -20)

class Tiro(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        # Tamanho do tiro proporcional à tela
        bullet_width = int(WIDTH * 0.004)  # 0.4% da largura da tela
        bullet_height = int(HEIGHT * 0.03)  # 3% da altura da tela
        self.image = pygame.Surface((bullet_width, bullet_height), pygame.SRCALPHA)
        # Gradiente do tiro
        for i in range(bullet_height):
            alpha = 255 - (i * 10)
            pygame.draw.line(self.image, (255, 255, 255, alpha), (0, i), (0, i+1), bullet_width)
        self.rect = self.image.get_rect()
        self.rect.centerx = x
        self.rect.bottom = y
        self.speed = BULLET_SPEED

    def update(self):
        self.rect.y -= self.speed
        if self.rect.bottom < 0:
            self.kill()

class Explosao(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.images = []
        # Tamanho da explosão proporcional à tela
        max_size = int(min(WIDTH, HEIGHT) * 0.1)  # 10% do menor lado da tela
        for size in range(1, max_size, 2):
            img = pygame.Surface((size*2, size*2), pygame.SRCALPHA)
            pygame.draw.circle(img, (255, 100, 0, 255), (size, size), size)
            self.images.append(img)
        self.index = 0
        self.image = self.images[self.index]
        self.rect = self.image.get_rect()
        self.rect.center = (x, y)
        self.last_update = pygame.time.get_ticks()
        self.frame_rate = 50

    def update(self):
        now = pygame.time.get_ticks()
        if now - self.last_update > self.frame_rate:
            self.last_update = now
            self.index += 1
            if self.index >= len(self.images):
                self.kill()
            else:
                self.image = self.images[self.index]
                self.rect = self.image.get_rect()
                self.rect.center = self.rect.center

# Função para mostrar texto centralizado
def draw_text(surface, text, size, x, y, color=WHITE):
    font = pygame.font.SysFont('Arial', size, bold=True)
    text_surface = font.render(text, True, color)
    text_rect = text_surface.get_rect()
    text_rect.midtop = (x, y)
    surface.blit(text_surface, text_rect)

def draw_mobile_controls(surface):
    # Desenhar controles virtuais para mobile
    if is_mobile:
        # Botão de tiro
        pygame.draw.circle(surface, (100, 100, 100, 128), 
                         (WIDTH - int(WIDTH*0.1), HEIGHT - int(HEIGHT*0.1)), 
                         int(WIDTH*0.05))
        draw_text(surface, "Tiro", int(FONT_SIZE*0.8), 
                 WIDTH - int(WIDTH*0.1), HEIGHT - int(HEIGHT*0.1), WHITE)

# Função principal do jogo
def main():
    fase = 1
    pontos = 0
    quiz_pontos = 0
    running = True
    game_state = 'jogo'  # 'jogo' ou 'quiz' ou 'gameover'
    estrelas_para_pegar = 3
    estrelas_pegas = 0
    pergunta_atual = 0
    nave = Nave()
    all_sprites = pygame.sprite.Group()
    asteroides = pygame.sprite.Group()
    estrelas = pygame.sprite.Group()
    tiros = pygame.sprite.Group()
    explosoes = pygame.sprite.Group()
    all_sprites.add(nave)
    for _ in range(3):
        a = Asteroide()
        all_sprites.add(a)
        asteroides.add(a)
    for _ in range(estrelas_para_pegar):
        e = Estrela()
        all_sprites.add(e)
        estrelas.add(e)

    while running:
        clock.tick(FPS)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                sys.exit()
            if game_state == 'jogo':
                # Controles para PC
                if not is_mobile:
                    if event.type == pygame.KEYDOWN:
                        if event.key == pygame.K_SPACE:
                            tiro = nave.shoot()
                            if tiro:
                                all_sprites.add(tiro)
                                tiros.add(tiro)
                # Controles para Mobile
                if is_mobile:
                    if event.type == pygame.FINGERDOWN:
                        # Verificar se tocou no botão de tiro
                        touch_x = event.x * WIDTH
                        touch_y = event.y * HEIGHT
                        button_x = WIDTH - int(WIDTH*0.1)
                        button_y = HEIGHT - int(HEIGHT*0.1)
                        button_radius = int(WIDTH*0.05)
                        
                        if ((touch_x - button_x)**2 + (touch_y - button_y)**2) <= button_radius**2:
                            tiro = nave.shoot()
                            if tiro:
                                all_sprites.add(tiro)
                                tiros.add(tiro)
            if game_state == 'quiz' and event.type == pygame.KEYDOWN:
                if event.key in [pygame.K_1, pygame.K_2, pygame.K_3, pygame.K_4]:
                    resposta = event.key - pygame.K_1
                    correta = questions[pergunta_atual]['correct']
                    if resposta == correta:
                        quiz_pontos += 500
                        fase += 1
                        estrelas_para_pegar += 1
                        estrelas_pegas = 0
                        # Resetar sprites
                        all_sprites = pygame.sprite.Group()
                        asteroides = pygame.sprite.Group()
                        estrelas = pygame.sprite.Group()
                        tiros = pygame.sprite.Group()
                        explosoes = pygame.sprite.Group()
                        nave = Nave()
                        all_sprites.add(nave)
                        for _ in range(3 + fase//2):
                            a = Asteroide()
                            all_sprites.add(a)
                            asteroides.add(a)
                        for _ in range(estrelas_para_pegar):
                            e = Estrela()
                            all_sprites.add(e)
                            estrelas.add(e)
                        pergunta_atual = (pergunta_atual + 1) % len(questions)
                        game_state = 'jogo'
                    else:
                        game_state = 'gameover'
        if game_state == 'jogo':
            all_sprites.update()
            # Colisão nave-asteroide
            if pygame.sprite.spritecollideany(nave, asteroides):
                game_state = 'gameover'
            # Colisão nave-estrela
            pegas = pygame.sprite.spritecollide(nave, estrelas, True)
            if pegas:
                estrelas_pegas += len(pegas)
                pontos += 100 * len(pegas)
            # Colisão tiro-asteroide
            hits = pygame.sprite.groupcollide(tiros, asteroides, True, True)
            for hit in hits:
                # Criar explosão no local do asteroide
                explosao = Explosao(hit.rect.centerx, hit.rect.centery)
                all_sprites.add(explosao)
                explosoes.add(explosao)
                # Criar novo asteroide
                a = Asteroide()
                all_sprites.add(a)
                asteroides.add(a)
            if estrelas_pegas >= estrelas_para_pegar:
                game_state = 'quiz'
            # Desenho dos controles para mobile
            if is_mobile:
                draw_mobile_controls(tela)
        # Desenho
        tela.fill((10, 10, 30))
        if game_state == 'jogo':
            all_sprites.draw(tela)
            draw_text(tela, f'Fase: {fase}', int(FONT_SIZE*0.8), int(WIDTH*0.1), int(HEIGHT*0.05))
            draw_text(tela, f'Estrelas: {estrelas_pegas}/{estrelas_para_pegar}', int(FONT_SIZE*0.8), WIDTH//2, int(HEIGHT*0.05))
            draw_text(tela, f'Pontos: {pontos + quiz_pontos}', int(FONT_SIZE*0.8), int(WIDTH*0.9), int(HEIGHT*0.05))
            if not is_mobile:
                 draw_text(tela, 'Use as setas para mover, ESPAÇO para atirar. Pegue as estrelas e desvie dos asteroides!', int(FONT_SIZE*0.8), WIDTH//2, HEIGHT-int(HEIGHT*0.05))
        elif game_state == 'quiz':
            q = questions[pergunta_atual]
            draw_text(tela, 'PERGUNTA!', int(FONT_SIZE*1.5), WIDTH//2, int(HEIGHT*0.1), YELLOW)
            draw_text(tela, q['question'], FONT_SIZE, WIDTH//2, int(HEIGHT*0.25))
            for i, alt in enumerate(q['answers']):
                draw_text(tela, f'{i+1}) {alt}', int(FONT_SIZE*0.9), WIDTH//2, int(HEIGHT*0.4) + i*int(HEIGHT*0.08), WHITE)
            draw_text(tela, 'Responda apertando 1, 2, 3 ou 4', int(FONT_SIZE*0.7), WIDTH//2, HEIGHT-int(HEIGHT*0.1), YELLOW)
        elif game_state == 'gameover':
            draw_text(tela, 'GAME OVER', int(FONT_SIZE*2), WIDTH//2, HEIGHT//2-int(HEIGHT*0.1), RED)
            draw_text(tela, f'Pontuação final: {pontos + quiz_pontos}', int(FONT_SIZE*1.2), WIDTH//2, HEIGHT//2)
            draw_text(tela, 'Pressione qualquer tecla para sair', int(FONT_SIZE), WIDTH//2, HEIGHT//2+int(HEIGHT*0.1))
            pygame.display.flip()
            waiting = True
            while waiting:
                for event in pygame.event.get():
                    if event.type == pygame.QUIT:
                        pygame.quit()
                        sys.exit()
                    if event.type == pygame.KEYDOWN:
                        waiting = False
                clock.tick(10)
            pygame.quit()
            sys.exit()
        pygame.display.flip()

if __name__ == '__main__':
    main() 