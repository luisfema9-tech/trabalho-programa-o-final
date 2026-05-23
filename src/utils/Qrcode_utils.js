const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Função para gerar QR e salvar em imagem
async function gerarQRImagem(conteudo, nomeArquivo) {
  try {
    // Cria a pasta 'qrcodes' se não existir
    const pastaSaida = path.join(__dirname, '../qrcodes');
    if (!fs.existsSync(pastaSaida)) {
      fs.mkdirSync(pastaSaida, { recursive: true });
    }

    const caminhoCompleto = path.join(pastaSaida, `${nomeArquivo}.png`);
    await QRCode.toFile(caminhoCompleto, conteudo);
    return caminhoCompleto;
  } catch (erro) {
    throw new Error(`Erro ao gerar imagem: ${erro.message}`);
  }
}

// Função para mostrar o QR direto no terminal
async function mostrarQRTerminal(conteudo) {
  try {
    const qrTexto = await QRCode.toString(conteudo, { type: 'terminal', scale: 1 });
    return qrTexto;
  } catch (erro) {
    throw new Error(`Erro ao exibir: ${erro.message}`);
  }
}

// Exporta as funções para usar no menu
module.exports = {
  gerarQRImagem,
  mostrarQRTerminal
};