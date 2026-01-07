//function in js
function showMsg() {
  console.log("HI");
}
showMsg();
//function wiith parameters
function sumOfnum(a, b) {
  console.log("sum is:", a + b);
}
sumOfnum(10, 20);
//function with return value
function mulres(a, b) {
  return a * b;
}
const result = mulres(10, 2);
console.log("result:", result);
//ES6 new function
//arrow function without parameters
const first = () => {
  console.log("arrow function");
};
first();

//arrow function with parameters
const addnum = (a, b) => {
  //arrow function in simple way(if it contains 1 statements)
  console.log("sum is:", a + b);
};
addnum(10, 20);
const addnum1 = (a, b) => a + b;
console.log("sum is:", addnum1(10, 30));
//arrow function with return value
const mulnum = (a, b) => {
  return a * b;
};
const res = mulnum(10, 3);
console.log("result:", res);
//in simple way
const mulnum1 = (a, b) => a * b;
const res1 = mulnum1(10, 2);
console.log("result:", res1);
