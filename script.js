function hitungStatus() {
    const nama = document.getElementById('namaAnak').value;
    const berat = parseFloat(document.getElementById('berat').value);
    const tinggiCm = parseFloat(document.getElementById('tinggi').value);
    const hasilBox = document.getElementById('hasilKalkulator');
    const teksHasil = document.getElementById('teksHasil');

    // Validasi input
    if (!nama || isNaN(berat) || isNaN(tinggiCm) || berat <= 0 || tinggiCm <= 0) {
        alert("Mohon isi semua data anak dengan benar!");
        return;
    }

    // Hitung IMT (Indeks Massa Tubuh): BB (kg) / TB^2 (m)
    const tinggiM = tinggiCm / 100;
    const imt = berat / (tinggiM * tinggiM);
    
    let status = "";
    let saran = "";

    // Kategori Sederhana Anak
    if (imt < 14) {
        status = "Gizi Kurang / Kurus";
        saran = "Disarankan untuk meningkatkan asupan kalori dan protein harian anak, serta berkonsultasi langsung dengan petugas Posyandu atau Puskesmas.";
    } else if (imt >= 14 && imt <= 18) {
        status = "Gizi Baik / Normal";
        saran = "Pertahankan pola makan sehat, berikan makanan bergizi seimbang, dan jangan lupa untuk tetap rutin datang ke Posyandu setiap bulan.";
    } else {
        status = "Gizi Lebih / Berpotensi Obesitas";
        saran = "Kurangi makanan/minuman yang terlalu manis atau tinggi gula, ajak anak lebih aktif bergerak, dan konsultasikan pola diet sehat anak kepada ahli gizi.";
    }

    // Tampilkan Hasil
    teksHasil.innerHTML = `Halo Orang Tua, berdasarkan pengukuran, <strong>${nama}</strong> memiliki nilai indeks gizi sekitar <strong>${imt.toFixed(1)}</strong>.<br><br>` + 
                          `Status: <strong><span style="color: #27ae60;">${status}</span></strong>.<br>` +
                          `Saran: ${saran}`;
    
    hasilBox.style.display = "block";
}