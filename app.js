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

// reuire function - first we create a new module called xyz.js and then i included that inside app.js by using require
// including a module inside another module this is called require function


require("./xyz.js");   // "./" means current directory / Same directory

var name = "Hello World";

var a = 10;

var b = 20;

console.log(name);
console.log(a + b);
