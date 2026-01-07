//apply method
const productinfo = {
  productDetails: function (rating, price) {
    return this.pid + "" + this.pname + "" + rating + "" + price;
  },
};

const product = {
  pid: 1001,
  pname: "realme",
};
console.log(productinfo.productDetails.apply(product, [4, 30000]));
