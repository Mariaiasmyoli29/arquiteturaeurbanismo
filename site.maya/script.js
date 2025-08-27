let elementos = [];
let pontos = 0;

function iniciarJogo() {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('jogo').classList.remove('hidden');
}

function adicionar(tipo) {
  elementos.push(tipo);
  pontos += 10;  // Cada novo elemento adicionado dá pontos
  atualizarLista();
  atualizarPontuacao();
  verificarDica();
}

function atualizarLista() {
  const lista = document.getElementById('lista');
  const li = document.createElement('li');
  li.textContent = `${elementos[elementos.length - 1]} adicionado`;
  lista.appendChild(li);
}

function atualizarPontuacao() {
  document.getElementById('pontos').textContent = pontos;
}

function verificarDica() {
  // Exemplo de dicas baseadas no número de elementos
  if (elementos.length > 5 && pontos < 50) {
    document.getElementById('dica').textContent = "Dica: Tente equilibrar o número de áreas residenciais e comerciais!";
  } else if (pontos >= 50) {
    document.getElementById('dica').textContent = "Parabéns! Você está indo muito bem. Continue ajustando seu projeto!";
  }
}

function finalizar() {
  if (elementos.length === 0) {
    alert('Adicione pelo menos um elemento ao seu projeto!');
  } else {
    alert(`Projeto concluído com ${elementos.length} elemento(s) e ${pontos} pontos!`);
  }
}

function alternarAcessibilidade() {
  document.body.classList.toggle("modo-acessivel");

  const botao = document.getElementById("acessibilidadeBtn");
  const ativo = document.body.classList.contains("modo-acessivel");

  botao.setAttribute("aria-label", ativo ? "Desativar modo de acessibilidade" : "Ativar modo de acessibilidade");
}
