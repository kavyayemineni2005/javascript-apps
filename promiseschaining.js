//promises chaining
const cleanroom = () => {
  return new Promise((resolve, reject) => {
    resolve("room is cleaned");
  });
};
const removegarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "garbage removed");
  });
};
const winicecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " Icecream is won");
  });
};
/*cleanroom()
  .then((result) => {
    console.log(result + " -> ");
    return removegarbage(result);
  })
  .then((result) => {
    console.log(result + " -> ");
    return winicecream(result);
  })
  .then((result) => {
    console.log(result + " -> ");
  });
*/
promise
  .all([cleanroom(), removegarbage("start:"), winicecream("start:")])
  .then((messages) => {
    console.log("all task completed:");
  });
