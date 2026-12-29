# Ogro Thai Muaythai: site demonstrativo

Responda em português. Este arquivo guarda o pedido original e o estado do projeto.

## Objetivo
Landing page única, mobile first, para a academia fictícia "Ogro Thai Muaythai": identidade forte de luta, 3D e animações interativas, com cara de projeto feito sob medida por um estúdio de design. Apresenta modalidades, horários, professores e planos, e facilita o contato. O visitante principal é o iniciante: linguagem direta e acolhedora, sem exigir conhecimento do esporte.

## Contato
- "Agendar aula experimental" é o botão principal, visível na abertura e no menu.
- No celular, acesso fixo e discreto ao contato, sem cobrir o conteúdo.
- Cada turma, horário e plano leva ao formulário já com a opção preenchida.
- O formulário pede só nome, telefone, turma de interesse e melhor horário.

## Conteúdo (tudo fictício e substituível)
- Textos, números, horários, preços, equipe, contatos e caminhos de imagens só em `src/data/site.ts`.
- Aviso "Site demonstrativo. Informações ilustrativas." no topo e no rodapé. Meta noindex.
- Telefone (00) 00000-0000, endereço "Rua Exemplo, 000". Botões de WhatsApp abrem aviso de demonstração, sem número real.
- Não criar depoimentos, títulos de campeonato nem certificações. Onde houver depoimento, espaço marcado "Depoimento de aluno (exemplo)".

## Stack
React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Three Fiber com drei. Sem backend. Deploy na Vercel.

## Visual
- Clima de ringue real: couro, suor, lona, luz lateral dura.
- Tokens: preto #0C0B0A, grafite #191716, osso #EDE6DA, vermelho #C8321E (ação principal), ouro envelhecido #B8893B (raro).
- Big Shoulders Display nos títulos (grandes, caixa alta), Instrument Sans no corpo (16 a 18px). Fontes hospedadas no projeto.
- Composição editorial e assimétrica: fotos de ponta a ponta, texto sobreposto com contraste, listas com divisores, muito respiro.

## Proibido
Grades de cards ou caixas repetidas, glassmorphism, glow, gradientes decorativos, emojis, ícones em bolinhas, cantos cortados, bordas laterais coloridas, travessão longo nos textos e frases genéricas como "supere seus limites" ou "sua jornada começa aqui".

## Fotos
Banco gratuito com licença comercial (Unsplash ou Pexels), no projeto, em WebP, mesmo tratamento de cor, origem em `CREDITOS.md`. Sem marca d'água, sem logo de outra academia, sem rostos deformados. Se não conseguir baixar, deixar o espaço identificado e avisar.

## Seções
1. Abertura com nome gigante e saco de pancada 3D (couro, costuras, corrente, física no clique/toque, reage ao mouse).
2. A arte das oito armas (punhos, cotovelos, joelhos, canelas), com botões além do desenho.
3. A academia: fotos com parallax leve e três números com contagem.
4. Turmas: iniciante, avançado, feminino, infantil, em faixas que expandem.
5. Horários: grade com filtro por dia e turma; no celular vira lista.
6. Graduação: linha de prajied desenhada com a rolagem, marcada como exemplo (o sistema varia entre federações).
7. Equipe: três professores fictícios em retratos grandes, sem cards.
8. Planos: três opções em tabela limpa; destaque só por tipografia e cor.
9. Galeria: carrossel arrastável com inércia.
10. Aula experimental: formulário curto com validação e estados de envio, sucesso e erro. Simulado, sem enviar nem salvar.
11. Perguntas frequentes, localização ilustrativa e rodapé.

## Animações, 3D e acessibilidade
- Interações de 150 a 350ms com transform e opacity; curvas e durações em `src/lib/motion.ts`. Cada animação precisa ter função.
- 3D sob demanda, pixel ratio limitado, pausa fora da tela, imagem reserva sem WebGL, toque não trava a rolagem. Respeitar prefers-reduced-motion.
- Validar 320, 360, 390, 430, 768, 1024, 1280 e 1440px: sem rolagem horizontal nem cortes, toque de 44px, contraste 4,5:1, navegação por teclado.

## Forma de trabalho
- Uma etapa por vez; parar ao final até a pessoa escrever "seguir".
  1. Base, identidade, dados e abertura 3D. **Feita.**
  2. Oito armas, academia e turmas. **Feita.**
  3. Horários, graduação, equipe, planos e galeria. **Próxima.**
  4. Formulário, perguntas, rodapé, desempenho e revisão final.
- Em cada etapa: build, TypeScript, lint, console e requisições com falha, capturas em 390 e 1440px (olhar e corrigir).
- Entregar: o que foi feito, arquivos alterados, como testar e o que ficou pendente. Não dizer que testou o que não testou.

## Estado atual (fim da etapa 2)
- Comandos: `npm run dev`, `npm run typecheck`, `npm run lint`, `npm run build`. Não há repositório git nem Python na máquina.
- Agendar abre um aviso "em construção" (`AvisoDemo.tsx`) que já mostra a turma escolhida; `App.tsx` guarda essa escolha para o formulário da etapa 4.
- Números fictícios: 180 alunos, 9 anos, 32 aulas por semana. Os horários da etapa 3 devem combinar com as 32 aulas.
- A maioria das fotos é de boxe, não de muay thai (as de muay thai avaliadas tinham logo de outra academia). A pessoa ainda não decidiu se quer trocar.
- Capturas e testes foram feitos com `playwright-core` e o Chrome instalado, em pasta temporária fora do projeto. As imagens `public/img/saco-reserva-*.webp` são renders da cena 3D (fundo transparente, valores de `src/three/enquadramento.ts`); refazer se o saco mudar.
- Aviso `THREE.Clock` obsoleto no console vem da biblioteca.
- Não testado: celular físico, deploy na Vercel, contraste e desempenho com ferramenta, pausa do 3D fora da tela.
