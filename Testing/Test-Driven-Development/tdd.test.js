// addition functionality to test...

// posibilities we have to check...
// two values -> true.
// two values are string, [], {}, boolean
// two values numbers && no less than 2.

let twoFunc = require("./tdd");

// two values -> true.
test("two values are valid", () => {
  let result = twoFunc(2, 4);
  expect(result).toBe(6);
});

// two values are string, [], {}, boolean
test("two values are not equal to number", () => {
  let result = twoFunc("34", "34");
  expect(result).toBe(null);
});

// two values numbers && no less than 2.
test("two values numbers && less than 2", () => {
  let result = twoFunc(34);
  expect(result).toBe(null);
});
