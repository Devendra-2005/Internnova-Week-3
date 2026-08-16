// ==========================================
// Task 5: Loops & Academic Simulations
// Project: Student Performance Management System
// Student: Devendra
// Course: Information Technology
// ==========================================

console.log("========================================");
console.log("  STUDENT PERFORMANCE MANAGEMENT SYSTEM  ");
console.log("             Task 5: Loops              ");
console.log("========================================");

// ------------------------------------------
// Program 1: Print Numbers 1 to 10 (for loop)
// ------------------------------------------
console.log("--- Program 1: Numbers 1 to 10 (for loop) ---");
for (let i = 1; i <= 10; i++) {
    console.log("Count:", i);
}

// ------------------------------------------
// Program 2: Print Even Numbers 1 to 20 (for loop)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 2: Even Numbers 1 to 20 ---");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log("Even Number:", i);
    }
}

// ------------------------------------------
// Program 3: Print Odd Numbers 1 to 20 (for loop)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 3: Odd Numbers 1 to 20 ---");
for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log("Odd Number:", i);
    }
}

// ------------------------------------------
// Program 4: Multiplication Table of 5
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 4: Multiplication Table of 5 ---");
let tableNumber = 5;
for (let i = 1; i <= 10; i++) {
    let result = tableNumber * i;
    console.log(tableNumber + " x " + i + " = " + result);
}

// ------------------------------------------
// Program 5: Sum of Numbers from 1 to 10
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 5: Sum of Numbers 1 to 10 ---");
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Calculated Total Sum (1 to 10):", sum);

// ------------------------------------------
// Program 6: Reverse Sequence 10 down to 1
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 6: Reverse Numbers 10 down to 1 ---");
for (let i = 10; i >= 1; i--) {
    console.log("Countdown:", i);
}

// ------------------------------------------
// Program 7: Numbers 1 to 10 using while loop
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 7: Numbers 1 to 10 (while loop) ---");
let whileCounter = 1;
while (whileCounter <= 10) {
    console.log("While Counter:", whileCounter);
    whileCounter++;
}

// ------------------------------------------
// Program 8: Numbers 1 to 5 using do...while loop
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Program 8: Numbers 1 to 5 (do...while loop) ---");
let doCounter = 1;
do {
    console.log("Do-While Counter:", doCounter);
    doCounter++;
} while (doCounter <= 5);

// ==========================================
// REALISTIC ENGINEERING-LEVEL EXAMPLES
// ==========================================

console.log("----------------------------------------");
console.log("--- Engineering Practice 1: Subject Marks Calculation ---");
let mathMarks = 78;
let physicsMarks = 72;
let programmingMarks = 85;

let totalEngineeringMarks = mathMarks + physicsMarks + programmingMarks;
let totalPossibleMarks = 300;
let engineeringPercentage = (totalEngineeringMarks / totalPossibleMarks) * 100;

console.log("Mathematics Marks  :", mathMarks);
console.log("Physics Marks      :", physicsMarks);
console.log("Programming Marks  :", programmingMarks);
console.log("Total Marks        :", totalEngineeringMarks + " / " + totalPossibleMarks);
console.log("Percentage         :", engineeringPercentage + "%");

if (engineeringPercentage >= 40 && mathMarks >= 40 && physicsMarks >= 40 && programmingMarks >= 40) {
    console.log("Engineering Status : PASSED");
} else {
    console.log("Engineering Status : FAILED");
}

console.log("----------------------------------------");
console.log("--- Engineering Practice 2: Attendance Check ---");
let attendance = 82;
let minimumRequiredAttendance = 75;

console.log("Current Attendance Rate:", attendance + "%");
console.log("Minimum Threshold      :", minimumRequiredAttendance + "%");

if (attendance >= minimumRequiredAttendance) {
    console.log("Attendance Status: SATISFACTORY (Eligible for Final Exams)");
} else {
    console.log("Attendance Status: DEFICIENT (De-barred from Exams)");
}

console.log("----------------------------------------");
console.log("--- Engineering Practice 3: Semester Progress Simulation ---");
let totalSemesters = 8;
for (let sem = 1; sem <= totalSemesters; sem++) {
    if (sem === 7) {
        console.log("Semester " + sem + ": Current Active Semester (Devendra)");
    } else if (sem < 7) {
        console.log("Semester " + sem + ": Completed Successfully");
    } else {
        console.log("Semester " + sem + ": Upcoming / Final Project Phase");
    }
}

console.log("========================================");
console.log("Task 5 JavaScript execution completed successfully.");
