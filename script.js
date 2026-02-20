const calc = (() => {

  let currentValue  = '0';
  let previousValue = '';
  let operator      = null;
  let freshResult   = false;

  const displayEl    = document.getElementById('display');
  const expressionEl = document.getElementById('expression');

  function updateDisplay(val) {
    displayEl.style.fontSize = val.length > 12 ? '22px'
                             : val.length > 9  ? '28px'
                             : '36px';
    displayEl.textContent = val;
  }

  function updateExpression(text) {
    expressionEl.textContent = text || '\u00a0';
  }

  function clear() {
    currentValue  = '0';
    previousValue = '';
    operator      = null;
    freshResult   = false;
    updateDisplay('0');
    updateExpression('');
  }

  function del() {
    if (currentValue.length <= 1) {
      currentValue = '0';
    } else {
      currentValue = currentValue.slice(0, -1);
    }
    updateDisplay(currentValue);
  }

  function inputNum(digit) {
    if (freshResult) {
      currentValue = digit;
      freshResult  = false;
    } else {
      currentValue = currentValue === '0' ? digit : currentValue + digit;
    }
    updateDisplay(currentValue);
  }

  function inputDot() {
    if (!currentValue.includes('.')) {
      currentValue += '.';
      updateDisplay(currentValue);
    }
  }

  function inputOp(op) {
    previousValue = currentValue;
    operator = op;
    currentValue = '0';
    updateExpression(previousValue + ' ' + op);
  }

  function evaluate() {
    const a = parseFloat(previousValue);
    const b = parseFloat(currentValue);
    if (!operator) return;

    let result;

    switch (operator) {
      case '+': result = a + b; break;
      case '−': result = a - b; break;
      case '×': result = a * b; break;
      case '÷': result = b === 0 ? 'Error' : a / b; break;
      case '%': result = a % b; break;
    }

    currentValue = result.toString();
    updateDisplay(currentValue);
    updateExpression(previousValue + ' ' + operator + ' ' + currentValue);
    operator = null;
    freshResult = true;
  }

  return { clear, del, inputNum, inputDot, inputOp, evaluate };

})();