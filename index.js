const cores = require('./src/utils/cores');
const { fazerLogin } = require('./src/telas/login');
const { rl } = require('./src/utils/pergunta');

async function iniciarSistema() {
try {
  cores.limparTela();
  cores.cabecalho('Bem-vindo ao Banco XYZ');

    while (true) {
      await fazerLogin();
    }
  } catch (erro) {
    cores.erro(`Erro no sistema: ${erro.message}`);
  } finally {
    cores.aviso('Encerrando o sistema. Obrigado por usar o Banco XYZ!');
    rl.close();
  }
}

iniciarSistema();
