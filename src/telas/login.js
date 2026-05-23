const { perguntar } = require('../utils/pergunta');
const { lerDados, codigoJaExiste, garantirCodigoPix } = require('../utils/banco');
const { exibirMenuNormal } = require('./menuNormal');
const { exibirMenuAdmin } = require('./menuAdmin');
const cores = require('../utils/cores');

async function fazerLogin() {
  console.log('Bem vindo ao sistema de login do Banco BASE');
  const codigo = await perguntar('Digite seu código (4 dígitos): ');
  const senha = await perguntar('Digite sua senha: ');

  const dados = lerDados();
  const usuarioEncontrado = dados.usuarios.find(
    conta => conta.codigo === codigo && conta.senha === senha
  );

  if (!usuarioEncontrado) {
    cores.erro('Código ou senha incorretos!');
    return fazerLogin();
  }

  const codigoPixAnterior = usuarioEncontrado.pixCodigo;
  const codigoPixGerado = garantirCodigoPix(usuarioEncontrado);
  if (!codigoPixAnterior || codigoPixAnterior.toString().trim() === '') {
    cores.sucesso(`Seu código PIX foi gerado: ${codigoPixGerado}`);
  }

  cores.sucesso(`Login realizado com sucesso! Bem-vindo ${usuarioEncontrado.nome}`);

  if (usuarioEncontrado.tipo === 'admin') {
    await exibirMenuAdmin(usuarioEncontrado);
  } else {
    await exibirMenuNormal(usuarioEncontrado);
  }
}

module.exports = { fazerLogin };