//object
const movieInfo = {
  movietitle: "magadheera",
  heroname: "ramcharan",
  director: "rajmouli",
};
//different ways to get specific properly
console.log(movieInfo.director); //dal properly
console.log(movieInfo["heroname"]); //accesser
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//object.keys
Object.keys(movieInfo).forEach((key) => {
  //to retrive the column data
  console.log(key);
});
//object values
Object.values(movieInfo).forEach((key) => {
  //to retrieve the data present in object
  console.log(key);
});
//object.entries
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});

const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
  items: [
    { pid: 1, pname: "drrone", pprice: 30000 },
    { pid: 2, pname: "AC", pprice: 50000 },
  ],
  shipadd: {
    addline1: "vadlamudi",
    addline: "guntur",
    pincode: 522213,
  },
  user_info: {
    userid: 101,
    username: "kavya",
  },
};
console.log(cartItems.user_info.username);
