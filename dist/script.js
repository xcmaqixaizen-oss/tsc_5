"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const http = __importStar(require("http"));
const url = __importStar(require("url"));
const querystring = __importStar(require("querystring"));
const PORT = 3000;
let saldo = 0;
const riwayat = [];
const daftarBuku = [
    { judul: "Laskar Pelangi", penulis: "Andrea Hirata" },
    { judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer" },
    { judul: "Negeri 5 Menara", penulis: "Ahmad Fuadi" },
];
// ===== STYLE GLOBAL =====
const style = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Courier+Prime:wght@400;700&family=Lora:ital@0;1&display=swap');

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: 'Lora', serif;
      color: #22201C;
      background-color: #EFE7D8;
      background-image:
        linear-gradient(90deg, transparent 64px, #C0453A 64px, #C0453A 66px, transparent 66px),
        repeating-linear-gradient(#EFE7D8, #EFE7D8 27px, #DCD2BC 28px);
      min-height: 100vh;
    }

    header.masthead {
      padding: 36px 20px 18px 90px;
      border-bottom: 3px double #22201C;
    }
    header.masthead h1 {
      font-family: 'Special Elite', monospace;
      font-size: 28px;
      letter-spacing: 1px;
      margin: 0;
    }
    header.masthead p {
      margin: 4px 0 0;
      color: #6B6255;
      font-style: italic;
      font-size: 14px;
    }

    nav {
      display: flex;
      gap: 4px;
      padding: 0 20px 0 90px;
      border-bottom: 1px solid #22201C;
    }
    nav a {
      font-family: 'Courier Prime', monospace;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #6B6255;
      text-decoration: none;
      padding: 10px 16px;
      border: 1px solid transparent;
      border-bottom: none;
      position: relative;
      top: 1px;
    }
    nav a:hover, nav a.aktif {
      color: #22201C;
      background: #EFE7D8;
      border: 1px solid #22201C;
      border-bottom: 1px solid #EFE7D8;
    }

    .container { max-width: 620px; margin: 0 auto; padding: 30px 20px 60px 90px; }

    h2 {
      font-family: 'Special Elite', monospace;
      font-size: 20px;
      margin: 0 0 4px;
    }
    .keterangan-hal { color: #6B6255; font-size: 13px; margin: 0 0 24px; font-style: italic; }

    .saldo-blok {
      border-top: 2px solid #22201C;
      border-bottom: 2px solid #22201C;
      padding: 14px 0;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-family: 'Courier Prime', monospace;
    }
    .saldo-blok .label { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #6B6255; }
    .saldo-blok .angka { font-size: 30px; font-weight: 700; }
    .saldo-blok .angka.minus { color: #A23B2E; }

    .alert {
      font-family: 'Courier Prime', monospace;
      font-size: 13px;
      border: 1px dashed #A23B2E;
      color: #A23B2E;
      padding: 10px 14px;
      margin-bottom: 20px;
    }
    .alert::before { content: "PERINGATAN — "; font-weight: 700; }

    form {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px dashed #A9A090;
    }
    label {
      font-family: 'Courier Prime', monospace;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #6B6255;
      margin-bottom: -6px;
    }
    input, select {
      font-family: 'Lora', serif;
      font-size: 15px;
      padding: 8px 4px;
      border: none;
      border-bottom: 1px solid #22201C;
      background: transparent;
      color: #22201C;
    }
    input:focus, select:focus { outline: none; border-bottom: 2px solid #A23B2E; }

    button {
      align-self: flex-start;
      margin-top: 8px;
      font-family: 'Special Elite', monospace;
      font-size: 14px;
      letter-spacing: 1px;
      text-transform: uppercase;
      background: none;
      border: 2px solid #A23B2E;
      color: #A23B2E;
      padding: 8px 20px;
      transform: rotate(-1deg);
      cursor: pointer;
      transition: 0.15s;
    }
    button:hover { background: #A23B2E; color: #EFE7D8; }

    table.ledger { width: 100%; border-collapse: collapse; font-family: 'Courier Prime', monospace; font-size: 13.5px; }
    table.ledger th {
      text-align: left;
      text-transform: uppercase;
      font-size: 11px;
      letter-spacing: 1px;
      color: #6B6255;
      border-bottom: 1px solid #22201C;
      padding: 6px 4px;
    }
    table.ledger th.kanan, table.ledger td.kanan { text-align: right; }
    table.ledger td { padding: 8px 4px; border-bottom: 1px dotted #B5AB96; }
    table.ledger td.masuk { color: #22201C; }
    table.ledger td.keluar { color: #A23B2E; }
    .kosong-note { font-style: italic; color: #9A9080; padding: 12px 4px; }

    ul.polos { list-style: none; padding: 0; margin: 0; font-family: 'Lora', serif; }
    ul.polos li { padding: 9px 0; border-bottom: 1px dotted #B5AB96; }
    ul.polos li b { font-family: 'Courier Prime', monospace; }

    .jam-besar {
      font-family: 'Courier Prime', monospace;
      font-size: 22px;
      border: 1px solid #22201C;
      padding: 20px;
      text-align: center;
    }

    .cap {
      display: inline-block;
      font-family: 'Special Elite', monospace;
      font-size: 12px;
      border: 2px solid #4B6B4E;
      color: #4B6B4E;
      padding: 3px 10px;
      transform: rotate(-4deg);
      letter-spacing: 1px;
    }
  </style>
`;
function nav(aktifPath) {
    const item = (href, label) => `<a href="${href}" class="${aktifPath === href ? "aktif" : ""}">${label}</a>`;
    return `
    <nav>
      ${item("/", "Sampul")}
      ${item("/uang", "Kas")}
      ${item("/buku", "Rak Buku")}
      ${item("/waktu", "Jam Dinding")}
    </nav>
  `;
}
function layout(judul, aktifPath, isi) {
    return `
    <html>
      <head>
        <title>${judul} — Buku Catatan</title>
        <meta charset="UTF-8">
        ${style}
      </head>
      <body>
        <header class="masthead">
          <h1>Buku Catatan Harian</h1>
          <p>dicatat dengan tangan, dijalankan dengan TypeScript</p>
        </header>
        ${nav(aktifPath)}
        <div class="container">${isi}</div>
      </body>
    </html>
  `;
}
// ===== HALAMAN =====
function halamanUtama() {
    return layout("Sampul", "/", `
    <h2>Sampul Depan</h2>
    <p class="keterangan-hal">Tiga catatan yang disimpan di buku ini.</p>
    <ul class="polos">
      <li><b>Kas</b> — mencatat uang masuk dan keluar, langsung dari formulir</li>
      <li><b>Rak Buku</b> — daftar buku yang sedang dibaca</li>
      <li><b>Jam Dinding</b> — menunjukkan waktu saat halaman dibuka</li>
    </ul>
    <p style="margin-top:28px;"><span class="cap">dibuat 2026</span></p>
  `);
}
function halamanUang(pesanError) {
    const barisTabel = riwayat
        .map((t) => `
        <tr>
          <td>${t.keterangan}</td>
          <td class="${t.jenis}">${t.jenis === "masuk" ? "Masuk" : "Keluar"}</td>
          <td class="kanan ${t.jenis}">${t.jenis === "keluar" ? "−" : ""}Rp${t.jumlah.toLocaleString("id-ID")}</td>
        </tr>`)
        .join("");
    const tabelIsi = riwayat.length
        ? `<table class="ledger">
        <thead><tr><th>Keterangan</th><th>Jenis</th><th class="kanan">Jumlah</th></tr></thead>
        <tbody>${barisTabel}</tbody>
      </table>`
        : `<p class="kosong-note">Belum ada catatan. Isi formulir di atas untuk mulai mencatat.</p>`;
    return layout("Kas", "/uang", `
    <h2>Buku Kas</h2>
    <p class="keterangan-hal">Setiap transaksi dicatat di bawah, saldo dihitung otomatis.</p>

    <div class="saldo-blok">
      <span class="label">Saldo Berjalan</span>
      <span class="angka ${saldo < 0 ? "minus" : ""}">Rp${saldo.toLocaleString("id-ID")}</span>
    </div>

    ${pesanError ? `<div class="alert">${pesanError}</div>` : ""}

    <form method="POST" action="/uang/tambah">
      <label>Keterangan</label>
      <input type="text" name="keterangan" placeholder="Misal: gaji, beli makan" required>
      <label>Jumlah (Rp)</label>
      <input type="number" name="jumlah" placeholder="0" required min="1">
      <label>Jenis</label>
      <select name="jenis">
        <option value="masuk">Uang Masuk</option>
        <option value="keluar">Uang Keluar</option>
      </select>
      <button type="submit">Catat</button>
    </form>

    ${tabelIsi}
  `);
}
function halamanBuku() {
    const daftarHtml = daftarBuku
        .map((b) => `<li><b>${b.judul}</b> — ${b.penulis}</li>`)
        .join("");
    return layout("Rak Buku", "/buku", `
    <h2>Rak Buku</h2>
    <p class="keterangan-hal">Buku yang sedang atau sudah dibaca.</p>
    <ul class="polos">${daftarHtml}</ul>
  `);
}
function halamanWaktu() {
    const sekarang = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" });
    return layout("Jam Dinding", "/waktu", `
    <h2>Jam Dinding</h2>
    <p class="keterangan-hal">Waktu saat halaman ini dimuat.</p>
    <div class="jam-besar">${sekarang}</div>
  `);
}
// ===== SERVER =====
const server = http.createServer((req, res) => {
    const parsed = url.parse(req.url || "", true);
    const path = parsed.pathname;
    res.setHeader("Content-Type", "text/html; charset=UTF-8");
    if (req.method === "GET") {
        if (path === "/")
            return res.end(halamanUtama());
        if (path === "/uang")
            return res.end(halamanUang());
        if (path === "/buku")
            return res.end(halamanBuku());
        if (path === "/waktu")
            return res.end(halamanWaktu());
        res.statusCode = 404;
        return res.end(layout("Tidak ditemukan", "", `<h2>Halaman tidak ditemukan</h2>`));
    }
    if (req.method === "POST" && path === "/uang/tambah") {
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
            const data = querystring.parse(body);
            const keterangan = String(data.keterangan || "Tanpa keterangan");
            const jumlah = Number(data.jumlah) || 0;
            const jenis = data.jenis === "keluar" ? "keluar" : "masuk";
            if (jenis === "keluar" && jumlah > saldo) {
                res.end(halamanUang(`Saldo tidak cukup. Saldo: Rp${saldo.toLocaleString("id-ID")}, mau keluar: Rp${jumlah.toLocaleString("id-ID")}`));
                return;
            }
            if (jenis === "masuk")
                saldo += jumlah;
            else
                saldo -= jumlah;
            riwayat.push({ keterangan, jumlah, jenis });
            res.end(halamanUang());
        });
        return;
    }
    res.statusCode = 404;
    res.end(layout("Tidak ditemukan", "", `<h2>Halaman tidak ditemukan</h2>`));
});
server.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});
//# sourceMappingURL=script.js.map