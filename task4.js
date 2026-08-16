// ==========================================
// Task 4: Conditional Statements
// Project: Student Performance Management System
// Student: Devendra
// Course: Information Technology
// ==========================================

console.log("========================================");
console.log("  STUDENT PERFORMANCE MANAGEMENT SYSTEM  ");
console.log("     Task 4: Conditional Statements     ");
console.log("========================================");

// ------------------------------------------
// Program 1: Positive / Negative / Zero Check
// ------------------------------------------
console.log("--- Program 1: Positive / Negative / Zero ---");
let testScoreDifference = 15; // Point difference relative to class average
console.log("Score Difference:", testScoreDifference);

if (testScoreDifference > 0) {
    console.log("Result: Positive");
} else if (testScoreDifference < 0) {
    console.log("Result: Negative");
} else {
    console.log("Result: Zero");
}

// ------------------------------------------
// Program 2: Even / Odd Number Check
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 2: Even / Odd Check ---");
let rollNumber = 104;
console.log("Roll Number:", rollNumber);

if (rollNumber % 2 === 0) {
    console.log("Result: Even");
} else {
    console.log("Result: Odd");
}

// ------------------------------------------
// Program 3: Age Eligibility Check
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 3: Age Eligibility Check ---");
let studentAge = 20;
console.log("Student Age:", studentAge);

if (studentAge >= 18) {
    console.log("Result: Eligible for University Placement & Examinations");
} else {
    console.log("Result: Not Eligible (Underage)");
}

// ------------------------------------------
// Program 4: Greater of Two Numbers
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 4: Greater of Two Numbers ---");
let mathMarks = 88;
let physicsMarks = 76;
console.log("Math Marks   :", mathMarks);
console.log("Physics Marks:", physicsMarks);

if (mathMarks > physicsMarks) {
    console.log("Result: Math Marks is greater than Physics Marks.");
} else if (physicsMarks > mathMarks) {
    console.log("Result: Physics Marks is greater than Math Marks.");
} else {
    console.log("Result: Both marks are equal.");
}

// ------------------------------------------
// Program 5: Greatest of Three Numbers
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 5: Greatest of Three Numbers ---");
let subject1 = 82;
let subject2 = 94;
let subject3 = 89;

console.log("Subject 1 Marks:", subject1);
console.log("Subject 2 Marks:", subject2);
console.log("Subject 3 Marks:", subject3);

if (subject1 >= subject2 && subject1 >= subject3) {
    console.log("Result: Subject 1 has the highest marks (" + subject1 + ").");
} else if (subject2 >= subject1 && subject2 >= subject3) {
    console.log("Result: Subject 2 has the highest marks (" + subject2 + ").");
} else {
    console.log("Result: Subject 3 has the highest marks (" + subject3 + ").");
}

// ------------------------------------------
// Program 6: Student Grade System & Edge-Case Check
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 6: Student Grade & Edge-Case Check ---");

// Testing valid marks (change variable value to test edge cases like -5 or 105)
let studentMarks = 84;
console.log("Evaluated Marks:", studentMarks);

if (studentMarks < 0 || studentMarks > 100) {
    console.log("Error: Invalid marks! Marks must be between 0 and 100.");
} else if (studentMarks >= 90) {
    console.log("Grade: A+");
} else if (studentMarks >= 80) {
    console.log("Grade: A");
} else if (studentMarks >= 70) {
    console.log("Grade: B");
} else if (studentMarks >= 60) {
    console.log("Grade: C");
} else if (studentMarks >= 50) {
    console.log("Grade: D");
} else {
    console.log("Grade: Fail");
}

// Edge case demonstration with invalid marks
let invalidMarksTest = 105;
console.log("Testing Boundary Edge Case Marks:", invalidMarksTest);
if (invalidMarksTest < 0 || invalidMarksTest > 100) {
    console.log("Result: Invalid marks entered! (Out of range 0-100)");
}

// ------------------------------------------
// Program 7: Pass + Distinction Check (Nested if)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 7: Pass + Distinction (Nested if) ---");

let finalExamMarks = 78;
console.log("Final Exam Marks:", finalExamMarks);

if (finalExamMarks >= 40) {
    console.log("Result: Student passed the exam.");

    // Nested if statement for distinction evaluation
    if (finalExamMarks >= 75) {
        console.log("Status: Student achieved Distinction!");
    } else {
        console.log("Status: Student passed without distinction.");
    }
} else {
    console.log("Result: Student failed the exam.");
}

// ------------------------------------------
// Program 8: Scholarship Eligibility Check
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 8: Scholarship Eligibility ---");

let academicPerformance = 82; // Minimum requirement: 75
let attendancePercentage = 88; // Minimum requirement: 75

console.log("Academic Marks   :", academicPerformance);
console.log("Attendance Level :", attendancePercentage + "%");

if (academicPerformance >= 75 && attendancePercentage >= 75) {
    console.log("Status: Eligible for Academic Merit Scholarship!");
} else {
    console.log("Status: Not eligible for scholarship.");
}

console.log("========================================");
console.log("Task 4 JavaScript execution completed successfully.");
