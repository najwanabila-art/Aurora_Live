/* CHECKOUT: ringkasan, timer pembayaran, buat tiket */
Pages.checkout = function () {
    const o = store.get("order", null),
        u = user();
    if (!u) {
        location.href = "auth.html?next=checkout.html";
        return;
    }
    if (!o) {
        document.getElementById("main").innerHTML =
            '<p class="empty">Belum ada pesanan. <a href="index.html" style="color:var(--c)">Pilih konser dulu</a>.</p>';
        return;
    }
    const c = byId(o.cid),
        fee = Math.round(o.total * CONFIG.FEE_RATE);
    document.getElementById("order").innerHTML =
        `<h3>${c.title}</h3><p class="mut">${tgl(c.date)} · ${c.venue}</p><br>` +
        o.seats
            .map(
                (s) =>
                    `<div class="line"><span>${s.zone} ${s.no}</span><span>${rp(s.price)}</span></div>`,
            )
            .join("") +
        `<div class="line"><span>Biaya layanan ${CONFIG.FEE_RATE * 100}%</span><span>${rp(fee)}</span></div><div class="total">${rp(o.total + fee)}</div>`;
    const tm = document.getElementById("timer");
    const iv = setInterval(() => {
        const left = Math.max(0, o.expires - Date.now()),
            m = Math.floor(left / 60000),
            s = Math.floor((left % 60000) / 1000);
        tm.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
        if (!left) {
            clearInterval(iv);
            store.del("order");
            alert("Waktu pembayaran habis. Kursi dilepas.");
            location.href = "concert.html?id=" + c.id;
        }
    }, 250);
    document.getElementById("buyer").value = u.name;
    const form = document.getElementById("payform");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = form.elements;
        const okName = field(
            f.buyer,
            f.buyer.value.trim().length >= 3,
            "Nama pemegang tiket wajib diisi",
        );
        const okPay = !!form.querySelector("input[name=method]:checked");
        document.getElementById("perr").textContent = okPay ? "" : "Pilih metode pembayaran";
        const okAg = f.agree.checked;
        document.getElementById("aerr").textContent = okAg ? "" : "Setujui syarat dan ketentuan";
        if (!(okName && okPay && okAg)) return;
        clearInterval(iv);
        const taken = store.get("taken_" + c.id, []),
            tk = store.get("tickets", []);
        o.seats.forEach((s) => {
            taken.push(s.id);
            tk.push({
                code:
                    "AL" +
                    c.id +
                    Date.now().toString(36).toUpperCase() +
                    Math.random().toString(36).slice(2, 6).toUpperCase(),
                cid: c.id,
                zone: s.zone,
                seat: s.no,
                price: s.price,
                holder: f.buyer.value.trim(),
                email: u.email,
                at: Date.now(),
            });
        });
        store.set("taken_" + c.id, taken);
        store.set("tickets", tk);
        store.del("order");
        location.href = "tickets.html?new=1";
    });
};
