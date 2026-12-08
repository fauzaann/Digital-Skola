// rumus.js
// Function Kalkulator sederhana menggunakan Switch Case

function kalkulator(angka1, angka2, operator) {
  let hasil;

  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      if (angka2 === 0) {
        hasil = "Error: tidak bisa membagi dengan 0";
      } else {
        hasil = angka1 / angka2;
      }
      break;
    default:
      hasil = "Operator tidak valid! Gunakan +, -, *, atau /";
  }

  return hasil;
}

module.exports = { kalkulator };