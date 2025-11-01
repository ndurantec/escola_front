function salvarProfessor() {
  const vnome = document.getElementById("nome").value.trim();
  const vcpf = document.getElementById("cpf").value.trim();
  const mensagemDiv = document.getElementById("mensagem"); // div onde a msg será exibida

  // Limpa mensagens anteriores
  mensagemDiv.textContent = "";
  mensagemDiv.className = "";

  var headers = new Headers();
  headers.append("Content-Type", "application/json");

  fetch("http://127.0.0.1:8080/professor/insert", {
    method: "POST",
    mode: "cors",
    cache: "no-cache",
    body: JSON.stringify({ nome: vnome, cpf: vcpf }),
    headers: headers
  })
    .then(async response => {
      let data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Erro desconhecido");
      }
      return data;
    })
    .then(data => {
      if (data.id) {
        localStorage.setItem('id_professor', data.id);
        mostrarMensagem("✅ " + (data.message || "Professor cadastrado com sucesso!"), "sucesso");
      }
    })
    .catch(error => {
      mostrarMensagem("⚠️ " + error.message, "erro");
    });
}

// Função utilitária para mostrar mensagens
function mostrarMensagem(texto, tipo) {
  const mensagemDiv = document.getElementById("mensagem");
  mensagemDiv.textContent = texto;

  if (tipo === "sucesso") {
    mensagemDiv.className = "mensagem sucesso";
  } else if (tipo === "erro") {
    mensagemDiv.className = "mensagem erro";
  }
}
