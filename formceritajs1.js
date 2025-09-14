
function gantiCerita() {
    var nama = document.getElementById("karakter").value;
    let alur = document.getElementById("alur").value;
    const hasil = document.getElementById("isiCerita");

    if (nama === "" || alur === "") {
        alert("Isi semua form dulu ya!");
    } else {
        hasil.innerHTML = "Pada suatu hari, ada seorang pahlawan bernama <b>" 
                        + nama + "</b>. " + alur;
    }
}
