# Site pessoal — Hugo Eduardo (esboço)

## Intenção
Protótipo visual para mostrar ao Hugo (fisioterapeuta, professor, palestrante) o que dá pra fazer. Vai virar vídeo; não precisa estar hospedado. Conteúdo final será ajustado depois com ele.

## Públicos (ordem de prioridade)
1. Fisioterapeutas e estudantes → conhecer cursos e entrar na lista de espera.
2. Organizadores de eventos → ver trajetória/temas e convidar para palestras.
3. Pacientes → contato discreto, clínica em segundo plano.

## Objetivos / não-objetivos
- Objetivo: impressionar visualmente; mobile-first e 100% responsivo; imagens revelando no scroll.
- Não-objetivo: backend, checkout de cursos, CMS, SEO.
- Anti-objetivo: dados inventados parecendo reais — tudo fictício fica marcado como exemplo.

## Abordagens consideradas
1. HTML/CSS/JS puro — mais rápido de compartilhar; descartado por preferência do Pedro.
2. **React + Vite (escolhido)** — Pedro já usa React, base reaproveitável.
3. Astro/Next — exagero para um esboço.

## Decisões
- React + Vite + TypeScript, Tailwind CSS, Framer Motion (animações de scroll).
- Visual escuro com detalhes dourados (identidade Evidence).
- Imagens enviadas pelo Pedro em `src/assets`.

## Seções
Header/menu (hambúrguer no mobile) · Hero · Números · Especialidades · Trajetória (timeline 2017→2026 com fotos) · Cursos · Palestras & mídia · Casos (fictícios) · Clínica & contato paciente · Rodapé.

## Fica a critério do builder
Tipografia, microinterações, textos de apoio, ordem fina dos cards.
