//function in js
//rest parameters
const demo = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c); // rest parameter
};
demo(10, 20, 30, 40, 50);
