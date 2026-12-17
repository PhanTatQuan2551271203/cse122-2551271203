'use strict';

// Phân tích biểu thức theo thứ tự ưu tiên, không thực thi chuỗi bằng eval().
function calculateExpression(source) {
  let position = 0;
  const invalid = () => { throw new Error('Phép tính chưa hợp lệ. Hãy kiểm tra các số và dấu ngoặc.'); };
  const ensureFinite = value => {
    if (!Number.isFinite(value)) throw new Error('Kết quả vượt quá giới hạn tính toán.');
    return value;
  };

  function factor() {
    let value;
    if (source[position] === '+' || source[position] === '-') {
      const sign = source[position++];
      value = (sign === '-' ? -1 : 1) * factor();
    } else if (source[position] === '(') {
      position++;
      value = sum();
      if (source[position++] !== ')') invalid();
    } else {
      const number = source.slice(position).match(/^(?:[0-9]+(?:[.][0-9]*)?|[.][0-9]+)(?:e[+-]?[0-9]+)?/i);
      if (!number) invalid();
      value = Number(number[0]);
      position += number[0].length;
    }
    while (source[position] === '%') { value /= 100; position++; }
    return ensureFinite(value);
  }

  function product() {
    let value = factor();
    while (source[position] === '*' || source[position] === '/') {
      const operation = source[position++];
      const right = factor();
      if (operation === '/' && right === 0) throw new Error('Không thể chia cho 0.');
      value = ensureFinite(operation === '*' ? value * right : value / right);
    }
    return value;
  }

  function sum() {
    let value = product();
    while (source[position] === '+' || source[position] === '-') {
      const operation = source[position++];
      const right = product();
      value = ensureFinite(operation === '+' ? value + right : value - right);
    }
    return value;
  }

  if (!source) return 0;
  const result = sum();
  if (position !== source.length) invalid();
  return result;
}

function formatNumber(value) {
  // Giảm nhiễu số thực như 0.1 + 0.2 = 0.30000000000000004.
  return String(Number(value.toPrecision(14)));
}

const expressionDisplay = document.querySelector('#expression');
const resultDisplay = document.querySelector('#result');
const message = document.querySelector('#message');
let expression = '';
let finished = false;
let hasError = false;

function prettyExpression(value) {
  return value.split('*').join(' × ').split('/').join(' ÷ ').split('+').join(' + ').split('-').join('−');
}

function render() {
  expressionDisplay.textContent = prettyExpression(expression) || '0';
  message.textContent = '';
  hasError = false;
  try { resultDisplay.textContent = formatNumber(calculateExpression(expression)); }
  catch { resultDisplay.textContent = '…'; }
}

function reset() {
  expression = '';
  finished = false;
  render();
}

function compute() {
  try {
    const value = formatNumber(calculateExpression(expression));
    expressionDisplay.textContent = `${prettyExpression(expression) || '0'} =`;
    resultDisplay.textContent = value;
    message.textContent = '';
    expression = value;
    finished = true;
    hasError = false;
  } catch (error) {
    resultDisplay.textContent = 'Lỗi';
    message.textContent = error.message;
    hasError = true;
  }
}

function enterKey(key) {
  if (key === 'clear') { reset(); return; }
  if (key === 'equals') { compute(); return; }
  if (key === 'backspace') {
    expression = expression.slice(0, -1);
    finished = false;
    render();
    return;
  }
  if (expression.length >= 100 && !finished) {
    message.textContent = 'Phép tính tối đa 100 ký tự. Hãy tính kết quả hoặc xóa bớt.';
    return;
  }
  const isNewNumber = /^[0-9]$/.test(key) || key === '.' || key === '(';
  if ((finished || hasError) && isNewNumber) expression = '';
  finished = false;

  const last = expression.slice(-1);
  const endsOperand = /[0-9)%]/.test(last);
  if (/^[0-9]$/.test(key)) {
    if (last === ')' || last === '%') expression += '*';
    const current = expression.match(/(?:^|[+*/(-])([0-9]*)$/);
    if (current && current[1] === '0') expression = expression.slice(0, -1);
    expression += key;
  } else if (key === '.') {
    if (last === ')' || last === '%') expression += '*';
    const current = expression.match(/[0-9.]*$/)[0];
    if (current.includes('.')) return;
    expression += current ? '.' : '0.';
  } else if ('+-*/'.includes(key) && key.length === 1) {
    if (!expression || last === '(') {
      if (key === '-') expression += key;
      else return;
    } else if (/[+*/-]/.test(last)) {
      if (key === '-' && last !== '-') expression += '-';
      else {
        expression = expression.replace(/[+*/-]+$/, '') + key;
        if (expression === '+' || expression === '*' || expression === '/') expression = '';
      }
    } else expression += key;
  } else if (key === '%') {
    if (!endsOperand || last === '%') return;
    expression += '%';
  } else if (key === 'parentheses' || key === '(' || key === ')') {
    const openCount = expression.split('(').length - expression.split(')').length;
    if (key === ')' || (key === 'parentheses' && openCount > 0 && endsOperand)) {
      if (!endsOperand || openCount <= 0) return;
      expression += ')';
    } else {
      if (endsOperand || last === '.') expression += '*';
      expression += '(';
    }
  } else return;
  render();
}

document.querySelector('.keypad').addEventListener('click', event => {
  const button = event.target.closest('button[data-key]');
  if (button) enterKey(button.dataset.key);
});

document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const mapped = { Enter: 'equals', '=': 'equals', Escape: 'clear', Delete: 'clear', Backspace: 'backspace', ',': '.', x: '*', X: '*' };
  const key = mapped[event.key] || event.key;
  if (/^[0-9.+*/%()-]$/.test(key) || ['equals', 'clear', 'backspace'].includes(key)) {
    event.preventDefault();
    enterKey(key);
  }
});

render();
