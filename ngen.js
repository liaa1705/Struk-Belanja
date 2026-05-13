document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formBelanja");
    const output = document.getElementById("output");
    const printBtn = document.getElementById("printBtn");
    const laporanBtn = document.getElementById("laporanBtn");
    const toggleMode = document.getElementById("toggleMode");

    // Load mode gelap dari localStorage
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark");
        toggleMode.textContent = "☀️ Mode Terang";
    }

    // 🔄 Tombol Reset Form
    const resetBtn = document.getElementById("resetBtn");
    resetBtn.addEventListener("click", function () {
        form.reset();
        output.textContent = "";
        output.style.display = "none";
        printBtn.style.display = "none";
        const qrisImg = document.getElementById("qrisImg");
        if (qrisImg) qrisImg.style.display = "none";
        alert("Form berhasil direset ✅");
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Ambil Data Input
        const nama = document.getElementById("nama").value;
        const jmlPulpen = parseInt(document.getElementById("jmlPulpen").value) || 0;
        const jmlBuku = parseInt(document.getElementById("jmlBukuTulis").value) || 0;
        const jmlGorengan = parseInt(document.getElementById("jmlGorengan").value) || 0;
        const metode = document.getElementById("metode").value;
        const uangInput = document.getElementById("uangPelanggan").value;
        const uangPelanggan = parseInt(uangInput) || 0;

        // Harga barang
        const hargaPulpen = 2500;
        const hargaBuku = 4000;
        const hargaGorengan = 1500;

        const totalPulpen = jmlPulpen * hargaPulpen;
        const totalBuku = jmlBuku * hargaBuku;
        const totalGorengan = jmlGorengan * hargaGorengan;
        const total = totalPulpen + totalBuku + totalGorengan;

        // VALIDASI 1: 
        if (total === 0) {
            alert("Pilih minimal 1 barang dulu ya!");
            return;
        }

        // VALIDASI 2: Cek Uang Pelanggan 
        if (metode === "Tunai") {
            if (!uangInput || uangPelanggan === 0) {
                alert("Masukkan jumlah uang pelanggan!");
                return;
            }
            if (uangPelanggan < total) {
                alert(`Maaf, uang kurang Rp ${total - uangPelanggan}!`);
                return;
            }
        }

        const kembalian = uangPelanggan - total;
        const waktu = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });

        // MENYUSUN STRUK
        let struk = `== Struk Belanja SMK Yadika ==\n${waktu}\n\n`;
        struk += `Nama Pelanggan: ${nama}\n\n`;
        struk += `Detail Belanja:\n`;
        if (jmlPulpen > 0) struk += `- Pulpen    : ${jmlPulpen} x Rp ${hargaPulpen} = Rp ${totalPulpen}\n`;
        if (jmlBuku > 0)   struk += `- Buku Tulis : ${jmlBuku} x Rp ${hargaBuku} = Rp ${totalBuku}\n`;
        if (jmlGorengan > 0) struk += `- Gorengan  : ${jmlGorengan} x Rp ${hargaGorengan} = Rp ${totalGorengan}\n`;
        
        struk += `--------------------------------------\n`;
        struk += `Total Bayar      : Rp ${total}\n`;
        
        if (metode === "Tunai") {
            struk += `Uang Pelanggan   : Rp ${uangPelanggan}\n`;
            struk += `Kembalian        : Rp ${kembalian}\n`;
        }
        
        struk += `Metode Pembayaran: ${metode}\n`;
        struk += `====== Terima Kasih ======\n`;

        // Tampilkan Struk
        output.style.whiteSpace = "pre-wrap";
        output.textContent = struk;
        output.style.display = "block";
        printBtn.style.display = "block";

        // Tampilkan QRIS
        const qrisImg = document.getElementById("qrisImg");
        qrisImg.style.display = metode === "QRIS" ? "block" : "none";

        // Simpan transaksi ke localStorage
        const laporan = JSON.parse(localStorage.getItem("laporan") || "[]");
        laporan.push({ nama, waktu, total, jmlPulpen, jmlBuku, jmlGorengan });
        localStorage.setItem("laporan", JSON.stringify(laporan));
    });

    // Tombol Cetak
    printBtn.addEventListener("click", function () {
        window.print();
    });

    // Tombol Laporan Penjualan
    laporanBtn.addEventListener("click", function () {
        const laporan = JSON.parse(localStorage.getItem("laporan") || "[]");
        if (laporan.length === 0) {
            alert("Belum ada transaksi hari ini.");
            return;
        }

        const totalTransaksi = laporan.length;
        const totalPendapatan = laporan.reduce((sum, l) => sum + l.total, 0);
        
        alert(
            `📊 LAPORAN PENJUALAN\n\n` +
            `Total Transaksi: ${totalTransaksi}\n` +
            `Total Pendapatan: Rp ${totalPendapatan}`
        );
    });

    // Mode malam
    toggleMode.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("darkMode", isDark);
        toggleMode.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Malam";
    });
});

