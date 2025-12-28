// --------------1-----------------------------------------------------------------

// var name = "Hello World";

// var a = 10;

// var b = 20;

// console.log(name);
// console.log(a + b);

// // console.log(global);

// // console.log(this);  // Empty Object

// // console.log(globalThis);

// console.log(globalThis === global);  // true

// --------------2----------------------------------------------------------------

// reuire function - first we create xyz.js a new module and then 
require("./xyz.js");   // ./ means current directory / Same directory

var name = "Hello World";

var a = 10;

var b = 20;

console.log(name);
console.log(a + b);

console.log(globalThis === global);  // true