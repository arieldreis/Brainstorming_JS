document.getElementById("entrar").addEventListener("click", login);
async function login() {
  const dados = {
    email: document.getElementById("email").value.trim(),
    senha: document.getElementById("senha").value,
  };
  try {
    const resposta = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    const resultado = await resposta.json();
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = resultado.mensagem;
    mensagem.className = resposta.ok ? "sucesso" : "erro";
  } catch (erro) {
    document.getElementById("mensagem").textContent =
      "Não foi possível conectar ao servidor";
  }
}
