import calculator from "./calculator.js";

test("adds", () => {
  expect(calculator.add(2, 3)).toBe(5);
});
test("divide", () => {
  expect(calculator.divide(10, 2)).toBe(5);
});
