function hitungLuas(panjang, lebar) {
    const luas = panjang * lebar;
    return luas;
}
function helloWorld(nama = "Hilda") {
    console.log(`Selamat Pagi, ${nama}!`);
    console.log(`Hello, ${nama}!`);
}
module.exports = {
    hitungLuas,
    helloWorld
}