// student_management_system.js

// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 22,
        department: "Information Technology",
        scores: [45, 50, 40]
    },
    {
        id: 3,
        name: "David",
        age: 21,
        department: "Software Engineering",
        scores: [88, 92, 95]
    },
    {
        id: 4,
        name: "Sarah",
        age: 19,
        department: "Computer Science",
        scores: [60, 75, 80]
    },
    {
        id: 5,
        name: "Michael",
        age: 23,
        department: "Cyber Security",
        scores: [55, 65, 70]
    }
];

console.log("=== ALL STUDENTS ===");

// 1. Display All Students
students.forEach(student => {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
    );
});

console.log("\n=== AVERAGE SCORES ===");

let bestStudent = null;
let highestAverage = 0;

// 2. Calculate Average Score
// 3. Determine Pass or Fail
students.forEach(student => {
    const totalScore = student.scores.reduce(
        (sum, score) => sum + score,
        0
    );

    const averageScore = totalScore / student.scores.length;

    console.log(
        `${student.name} - Average Score: ${averageScore.toFixed(2)}`
    );

    const status = averageScore >= 50 ? "PASS" : "FAIL";
    console.log(`${student.name} - ${status}`);

    // 4. Find the Best Student
    if (averageScore > highestAverage) {
        highestAverage = averageScore;
        bestStudent = student;
    }
});

console.log("\n=== BEST STUDENT ===");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);