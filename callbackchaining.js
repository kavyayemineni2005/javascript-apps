const personinfo = () => {
  setTimeout(() => {
    console.log("info");
    let pid = [1001, 1001, 1003];
    console.log(pid);
    setTimeout((roll_num) => {
      const data = {
        name: "kavya",
        qualification: "b.tech",
      };
      console.log(
        `studentname ${data.name}qualification ${data.qualification}id is ${roll_num}`
      );
    }, 2000);
  }, 2000);
};
personinfo();
