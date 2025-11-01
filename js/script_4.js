function salvarProfessor() {
  const vnome = document.getElementById("nome").value.trim();
  const vcpf = document.getElementById("cpf").value.trim();
  const mensagemDiv = document.getElementById("mensagem");

  mensagemDiv.textContent = "";
  mensagemDiv.className = "";

  fetch("http://127.0.0.1:8080/professor/insert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: vnome, cpf: vcpf })
  })
    .then(async response => {
      let data = await response.json();

      if (!response.ok) {
        // Caso sejam erros de validação no DTO
        if (typeof data === "object") {
          let mensagens = Object.values(data).join("<br>");
          mostrarMensagem(mensagens, "erro");
        } else {
          mostrarMensagem("⚠️ Erro desconhecido", "erro");
        }
        throw new Error("Erro de validação");
      }

      return data;
    })
    .then(data => {
      if (data.id) {
        localStorage.setItem("id_professor", data.id);
        mostrarMensagem(data.message || "✅ Professor cadastrado com sucesso!", "sucesso");
      }
    })
    .catch(error => console.error(error));
}

function mostrarMensagem(texto, tipo) {
  const mensagemDiv = document.getElementById("mensagem");
  mensagemDiv.innerHTML = texto;

  if (tipo === "sucesso") {
    mensagemDiv.className = "mensagem sucesso";
  } else {
    mensagemDiv.className = "mensagem erro";
  }
}
