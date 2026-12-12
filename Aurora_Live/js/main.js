/* ==== TITIK MASUK: jalankan menu + fungsi halaman aktif ==== */
document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    $("body").append('<div id="toast" class="toast" role="status"></div>');
    const page = document.body.dataset.page;
    Pages[page]?.(); // nama halaman diambil dari <body data-page="...">
});
