const courseCode = "IT-204";  
let activeStudents = 42;
const headerConfig = { "Content-Type": "text/html"};
const checkStatus = (count) => {
    if (count > 0) return `Course ${courseCode} is active with ${count} students.`;
    return "No students enrolled.";
};
console.log(checkStatus(activeStudents));