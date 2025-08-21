function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1);
}

function reverseString(string) {
  let reversedString = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reversedString += string[i];
  }
  return reversedString;
}

const calculator = (() => {
  const add = (num1, num2) => num1 + num2;
  const subtract = (num1, num2) => num1 - num2;
  const divide = (num1, num2) => num1 / num2;
  const multiply = (num1, num2) => num1 * num2;

  return {
    add,
    subtract,
    divide,
    multiply,
  };
})();

const tests = {
  capitalize,
  reverseString,
  calculator,
};

module.exports = tests;