document
  .getElementById("cadastrar")
  .addEventListener("click", cadastrarUsuario);
async function cadastrarUsuario() {
  const dados = {
    nome: document.getElementById("nome").value.trim(),
    email: document.getElementById("email").value.trim(),
    senha: document.getElementById("senha").value,
  };
  try {
    const resposta = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    const resultado = await resposta.json();
    document.getElementById("mensagem").textContent = resultado.mensagem;
  } catch (erro) {
    document.getElementById("mensagem").textContent =
      "Não foi possível conectar ao servidor";
  }
}
