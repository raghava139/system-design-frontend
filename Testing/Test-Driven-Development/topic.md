# Test-Driven Development (TDD)

## 1. What is TDD?
- TDD stands for **Test-Driven Development**.
- It is a software development approach in which we write test cases before writing the actual implementation code.
- Tests define the expected behavior of the code.

## 2. TDD Cycle: Red → Green → Refactor

1. **Red:** Write a test case and verify that it fails.
2. **Green:** Write the minimum code required to pass the test.
3. **Refactor:** Improve the code without breaking the existing tests.

Repeat this cycle for each requirement.

## 3. Example

Requirement: Create a function that adds two numbers.

**Step 1: Red — Write the test first**

```javascript
expect(add(2, 3)).toBe(5);
```

The test fails because the function is not implemented yet.

**Step 2: Green — Implement the function**

```javascript
function add(a, b) {
  return a + b;
}
```

The test now passes.

**Step 3: Refactor — Improve the code**

Improve the implementation if necessary while ensuring all existing tests continue to pass.

## 4. Benefits of TDD

- Detects defects early.
- Reduces regressions.
- Improves code quality and maintainability.
- Makes refactoring safer.
- Helps define clear requirements.
- Provides confidence when modifying existing code.

## 5. TDD vs Traditional Development

- **Traditional Development:** Write implementation code first, then write tests.
- **TDD:** Write tests first, implement code, and then refactor.

## 6. Important Points

- TDD is a development methodology, not a testing tool.
- Tests should be automated whenever practical.
- Passing tests do not guarantee that the application is completely bug-free.
- TDD can be applied to JavaScript functions, React components, and other software.

## 7. Interview Definition

Test-Driven Development (TDD) is a software development methodology in which automated tests are written before the actual implementation. It follows the Red-Green-Refactor cycle: write a failing test, implement the minimum code required to pass it, and refactor while keeping all tests passing.