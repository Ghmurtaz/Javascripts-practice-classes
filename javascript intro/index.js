/*let name = `Cillain Murphy `;

const lastname = ` Shelby`;
console.log (`Username is ${name} ${lastname}`);


let message =   `Welcome`;
window.alert(message)

let age = 15;

//console.log(window.alert(age));

if (age>= 22){
    console.log(`You can apply for Visa`);
}
else if(age >=20){
    console.log(`You are 2 years short `);
}
else if(age <=18){
    console.log(`You're too young for visa application `);
}
else{
    console.log("you can't apply");
}


/// Check number is positive or not

let number = prompt(`Enter number`);

if (number > 0){
    console.log(`Number is Positive:`);
}
else if(number < 0){
    console.log(`Number is -ve`);
}
else{
    console.log(`Enter invalid`);
}


/////// determine largest number 
let a = 178 , b = 18 , c = 12;

if(a > b && a > c){
    console.log(`A is Largest number`, a);
}
else if(b > a && b > c){
    console.log(`B is Largest Number `, b);
}
else if(c > a && c > b){
    console.log (`C is largest Number`, c);
}
else{
    console.log(`Enter Valid Number`);
}


/////// Chack Leap Year
let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is not a leap year.");
}



/// Grade calculation 
let marks = 55;


if(marks >= 90){
    console.log(`Congrats you got A Grade`);
}
else if(marks >= 80){
    console.log(`Congrats you got B Grade`);
}
else if(marks >= 70){
    console.log(`Congrats you got C Grade`);
}
else if(marks >= 60){
    console.log(`Congrats you got D Grade`);
}
else if(marks < 60 ){
    console.log(`You Are Fail `);
}
else {
    console.log(`Enter Invalid Marks`);
}


//// Even Or odd
let num = 5;

if (num % 2 === 0){
    console.log(num +`Even Number`);
}
else{
    console.log(num +`Odd Number`);
}

//// Switch Cases

let day;

switch (new Date().getDay()){
    case 0:
        console.log(`Sunday`);
       break;
    case 1:
        console.log(`Monday`);
       break;
    case 2:
    console.log(`Tuesday`);
       break;
    case 3:
    console.log(`Wednesday`);
       break;
    case 4:
        console.log(`Thursday`);
       break;
    case 5:
        console.log(`Friday`);
       break;
    case 6:
        console.log(`Saturday`);
       break;
}
console.log(day);


//// Traffic light
let signal = `Yellow`;

switch(signal){
    case `Red`:
        console.log(`Please stop!!!!!!!!!!!!!!`);
        break;
    case `Yellow`:
        console.log(`Start car engine`);
        break;
    case `Green`:
        console.log(`Ready to Go ==> `);

}
console.log(signal);



///////// Add two numbers
let number1 = parseFloat(prompt("enter First Value"));
let number2 = parseFloat(prompt(`Enter number2`));

switch(prompt(`Enter Operator ( + , - , * , / , %)`)){
    case `+`:
        console.log(`${number1} + ${number2} = `, (number1 + number2));
        break;
    case `-`:
        console.log(`${number1} + ${number2} = `, (number1 - number2));
        break;
    case `/`:
        console.log(`${number1} + ${number2} = `, (number1 / number2));
        break;
    case `*`:
        console.log(`${number1} + ${number2} = `, (number1 * number2));
        break;
    case `%`:
        console.log(`${number1} + ${number2} = `, (number1 % number2));
        break;
    default:
        console.log(`Invalis Operator`);

}*/

