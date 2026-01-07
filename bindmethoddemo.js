//bind method demo
const empinfo = {
  empId: 201,
  empname: "kavya",
  empDetails: function () {
    return this.empId + "" + this.empname;
  },
};
const employee = {
  empId: 301,
  empname: "sam",
};
let res = empinfo.empDetails.bind(employee);
console.log(res());
