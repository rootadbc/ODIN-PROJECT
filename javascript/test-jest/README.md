# Testing Practice

A small collection of JavaScript functions, each written test-first with Jest.
Built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice)
JavaScript course.

## Functions

| Function        | What it does                    | Example                                                       |
| --------------- | ------------------------------- | ------------------------------------------------------------- |
| `capitalize`    | Uppercases the first letter     | `'cave'` → `'Cave'`                                           |
| `reverseString` | Reverses a string               | `'fire'` → `'erif'`                                           |
| `calculator`    | Add, subtract, multiply, divide | `add(2, 3)` → `5`                                             |
| `caesarCipher`  | Shifts letters by a number      | `('xyz', 3)` → `'abc'`                                        |
| `analyzeArray`  | Average, min, max, length       | `[1,8,3,4,2,6]` → `{ average: 4, min: 1, max: 8, length: 6 }` |

## Setup

```bash
npm install
```

## Run the tests

```bash
npm test
```

## Built with

- JavaScript (ES modules)
- Jest
- Babel

## Author

[Your Name](https://github.com/rootadbc)
