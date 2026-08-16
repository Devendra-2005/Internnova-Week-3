// ==========================================
// Task 3: Operators
// Project: Student Performance Management System
// Student: Devendra
// Course: Information Technology
// ==========================================

console.log("========================================");
console.log("  STUDENT PERFORMANCE MANAGEMENT SYSTEM  ");
console.log("          Task 3: Operators             ");
console.log("========================================");

// ------------------------------------------
// 1. Arithmetic Operators
// ------------------------------------------
console.log("--- 1. Arithmetic Operators (+, -, *, /, %) ---");

let mathMarks = 85;
let physicsMarks = 78;
let programmingMarks = 92;
let maxSubjectMarks = 100;

// Addition (+)
let totalScore = mathMarks + physicsMarks + programmingMarks;
console.log("Math Marks        :", mathMarks);
console.log("Physics Marks     :", physicsMarks);
console.log("Programming Marks :", programmingMarks);
console.log("Total Score (+)   :", totalScore);

// Subtraction (-)
let maxTotalScore = maxSubjectMarks * 3;
let marksLost = maxTotalScore - totalScore;
console.log("Max Possible Score:", maxTotalScore);
console.log("Marks Lost (-)    :", marksLost);

// Multiplication (*)
let creditPerSubject = 4;
let totalCredits = creditPerSubject * 3;
console.log("Total Credits (*) :", totalCredits);

// Division (/)
let averagePercentage = totalScore / 3;
console.log("Average Score (/) :", averagePercentage);

// Modulus (%) - Remainder
let rollNumber = 105;
let labGroup = rollNumber % 2; // 0 for Group A, 1 for Group B
console.log("Roll Number       :", rollNumber);
console.log("Lab Group (% 2)   :", labGroup, "(0 = Group A, 1 = Group B)");

// ------------------------------------------
// 2. Assignment Operators
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- 2. Assignment Operators (=, +=, -=, *=, /=) ---");

let studentScore = 70; // Basic assignment (=)
console.log("Base Score (=)       :", studentScore);

studentScore += 5; // Addition assignment (Grace marks)
console.log("After Grace (+ = 5)  :", studentScore);

studentScore -= 2; // Subtraction assignment (Late submission penalty)
console.log("After Penalty (- = 2):", studentScore);

studentScore *= 1.1; // Multiplication assignment (10% bonus for project)
console.log("After Bonus (*= 1.1) :", studentScore);

studentScore /= 2; // Division assignment (Scaled score)
console.log("Scaled Score (/= 2)  :", studentScore);

// ------------------------------------------
// 3. Comparison Operators
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- 3. Comparison Operators (==, ===, !=, !==, >, <, >=, <=) ---");

let studentGradePoint = 8;
let stringGradePoint = "8";
let passingMarks = 40;
let distinctionMarks = 75;
let currentMarks = 78;

console.log("Current Marks        :", currentMarks);
console.log("Loose Equal (8 == '8')    :", studentGradePoint == stringGradePoint);
console.log("Strict Equal (8 === '8')  :", studentGradePoint === stringGradePoint);
console.log("Loose Not Equal (8 != '8'):", studentGradePoint != stringGradePoint);
console.log("Strict Not Equal (8 !== '8'):", studentGradePoint !== stringGradePoint);

console.log("Greater Than (78 > 40)   :", currentMarks > passingMarks);
console.log("Less Than (78 < 40)      :", currentMarks < passingMarks);
console.log("Greater or Equal (78>=75):", currentMarks >= distinctionMarks);
console.log("Less or Equal (78 <= 75) :", currentMarks <= distinctionMarks);

// ------------------------------------------
// 4. Logical Operators
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- 4. Logical Operators (&&, ||, !) ---");

let attendancePercentage = 82;
let academicMarks = 78;
let hasDisciplinaryIssue = false;
let hasSportsQuota = true;

// Logical AND (&&): Both conditions must be true
let isScholarshipEligible = (academicMarks >= 75) && (attendancePercentage >= 75);
console.log("Marks >= 75 AND Attendance >= 75 (&&):", isScholarshipEligible);

// Logical OR (||): At least one condition must be true
let isSpecialExamAllowed = (academicMarks >= 40) || (hasSportsQuota === true);
console.log("Passed OR Sports Quota (||)         :", isSpecialExamAllowed);

// Logical NOT (!): Inverts boolean state
let isExamApproved = !hasDisciplinaryIssue;
console.log("NOT Disciplinary Issue (!)           :", isExamApproved);

// ------------------------------------------
// 5. Increment & Decrement Operators
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- 5. Increment (++) & Decrement (--) ---");

let currentSemester = 7;
console.log("Current Semester        :", currentSemester);

currentSemester++; // Increment by 1
console.log("Next Semester (++)      :", currentSemester);

let remainingBacklogs = 2;
console.log("Remaining Backlogs      :", remainingBacklogs);

remainingBacklogs--; // Decrement by 1
console.log("Backlogs Cleared (--)   :", remainingBacklogs);

console.log("========================================");
console.log("Task 3 JavaScript execution completed successfully.");
