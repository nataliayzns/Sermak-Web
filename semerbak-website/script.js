// Ganti dengan nomor WhatsApp toko: awali 62, tanpa tanda + dan spasi
const NOMOR_WA = "6289674846295";

document.documentElement.classList.add("js");
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); setTimeout(() => e.target.classList.remove("rv", "in"), 1600); } }), { threshold: 0.15 });
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const t = document.querySelector(a.getAttribute("href"));
  if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
}));

document.querySelectorAll("[data-pesan]").forEach((a) => {
  a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(a.dataset.pesan)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const qty = [...document.querySelectorAll("[data-aroma]")];
const kirim = document.getElementById("kirim");
const val = (id) => document.getElementById(id).value.trim();
const jumlah = (i) => Math.max(0, Math.floor(Number(i.value) || 0));
function hitung() {
  const items = qty.filter(jumlah);
  const n = items.reduce((s, i) => s + jumlah(i), 0);
  const total = Math.floor(n / 3) * 39000 + (n % 3) * 15000;
  document.getElementById("total").textContent = n ? `${n} pouch, total ${rp(total)} (belum ongkir)` : "Belum ada pouch dipilih";
  const teks = ["Halo Semerbak, saya mau pesan:", ...items.map((i) => `- ${i.dataset.aroma}: ${jumlah(i)} pouch`), `Total: ${rp(total)} (belum ongkir)`, document.getElementById("baru").checked ? "Klaim voucher pelanggan baru 10%" : "", `Nama: ${val("nama")}`, `Alamat: ${val("alamat")}`, `Catatan: ${val("catatan") || "-"}`].filter(Boolean).join("\n");
  kirim.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;
  return n;
}
document.getElementById("form").addEventListener("input", hitung);
kirim.addEventListener("click", (e) => {
  let msg = "";
  if (!hitung()) msg = "Isi jumlah pouch dulu.";
  else if (!val("nama") || !val("alamat")) msg = "Isi nama dan alamat dulu.";
  else if (NOMOR_WA.includes("X")) msg = "Nomor WhatsApp toko belum dipasang.";
  document.getElementById("info").textContent = msg;
  if (msg) e.preventDefault();
});
document.querySelectorAll("[data-tambah]").forEach((b) => b.addEventListener("click", () => {
  const i = qty.find((q) => q.dataset.aroma === b.dataset.tambah);
  i.value = jumlah(i) + 1;
  hitung();
}));
document.getElementById("paket").addEventListener("click", () => { qty.forEach((i) => (i.value = 1)); hitung(); });
hitung();

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const prog = document.getElementById("prog");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

if (!calm && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });
}

const harga = document.getElementById("harga");
new IntersectionObserver((es, o) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  if (calm) return;
  const t0 = performance.now();
  (function f(t) {
    const p = Math.min((t - t0) / 1200, 1);
    harga.textContent = rp(Math.round(39000 * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}), { threshold: 0.6 }).observe(harga);
