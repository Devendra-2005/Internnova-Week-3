// ==========================================
// Task 6: Comprehensive Practice Programs
// Project: Student Performance Management System
// Student: Devendra
// Course: Information Technology
// ==========================================

console.log("========================================");
console.log("  STUDENT PERFORMANCE MANAGEMENT SYSTEM  ");
console.log("    Task 6: Comprehensive Practice      ");
console.log("========================================");

// ------------------------------------------
// Practice 1 — Student Result Calculator (5 Subjects)
// ------------------------------------------
console.log("--- Practice 1: Student Result Calculator (5 Subjects) ---");
let sub1Marks = 85;
let sub2Marks = 78;
let sub3Marks = 92;
let sub4Marks = 74;
let sub5Marks = 88;

let totalScore5 = sub1Marks + sub2Marks + sub3Marks + sub4Marks + sub5Marks;
let maxScore5 = 500;
let percentage5 = (totalScore5 / maxScore5) * 100;

let passStatus5 = "Passed";
if (sub1Marks < 40 || sub2Marks < 40 || sub3Marks < 40 || sub4Marks < 40 || sub5Marks < 40) {
    passStatus5 = "Failed (Subject Backlog)";
}

let grade5 = "F";
if (percentage5 >= 90) {
    grade5 = "A+";
} else if (percentage5 >= 80) {
    grade5 = "A";
} else if (percentage5 >= 70) {
    grade5 = "B";
} else if (percentage5 >= 60) {
    grade5 = "C";
} else if (percentage5 >= 50) {
    grade5 = "D";
}

console.log("Subject 1 Marks :", sub1Marks);
console.log("Subject 2 Marks :", sub2Marks);
console.log("Subject 3 Marks :", sub3Marks);
console.log("Subject 4 Marks :", sub4Marks);
console.log("Subject 5 Marks :", sub5Marks);
console.log("Total Marks     :", totalScore5 + " / " + maxScore5);
console.log("Percentage      :", percentage5 + "%");
console.log("Result Status   :", passStatus5);
console.log("Final Grade     :", grade5);

// ------------------------------------------
// Practice 2 — Number Analysis (Sign and Parity)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 2: Number Analysis ---");
let testNumber = 42;
console.log("Analyzing Value:", testNumber);

if (testNumber > 0) {
    console.log("Sign Analysis  : Positive");
} else if (testNumber < 0) {
    console.log("Sign Analysis  : Negative");
} else {
    console.log("Sign Analysis  : Zero");
}

if (testNumber % 2 === 0) {
    console.log("Parity Analysis: Even Number");
} else {
    console.log("Parity Analysis: Odd Number");
}

// ------------------------------------------
// Practice 3 — Multiplication Table of 8
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 3: Multiplication Table of 8 ---");
let multiplierBase = 8;
for (let step = 1; step <= 10; step++) {
    let product = multiplierBase * step;
    console.log(multiplierBase + " x " + step + " = " + product);
}

// ------------------------------------------
// Practice 4 — Sum of Even Numbers (1 to 50)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 4: Sum of Even Numbers (1 to 50) ---");
let evenSum = 0;
for (let num = 1; num <= 50; num++) {
    if (num % 2 === 0) {
        evenSum += num;
    }
}
console.log("Sum of all even numbers between 1 and 50:", evenSum);

// ------------------------------------------
// Practice 5 — Reverse Number Sequence (20 down to 1)
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 5: Reverse Sequence (20 down to 1) ---");
let countdownVal = 20;
while (countdownVal >= 1) {
    console.log("Countdown Step:", countdownVal);
    countdownVal--;
}

// ------------------------------------------
// Practice 6 — Attendance & Exam Hall Ticket Eligibility
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 6: Exam Hall Ticket Eligibility ---");
let studentAttendanceRate = 84;
let hasSubmittedAssignments = true;
let isExamFeePaid = true;

console.log("Attendance Rate        :", studentAttendanceRate + "%");
console.log("Assignments Submitted  :", hasSubmittedAssignments);
console.log("Exam Fee Paid          :", isExamFeePaid);

if (studentAttendanceRate >= 75 && hasSubmittedAssignments === true && isExamFeePaid === true) {
    console.log("Hall Ticket Approval   : APPROVED (Eligible to write end-sem exams)");
} else {
    console.log("Hall Ticket Approval   : DENIED (Criteria not fulfilled)");
}

// ------------------------------------------
// Practice 7 — Engineering Branch Result & Classification
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 7: Engineering Branch Performance ---");
let mathScore = 88;
let programmingScore = 91;
let databaseScore = 79;
let networksScore = 84;

let engTotal = mathScore + programmingScore + databaseScore + networksScore;
let engMaxTotal = 400;
let engPercentage = (engTotal / engMaxTotal) * 100;

console.log("Mathematics       :", mathScore);
console.log("Programming in JS :", programmingScore);
console.log("Database Systems  :", databaseScore);
console.log("Computer Networks :", networksScore);
console.log("Total Marks       :", engTotal + " / " + engMaxTotal);
console.log("Percentage        :", engPercentage + "%");

// Individual subject passing criteria check (>= 40 in each subject)
let hasClearedAllSubjects = (mathScore >= 40) && (programmingScore >= 40) && (databaseScore >= 40) && (networksScore >= 40);

if (hasClearedAllSubjects && engPercentage >= 75) {
    console.log("Classification    : First Class with Distinction");
} else if (hasClearedAllSubjects && engPercentage >= 60) {
    console.log("Classification    : First Class");
} else if (hasClearedAllSubjects && engPercentage >= 50) {
    console.log("Classification    : Higher Second Class");
} else if (hasClearedAllSubjects && engPercentage >= 40) {
    console.log("Classification    : Pass Class");
} else {
    console.log("Classification    : Fail / Backlog Retake Required");
}

// ------------------------------------------
// Practice 8 — Simple Performance Report
// ------------------------------------------
console.log("----------------------------------------");
console.log("--- Practice 8: Simple Performance Report ---");

let reportStudentName = "Devendra";
let reportCourse = "Information Technology";
let reportSemester = 7;
let reportTotalMarks = 428;
let reportMaxMarks = 500;
let reportPercentage = (reportTotalMarks / reportMaxMarks) * 100;
let reportGrade = "A";
let reportPassStatus = "PASSED";
let reportAttendance = 88;
let reportScholarshipEligibility = "ELIGIBLE";
let reportExamEligibility = "APPROVED";

console.log("=================================================");
console.log("         STUDENT PERFORMANCE REPORT              ");
console.log("=================================================");
console.log("Student Name           :", reportStudentName);
console.log("Course                 :", reportCourse);
console.log("Semester               :", reportSemester);
console.log("Total Marks            :", reportTotalMarks + " / " + reportMaxMarks);
console.log("Percentage             :", reportPercentage + "%");
console.log("Grade                  :", reportGrade);
console.log("Pass/Fail Status       :", reportPassStatus);
console.log("Attendance Level       :", reportAttendance + "%");
console.log("Scholarship Eligibility:", reportScholarshipEligibility);
console.log("Exam Hall Eligibility  :", reportExamEligibility);
console.log("=================================================");

console.log("Task 6 JavaScript execution completed successfully.");
