// ✏️ GANTI SEMUA ISI WEBSITE DI FILE INI
const CONFIG = {
  nama: "KANJENG RATU LUNA",
  pengirim: "THE KING IN YOUR LIFE",
  musik: "assets/music/lagu.mp3",
  warna: { pink:"#f6b8cc", biru:"#bfdcf2", krem:"#fff6e9", lavender:"#d7c6f0", tinta:"#5b3a5e", aksen:"#c2487a" },
  // benar = urutan jawaban benar, mulai dari 0
  kuis: [
    { t:"Di mana kita pertama kali bertemu?", p:["Kampus","Kafe","Online"], benar:0 },
    { t:"Makanan favorit kita berdua?", p:["Bakso","Sushi","Ayam geprek"], benar:0 },
    { t:"Siapa yang duluan chat?", p:["Aku","Kamu","Kucing tetangga"], benar:0 },
    { t:"Kalau kamu ngambek, obatnya apa?", p:["Didiamkan","Jajan dan peluk","Diceramahi"], benar:1 },
    { t:"Seberapa sayang aku sama kamu?", p:["Sedikit","Lumayan","Tak terhingga"], benar:2 }
  ],
  surat: "Boo Chann sayang,\n\nSelamat ulang tahun. Di antara semua hari, aku paling bersyukur ada satu hari yang menghadirkan kamu ke dunia.\n\nTerima kasih sudah jadi tempat pulang, teman ketawa, dan alasan aku ingin jadi lebih baik. Semoga tahun ini segala sesuatu di mudahkan untukmu, dan semoga kamu diberikan kesehatan dan umur yang panjang.\n\nLove Boo-chan.",
  foto: Array.from({length:10},(_,i)=>({ src:`assets/photos/foto${i+1}.jpg`, caption:`Kenangan ke-${i+1}`, tanggal:"" })),
  cinta: ["Senyummu","Tawamu yang nular","Cara kamu peduli","Sabarmu menghadapiku","Cerita panjangmu","Muka lucumu waktu lapar","Semangatmu","Jujurmu","Hangatnya pelukmu","Kamu, apa adanya"],
  timeline: [["Awal","Pertama kali kenal"],["Lalu","Kencan pertama"],["Kemudian","Resmi jadian"],["Hari ini","Merayakan kamu"]],
  catatan: ["🎟️ Voucher: satu kencan sesukamu","🍜 Janji: traktir makanan favoritmu","🧸 Berlaku selamanya: peluk gratis","🌷 Harapan: banyak petualangan bareng"]
};
