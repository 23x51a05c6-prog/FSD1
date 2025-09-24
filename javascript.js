/ Select element by ID
const divById = document.getElementById('myDiv');
console.log(divById);

// Select elements by class name
const paragraphs = document.getElementsByClassName('text');
console.log(paragraphs);

// Select element using querySelector (first match)
const firstParagraph = document.querySelector('.text');
console.log(firstParagraph);

// Select all elements using querySelectorAll
const allParagraphs = document.querySelectorAll('.text');
console.log(allParagraphs);
