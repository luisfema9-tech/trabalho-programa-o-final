const { perguntar, rl } = require('../utils/pergunta');
const { lerDados, salvarDados, adicionarTransacao, adicionarUsuario, gerarCodigoAleatorio, codigoJaExiste } = require('../utils/banco');
const cores = require('../utils/cores');

async function exibirMenuAdmin(admin) {
  let estaNoMenu = true;

  while (estaNoMenu) {
    cores.linhaSeparadora();
    cores.cabecalho('MENU ADMIN');
    console.log('1 - Ver usuários');
    console.log('2 - total do Banco');
    console.log('3 - Extrato Geral');
    console.log('4 - Cadastrar usuário');
    console.log('5 - Sair');

    const opcao = await perguntar('Escolha uma opção: ');

    if (opcao === '1') {
      const dados = lerDados();

      dados.usuarios.forEach((usuario) => {
        cores.linhaSeparadora();
        console.log(`Nome: ${usuario.nome}`);
        console.log(`Tipo: ${usuario.tipo}`);
        console.log(`Saldo: R$ ${usuario.saldo.toFixed(2)}`);
      });
    }

    else if (opcao === '2') {
      const dados = lerDados();
      const totalBanco = dados.usuarios.reduce((total, usuario) => total + usuario.saldo, 0);
      cores.sucesso(`\nTotal do Banco: R$ ${totalBanco.toFixed(2)}`);
    }

    else if (opcao === '3') {
      const dados = lerDados();
      cores.linhaSeparadora();
      cores.cabecalho('EXTRATO GERAL');

      if (dados.transacoes.length === 0) {
        cores.erro('Nenhuma transação registrada.');
      } else {
        dados.transacoes.forEach((transacao) => {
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
      const nome = await perguntar('Nome do novo usuário: ');
      const senha = await perguntar('Senha do novo usuário: ');
      const tipo = await perguntar('Tipo (normal/admin): ');
      const saldo = Number(await perguntar('Saldo inicial: '));
      const chavePix = await perguntar('Chave PIX: ');

      const dados = lerDados();
      const usuarioExistente = dados.usuarios.find(
        conta => conta.nome.toLowerCase() === nome.toLowerCase()
      );

      if (usuarioExistente) {
        cores.erro('Já existe um usuário com esse nome. Escolha outro nome.');
        continue;
      }

      let codigoNovo;
      do {
        codigoNovo = gerarCodigoAleatorio();
      } while (codigoJaExiste(codigoNovo));
      
      console.log(`\nCódigo gerado para acesso: ${codigoNovo}`);

      if (tipo !== 'normal' && tipo !== 'admin') {
        console.log('Tipo inválido. Use normal ou admin.');
        continue;
      }

      if (isNaN(saldo) || saldo < 0) {
        console.log('Saldo inválido. Informe um número maior ou igual a zero.');
        continue;
      }

      const novoUsuario = {
        codigo: codigoNovo,
        nome,
        senha,
        tipo,
        saldo,
        chavePix
      };

      adicionarUsuario(novoUsuario);

      console.log(`Usuário cadastrado com sucesso! Código PIX: ${novoUsuario.pixCodigo}`);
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

module.exports = { exibirMenuAdmin };