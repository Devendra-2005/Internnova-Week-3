// ==========================================
// Task 2: Variables & Data Types
// Project: Student Performance Management System
// Student: Devendra
// Course: Information Technology
// ==========================================

console.log("========================================");
console.log("  STUDENT PERFORMANCE MANAGEMENT SYSTEM  ");
console.log("    Task 2: Variables & Data Types      ");
console.log("========================================");

// ------------------------------------------
// 1. Variable Declarations: let & const
// ------------------------------------------
console.log("--- 1. Variable Declarations (let & const) ---");

// Using let: Declare and reassign a variable
let studentAge = 20;
console.log("Original Student Age:", studentAge);

studentAge = 21; // Variable reassignment
console.log("Updated Student Age :", studentAge);

// Using const: Declare constant variables (immutable)
const collegeName = "PBCOE";
const universityCode = 1042;
console.log("College Name        :", collegeName);
console.log("University Code     :", universityCode);

// ------------------------------------------
// 2. Primitive Data Types Demonstration
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- 2. Primitive Data Types & typeof ---");

// String Data Type
let studentName = "Devendra";
let courseName = "Information Technology";

// Number Data Type
let marks = 78;
let semester = 7;
let tuitionFee = 45000.50;

// Boolean Data Type
let isStudent = true;
let hasPassed = true;
let isGraduated = false;

// Undefined Data Type (Declared but unassigned)
let graduationYear;

// Null Data Type (Intentionally empty value)
let scholarshipAmount = null;

// ------------------------------------------
// 3. Display Values and Data Types (typeof)
// ------------------------------------------
console.log("Student Name    :", studentName);
console.log("Type            :", typeof studentName);
console.log("----------------------------------------");

console.log("Course Name     :", courseName);
console.log("Type            :", typeof courseName);
console.log("----------------------------------------");

console.log("Student Age     :", studentAge);
console.log("Type            :", typeof studentAge);
console.log("----------------------------------------");

console.log("Marks           :", marks);
console.log("Type            :", typeof marks);
console.log("----------------------------------------");

console.log("Semester        :", semester);
console.log("Type            :", typeof semester);
console.log("----------------------------------------");

console.log("Tuition Fee     :", tuitionFee);
console.log("Type            :", typeof tuitionFee);
console.log("----------------------------------------");

console.log("Is Student      :", isStudent);
console.log("Type            :", typeof isStudent);
console.log("----------------------------------------");

console.log("Has Passed      :", hasPassed);
console.log("Type            :", typeof hasPassed);
console.log("----------------------------------------");

console.log("Is Graduated    :", isGraduated);
console.log("Type            :", typeof isGraduated);
console.log("----------------------------------------");

console.log("Graduation Year :", graduationYear);
console.log("Type            :", typeof graduationYear);
console.log("----------------------------------------");

console.log("Scholarship Amt :", scholarshipAmount);
console.log("Type            :", typeof scholarshipAmount);
console.log("========================================");
console.log("Task 2 JavaScript execution completed successfully.");
