const readline = require('readline');
const cores = require('../utils/cores');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(texto) {
  return new Promise((resolve) => {
    rl.question(`${cores.ciano}${texto}${cores.reset}`, (resposta) => {
      resolve(resposta);
    });
  });
}

module.exports = { perguntar, rl };