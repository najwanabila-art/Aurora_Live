/* MASUK / DAFTAR: validasi form + simpan akun */
Pages.auth = function () {
    const next = new URLSearchParams(location.search).get("next") || "index.html";
    const reg = document.getElementById("reg"),
        log = document.getElementById("log");
    const mail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    $("#sw button").on("click", function () {
        $("#sw button").removeClass("on");
        $(this).addClass("on");
        $("#reg,#log").hide();
        $("#" + this.dataset.f).fadeIn(250);
    });
    reg.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = reg.elements;
        const ok = [
            field(f.name, f.name.value.trim().length >= 3, "Nama minimal 3 karakter"),
            field(f.email, mail(f.email.value), "Format email belum benar"),
            field(f.phone, /^08\d{8,11}$/.test(f.phone.value), "Nomor HP diawali 08, 10-13 digit"),
            field(
                f.pass,
                f.pass.value.length >= 6 && /\d/.test(f.pass.value),
                "Minimal 6 karakter dan memuat angka",
            ),
            field(
                f.pass2,
                f.pass2.value === f.pass.value && !!f.pass2.value,
                "Konfirmasi sandi tidak sama",
            ),
        ].every(Boolean);
        if (!ok) return;
        const users = store.get("users", []);
        if (f.email.value.trim().toLowerCase() === CONFIG.ADMIN_EMAIL)
            return field(f.email, false, "Email ini tidak dapat dipakai");
        if (users.some((u) => u.email === f.email.value))
            return field(f.email, false, "Email sudah terdaftar");
        const u = {
            name: f.name.value.trim(),
            email: f.email.value,
            phone: f.phone.value,
            pass: f.pass.value,
        };
        users.push(u);
        store.set("users", users);
        store.set("user", u);
        toast("Akun berhasil dibuat");
        setTimeout(() => (location.href = next), 700);
    });
    log.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = log.elements;
        // Cocok dengan akun admin (CONFIG di js/data.js)? -> masuk ke panel admin
        if (
            f.email.value.trim().toLowerCase() === CONFIG.ADMIN_EMAIL &&
            f.pass.value === CONFIG.ADMIN_PASS
        ) {
            store.set("admin", true);
            location.href = "admin.html";
            return;
        }
        // Selain itu: cek akun pelanggan
        const u = store
            .get("users", [])
            .find((x) => x.email === f.email.value && x.pass === f.pass.value);
        if (!field(f.pass, !!u, "Email atau sandi salah")) return;
        store.set("user", u);
        location.href = next;
    });
};
