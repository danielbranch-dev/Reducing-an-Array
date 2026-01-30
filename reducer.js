// Reducing an array is all about understanding how to use a data set like an array of values like numbers, to reduce it to something like a final total. //

// In order to write an expression including a function for reducing an array, a call back function will be needed. Look at the code below. We only have the array of elements,
and variable to which the reducer will be set//

/* below only exists the array of prices, along with an initialized variable to find the total although set to 0. */
const prices = [ 23,2,3,45,10 ];
let total = 0;
/* below exists a defined function for the reducer which is assigned to the total and then invoked into the call back function. */
/* the previous element is the first element and is added to the next element whose total becomes the current Element. it iterates through the whole array.
total = prices.reduce( function(previousElement, currentElement) { return previousElement+currentElement;});


/* so the whole syntax together should look like this below */

const prices = [3,4,2,5,9,8,7,9];
let total = 0;

total = prices.reduce( function(previousElement,currentElement) {
                  return previousElement + currentElement;});
console.log(total);

//output //

47
