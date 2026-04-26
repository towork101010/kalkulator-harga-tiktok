function hitung() {
  // Ambil nilai input
  let hpp = Number(document.getElementById("hpp").value);
  let admin = Number(document.getElementById("admin").value);
  let affiliate = Number(document.getElementById("affiliate").value);
  let ads = Number(document.getElementById("ads").value);
  let profitTarget = Number(document.getElementById("profit").value);

  // Default kalau kosong
  if (!hpp) hpp = 0;
  if (!admin) admin = 0;
  if (!affiliate) affiliate = 0;
  if (!ads) ads = 0;
  if (!profitTarget) profitTarget = 0;

  let totalBiaya = admin + affiliate + ads;
  let totalSemua = totalBiaya + profitTarget;

  // Validasi
  if (hpp <= 0) {
    document.getElementById("hasil").innerHTML = "⚠️ HPP harus diisi!";
    return;
  }

  if (totalSemua >= 100) {
    document.getElementById("hasil").innerHTML = "⚠️ Total biaya + profit tidak boleh ≥ 100%";
    return;
  }

  // Hitung harga
  let harga = hpp / (1 - totalSemua / 100);

  // Hitung biaya & profit
  let biaya = harga * (totalBiaya / 100);
  let profit = harga - biaya - hpp;
  let profitPersen = (profit / harga) * 100;

  // Format angka
  let formatHarga = harga.toLocaleString("id-ID", { maximumFractionDigits: 0 });
  let formatProfit = profit.toLocaleString("id-ID", { maximumFractionDigits: 0 });

  // Output
  document.getElementById("hasil").innerHTML =
    "Harga Jual: Rp " + formatHarga + "<br>" +
    "Profit: Rp " + formatProfit + "<br>" +
    "Profit (%): " + profitPersen.toFixed(2) + "%";
}
