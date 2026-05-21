const { perguntar } = require('../utils/pergunta');
const { lerDados, salvarDados, adicionarTransacao, garantirCodigoPix } = require('../utils/banco');
const cores = require('../utils/cores');


async function menuPix(usuarioLogado) {
  cores.linhaSeparadora();
  cores.cabecalho('MENU PIX');
  console.log('1 - Transferir');
  console.log('2 - QRcode');
  console.log('3 - Depositar');
  console.log('4 - Voltar');

  const opcao = await perguntar('Escolha uma opção: ');

  if (opcao === '1') {
    const nomeDestino = await perguntar('Nome do destinatário: ');
    const valor = Number(await perguntar('Valor da transferência: '));

    const dados = lerDados();
    const remetente = dados.usuarios.find(
      usuario => usuario.nome === usuarioLogado.nome
    );
    const destinatario = dados.usuarios.find(
      usuario => usuario.nome.toLowerCase() === nomeDestino.toLowerCase()
    );

    garantirCodigoPix(remetente);
    const codigoPix = await perguntar('Digite seu código PIX de confirmação: ');
    if (codigoPix !== remetente.pixCodigo) {
      cores.erro('Código PIX inválido! Operação cancelada.');
      return;
    }

    if (!destinatario) {
      cores.erro('Usuário não encontrado!');
      return;
    }

    if (valor <= 0 || isNaN(valor)) {
      cores.erro('Valor inválido!');
      return;
    }

    if (remetente.saldo < valor) {
      cores.erro('Saldo insuficiente!');
      return;
    }

    remetente.saldo -= valor;
    destinatario.saldo += valor;

    salvarDados(dados);
    adicionarTransacao('Transferência', remetente.nome, destinatario.nome, valor);

    cores.sucesso(`\nTransferência realizada com sucesso! Novo saldo: R$ ${remetente.saldo.toFixed(2)}`);
    return;
  }



















  if (opcao === '3') {
    const valor = Number(await perguntar('Digite o valor do depósito: '));

    if (valor <= 0 || isNaN(valor)) {
      cores.erro('Valor inválido!');
      return;
    }

    const dados = lerDados();
    const usuario = dados.usuarios.find(
      conta => conta.nome === usuarioLogado.nome
    );

    garantirCodigoPix(usuario);
    const codigoPix = await perguntar('Digite seu código PIX de confirmação: ');
    if (codigoPix !== usuario.pixCodigo) {
      cores.erro('Código PIX inválido! Operação cancelada.');
      return;
    }

    usuario.saldo += valor;
    salvarDados(dados);
    adicionarTransacao('Depósito', 'Banco', usuario.nome, valor);

    cores.sucesso(`\nDepósito realizado! Saldo atual: R$ ${usuario.saldo.toFixed(2)}`);
    return;
  }

  if (opcao === '4') {
    return;
  }

  cores.erro('Opção inválida!');
}

module.exports = { menuPix };