/* BERANDA: daftar konser + pencarian + filter genre/kota */
Pages.home = function () {
    const list = document.getElementById("list"),
        q = document.getElementById("q"),
        g = document.getElementById("genre"),
        k = document.getElementById("city");
    [...new Set(CONCERTS.map((c) => c.genre))].forEach((v) => g.add(new Option(v, v)));
    [...new Set(CONCERTS.map((c) => c.city))].forEach((v) => k.add(new Option(v, v)));
    function draw() {
        const t = q.value.toLowerCase().trim();
        const res = CONCERTS.filter(
            (c) =>
                (!g.value || c.genre === g.value) &&
                (!k.value || c.city === k.value) &&
                (c.title + c.artist + c.venue).toLowerCase().includes(t),
        );
        let h = "";
        for (const c of res)
            h += `<article class="card"><a href="concert.html?id=${c.id}" aria-label="${c.title}">${posterHTML(c)}</a><div class="info"><h3>${c.title}</h3><span class="mut">${tgl(c.date)}</span><span class="mut">${c.venue}, ${c.city}</span><span class="price">Mulai ${rp(c.price)}</span></div></article>`;
        list.innerHTML =
            h ||
            '<p class="empty">Belum ada konser yang cocok. Coba ubah filter atau kata kunci.</p>';
        $("#list .card")
            .hide()
            .each((i, el) =>
                $(el)
                    .delay(i * 70)
                    .fadeIn(350),
            );
        $("#count").text(res.length + " konser");
    }
    [q, g, k].forEach((el) => el.addEventListener("input", draw));
    draw();
};
