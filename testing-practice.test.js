const tests = require("./testing-practice");

it("The string is capitalized", () => {
  expect(tests.capitalize("string")).toMatch("String");
  expect(tests.capitalize("string")).not.toMatch("STRING");
});

it("The string is reversed", () => {
  expect(tests.reverseString("String")).toMatch("gnirtS");
});

it("The calculator's basic 4 arithmetic works", () => {
  expect(tests.calculator.add(20, 5)).toBe(25);
  expect(tests.calculator.subtract(20, 5)).toBe(15);
  expect(tests.calculator.divide(20, 5)).toBe(4);
  expect(tests.calculator.multiply(20, 5)).toBe(100);
});

it("The string is ciphered", () => {
  expect(tests.caesarCipher("Hello, World!", 7)).toMatch("Olssv, Dvysk!");
  expect(tests.caesarCipher("hElLo!", 4)).toMatch("lIpPs!");
});