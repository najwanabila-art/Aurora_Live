/* ==== FUNGSI BANTU (dipakai semua halaman) ==== */
const Pages = {}; // tiap halaman mendaftarkan fungsinya di sini

// LocalStorage: get/set/del dengan JSON
const store = {
    get(k, d) {
        try {
            const v = JSON.parse(localStorage.getItem(k));
            return v === null ? d : v;
        } catch (e) {
            return d;
        }
    },
    set(k, v) {
        localStorage.setItem(k, JSON.stringify(v));
    },
    del(k) {
        localStorage.removeItem(k);
    },
};

// Format angka/tanggal
const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const tgl = (d) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

// Data konser & harga
const byId = (id) => CONCERTS.find((c) => c.id === +id);
const seatPrice = (c, zone) => c.price * ZONES.find((z) => z.k === zone).m;

// Acak deterministik (supaya kursi terisi selalu sama)
const rng = (seed) => {
    let s = seed % 2147483647 || 1;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const hash = (str) => [...str].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);

// Akun, tampilan, notifikasi, validasi, QR
const user = () => store.get("user", null);
const posterHTML = (c) =>
    `<div class="poster" style="background:linear-gradient(160deg,${c.g[0]},${c.g[1]})">${c.img ? `<img src="${c.img}" alt="Poster ${c.title}" loading="lazy" onerror="this.remove()">` : ""}<span class="badge">${c.genre}</span><b>${c.title}</b><small>${c.artist}</small></div>`;

// Notifikasi kecil (jQuery)
function toast(msg) {
    $("#toast").text(msg).stop(true).fadeIn(200).delay(2200).fadeOut(400);
}

// Menu navigasi (berubah sesuai status login)
function renderNav() {
    const u = user(),
        isAdmin = store.get("admin", false),
        p = document.body.dataset.page;
    const a = (h, t, k) => `<a href="${h}" class="${p === k ? "on" : ""}">${t}</a>`;
       document.getElementById("nav").innerHTML =
        `<a class="logo" href="index.html">Aurora Live</a><nav aria-label="Menu utama">${a("index.html", "Beranda", "home")}${isAdmin ? "" : a("tickets.html", "Tiket Saya", "tickets")}${isAdmin ? a("admin.html", "Panel Admin", "admin") : ""}${isAdmin ? `<button id="out">Keluar (Admin)</button>` : u ? `<button id="out">Keluar (${u.name.split(" ")[0]})</button>` : a("auth.html", "Masuk", "auth")}</nav>`;
    const o = document.getElementById("out");
    if (o)
        o.addEventListener("click", () => {
            store.del("user");
            store.del("admin");
            location.href = "index.html";
        });
}

// Tandai input valid/tidak, tampilkan pesan error
function field(input, ok, msg) {
    input.classList.toggle("bad", !ok);
    input.nextElementSibling.textContent = ok ? "" : msg;
    return ok;
}

// Gambar kode QR hiasan dari kode tiket
function drawQR(cv, code) {
    const n = 25,
        s = 6,
        ctx = cv.getContext("2d"),
        r = rng(hash(code));
    cv.width = cv.height = n * s;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, n * s, n * s);
    ctx.fillStyle = "#000";
    const finder = (x, y) => {
        ctx.fillRect(x * s, y * s, 7 * s, 7 * s);
        ctx.fillStyle = "#fff";
        ctx.fillRect((x + 1) * s, (y + 1) * s, 5 * s, 5 * s);
        ctx.fillStyle = "#000";
        ctx.fillRect((x + 2) * s, (y + 2) * s, 3 * s, 3 * s);
    };
    for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
            const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
            if (!inF && r() > 0.5) ctx.fillRect(x * s, y * s, s, s);
        }
    [
        [0, 0],
        [n - 7, 0],
        [0, n - 7],
    ].forEach(([x, y]) => {
        ctx.fillStyle = "#fff";
        ctx.fillRect((x - (x ? 1 : 0)) * s, (y - (y ? 1 : 0)) * s, 8 * s, 8 * s);
        ctx.fillStyle = "#000";
        finder(x, y);
    });
}
