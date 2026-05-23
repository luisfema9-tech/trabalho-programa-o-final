const { perguntar, rl } = require('../utils/pergunta');
const { lerDados, adicionarUsuario } = require('../utils/banco');
const { menuPix } = require('./menuPix');
const cores = require('../utils/cores');

async function exibirMenuNormal(usuario) {
  let estaNoMenu = true;

  while (estaNoMenu) {
    cores.linhaSeparadora();
    cores.cabecalho('MENU NORMAL');
    console.log('1 - Ver saldo');
    console.log('2 - Área PIX');
    console.log('3 - Ver extrato');
    console.log('4 - sacar');
    console.log('5 - Sair');
  
    const opcao = await perguntar('Escolha uma opção: ');

    if (opcao === '1') {
      const dados = lerDados();
      const usuarioAtualizado = dados.usuarios.find(
        conta => conta.nome === usuario.nome
      );

      console.log(`\nSaldo atual: R$ ${usuarioAtualizado.saldo.toFixed(2)}`);
    }

    else if (opcao === '2') {
      await menuPix(usuario);
    }

    else if (opcao === '3') {
      const dados = lerDados();
      const extrato = dados.transacoes.filter(
        transacao =>
          transacao.origem === usuario.nome ||
          transacao.destino === usuario.nome
      );

      cores.linhaSeparadora();
      cores.cabecalho('EXTRATO');

      if (extrato.length === 0) {
        cores.erro('Nenhuma transação encontrada.');
      } else {
        extrato.forEach((transacao) => {
          cores.linhaSeparadora();
          console.log(`Tipo: ${transacao.tipo}`);
          console.log(`Origem: ${transacao.origem}`);
          console.log(`Destino: ${transacao.destino}`);
          console.log(`Valor: R$ ${transacao.valor.toFixed(2)}`);
          console.log(`Data: ${transacao.data}`);
        });
      }
    }
else if (opcao === '4') {
      const valorSaque = Number(await perguntar('Valor a sacar: '));
      const dados = lerDados();
      const usuarioAtualizado = dados.usuarios.find(
        conta => conta.nome === usuario.nome
      );

      if (valorSaque <= 0 || isNaN(valorSaque)) {
        cores.erro('Valor inválido!');
        return;
      }

      if (usuarioAtualizado.saldo < valorSaque) {
        cores.erro('Saldo insuficiente!');
        return;
      }

      usuarioAtualizado.saldo -= valorSaque;
      adicionarUsuario(usuarioAtualizado);
      cores.sucesso(`\nSaque realizado com sucesso! Novo saldo: R$ ${usuarioAtualizado.saldo.toFixed(2)}`);
    }  

    else if (opcao === '5') {
      console.log('Desconectando da conta...\n');
      estaNoMenu = false;
    }

    else {
      console.log('Opção inválida!');
    }
  }
}

module.exports = { exibirMenuNormal };