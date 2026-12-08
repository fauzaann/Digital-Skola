const { kalkulator } = require("./rumus");

console.log(kalkulator(10, 5, "+")); // 15
console.log(kalkulator(10, 5, "-")); // 5
console.log(kalkulator(10, 5, "*")); // 50
console.log(kalkulator(10, 5, "/")); // 2
console.log(kalkulator(10, 0, "/")); // Error: tidak bisa membagi dengan 0