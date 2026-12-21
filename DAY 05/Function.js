// function name(name) {
//   console.log("Hey " + name + " Are You okey!");
//   console.log("Hello " + name + " You are looking good!");
//   console.log("Please " + name + " Come Here!");
//   console.log("Were " + name + " Will win the match!");
// }

// // name("Ali");

// function sum(a, b, c=5) {
//   //   console.log(a + b)
//   return a + b + c;
// }

// result1 = sum(4, 8);
// result2 = sum(7, 9);
// result3= sum(5, 6);
// result4 = sum(8, 8);

// console.log("The sum of these numbers is: " + result1);
// console.log("The sum of these numbers is: " + result2);
// console.log("The sum of these numbers is: " + result3);
// console.log("The sum of these numbers is: " + result4);



// const fun1 = (x)=>{
//     console.log("I am a Arrow Funtion: " +x)
// }


// fun1(56)
// fun1(8)
// fun1(97)
// fun1(23)





// Faulty Calculator

let random = Math.random();
console.log(random)
let a = prompt("Enter First Number: ")
let c = prompt("Enter Operation: ")
let b = prompt("Enter Second Number: ")


let obj = {
  "+":"-",
  "-":"*",
  "*":"/",
  "/":"**",
}

if(random > 0.8){
  console.log(`The Result is ${a} ${c} ${b}`)
  alert(`The Result is${eval(`${a} ${c} ${b}`)}`)
}
else{
  c = obj[c]
  alert(`The Result is${eval(`${a} ${c} ${b}`)}`)
}