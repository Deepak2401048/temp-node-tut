// console.log(__dirname);
// console.log(__filename);
// console.log(require);
// console.log(module);
// setInterval(()=>{
//     console.log("Hello World");
// },1000)
// const calculateTax = function(amount) {
//   return amount * 0.2;
// };

const names=require('./2-names');
console.log(names.peter);
console.log(names);

const calculate=require('./3-utils')
console.log(calculate(600));
const data=require('./4-alternative-flavour')
console.log(data);
require('./7-mind-geranate')




