# Student Performance Management System — Week 3

**Student:** Devendra  
**Course:** Information Technology  
**Week:** Week 3 — JavaScript Fundamentals Part 1  
**Project:** Student Performance Management System (Console Edition)  

---

## 1. Project Overview

This project is a beginner-friendly, well-structured **Student Performance Management System** developed using **HTML5** and **Vanilla JavaScript**. It satisfies 100% of the Week 3 assignment requirements by demonstrating core JavaScript syntax, variables, data types, operators, conditional statements, and loops in a realistic academic context.

The project is designed to be **student-made but engineering-quality**: simple and accessible in code logic while maintaining clean directory organization, meaningful variable naming, clear console output labeling, and an extensible architecture for upcoming weeks.

---

## 2. Technologies Used

* **HTML5**: Standard markup used solely to load JavaScript files and guide the user.
* **Vanilla JavaScript (ES6)**: Core programming logic for academic calculations and analysis.

---

## 3. Core Concepts Covered

* **JavaScript Syntax & Setup**: External script linking, `console.log()`, single-line comments (`//`), multi-line comments (`/* ... */`).
* **Variables & Scope**: Variable declaration and re-assignment using `let`, immutable constants using `const`.
* **Data Types**: `String`, `Number`, `Boolean`, `undefined`, `null`, and type checking using `typeof`.
* **Operators**:
  * Arithmetic (`+`, `-`, `*`, `/`, `%`)
  * Assignment (`=`, `+=`, `-=`, `*=`, `/=`)
  * Comparison (`==`, `===`, `!=`, `!==`, `>`, `<`, `>=`, `<=`)
  * Logical (`&&`, `||`, `!`)
  * Increment (`++`) & Decrement (`--`)
* **Conditional Statements**: `if`, `if...else`, `else if`, nested `if`, range checking, and edge-case handling.
* **Loops & Iteration**: `for` loops, `while` loops, `do...while` loops, forward/reverse iteration, accumulators, and condition testing.

---

## 4. Important Limitation Notice

> **This Week 3 project intentionally does not use DOM manipulation or event handling because those concepts are planned for upcoming weeks.**

In strict adherence to the Week 3 syllabus:
* No DOM functions (`getElementById`, `querySelector`, `createElement`, `innerHTML`, etc.) are used.
* No Event Listeners or inline handlers (`addEventListener`, `onclick`, `onchange`, etc.) are used.
* No Functions, Arrays, Objects, Classes, Modules, Promises, `async`/`await`, `fetch`, or `localStorage` are used.
* All evaluation results are output directly to the **Browser Developer Console**.

---

## 5. How to Run the Project

1. Navigate to any task directory (e.g., `task1/`, `task2/`, ..., `task6/`).
2. Open the corresponding HTML file (`task1.html`, `task2.html`, etc.) in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge).
3. Open the **Browser Developer Tools**:
   * Windows: Press `F12` or `Ctrl + Shift + I`
   * macOS: Press `Cmd + Option + I`
   * Right-click anywhere on the page and click **Inspect**.
4. Select the **Console** tab to view the structured JavaScript output.

---

## 6. Directory & Task Structure

```text
WD_Week3_Devendra/
│
├── README.md                 # Documentation & Project Guide
│
├── task1/                    # Task 1: JavaScript Basics
│   ├── task1.html
│   └── task1.js
│
├── task2/                    # Task 2: Variables & Data Types
│   ├── task2.html
│   └── task2.js
│
├── task3/                    # Task 3: Operators
│   ├── task3.html
│   └── task3.js
│
├── task4/                    # Task 4: Conditional Statements
│   ├── task4.html
│   └── task4.js
│
├── task5/                    # Task 5: Loops & Academic Simulations
│   ├── task5.html
│   └── task5.js
│
└── task6/                    # Task 6: Comprehensive Practice Programs
    ├── task6.html
    └── practice.js
```

---

## 7. Task Breakdown & Marking Criteria Alignment

### Task 1 — JavaScript Basics (15 Marks)
* **HTML & JS Linking**: Demonstrates loading external JS files in HTML.
* **Console Logging**: Uses formatted `console.log()` outputs for student information.
* **Comments**: Demonstrates single-line (`//`) and multi-line (`/* */`) comments explaining code blocks.
* **Theme Application**: Initializes basic student attributes (Name, Course, Semester).

