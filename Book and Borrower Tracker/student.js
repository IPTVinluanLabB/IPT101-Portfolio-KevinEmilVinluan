// student.js

export const student = {
  name: 'Kevin Emil Vinluan',
  studentId: '2026-6648',
  course: 'Information Technology',

  getStudentDetails() {
    return `Student: ${this.name} | ID: ${this.studentId} | Course: ${this.course}`;
  },
};