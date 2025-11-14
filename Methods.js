var str="AmAzInG";
console.log(str.toUpperCase());
console.log("<br>");
console.log(str.toLowerCase());
console.log("<br>");
console.log(str.startsWith('b'))
console.log("<br>");

//test method is used to find a word in a string and returns the answer in true or false.
var a= "I learned about methods."
var b= new RegExp("about");
var c= b.test(str);
console.log(c)