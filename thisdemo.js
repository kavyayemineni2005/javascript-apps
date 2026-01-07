//this keyword importance
const empinfo = {
  fname: "kavya",
  lname: "yemineni",
  fullname: function () {
    return this.fname + " " + this.lname;
  },
};
console.log(empinfo.fullname());
