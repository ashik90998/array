const persons = ['Arif', 'Rakib', 'Sakib', 'Akib', 'Dakib'];
const sortedPerson = persons.sort();
// console.log(sortedPerson);


// sort --> 
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
/**
 Ascending -----> smaller to larger[1, 2, 3, 4, 5, 6, 7, 8, 9] 
 desending -----> larger to smaller[9, 8, 7, 6, 5, 4, 3, 2, 1]
 */

const numbers = [5, 4, 6, 7, 6, 44, 2, 5, 28, 9, 7]
//  const numbers_asc = numbers.sort()//not working
const numbers_asc = [...numbers].sort(function(a, b) {return a-b})
const numbers_dsc = [...numbers].sort(function(a, b) {return b-a})
console.log(numbers_asc)
console.log(numbers_dsc)