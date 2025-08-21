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

function caesarCipher(string, shiftFactor) {
  if (shiftFactor < 1 || shiftFactor > 25) throw new Error("Shift factor must be between 1 - 25");
  const [lowerMin, lowerMax] = [97, 122];
  const [upperMin, upperMax] = [65, 90];
  const isLowerChar = charCode => charCode >= lowerMin && charCode <= lowerMax;
  const isUpperChar = charCode => charCode >= upperMin && charCode <= upperMax;
  let encryptedString = "";
  for (let i = 0; i < string.length; i++) {
    let newChar = "";
    let charCode = string.charCodeAt(i);
    if (isUpperChar(charCode)) {
      let newCharCode = charCode + shiftFactor;
      if (newCharCode > upperMax) newCharCode = newCharCode - 26;
      newChar = String.fromCharCode(newCharCode);
    } else if (isLowerChar(charCode)) {
      let newCharCode = charCode + shiftFactor;
      if (newCharCode > lowerMax) newCharCode = newCharCode - 26;
      newChar = String.fromCharCode(newCharCode);
    }
    encryptedString += newChar || string[i];
  }
  return encryptedString;
}

function analyzeArray(array) {
  let sum = array[0];
  let min = array[0];
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    sum += array[i];
    if (array[i] < min) min = array[i];
    if (array[i] > max) max = array[i];
  }
  return {
    average: Math.round(sum / array.length),
    min,
    max,
    length: array.length,
  };
}

console.log(analyzeArray([61, 69, 20, 43, 37, 4, 39, 49, 0, 32]))
console.log(analyzeArray([4, 16, 26, 74, 42, 79, 68, 89, 61, 12]))

const tests = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};

module.exports = tests;