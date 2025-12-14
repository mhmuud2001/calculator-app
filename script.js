document.addEventListener("DOMContentLoaded", function() {
  const resultInput = document.getElementById('result');
  const buttons = document.querySelectorAll('.buttons button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const buttonText = button.textContent;

      if (buttonText === 'C') {
        clearScreen();
      } else if (buttonText === '=') {
        calculate();
      } else {
        display(buttonText);
      }
    });
  });

  function display(value) {
    resultInput.value += value;
  }

  function clearScreen() {
    resultInput.value = '';
  }

  function calculate() {
    const expression = resultInput.value;
    try {
      const result = new Function('return ' + expression)();
      resultInput.value = result;
    } catch (error) {
      resultInput.value = 'Error';
    }
  }
});
