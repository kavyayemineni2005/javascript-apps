//call back with ananomous function
let prices = [20000, 40000, 60000, 30000];
const newprices = prices.map((val) => {
  return val - 5000;
});
console.log(newprices);
//call back with name function
function sample() {
  console.log("hi");
}
function demo(callback) {
  return callback;
}
demo(sample());
