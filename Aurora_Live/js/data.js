/* =====================================================================
   DATA & PENGATURAN AURORA LIVE  <- edit file ini untuk mengubah isi web
   ===================================================================== */

/* ---- Pengaturan umum ---- */
const CONFIG = {
    PAY_MINUTES: 10, // batas waktu pembayaran (menit)
    MAX_SEATS: 6, // maksimal kursi per pesanan
    FEE_RATE: 0.03, // biaya layanan (0.03 = 3%)
    TAKEN_RATE: 0.22, // proporsi kursi "terisi" acak di denah
    ADMIN_EMAIL: "admin@auroralive.com", // login halaman admin
    ADMIN_PASS: "admin123",
};

/* ---- Daftar konser ----
   Cara menambah konser: salin satu blok { ... }, ganti id (harus unik).
   img   : lokasi gambar poster (taruh di folder images/). Kosongkan "" jika tidak ada.
   g     : dua warna gradien cadangan jika gambar belum ada.
   price : harga zona termurah (CAT 3). Zona lain = price x pengali (lihat ZONES).
   geo   : [latitude, longitude] untuk peta.
   sold  : (opsional) nama zona yang dibuat habis. */
const DEFAULT_CONCERTS = [
    {
        id: 1,
        title: "LaLaLa Festival 2027",
        artist: "Olivia Dean, Jungle, St. Vincent",
        genre: "Pop",
        city: "Tangerang",
        venue: "ICE BSD City",
        date: "2027-01-17",
        price: 1350000, // harga termurah (Early Entry)
        img: "images/lalala_Fest.png",
        g: ["#7c3aed", "#06b6d4"],
        lineup: ["Olivia Dean", "Jungle", "St. Vincent"],
        geo: [-6.3, 106.642],
        desc: "LaLaLa Festival 2027 is a one-day live music festival experience by LaLaLa, bringing together globally curated artists, immersive experiences, art, and lifestyle elements into one unforgettable celebration. Headlined by Olivia Dean, who will perform a full set, the event showcases LaLaLa’s commitment to presenting international music and culture since 2016. Alongside a carefully curated lineup, LaLaLa Festival features interactive installations, culinary experiences, and lifestyle elements, creating a fully integrated and immersive event experience.",
    },
    {
        id: 2,
        title: "Westlife 25: The Anniversary World Tour",
        artist: "Westlife",
        genre: "Pop",
        city: "Jakarta",
        venue: "Stadion Utama Gelora Bung Karno (GBK)",
        date: "2027-01-23",
        price: 850000,
        img: "images/westlife.jpeg",
        g: ["#f97316", "#000000"],
        lineup: ["Westlife"],
        geo: [-6.291016378670454, 106.63683781997595],
        desc: "To celebrate their 25 years of legendary music, Westlife returns to Indonesia with “The 25 Years Of Hits” World Tour in a Stadium Show format—bigger, grander, and more electrifying than ever. This concert will feature a collection of Westlife’s greatest hits from across their career, from heartfelt ballads to iconic sing-along anthems that have defined generations. Supported by international-scale stage production, stunning lighting, and world-class sound systems, this show promises an unforgettable live music experience. With a stadium concert concept, audiences will enjoy a larger, more vibrant atmosphere, sharing the excitement with thousands of fellow fans.",
    },
    {
        id: 3,
        title: "Maroon 5: Love Is Like Tour",
        artist: "Maroon 5",
        genre: "Pop",
        city: "Jakarta",
        venue: "Gelora Bung Karno (GBK)",
        date: "2027-02-05",
        price: 1250000,
        img: "images/maroon5.jpeg",
        g: ["#4ade80", "#1d4ed8"],
        lineup: ["Maroon 5"],
        geo: [-6.218839175614412, 106.80444988101341],
        sold: "Festival",
        desc: "Maroon 5 telah membuktikan diri sebagai salah satu artis paling abadi dalam sejarah musik pop. Dipimpin oleh vokal falsetto khas vokalis utama Adam Levine, band ini pertama kali memperkenalkan penggemar pada gaya musik perpaduan rock dan R&B mereka melalui album debut mereka, *Songs About Jane*. Dua dekade penuh lagu-lagu hits yang melambung tinggi dan balada yang menyentuh hati pun menyusul, mengantarkan Maroon 5 ke jajaran teratas musik pop. Hingga saat ini, mereka telah menjual lebih dari 110 juta album dan lebih dari 815 juta single, meraih sertifikasi RIAA di lebih dari 35 negara, serta menempatkan 32 lagu di tangga lagu Billboard Hot 100 — termasuk tiga lagu yang meraih sertifikasi Diamond AS (10x Platinum) dan 26 lagu yang meraih sertifikasi Platinum AS. Grup asal LA yang diakui ini juga telah mengumpulkan lebih dari 34 miliar streaming gabungan di Spotify, dengan 12 lagu masing-masing mencapai lebih dari 1 miliar streaming. Sepanjang karier mereka, mereka telah memenangkan tiga penghargaan GRAMMY® serta meraih 13 nominasi lainnya. Secara keseluruhan, luasnya kesuksesan Maroon 5 mendorong Billboard untuk menobatkan mereka sebagai band teratas (dan artis teratas ke-11 secara keseluruhan) di abad ke-21.",
    },
    {
        id: 4,
        title: "The Script: Man in the Arena Tour 2027",
        artist: "The Script",
        genre: "Rock",
        city: "Jakarta Pusat",
        venue: "Gelora Bung Karno (GBK)",
        date: "2027-04-03",
        price: 750000,
        img: "images/theScript.jpeg",
        g: ["#dc2626", "#1e1b4b"],
        lineup: ["The Script ", "The Calling "],
        geo: [-6.2178992939424695, 106.80325345745648],
        desc: "JAKARTA, August 14th - The global hitmakers bring their “Man in the Arena Tour” to Indonesia Arena, GBK, on April 3, 2027. The legendary Irish pop-rock band The Script is set to reunite with its Indonesian fans as part of its world tour, the “Man in the Arena Tour 2027” and they’re bringing THE CALLING as their very special guest! The concert will take place at Indonesia Arena in the Gelora Bung Karno (GBK) complex, Jakarta, on Saturday, April 3, 2027.",
    },
    {
        id: 5,
        title: "The Rubens: Birds Of Tokyo & The Rubens Live in Bali 2027 ",
        artist: "The Rubens",
        genre: "Rock",
        city: "Bali",
        venue: "InterContinental Bali Resort, Jimbaran",
        date: "2027-05-22 - 2027-05-29",
        price: 33000000,
        img: "images/The_Rubens.jpeg",
        g: ["#0ea5e9", "#a21caf"],
        lineup: ["The Rubens"],
        geo: [-8.77403037234154, 115.16801684725931],
        desc: "Nikmati perpaduan liburan mewah tepi pantai dan pertunjukan musik intim dalam rangkaian acara Birds of Tokyo & The Rubens Live in Bali 2027. Berlokasi di resor bintang lima InterContinental Bali Resort, Jimbaran, acara ini menghadirkan konsep intimate sunset show dengan kapasitas penonton yang sangat terbatas untuk menjamin kenyamanan dan eksklusivitas pengalaman menonton Anda.",
    },
    {
        id: 6,
        title: "EXO-KASE (KAI dan SEHUN)",
        artist: "KAI And SEHUN",
        genre: "Kpop",
        city: "Jakarta Utara",
        venue: "Beach City International Stadium (BCIS), Ancol.",
        date: "2027-01-30",
        price: 1200000,
        img: "images/kai.jpeg",
        g: ["#e879f9", "#6366f1"],
        lineup: ["KAI And SEHUN"],
        geo: [-6.112439044176686, 106.85748212775192],
        desc: "EXO-L, get ready to welcome a new chapter with KAI and SEHUN as they bring their highly anticipated fan concert tour to Jakarta! Get ready for an extraordinary evening of music, captivating performances, and special moments with EXO-KASE at EXO-KASE Fancon Tour - SILENT CITY in JAKARTA.",
    },
    {
        id: 7,
        title: "2027 N.Flying LIVE '&CON5 : into REM",
        artist: "N.Flying",
        genre: "Kpop",
        city: "Jakarta",
        venue: "GBK Basket Hall Senayan.",
        date: "2027-01-10",
        price: 1400000,
        img: "images/N.Flying.jpeg",
        g: ["#e879f9", "#6366f1"],
        lineup: ["N.Flying"],
        geo: [-6.205669822350753, 106.80025814212061],
        desc: "Get ready for an electrifying night with 2027 N.Flying LIVE '&CON5 : into REM' IN INDONESIA – JAKARTA! N.Flying, the South Korean band known for blending rock and hip-hop influences into their signature sound, has captivated audiences with their powerful vocals, dynamic performances, and hit songs. Experience their energy live on January 10, 2027, at Hall Basket Senayan, Jakarta, and create unforgettable memories with N.Flying!",
    },
    {
        id: 8,
        title: "2027 IU WORLD TOUR CONCERT in JAKARTA",
        artist: "IU",
        genre: "Kpop",
        city: "Jakarta Utara",
        venue: "Jakarta International Stadium (JIS).",
        date: "2027-05-08",
        price: 1400000,
        img: "images/UI.jpeg",
        g: ["#e879f9", "#6366f1"],
        lineup: ["IU"],
        geo: [-6.123435371350288, 106.8605388724394],
        desc: "IU: 2027 IU WORLD TOUR CONCERT in JAKARTA",
    },
];

/* ---- Zona kursi: nama, warna, pengali harga ---- */
const ZONES = [
    { k: "Festival", c: "#c084fc", m: 3 },
    { k: "Tribun", c: "#22d3ee", m: 2.5 },
    { k: "CAT 1", c: "#4ade80", m: 2 },
    { k: "CAT 2", c: "#facc15", m: 1.5 },
    { k: "CAT 3", c: "#fb7185", m: 1 },
];
const ROWS = "ABC"; // baris kursi per zona
const COLS = 14; // kursi per baris

/* ---- Data konser yang dipakai web ----
   Jika admin pernah menambah/mengubah konser lewat admin.html, datanya
   tersimpan di LocalStorage dan dipakai menggantikan DEFAULT_CONCERTS. */
let CONCERTS = DEFAULT_CONCERTS;
try {
    const saved = JSON.parse(localStorage.getItem("concerts"));
    if (Array.isArray(saved)) CONCERTS = saved;
} catch (e) {
    /* data rusak: pakai data bawaan */
}