### Task 2 — Variables & Data Types (20 Marks)
* **Variable Declarations**: Demonstrates mutable variables (`let`) with reassignment and constants (`const`).
* **Primitive Data Types**: Explores `String`, `Number`, `Boolean`, `undefined`, and `null`.
* **Type Inspection**: Uses the `typeof` operator to output values and their respective data types clearly.

### Task 3 — Operators (20 Marks)
* **Arithmetic Operations**: Performs addition, subtraction, multiplication, division, and modulus on student scores.
* **Assignment Operators**: Demonstrates shortcut updates (`+=`, `-=`, `*=`, `/=`) on fees and marks.
* **Comparison Operators**: Evaluates loose vs strict equality (`==`, `===`), inequality (`!=`, `!==`), and relational bounds.
* **Logical Operators**: Combines multiple criteria using `&&`, `||`, and `!`.
* **Unary Operators**: Demonstrates increment (`++`) and decrement (`--`) operations.

### Task 4 — Conditional Statements (20 Marks)
* **Program 1**: Positive / Negative / Zero check.
* **Program 2**: Even / Odd number evaluation.
* **Program 3**: Exam Age Eligibility check (Age >= 18).
* **Program 4**: Greater of two subject scores.
* **Program 5**: Greatest of three subject scores using logical conditions.
* **Program 6**: Comprehensive Grade System with edge-case validation (Marks < 0 or > 100).
* **Program 7**: Pass + Distinction evaluation using nested `if` statements.
* **Program 8**: Scholarship Eligibility evaluation using logical `&&`.

### Task 5 — Loops & Academic Simulations (20 Marks)
* **Program 1**: Numbers 1 to 10 (`for` loop).
* **Program 2**: Even numbers 1 to 20 (`for` loop).
* **Program 3**: Odd numbers 1 to 20 (`for` loop).
* **Program 4**: Multiplication table of 5.
* **Program 5**: Accumulative sum from 1 to 10.
* **Program 6**: Countdown from 10 down to 1 (`for` loop with `--`).
* **Program 7**: Numbers 1 to 10 (`while` loop).
* **Program 8**: Numbers 1 to 5 (`do...while` loop).
* **Engineering Simulations**: Subject marks calculation, attendance check, and semester progress iteration.

### Task 6 — Practice Programs (5 Marks - Exceeded with 8 Programs)
* **Practice 1**: 5-Subject Result Calculator (Total, Percentage, Pass/Fail, Grade).
* **Practice 2**: Dual-Number Analysis (Sign and Parity).
* **Practice 3**: Multiplication Table of 8.
* **Practice 4**: Sum of Even Numbers between 1 and 50.
* **Practice 5**: Reverse Countdown from 20 to 1 using `while`.
* **Practice 6**: Triple-Criterion Attendance & Exam Eligibility.
* **Practice 7**: Engineering Branch Result & Distinction Calculator (Maths, Programming, DB, Networks).
* **Practice 8**: Complete Formatted Console Performance Report.

---

## 8. Future Extension Architecture & Roadmap

This Week 3 implementation serves as the architectural foundation for a full-scale Student Performance Management System. The planned progression across future weeks is outlined below:

```text
Week 1: HTML Fundamentals (Structure)
        ↓
Week 2: CSS Fundamentals (Styling & Layout)
        ↓
Week 3: JavaScript Basics (Console Logic & Fundamentals) ← [CURRENT VERSION]
        ↓
Week 4: Functions + Arrays + Objects (Data Structuring & Reusability)
        ↓
Week 5: DOM + Events (Interactive User Interface & Event Handling)
        ↓
Week 6+: Forms + Validation + Storage/API (Data Persistence & Remote Services)
        ↓
Final Project: Full-Stack / Interactive Student Performance Management System
```

### Planned Future Upgrades
1. **Week 4 (Functions, Arrays, Objects)**:
   * Refactor isolated subject variables into Student Objects and Subject Arrays.
   * Modularize calculation logic (percentage calculation, grade assignment) into reusable functions.
2. **Week 5 (DOM & Events)**:
   * Build a graphical UI replacing console outputs with dynamic HTML tables and cards.
   * Add interactive forms and buttons for live student score submission.
3. **Week 6+ (Storage & APIs)**:
   * Implement `localStorage` to save student performance data across browser sessions.
   * Integrate mock API endpoints for remote grade synchronization.
