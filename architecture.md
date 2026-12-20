# Vamos à Arca — arquitetura e direção visual

## Produto
Website editorial infantil do projeto bíblico Vamos à Arca. A primeira versão é um site estático em HTML, CSS e JavaScript servido diretamente na porta 3000, sem autenticação, base de dados ou backend.

## Direção escolhida
A direção visual confirmada é uma **arca editorial com recortes de papel e energia de caderno de aventuras**. A interface combina a sensação de um livro infantil ilustrado com uma pequena publicação independente: blocos orgânicos, cor forte, tipografia redonda e micro-interações que convidam à descoberta.

### Princípios
- **Alegria com propósito:** cores calorosas e linguagem simples, sem infantilizar adultos.
- **Descoberta progressiva:** cada secção funciona como uma nova página da viagem.
- **Feito à mão:** pequenos desalinhamentos, fitas, círculos, ondas e rabiscos dão carácter.
- **Clareza primeiro:** os cartões têm ações evidentes, contraste alto e cópia curta.

### Filosofia de cor
O verde-teal é a cor de pertença da Arca: transmite cuidado e confiança. Coral e amarelo são usados como gestos de entusiasmo; lilás e azul introduzem o universo de jogos e imaginação. O fundo marfim funciona como papel e evita o branco frio de um produto genérico.

### Layout
A composição é editorial e assimétrica, com áreas de texto que se equilibram com ilustrações circulares, prateleiras de livros e cartões de atividades. O conteúdo não fica preso a uma grelha rígida: hero, secções e CTA usam recortes, ondas e sobreposições para sugerir movimento.

### Elementos assinatura
1. Marca em forma de pequeno selo com estrela, combinada com o wordmark em duas linhas.
2. Onda de água teal na transição do hero para o ticker.
3. Cartões com fitas, selos circulares, rabiscos e pequenos símbolos tipográficos.

### Interação e animação
- Revelação suave no scroll com `IntersectionObserver`.
- Tilt muito subtil nos cartões de livros e no hero com pointer move.
- Brilho de cursor difuso, ticker horizontal e micro-levitação no hover.
- Modal de download com estado de “quase pronto”, sem simular download real.
- Respeito por `prefers-reduced-motion`.

### Tipografia
- **Baloo 2:** títulos, números, wordmark e voz editorial infantil.
- **Nunito Sans:** corpo, navegação, labels e UI.
- Títulos em caixa normal, com tracking apertado e linhas curtas. Labels em maiúsculas com tracking generoso para orientar a leitura.

### Brand essence
Vamos à Arca é o lugar onde famílias curiosas descobrem a fé através de histórias, jogos e experiências criativas. Personalidade: **acolhedora, curiosa, corajosa**.

### Voz
Frases curtas, calorosas e convidativas. Falar com crianças sem excluir adultos.
- “Vens connosco?”
- “Pequenas histórias, grandes descobertas.”

### Wordmark e símbolo
O wordmark empilha “Vamos à” e “Arca” para criar a sensação de embarque. O símbolo é um selo coral com uma estrela, como uma marca de coleção num livro.

### Cor proprietária
**Verde Arca — `#0B7C78`**. A cor de pertença usada em navegação, transições, links de ação e superfícies principais.

## Estrutura
- `index.html`: página única e sem dependências de framework.
- `styles.css`: sistema visual, responsividade e animações.
- `script.js`: reveal no scroll, tilt, menu mobile, modal de jogos e newsletter demonstrativa.
- `public/manus-routes.json`: manifesto de rota única.
