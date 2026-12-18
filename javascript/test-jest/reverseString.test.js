// importing the function from the file where it is defined
import reverseString from "./reverseString";

test("flips fire", () => {
  expect(reverseString("fire")).toBe("erif");
});
