const tests = require("./testing-practice");

it("The string is capitalized", () => {
  expect(tests.capitalize("string")).toMatch("String");
  expect(tests.capitalize("string")).not.toMatch("STRING");
});

it("The string is reversed", () => {
  expect(tests.reverseString("String")).toMatch("gnirtS");
});