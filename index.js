////   01.  Creating arrays

let fruits = ["Apple", "Banana", "Raspberriy"]
 
//// Using Constructor 
let numbers = new Array(1 , 2 , 3);

console.log(fruits);
console.log(numbers);

//// 02.Adding to End
let arr = [ 1, 3 , 5];
arr.push(7);
console.log(arr);

//// Adding at 0 index
let barcode = [15238 , 256898 , 265486];
barcode.unshift(1234567);
console.log(barcode);

//// Remove from end
let name = [`Ali ` , `Mirza` , `Muqeem`];
name.pop();
console.log(name);

/// Remove from 0 Index
name.shift();
console.log(name);

/// Accessing & Updating using indexing []
let colors = ["Yellow", "Brown", "Gray", "MildYellow"];
console.log(colors[3]);

colors[3] = `Red`;
console.log(colors);


/////// Finding element  using index[]

let school = [`Bruthford`, `Sussex County`, `Glaymorgan`, `Oxford`];
console.log(school.indexOf(`Glamorgan`));


//////// Removing or Replacing using splice (Index , no of elements)
let animals = [`Dog` ,`Cat` ,`Bull` ,`Buffalo` ,`Henpack`];
console.log(animals);
animals.splice(2 ,1);
console.log(animals);
animals.splice(2 , 1 , `Deer`);///adding at index
console.log(animals);


/// Transforming Arrays

let nums = [1 , 2 , 3 , 4];

/// map : transform every element

let doubles = nums.map(n => n * 2);

/// Filters : keep only even numbers
let evens = nums.filter(n => n % 2 == 0);

/// Reduce : Sum all numbers
let sum = nums.reduce((acc , n) => acc + n , 0);


///// Print all values

console.log(nums);
console.log(doubles);
console.log(evens);
console.log(sum);


////
let fruits2 = ["Apple", "Banana", "Cherry"];

// forEach
fruits2.forEach(fruit => console.log(fruit));

// for...of
for (let fruit of fruits2) {
    console.log(fruit);
}


//////
let num2 = [9 , 5 , 3 , 1];
num2.sort((a ,b) => a - b);
console.log(num2);


/// Descending order
num2.reverse();
console.log(num2);


//////////  Tip: Always choose the method that best matches your intent:

//Mutating methods (change the original array): push, pop, shift, unshift, splice, sort, reverse


//Non-mutating methods (return a new array): slice, concat, map, filter, reduce


