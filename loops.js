//for loop
//for (i = 0; i <= 10; i++) {
//console.log(i);
//}
//i = 0;
//while (i <= 10) {
//console.log(i);
//i++;
//}
//do-while loop
//i = 0;
//do {
//console.log(i);
//i++;
//} while (i <= 10);
//ESX new loops
//for of

//for in
//these 2 loops are used to work with iterations(string,array,object)
let pname = ["sumsung", "LG", "realme"];
for (let names in pname) {
  console.log(pname[names]);
}
let pname1 = ["Sumsung", "LG", "Realme"];
for (let names of pname1) {
  console.log(pname1[names]);
}
//for objects
let cinfo = { cid: 101, cname: "pink", cadd: "vad" };
//for in
for (let info in cinfo) {
  console.log(cinfo[info]);
}
