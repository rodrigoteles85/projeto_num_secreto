// Seleciona os elementos do HTML
const titulo = document.querySelector("h1");
const boasVindas = document.querySelector("h3");
const mensagem = document.querySelector("p");

// solicita o nome do jogador
const nome = prompt("Informe o seu nome");

// exibe as boas vindas
boasVindas.innerHTML = `Olá, ${nome}`;
titulo.innerHTML = "Bem vindo ao <br> JOGO DO NÚMERO SECRETO";

// gera um número aleatório entre 1 e 10
let numeroSecreto = Math.floor(Math.random() * 10 + 1);

// solicita ao usuário para informar um numero entre 1 e 10
let chute = parseInt(prompt("Informe um número entre 1 e 10"));

// laço de repetição, enquanto a condição não for verdadeira
while (chute !== numeroSecreto) {
  if (chute < numeroSecreto) {
    alert("Você errou, o número secreto é MAIOR");
  } else if (chute > numeroSecreto) {
    alert("Você errou, o número secreto é MENOR");
  }

  // permite uma nova tentativa do usuário
  chute = parseInt(prompt("Tente novamente: Informe um número entre 1 e 10"));
}

// retorna uma mensagem de sucesso ao usuário
mensagem.innerHTML = `Parabéns, ${nome}! Você acertou o número secreto: ${numeroSecreto}`;
