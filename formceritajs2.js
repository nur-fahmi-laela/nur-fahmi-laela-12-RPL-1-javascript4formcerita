
function tanyaPengguna() {
    var yakin = confirm("Mau buat cerita baru?");
    if (yakin) {
        var tambahan = prompt("Tambahkan detail cerita:");
        if (tambahan) {
            let isi = document.getElementById("isiCerita");
            isi.innerHTML += " " + tambahan;
        }
    } else {
        alert("Baiklah, cerita tetap seperti ini.");
    }
}

// Panggil otomatis setelah halaman siap
window.addEventListener("load", () => {
    setTimeout(() => {
        tanyaPengguna();
    }, 2000);
});
