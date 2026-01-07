const randomnumber = new Promise((resolve, reject) => {
  const randomGen = Math.floor(Math.random() * 100);
  console.log(randomGen);
  if (randomGen > 40) {
    resolve("positive");
  } else {
    reject("negative");
  }
});
randomnumber
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
