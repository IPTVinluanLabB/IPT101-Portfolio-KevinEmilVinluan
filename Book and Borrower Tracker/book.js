// book.js
export const book = {
  title: 'Frog and Toad Are Friends',
  author: 'Arnold Lobel',
  year: 1970,

  getBookDetails() {
    return `Book: ${this.title} | Author: ${this.author} | Year: ${this.year}`;
  },
};

export const student = {
  name: 'Kevin Emil Vinluan',
  studentId: '2026-6648',
  course: 'Information Technology',

  getStudentDetails() {
    return `Student: ${this.name} | ID: ${this.studentId} | Course: ${this.course}`;
  },
};