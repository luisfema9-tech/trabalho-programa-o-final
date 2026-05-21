process.stdout.isTTY = true;
process.env.FORCE_COLOR = '3';

// src/uteis/cores.js
module.exports = {
  reset: "\x1b[0m",
  negrito: "\x1b[1m",
  sublinhado: "\x1b[4m",

  preto: "\x1b[30m",
  vermelho: "\x1b[31m",
  verde: "\x1b[32m",
  amarelo: "\x1b[33m",
  azul: "\x1b[34m",
  roxo: "\x1b[35m",
  ciano: "\x1b[36m",
  branco: "\x1b[37m",

  fundoAzul: "\x1b[44m",
  fundoVerde: "\x1b[42m",
  fundoVermelho: "\x1b[41m",

  cabecalho(texto) {
    const linha = "=".repeat(50);
    console.log(`\n${this.azul}${this.negrito}${linha}`);
    console.log(texto.padStart((linha.length + texto.length) / 2));
    console.log(`${linha}${this.reset}\n`);
  },

  linhaSeparadora() {
    console.log(`${this.ciano}${"-".repeat(50)}${this.reset}`);
  },

  sucesso(mensagem) {
    console.log(`${this.verde} ${mensagem}${this.reset}`);
  },

  aviso(mensagem) {
    console.log(`${this.amarelo} ${mensagem}${this.reset}`);
  },

  erro(mensagem) {
    console.log(`${this.vermelho} ${mensagem}${this.reset}`);
  },

  limparTela() {
    console.clear();
  }
};