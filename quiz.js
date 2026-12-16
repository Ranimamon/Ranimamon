const botoesFiltro = document.querySelectorAll('.btn-cat');
const cardsQuiz = document.querySelectorAll('.quiz-card');
const grid = document.querySelector('.quiz-grid');

// Cria ou reutiliza o elemento de mensagem vazia
let msgVazia = document.querySelector('.mensagem-vazia');
if (!msgVazia && grid) {
  msgVazia = document.createElement('p');
  msgVazia.className = 'mensagem-vazia escondido';
  msgVazia.textContent = 'Ainda não há quizzes cadastrados nesta categoria. Em breve!';
  grid.appendChild(msgVazia);
}

function aplicarFiltro(filtroRaw) {
  const filtro = (filtroRaw || 'todos').toLowerCase().trim();
  let totalVisiveis = 0;

  cardsQuiz.forEach((card) => {
    const categorias = (card.dataset.categoria || '')
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const mostrar = filtro === 'todos' || categorias.includes(filtro);

    card.classList.toggle('escondido', !mostrar);
    card.style.display = mostrar ? '' : 'none';

    if (mostrar) {
      totalVisiveis++;
    }
  });

  if (msgVazia) {
    const semResultados = totalVisiveis === 0;
    msgVazia.classList.toggle('escondido', !semResultados);
    msgVazia.style.display = semResultados ? 'block' : 'none';
  }
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    aplicarFiltro(botao.dataset.filtro);
  });
});

// Garante estado inicial consistente ao carregar a página
aplicarFiltro('todos');