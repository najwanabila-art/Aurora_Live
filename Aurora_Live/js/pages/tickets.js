/* TIKET SAYA: profil + e-ticket dengan QR */
Pages.tickets = function () {
    const u = user();
    if (!u) {
        location.href = "auth.html?next=tickets.html";
        return;
    }
    if (location.search.includes("new")) toast("Pembayaran berhasil! E-ticket sudah siap");
    document.getElementById("profile").innerHTML =
        `<h3>${u.name}</h3><p class="mut">${u.email}<br>${u.phone}</p>`;
    const mine = store
        .get("tickets", [])
        .filter((t) => t.email === u.email)
        .reverse();
    const box = document.getElementById("tlist");
    document.getElementById("tcount").textContent = mine.length + " tiket";
    if (!mine.length) {
        box.innerHTML =
            '<p class="empty">Kamu belum punya tiket. <a href="index.html" style="color:var(--c)">Cari konser</a></p>';
        return;
    }
    box.innerHTML = mine
        .map((t) => {
            const c = byId(t.cid),
                z = ZONES.find((z) => z.k === t.zone);
            return `<article class="ticket" style="--zc:${z.c}"><div class="l"><h3>${c.title}</h3><p class="mut">${c.artist}</p><p>${tgl(c.date)} · Gerbang buka 16:00 WIB</p><p>${c.venue}, ${c.city}</p><p style="margin-top:8px"><b>${t.zone} · Kursi ${t.seat}</b></p><p class="mut">Atas nama ${t.holder} · ${rp(t.price)}</p></div><div class="r"><canvas data-code="${t.code}" aria-label="Kode QR ${t.code}"></canvas><code>${t.code}</code></div></article>`;
        })
        .join("");
    document.querySelectorAll("canvas[data-code]").forEach((cv) => drawQR(cv, cv.dataset.code));
};
