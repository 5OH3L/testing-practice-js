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

const tests = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
};

module.exports = tests;