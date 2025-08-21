function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1);
}

const tests = {
  capitalize,
};

module.exports = tests;