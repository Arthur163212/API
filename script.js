// ===== ELEMENTOS =====
const inputCep    = document.getElementById('cep');
const btnBuscar   = document.getElementById('btn-buscar');
const erroEl      = document.getElementById('erro');
const resultadoEl = document.getElementById('resultado');
const loadingEl   = document.getElementById('loading');

// ===== MÁSCARA DO CEP =====
inputCep.addEventListener('input', () => {
  let v = inputCep.value.replace(/\D/g, '');
  if (v.length > 5) v = v.slice(0, 5) + '-' + v.slice(5, 8);
  inputCep.value = v;
});

// ===== BUSCAR AO PRESSIONAR ENTER =====
inputCep.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') buscarCep();
});

// ===== BOTÃO =====
btnBuscar.addEventListener('click', buscarCep);

// ===== FUNÇÃO PRINCIPAL =====
async function buscarCep() {
  const cep = inputCep.value.replace(/\D/g, '');

  if (cep === '') {
    mostrarErro('Por favor, informe um CEP antes de buscar.');
    return;
  }

  if (cep.length !== 8) {
    mostrarErro('CEP inválido. Informe os 8 dígitos corretamente.');
    return;
  }

  limparEstado();
  mostrarLoading(true);

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!res.ok) throw new Error('Erro na requisição.');

    const data = await res.json();

    if (data.erro) {
      mostrarErro('CEP não encontrado. Verifique o número e tente novamente.');
      return;
    }

    exibirResultado(data);

  } catch (err) {
    mostrarErro('Não foi possível conectar à API. Verifique sua conexão.');
  } finally {
    mostrarLoading(false);
  }
}

// ===== EXIBIR RESULTADO =====
function exibirResultado(data) {
  setValue('val-rua',    data.logradouro || 'Não informado');
  setValue('val-bairro', data.bairro     || 'Não informado');
  setValue('val-cidade', data.localidade || 'Não informado');
  setValue('val-estado', data.uf         || 'Não informado');
  setValue('val-cep',    data.cep        || 'Não informado');
  setValue('val-ddd',    data.ddd        || 'Não informado');
  setValue('val-ibge',   data.ibge       || 'Não informado');
  setValue('val-gia',    data.gia        || 'Não informado');

  resultadoEl.classList.remove('hidden');
}

// ===== HELPERS =====
function setValue(id, value) {
  document.getElementById(id).textContent = value;
}

function mostrarErro(msg) {
  erroEl.textContent = msg;
  erroEl.classList.remove('hidden');
  resultadoEl.classList.add('hidden');
}

function limparEstado() {
  erroEl.classList.add('hidden');
  resultadoEl.classList.add('hidden');
}

function mostrarLoading(show) {
  loadingEl.classList.toggle('hidden', !show);
}