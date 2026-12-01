// book.js
export const book = {
  title: 'Frog and Toad Are Friends',
  author: 'Arnold Lobel',
  year: 1970,

  getBookDetails() {
    return `Book: ${this.title} | Author: ${this.author} | Year: ${this.year}`;
  },
};

