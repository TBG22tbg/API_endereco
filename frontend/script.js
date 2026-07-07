// URL da nossa API NestJS
const API_URL = 'http://localhost:3000/endereco';
 
// Pegamos os campos da tela
const cepInput = document.getElementById('cep');
const ruaInput = document.getElementById('rua');
const bairroInput = document.getElementById('bairro');
const cidadeInput = document.getElementById('cidade');
const estadoInput = document.getElementById('estado');
const mensagem = document.getElementById('mensagem');
 
// Este evento acontece toda vez que o usuário digita algo no campo CEP
cepInput.addEventListener('input', function () {
  // Remove tudo que não for número
  const cep = cepInput.value.replace(/\D/g, '');
 
  // Limpa a mensagem anterior
  mensagem.textContent = '';
  mensagem.className = '';
 
  // Se o usuário apagar ou alterar o CEP, limpamos os campos
  limparCamposEndereco();
 
  // Quando o CEP tiver exatamente 8 números,
  // chamamos automaticamente a função buscarCep()
  if (cep.length === 8) {
    buscarCep(cep);
  }
});
 
async function buscarCep(cep) {
  try {
    mensagem.textContent = 'Consultando CEP...';
    mensagem.className = '';
 
    // Fazemos uma requisição para a nossa API,
    // e não diretamente para o ViaCEP.
    const resposta = await fetch(`${API_URL}/${cep}`);
 
    // Convertemos a resposta em JSON.
    const dados = await resposta.json();
 
    // Se a resposta não for OK, mostramos a mensagem de erro.
    if (!resposta.ok) {
      mensagem.textContent = dados.message;
      mensagem.className = 'erro';
      return;
    }
 
    // Preenchemos os campos com os dados recebidos da nossa API.
    ruaInput.value = dados.rua;
    bairroInput.value = dados.bairro;
    cidadeInput.value = dados.cidade;
    estadoInput.value = dados.estado;
 
    mensagem.textContent = 'Endereço encontrado!';
    mensagem.className = 'sucesso';
  } catch (erro) {
    // Esse erro acontece se o front não conseguir se comunicar com a API.
    mensagem.textContent = 'Erro ao consultar a API.';
    mensagem.className = 'erro';
  }
}
 
function limparCamposEndereco() {
  ruaInput.value = '';
  bairroInput.value = '';
  cidadeInput.value = '';
  estadoInput.value = '';
}