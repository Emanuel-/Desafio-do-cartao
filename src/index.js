/**
 * Identifica a bandeira do cartão de crédito baseado nos primeiros dígitos
 * @param {string} numeroCarte - Número do cartão de crédito
 * @returns {string|null} - Nome da bandeira ou null se não identificada
 */
function identificarBandeira(numeroCarte) {
  // Remove espaços e caracteres especiais
  const numero = numeroCarte.replace(/\D/g, '');

  // Elo: começa com 4011, 4312, 4389, entre outros
  if (/^(4011|4312|4389|50[67]|639[0-9]|6500)/.test(numero)) {
    return 'Elo';
  }

  // Visa: começa com 4
  if (/^4/.test(numero)) {
    return 'Visa';
  }

  // American Express: começa com 34 ou 37
  if (/^(34|37)/.test(numero)) {
    return 'American Express';
  }

  // Discover: começa com 6011, 65, ou faixa 644-649
  if (/^(6011|65|64[4-9])/.test(numero)) {
    return 'Discover';
  }

  // Hipercard: começa com 6062
  if (/^6062/.test(numero)) {
    return 'Hipercard';
  }

  // MasterCard: começa com 51-55 ou 2221-2720
  if (/^(5[1-5]|2[2-7]2[1-9]|27[01])/.test(numero)) {
    return 'MasterCard';
  }

  

  return null;
}

/**
 * Valida um número de cartão de crédito usando o algoritmo de Luhn
 * @param {string} numeroCarte - Número do cartão de crédito
 * @returns {boolean} - true se válido, false caso contrário
 */
function validarCartao(numeroCarte) {
  const numero = numeroCarte.replace(/\D/g, '');

  // Verifica se tem apenas dígitos e tem entre 13 e 19 caracteres
  if (!/^\d{13,19}$/.test(numero)) {
    return false;
  }

  // Algoritmo de Luhn
  let soma = 0;
  let dobrar = false;

  for (let i = numero.length - 1; i >= 0; i--) {
    let digito = parseInt(numero.charAt(i), 10);

    if (dobrar) {
      digito *= 2;
      if (digito > 9) {
        digito -= 9;
      }
    }

    soma += digito;
    dobrar = !dobrar;
  }

  return soma % 10 === 0;
}

/**
 * Valida e identifica o cartão de crédito
 * @param {string} numeroCarte - Número do cartão de crédito
 * @returns {object} - Objeto com informações do cartão
 */
function validarEIdentificarCartao(numeroCarte) {
  const bandeira = identificarBandeira(numeroCarte);
  const ehValido = validarCartao(numeroCarte);

  return {
    numero: numeroCarte.replace(/\D/g, ''),
    bandeira: bandeira,
    valido: ehValido,
    mensagem: ehValido ? 'Cartão válido' : 'Cartão inválido'
  };
}

// Exemplos de uso
console.log(validarEIdentificarCartao('4011 1111 1111 1111')); // Elo
console.log(validarEIdentificarCartao('4111 1111 1111 1111')); // Visa
console.log(validarEIdentificarCartao('5105 1051 0510 5100')); // MasterCard
console.log(validarEIdentificarCartao('3782 822463 10005'));    // American Express
console.log(validarEIdentificarCartao('6011 1111 1111 1117')); // Discover
console.log(validarEIdentificarCartao('6062 1111 1111 1117')); // Hipercard


module.exports = {
  identificarBandeira,
  validarCartao,
  validarEIdentificarCartao
};
