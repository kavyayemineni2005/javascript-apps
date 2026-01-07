//Arrays
//arrays in js
let pnames = ["relame", "LG", "Sumsung", "vivo"]; //literal syntax
let prices = new Array(20000, 30000, 50000, 40000); //object syntax
console.log(pnames[0]);
//for of
for (let names of pnames) {
  console.log(names);
}
//for each method
let names = pnames.forEach((values) => {
  console.log(values);
});

//to add
//push method()
//unshift()
//splice()
pnames.push("Oneplus");
console.log(pnames);
pnames.unshift("oppo");
console.log(pnames);
pnames.splice(2, 0, "redmi", "moto");
console.log(pnames);

//replace
pnames[2] - "iPhone";
console.log(pnames);

//delete
//pop(), shift().delete operator
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
//delete pnames[2];
//console.log(pnames);

// to know length
console.log(pnames.length);

//to get portion of array value splice
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));

//sort
console.log(pnames.sort());

//reverse
console.log(pnames.reverse());
console.log(prices.sort());
console.log(prices.reverse());

//array new methods(ES6 plus)
//reduce
let sum = prices.reduce((total, value) => {
  return total + value;
});
console.log(sum);

//map
const offerprice = prices.map((value) => {
  return value - 5000;
});
console.log(offerprice);

//we need explore remaining methods
//to concat arrays
//spread operator
const pnames1 = ["iPhone", "sumsung"];
console.log(pnames1.concat(pnames1));
//spread operator
let pnames2 = [...pnames, ...pnames1];
console.log(pnames2);
