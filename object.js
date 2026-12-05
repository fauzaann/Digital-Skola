let karyawan = {
    id: 1,
    nama: "Budi",
    jabatan: "Manager",
    gaji: 10000000,
    alamat: {
        jalan: "Jl. Merdeka No. 1",
        kota: "Jakarta",
        provinsi: "DKI Jakarta"
    }
}
console.log(karyawan.nama)
console.log(karyawan.alamat.kota)
console.log('------------------------------')
karyawan.alamat.kota = "Bandung"
console.log(karyawan.nama)
console.log(karyawan.alamat.kota)