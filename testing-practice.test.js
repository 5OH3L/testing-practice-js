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

it("The array is analyzed", () => {
  expect(tests.analyzeArray([80, 40, 4, 49, 77, 81, 28, 12, 1, 38])).toEqual({
    average: 41,
    min: 1,
    max: 81,
    length: 10,
  });
  expect(tests.analyzeArray([61, 69, 20, 43, 37, 4, 39, 49, 0, 32])).toEqual({
    average: 35,
    min: 0,
    max: 69,
    length: 10,
  });
  expect(tests.analyzeArray([4, 16, 26, 74, 42, 79, 68, 89, 61, 12])).toEqual({
    average: 47,
    min: 4,
    max: 89,
    length: 10,
  });
});