// app.js
import { book } from './book.js';
import { student } from './student.js';

console.log("---------------------------------------------------------------")
console.log(book.getBookDetails());
console.log(student.getStudentDetails());
console.log("---------------------------------------------------------------")
console.log(`Book: ${book.title} | Borrower: ${student.name}`);