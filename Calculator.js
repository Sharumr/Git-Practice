let current = '0';
let previous = null;
let operator = null;
let overwrite = true;

const currentEl = document.getElementById('current');
const historyEl = document.getElementById('history');
const operatorLabels = {
  '+': '+',
  '-': '-',
  '*': 'x',
  '/': '/'
};

function updateDisplay() {
  currentEl.textContent = current;
  historyEl.textContent = previous !== null && operator
    ? `${previous} ${operatorLabels[operator]}`
    : '\u00A0';
}

function inputDigit(d) {
  if (overwrite) {
    current = d;
    overwrite = false;
  } else {
    current = current === '0' ? d : current + d;
  }
  updateDisplay();
}

function inputDecimal() {
  if (overwrite) {
    current = '0.';
    overwrite = false;
    updateDisplay();
    return;
  }
  if (!current.includes('.')) {
    current += '.';
    updateDisplay();
  }
}

function chooseOperator(op) {
  if (operator && !overwrite) {
    calculate();
  }
  previous = current;
  operator = op;
  overwrite = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || previous === null) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b === 0 ? 'Error' : a / b; break;
    default: return;
  }

  current = result === 'Error' ? 'Error' : String(Math.round(result * 1e10) / 1e10);
  previous = null;
  operator = null;
  overwrite = true;
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  overwrite = true;
  updateDisplay();
}

function deleteLast() {
  if (overwrite) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
  if (current === '') current = '0';
  updateDisplay();
}

function toggleSign() {
  if (current === '0') return;
  current = current.startsWith('-') ? current.slice(1) : '-' + current;
  updateDisplay();
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
  else if (e.key === '.') inputDecimal();
  else if (e.key === '+') chooseOperator('+');
  else if (e.key === '-') chooseOperator('-');
  else if (e.key === '*') chooseOperator('*');
  else if (e.key === '/') { e.preventDefault(); chooseOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
});

updateDisplay();
