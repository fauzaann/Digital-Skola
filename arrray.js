let kendaraan = ["mobil", "motor", "sepeda", "bus", "truk"];
console.log(kendaraan.length - 1);
console.log(kendaraan);
kendaraan.push("kereta");   // Menambahkan elemen baru ke akhir array
console.log(kendaraan);
kendaraan.pop();   // Menghapus elemen terakhir dari array
console.log(kendaraan);
kendaraan.splice(2, 0, "pesawat");   // menyisipkan "pesawat" pada index 2
console.log(kendaraan);
kendaraan.splice(2, 2, "pesawat");   // mengganti "sepeda" dengan "pesawat"
console.log(kendaraan);
kendaraan.splice(2, 2);   // hapus index 2
console.log(kendaraan);