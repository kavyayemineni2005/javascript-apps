//es6+features
//how to define multiple lines in string
//back tick syntax
let des =
    'Vignan Lara Institute of Technology & Science is a reputed engineering college.'
    'It focuses on quality education and practical learning.'
    'The institute encourages innovation, discipline, and ethical values.'
    'It helps students build strong careers and a bright future.';
console.log(des);
let firstname = "kavya";
let lastname = "yemineni";
console.log(`${firstname} ${lastname}`);
let pname = ["realme", "LG", "sumsung"];
let [brand1, brand2, brand3] = pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//obj desstructuring
let movieinfo ={
moviename : "magadheera",
director: "rajmouli",
producer:"xyz",

}
let(moviename, director ,producer) = movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);
