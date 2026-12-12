/* ADMIN: CRUD konser (Create, Read, Update, Delete) - disimpan di LocalStorage */
Pages.admin = function () {
    const app = document.getElementById("app");
    const dlg = document.getElementById("dlg");
    const form = document.getElementById("cform");
    const f = form.elements;
    const tbody = document.getElementById("rows");
    const search = document.getElementById("search");

    // Cegah teks dari input merusak HTML tabel
    const esc = (s) =>
        String(s).replace(
            /[&<>"']/g,
            (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch],
        );

    /* ---------- 1. AKSES ADMIN ----------
       Login lewat halaman auth.html (satu login untuk pelanggan & admin). */
    if (!store.get("admin", false)) {
        location.href = "auth.html?next=admin.html";
        return;
    }
    app.hidden = false;
    render();
    document.getElementById("logout").addEventListener("click", () => {
        store.del("admin");
        location.href = "index.html";
    });

    /* ---------- 2. SIMPAN DATA ---------- */
    function save(list) {
        try {
            store.set("concerts", list);
            CONCERTS = list;
            return true;
        } catch (e) {
            toast("Penyimpanan penuh. Pakai gambar yang lebih kecil.");
            return false;
        }
    }

    /* ---------- 3. READ: statistik + tabel ---------- */
    function render() {
        const keyword = search.value.toLowerCase().trim();
        const tickets = store.get("tickets", []);
        document.getElementById("sConcert").textContent = CONCERTS.length;
        document.getElementById("sTicket").textContent = tickets.length;
        document.getElementById("sRevenue").textContent = rp(
            tickets.reduce((sum, t) => sum + t.price, 0),
        );
        document.getElementById("genres").innerHTML = [...new Set(CONCERTS.map((c) => c.genre))]
            .map((g) => `<option value="${esc(g)}">`)
            .join("");

        const list = CONCERTS.filter((c) =>
            (c.title + c.artist + c.city + c.genre).toLowerCase().includes(keyword),
        );
        let html = "";
        for (const c of list) {
            const img = c.img ? `<img src="${esc(c.img)}" alt="" onerror="this.remove()">` : "";
            html += `<tr>
                <td><span class="thumb" style="background:linear-gradient(160deg,${c.g[0]},${c.g[1]})">${img}</span></td>
                <td><b>${esc(c.title)}</b><br><span class="mut">${esc(c.artist)}</span></td>
                <td>${esc(c.genre)}</td>
                <td>${esc(c.city)}<br><span class="mut">${tgl(c.date)}</span></td>
                <td>${rp(c.price)}</td>
                <td class="actions">
                    <button class="mini" data-act="edit" data-id="${c.id}">Edit</button>
                    <button class="mini danger" data-act="del" data-id="${c.id}">Hapus</button>
                </td></tr>`;
        }
        tbody.innerHTML = html || '<tr><td colspan="6" class="empty">Belum ada konser.</td></tr>';
    }
    search.addEventListener("input", render);

    /* ---------- 4. FORM TAMBAH / EDIT ---------- */
    // Isi pilihan zona "habis"
    f.sold.innerHTML =
        '<option value="">Tidak ada</option>' +
        ZONES.map((z) => `<option>${z.k}</option>`).join("");

    function preview() {
        const src = f.imgData.value || f.imgPath.value.trim();
        const pv = document.getElementById("preview");
        pv.style.background = `linear-gradient(160deg,${f.c1.value},${f.c2.value})`;
        pv.innerHTML = src
            ? `<img src="${esc(src)}" alt="" onerror="this.remove()">`
            : "<span>Pratinjau poster</span>";
    }
    [f.imgPath, f.c1, f.c2].forEach((el) => el.addEventListener("input", preview));
    f.imgPath.addEventListener("input", () => (f.imgData.value = "")); // ketik path = batalkan upload

    // Upload gambar: kecilkan ke lebar maks 800px supaya muat di LocalStorage
    f.file.addEventListener("change", () => {
        const file = f.file.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) return toast("File harus berupa gambar");
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, 800 / img.width);
                const cv = document.createElement("canvas");
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
                f.imgData.value = cv.toDataURL("image/jpeg", 0.8);
                f.imgPath.value = "";
                preview();
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });

    function openForm(c) {
        form.reset();
        form.querySelectorAll(".bad").forEach((el) => el.classList.remove("bad"));
        form.querySelectorAll(".err").forEach((el) => (el.textContent = ""));
        const d = c || { g: ["#7c3aed", "#06b6d4"], geo: ["", ""], lineup: [] };
        f.cid.value = c ? c.id : "";
        f.title.value = d.title || "";
        f.artist.value = d.artist || "";
        f.genre.value = d.genre || "";
        f.city.value = d.city || "";
        f.venue.value = d.venue || "";
        f.date.value = d.date || "";
        f.price.value = d.price || "";
        f.lat.value = d.geo[0];
        f.lng.value = d.geo[1];
        f.lineup.value = d.lineup.join(", ");
        f.desc.value = d.desc || "";
        f.c1.value = d.g[0];
        f.c2.value = d.g[1];
        f.sold.value = d.sold || "";
        const isUpload = (d.img || "").startsWith("data:");
        f.imgData.value = isUpload ? d.img : "";
        f.imgPath.value = isUpload ? "" : d.img || "";
        document.getElementById("dtitle").textContent = c ? "Edit konser" : "Tambah konser";
        preview();
        dlg.showModal();
    }
    document.getElementById("addBtn").addEventListener("click", () => openForm(null));
    document.getElementById("cancel").addEventListener("click", () => dlg.close());

    /* ---------- 5. CREATE & UPDATE: validasi lalu simpan ---------- */
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const lat = parseFloat(f.lat.value),
            lng = parseFloat(f.lng.value);
        const lineup = f.lineup.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        const ok = [
            field(f.title, f.title.value.trim().length >= 3, "Judul minimal 3 karakter"),
            field(f.artist, f.artist.value.trim() !== "", "Nama artis wajib diisi"),
            field(f.genre, f.genre.value.trim() !== "", "Genre wajib diisi"),
            field(f.city, f.city.value.trim() !== "", "Kota wajib diisi"),
            field(f.venue, f.venue.value.trim() !== "", "Venue wajib diisi"),
            field(f.date, f.date.value !== "", "Tanggal wajib diisi"),
            field(f.price, Number(f.price.value) > 0, "Harga harus lebih dari 0"),
            field(f.lat, lat >= -90 && lat <= 90, "Latitude -90 sampai 90"),
            field(f.lng, lng >= -180 && lng <= 180, "Longitude -180 sampai 180"),
            field(f.lineup, lineup.length > 0, "Isi minimal satu artis"),
            field(f.desc, f.desc.value.trim().length >= 10, "Deskripsi minimal 10 karakter"),
        ].every(Boolean);
        if (!ok) return;

        const data = {
            id: Number(f.cid.value) || Math.max(0, ...CONCERTS.map((c) => c.id)) + 1,
            title: f.title.value.trim(),
            artist: f.artist.value.trim(),
            genre: f.genre.value.trim(),
            city: f.city.value.trim(),
            venue: f.venue.value.trim(),
            date: f.date.value,
            price: Number(f.price.value),
            img: f.imgData.value || f.imgPath.value.trim(),
            g: [f.c1.value, f.c2.value],
            lineup: lineup,
            geo: [lat, lng],
            desc: f.desc.value.trim(),
        };
        if (f.sold.value) data.sold = f.sold.value;

        const editing = !!f.cid.value;
        const list = editing
            ? CONCERTS.map((c) => (c.id === data.id ? data : c))
            : [...CONCERTS, data];
        if (!save(list)) return;
        dlg.close();
        render();
        toast(editing ? "Konser diperbarui" : "Konser ditambahkan");
    });

        /* ---------- 6. UPDATE (tombol Edit) & DELETE (tombol Hapus) ---------- */
    const delDlg = document.getElementById("delDlg");
    let deleteId = null; // id konser yang sedang akan dihapus

    tbody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-act]");
        if (!btn) return;
        const c = byId(btn.dataset.id);

        if (btn.dataset.act === "edit") return openForm(c);

        // Tombol Hapus: tampilkan pop up dulu, belum langsung dihapus
        deleteId = c.id;
        document.getElementById("delText").textContent =
            `Konser "${c.title}" akan dihapus permanen dan tidak bisa dikembalikan.`;
        delDlg.showModal();
    });

    // Tombol "Batal" di pop up
    document.getElementById("delCancel").addEventListener("click", () => {
        deleteId = null;
        delDlg.close();
    });

    // Tombol "Ya, hapus" di pop up
    document.getElementById("delOk").addEventListener("click", () => {
        save(CONCERTS.filter((x) => x.id !== deleteId));
        deleteId = null;
        delDlg.close();
        render();
        toast("Konser dihapus");
    });

    /* ---------- 7. RESET ke data bawaan (js/data.js) ---------- */
    document.getElementById("resetBtn").addEventListener("click", () => {
        if (!confirm("Kembalikan semua konser ke data bawaan? Perubahan admin akan hilang."))
            return;
        store.del("concerts");
        CONCERTS = DEFAULT_CONCERTS;
        render();
        toast("Data dikembalikan ke bawaan");
    });
};
