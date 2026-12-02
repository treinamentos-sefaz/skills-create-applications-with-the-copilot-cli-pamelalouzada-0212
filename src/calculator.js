#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (+): adição
 *   - subtract  (-): subtração
 *   - multiply  (* ou x): multiplicação
 *   - divide    (/): divisão
 *   - modulo    (%): resto da divisão
 *   - power     (**): potenciação
 *   - sqrt      : raiz quadrada (um único operando)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 3      # 8
 *   node src/calculator.js sqrt 16        # 4
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 */

// Adição: retorna a + b
function addition(a, b) {
  return a + b;
}

// Subtração: retorna a - b
function subtraction(a, b) {
  return a - b;
}

// Multiplicação: retorna a * b
function multiplication(a, b) {
  return a * b;
}

// Divisão: retorna a / b; lança erro em caso de divisão por zero
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo: retorna o resto da divisão de a por b; lança erro se b for zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potência: retorna base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada: retorna a raiz quadrada de n; lança erro se n for negativo
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  '+': addition,
  subtract: subtraction,
  '-': subtraction,
  multiply: multiplication,
  '*': multiplication,
  x: multiplication,
  divide: division,
  '/': division,
  modulo,
  '%': modulo,
  power,
  '**': power,
  sqrt: squareRoot,
};

function main(args) {
  const [op, ...rawOperands] = args;
  const fn = operations[op];
  const operands = rawOperands.map(Number);

  if (
    !fn ||
    operands.length !== fn.length ||
    operands.some(Number.isNaN)
  ) {
    console.error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>\n' +
        '     node src/calculator.js sqrt <n>'
    );
    process.exit(1);
  }

  try {
    console.log(fn(...operands));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
};
