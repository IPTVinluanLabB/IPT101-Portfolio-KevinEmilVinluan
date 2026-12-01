// app.js
import { book, student } from './book.js';

console.log("---------------------------------------------------------------")
console.log(book.getBookDetails());
console.log(student.getStudentDetails());
console.log("---------------------------------------------------------------")
console.log(`Book: ${book.title} | Borrower: ${student.name}`);