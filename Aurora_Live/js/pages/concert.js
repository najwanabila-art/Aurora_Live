/* DETAIL KONSER: tab info + denah kursi interaktif */
Pages.concert = function () {
    const c = byId(new URLSearchParams(location.search).get("id")) || CONCERTS[0];
    document.title = c.title + " | Aurora Live";
    document.getElementById("head").innerHTML =
        `${posterHTML(c)}<div><h1>${c.title}</h1><div class="meta"><span>${tgl(c.date)}</span><span>${c.venue}, ${c.city}</span><span>${c.genre}</span></div><p class="mut">${c.desc}</p></div>`;
    const sched = [
        ["16:00", "Gerbang dibuka"],
        ["17:30", "Opening: " + c.lineup[2]],
        ["18:30", "Penampilan " + c.lineup[1]],
        ["20:00", "Headliner: " + c.lineup[0]],
        ["22:00", "Encore dan penutup"],
    ];
    document.getElementById("sched").innerHTML = sched
        .map(([t, e]) => `<li><time>${t} WIB</time>${e}</li>`)
        .join("");
    document.getElementById("lineup").innerHTML = c.lineup.map((a) => `<li>${a}</li>`).join("");
    const [la, lo] = c.geo;
    document.getElementById("venue").innerHTML =
        `<h3>${c.venue}</h3><p class="mut" style="margin:6px 0 16px">${c.city}. Gerbang buka 16:00 WIB, bawa e-ticket dan kartu identitas.</p><iframe title="Peta ${c.venue}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${lo - 0.01},${la - 0.006},${lo + 0.01},${la + 0.006}&marker=${la},${lo}"></iframe>`;
    $(".tabs button").on("click", function () {
        $(".tabs button,.panel").removeClass("on");
        $(this).addClass("on");
        $("#" + this.dataset.tab)
            .addClass("on")
            .hide()
            .fadeIn(250);
    });
    // denah
    const bought = store.get("taken_" + c.id, []),
        sel = new Set(),
        map = document.getElementById("map");
    let html = '<div class="stage">PANGGUNG</div>';
    ZONES.forEach((z, zi) => {
        const r = rng(c.id * 97 + zi * 13 + 5),
            full = c.sold === z.k;
        let free = 0,
            rows = "";
        for (const row of ROWS) {
            rows += '<div class="row">';
            for (let n = 1; n <= COLS; n++) {
                const id = `${z.k}|${row}${n}`,
                    taken = full || r() < CONFIG.TAKEN_RATE || bought.includes(id);
                if (!taken) free++;
                rows += `<button class="seat${taken ? " taken" : ""}" data-id="${id}" ${taken ? "disabled" : ""} aria-label="${z.k} ${row}${n}${taken ? " terisi" : ""}"></button>`;
            }
            rows += "</div>";
        }
        html += `<section class="zone${full ? " full" : ""}" style="--zc:${z.c}"><h4><span>${z.k}</span><span>${full ? "Habis" : rp(seatPrice(c, z.k)) + " · sisa " + free}</span></h4>${rows}</section>`;
    });
    html +=
        '<div class="legend">' +
        ZONES.map((z) => `<span><i style="background:${z.c}"></i>${z.k}</span>`).join("") +
        '<span><i style="background:#fff"></i>Dipilih</span><span><i style="background:#262a45"></i>Terisi</span></div>';
    map.innerHTML = html;
    map.addEventListener("click", (e) => {
        const b = e.target.closest(".seat");
        if (!b || b.disabled) return;
        if (sel.has(b.dataset.id)) {
            sel.delete(b.dataset.id);
            b.classList.remove("sel");
        } else if (sel.size >= CONFIG.MAX_SEATS)
            return toast(`Maksimal ${CONFIG.MAX_SEATS} kursi per pesanan`);
        else {
            sel.add(b.dataset.id);
            b.classList.add("sel");
        }
        sum();
    });
    function sum() {
        const seats = [...sel].map((s) => {
            const [zone, no] = s.split("|");
            return { id: s, zone, no, price: seatPrice(c, zone) };
        });
        const total = seats.reduce((a, s) => a + s.price, 0);
        document.getElementById("chosen").innerHTML = seats.length
            ? seats
                  .map(
                      (s) =>
                          `<div class="line"><span>${s.zone} ${s.no}</span><span>${rp(s.price)}</span></div>`,
                  )
                  .join("")
            : '<p class="mut">Klik kursi di denah untuk memilih.</p>';
        document.getElementById("sum").textContent = rp(total);
        document.getElementById("go").disabled = !seats.length;
        document.getElementById("go").onclick = () => {
            store.set("order", {
                cid: c.id,
                seats,
                total,
                expires: Date.now() + CONFIG.PAY_MINUTES * 60000,
            });
            location.href = user() ? "checkout.html" : "auth.html?next=checkout.html";
        };
    }
    sum();
};
