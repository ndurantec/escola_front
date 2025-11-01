function salvarProfessor() {

  const vnome = document.getElementById("nome").value.trim();
  const vcpf = document.getElementById("cpf").value.trim();
  //let valorDaChaveDoProfessor = localStorage.getItem('id_professor');

  const messageEl = document.getElementById("formMessage"); // div para mostrar mensagens


  var headers = new Headers();
  headers.append("Content-Type", "application/json");
  headers.append("Access-Control-Allow-Origin", "*");

  fetch("http://127.0.0.1:8080/professor/insert"  ,{

    method: "POST",
    mode: "cors",
    cache: "no-cache",

    body: JSON.stringify({
      nome: vnome,
      cpf: vcpf
    }),
     
    headers: headers

 
  })
  .then(async response => {
    let data;
    try {
      data = await response.json();
    } catch (e) {
      data = null;
    }

    if (!response.ok) {
      // 🔴 ERROS DE VALIDAÇÃO / BAD REQUEST
      let errorMessage = "Erro ao salvar professor.";
      if (data && data.errors) {
        // Exemplo: { "errors": [ "Nome não pode ser vazio", "CPF inválido" ] }
        errorMessage = data.errors.join("\n");
      } else if (data && data.message) {
        // Exemplo: { "message": "CPF já cadastrado" }
        errorMessage = data.message;
      }
      throw new Error(errorMessage);
    }

    // 🟢 SUCESSO
    return data;
  })
  .then(data => {
    const professor_id = data.id;
    console.log("Id do registro salvo:", professor_id);

    localStorage.setItem('id_professor', professor_id);

    messageEl.textContent = "Professor salvo com sucesso! ID: " + professor_id;
    messageEl.className = "form-message success";
  })
  .catch(error => {
    console.error("Erro:", error.message);
    messageEl.textContent = error.message;
    messageEl.className = "form-message error";
  });
}
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  //retirado para aplicar outro modelo
//   .then(response => {
//     if (!response.ok) {
//       throw new Error("Erro na resposta da API");
//     }
//     return response.json(); // <- converte o corpo da resposta em JSON
//   }).then(  data =>  {

//     const professor_id = data.id;
//     console.log("Id do registro salvo: ", professor_id);

//     localStorage.setItem('id_professor', professor_id);
//     //let valorDaChaveDoProfessor = localStorage.getItem('id_professor');

//   }).catch(error => console.error('Erro!:', error));

// }