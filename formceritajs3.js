
const box = document.getElementById("ceritaBox");

let btn = document.createElement("button");
btn.innerHTML = "Tambahkan Twist!";
btn.onclick = function() {
    let twist = prompt("Masukkan twist ceritanya:");
    if (twist) {
        document.getElementById("isiCerita").innerHTML += " <i>" + twist + "</i>";
        alert("Twist berhasil ditambahkan!");
    }
};

box.appendChild(btn);
