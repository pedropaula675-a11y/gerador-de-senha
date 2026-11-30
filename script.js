// Grupos de caracteres
const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const especiais = "!@#$%^&*()_+-";
const caracteres = maiusculas + minusculas + numeros + especiais;

// Sorteia um caractere de um texto usando índice aleatório + charAt
function sortearCaractere(texto) {
  const indice = Math.floor(Math.random() * texto.length);
  return texto.charAt(indice);
}

function gerarSenha() {
  const tamanho = parseInt(document.getElementById("quantidade").value);

  // Validação
  if (isNaN(tamanho) || tamanho < 8) {
    document.getElementById("senha").value = "";
    mostrarMensagem("A senha deve ter no mínimo 8 caracteres", "erro");
    return;
  }
  if (tamanho > 64) {
    document.getElementById("senha").value = "";
    mostrarMensagem("O máximo permitido é 64 caracteres", "erro");
    return;
  }

  // Garante pelo menos 1 caractere de cada tipo
  let senha = "";
  senha += sortearCaractere(maiusculas);
  senha += sortearCaractere(minusculas);
  senha += sortearCaractere(numeros);
  senha += sortearCaractere(especiais);

  // Completa o restante com caracteres de qualquer tipo
  for (let i = senha.length; i < tamanho; i++) {
    senha += sortearCaractere(caracteres);
  }

  // Embaralha para os 4 primeiros não ficarem sempre na mesma ordem
  senha = senha.split("").sort(() => Math.random() - 0.5).join("");

  document.getElementById("senha").value = senha;
  mostrarMensagem("Senha gerada com sucesso", "sucesso");
}

function copiar() {
  const valor = document.getElementById("senha").value;
  if (valor) {
    navigator.clipboard.writeText(valor);
    mostrarMensagem("Senha Copiada", "sucesso");
  } else {
    mostrarMensagem("Nenhuma senha foi gerada", "erro");
  }
}

function mostrarMensagem(texto, tipo) {
  const caixa = document.getElementById("mensagem");
  caixa.innerHTML = texto;
  caixa.className = "mensagem " + tipo;
}
