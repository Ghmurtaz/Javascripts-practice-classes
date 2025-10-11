/// ARROW METHODS 
 const getAge = age => `your age is ${age}`;

 console.log(getAge(25));

 /// square function

 const square = n => n*n;
 console.log(square(13));

 /// convert to upper case
 const toUpper = username => username.toUpperCase();
 console.log(toUpper(`shaheen`));

 /// even or odd
 const getEvenOdd = num => (num % 2 == 0 ? 'Even' : 'ODD');
 console.log(getEvenOdd(16));
 console.log(getEvenOdd(39));


 //// Greater Number 

 const greaterNum = (num1 , num2) => (num1>num2 ? num1:num2);
 console.log(greaterNum(12 , 16));


 /// can vote or not 

 const canVote = age => age>18;

 console.log(canVote(18));
// console.log(`you cant vote ${canVote}`(17));


