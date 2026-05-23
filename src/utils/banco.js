const fs = require('fs');
const path = require('path');

const caminho = path.join(__dirname, '../Dados/contas.json');

function lerDados() {
  const dados = fs.readFileSync(caminho, 'utf8');
  return JSON.parse(dados);
}

function salvarDados(dados) {
  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

function buscarUsuario(codigo) {
  const dados = lerDados();
  return dados.usuarios.find(
    usuario => usuario.codigo === codigo
  );
}

function gerarCodigoAleatorio() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function codigoJaExiste(codigo) {
  const dados = lerDados();
  return dados.usuarios.some(usuario => usuario.codigo === codigo);
}

function pixCodigoJaExiste(codigo) {
  const dados = lerDados();
  return dados.usuarios.some(usuario => usuario.pixCodigo === codigo);
}

function garantirCodigoPix(usuario) {
  if (!usuario.pixCodigo || usuario.pixCodigo.toString().trim() === '') {
    const dados = lerDados();
    let novoPix;

    do {
      novoPix = gerarCodigoAleatorio();
    } while (pixCodigoJaExiste(novoPix));

    usuario.pixCodigo = novoPix;

    const usuarioExistente = dados.usuarios.find(u => u.codigo === usuario.codigo);
    if (usuarioExistente) {
      usuarioExistente.pixCodigo = novoPix;
    }

    salvarDados(dados);
  }

  return usuario.pixCodigo;
}

function adicionarTransacao(tipo, origem, destino, valor) {
  const dados = lerDados();
  dados.transacoes.push({
    tipo,
    origem,
    destino,
    valor,
    data: new Date().toLocaleString('pt-BR')
  });
  salvarDados(dados);
}

function adicionarUsuario(usuario) {
  const dados = lerDados();

  if (!usuario.pixCodigo || usuario.pixCodigo.toString().trim() === '') {
    let novoPix;
    do {
      novoPix = gerarCodigoAleatorio();
    } while (pixCodigoJaExiste(novoPix));
    usuario.pixCodigo = novoPix;
  }

  dados.usuarios.push(usuario);
  salvarDados(dados);
}

module.exports = {
  lerDados,
  salvarDados,
  buscarUsuario,
  adicionarTransacao,
  adicionarUsuario,
  gerarCodigoAleatorio,
  codigoJaExiste,
  pixCodigoJaExiste,
  garantirCodigoPix
};