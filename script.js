// MENU HP (tombol hamburger)
function bukaMenu() {
  var menu = document.getElementById("menu");
  var tombol = document.getElementById("tombolMenu");

  menu.classList.toggle("active");
  if (menu.classList.contains("active")) {
    tombol.textContent = "✕";
  } else {
    tombol.textContent = "☰";
  }
}

// MUSIK 
function mainkanMusik() {
  var musik = document.getElementById("musik");
  var tombol = document.getElementById("tombolMusik");

  if (musik.paused) {
    musik.volume = 0.3;
    musik.play();
    tombol.textContent = "⏸ Jeda Musik";
  } else {
    musik.pause();
    tombol.textContent = "🎵 Putar Musik";
  }
}

// FORM KONTAK (dipakai di halaman kontak)
function kirimForm() {
  var nama = document.getElementById("nama").value;
  var nomor = document.getElementById("nomor").value;
  var kendaraan = document.getElementById("kendaraan").value;
  var keperluan = document.querySelector('input[name="keperluan"]:checked').value;
  var pesan = document.getElementById("pesan").value;
  var setuju = document.getElementById("setuju").checked;

  // Validasi: cek isian satu per satu
  if (nama == "") {
    alert("Nama wajib diisi.");
    return;
  }
  if (nomor.length < 9) {
    alert("Nomor WhatsApp belum benar.");
    return;
  }
  if (pesan == "") {
    alert("Pesan wajib diisi.");
    return;
  }
  if (setuju == false) {
    alert("Centang persetujuan terlebih dahulu.");
    return;
  }

  if (confirm("Kirim pesan ini ke WhatsApp Prima Battery?")) {
    var teks =
      "Halo Prima Battery,\n" +
      "Nama: " + nama + "\n" +
      "Nomor: " + nomor + "\n" +
      "Kendaraan: " + kendaraan + "\n" +
      "Keperluan: " + keperluan + "\n" +
      "Pesan: " + pesan;

    window.open("https://wa.me/6287740943643?text=" + encodeURIComponent(teks), "_blank");
    document.getElementById("formKontak").reset();
  }
}