/**
 * Controla a navegação das seções do site retro.
 * Garante a troca suave de conteúdo mantendo a identidade visual ativa nos botões.
 */
function mostrarSecao(idSecao) {
  // 1. Oculta todas as seções retro do container
  const secoes = document.querySelectorAll('.retro-section');
  secoes.forEach(secao => {
    secao.classList.remove('active');
  });

  // 2. Remove o estilo de botão ativo de todos os botões de navegação
  const botoes = document.querySelectorAll('.btn-nav');
  botoes.forEach(botao => {
    botao.classList.remove('active');
  });

  // 3. Ativa a seção correspondente ao clique
  const secaoAlvo = document.getElementById('secao-' + idSecao);
  if (secaoAlvo) {
    secaoAlvo.classList.add('active');
  }

  // 4. Adiciona a classe ativa no botão que disparou o evento
  const botaoClicado = window.event.currentTarget;
  if (botaoClicado) {
    botaoClicado.classList.add('active');
  }

  // 5. Rola suavemente a tela para o início do conteúdo relevante
  const topoContainer = document.querySelector('.retro-container').offsetTop;
  window.scrollTo({
    top: topoContainer - 20,
    behavior: 'smooth'
  });
}