// Validação simples
document.getElementById('professorForm').addEventListener('submit', function (e) {
  e.preventDefault(); // para teste local
  const form = e.target;
  const nome = form.nome.value.trim();
  const cpf = form.cpf.value.trim();
  const cpfPattern = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

  const messageEl = document.getElementById('formMessage');
  messageEl.textContent = '';
  messageEl.className = 'form-message';

  if (!nome) {
    messageEl.textContent = 'Por favor, informe o nome.';
    messageEl.classList.add('error');
    form.nome.focus();
    return;
  }

  if (!cpfPattern.test(cpf)) {
    messageEl.textContent = 'CPF inválido. Use o formato 000.000.000-00.';
    messageEl.classList.add('error');
    form.cpf.focus();
    return;
  }

  messageEl.textContent = `Pronto! Dados validados:\nNome: ${nome} — CPF: ${cpf}`;
  messageEl.classList.add('success');
});

// Máscara de CPF
const cpfInput = document.getElementById('cpf');
cpfInput.addEventListener('input', function (e) {
  let v = e.target.value.replace(/\D/g, '').slice(0,11);
  if (v.length > 9) v = v.replace(/^(\d{3})(\d{3})(\d{3})(\d{0,2}).*/, '$1.$2.$3-$4');
  else if (v.length > 6) v = v.replace(/^(\d{3})(\d{3})(\d{0,3}).*/, '$1.$2.$3');
  else if (v.length > 3) v = v.replace(/^(\d{3})(\d{0,3}).*/, '$1.$2');
  e.target.value = v;
});
