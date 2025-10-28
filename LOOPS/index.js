//// 01. Create an array of numbers from 1 to 10 and print it
/*
let marks = {
    math: 85,   
    english: 78,
    science: 92
};
for (let subject =0; subject < Object.keys(marks).length; subject++) {
    let key = Object.keys(marks)[subject];
    console.log(key + ": " + marks[key]);
}
const user = {
  name: "Amit",
  greet: function () {
    setTimeout(function () {
      console.log("Hello, " + this.name);
    }, 1000);
  },
};

user.greet(); // What will it print?


*/
const product = {
  id: 101,
  name: "MacBook",
  price: 2500,
  features: {
    ram: "16GB",
    storage: "512GB",
  },
};

// Destructure to get 'price' and 'ram' in one line
const {price , features: {ram} } = product;

console.log("Price:" + price + "Ram"+ ram);
