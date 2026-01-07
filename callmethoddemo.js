//call method
const studentinfo = {
  studeentDetails: function (age, qualification) {
    return this.fname + " " + this.lname + " " + age + " " + qualification;
  },
};

const student = {
  fname: " kavya",
  lname: "yeminni",
};

console.log(studentinfo.studeentDetails.call(student, 20, "B.tech"));
