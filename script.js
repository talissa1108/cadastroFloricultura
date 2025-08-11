const form = document.getElementById('floriculturaForm');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const dadosForm = {
    nome: form.nome.value.trim(),
    sobrenome: form.sobrenome.value.trim(),
    dataNascimento: form.dataNascimento.value,
    rg: form.rg.value.trim(),
    cpf: form.cpf.value.trim(),
    nacionalidade: form.nacionalidade.value.trim(),
    naturalidade: form.naturalidade.value.trim(),
    altura: Number(form.altura.value),
    peso: Number(form.peso.value),
    tipoFlorFavorita: form.tipoFlorFavorita.value,
  };

  console.log(JSON.stringify(dadosForm, null, 2));

  alert('Dados enviados!');
  form.reset();
});
