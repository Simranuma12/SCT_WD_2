 
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('button');
    let input = '';

    function updateDisplay() {
      display.textContent = input || '0';
    }

    function isOperator(char) {
      return ['+', '-', '*', '/'].includes(char);
    }

    function handleInput(value) {
      const lastChar = input.slice(-1);

      if (value === 'C') {
        input = '';
      } else if (value === '=') {
        try {
          if (!input || isOperator(lastChar)) throw new Error("Invalid expression");
          const result = eval(input);
          input = result.toString();
        } catch {
          input = 'Error';
        }
      } else if (isOperator(value)) {
        if (!input || isOperator(lastChar)) return;
        input += value;
      } else if (value === '.') {
        // Prevent multiple dots in a number
        const parts = input.split(/[\+\-\*\/]/);
        if (parts[parts.length - 1].includes('.')) return;
        input += value;
      } else {
        input += value;
      }

      updateDisplay();
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        handleInput(btn.textContent);
      });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      const key = e.key;

      if (/[0-9+\-*/.=]/.test(key)) {
        handleInput(key === '=' ? '=' : key);
      } else if (key === 'Enter') {
        handleInput('=');
      } else if (key === 'Backspace') {
        input = input.slice(0, -1);
        updateDisplay();
      } else if (key.toLowerCase() === 'c') {
        handleInput('C');
      }
    });
  