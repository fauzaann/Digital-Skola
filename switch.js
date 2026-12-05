const hari = 'Senin';
const anggota = true;
switch (hari) {
    case 'Selasa':
    case 'Kamis':
        console.log('Jam 19.15 sampai 21.15 WIB')
        break;
    case 'Sabtu':
        console.log('Jam 10.00 sampai 12.00 WIB')
        break;
    default:
        console.log('Mini bootcamp libur')
}
if (hari === 'Selasa' || hari === 'Kamis' && anggota) {
    console.log('Jam 19.15 sampai 21.15 WIB -- dari if else')
} else if (hari === 'Sabtu' && anggota) {
    console.log('Jam 10.00 sampai 12.00 WIB -- dari if else')
} else {
    console.log('Mini bootcamp libur -- dari if else')
}