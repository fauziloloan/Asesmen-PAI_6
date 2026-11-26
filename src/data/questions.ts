import { Question } from '../types/exam';

export const DEFAULT_QUESTIONS: Question[] = [
  // =========================================================================
  // LINGKUP 1: AL-QUR'AN — Membaca, menghafal, menjelaskan Surah Al-Kafirun (1–10)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Pengenalan Surah Al-Kafirun (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan informasi dasar tentang Surah Al-Kafirun dalam Al-Qur’an, peserta didik dapat mengidentifikasi arti nama, golongan, dan jumlah ayat Surah Al-Kafirun dengan tepat (LOTS).',
    text: 'Surah Al-Kafirun merupakan surah ke-109 dalam Al-Qur’an yang diturunkan di Kota Makkah sebelum Rasulullah saw. hijrah ke Madinah. Arti nama "Al-Kafirun" serta jumlah ayat pada surah tersebut adalah...',
    options: [
      { id: 'A', text: 'Orang-orang kafir dan terdiri atas 6 ayat' },
      { id: 'B', text: 'Orang-orang beriman dan terdiri atas 7 ayat' },
      { id: 'C', text: 'Pertolongan Allah dan terdiri atas 3 ayat' },
      { id: 'D', text: 'Nikmat yang banyak dan terdiri atas 5 ayat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Surah Al-Kafirun artinya "Orang-orang kafir", tergolong surah Makkiyah, berada pada urutan ke-109 dalam mushaf Al-Qur’an, dan terdiri atas 6 ayat.',
  },
  {
    id: 2,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Hafalan Ayat Surah Al-Kafirun (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan bunyi ayat pertama Surah Al-Kafirun, peserta didik dapat melafalkan dan menentukan lanjutan ayat kedua dengan tepat (LOTS).',
    text: 'Ketika kegiatan tadarus pagi di kelas VI, guru memulai bacaan Surah Al-Kafirun ayat pertama: "Qul ya ayyuhal-kafirun." Lanjutan ayat kedua yang tepat untuk dihafalkan dan dibaca berikutnya adalah...',
    options: [
      { id: 'A', text: "Wa la ana 'abidum ma 'abattum" },
      { id: 'B', text: "La a'budu ma ta'budun" },
      { id: 'C', text: 'Lakum dinukum waliyadin' },
      { id: 'D', text: "Wa la antum 'abiduna ma a'bud" },
    ],
    correctAnswer: 'B',
    explanation:
      'Urutan ayat ke-1 adalah "Qul ya ayyuhal-kafirun", dilanjutkan ayat ke-2 "La a\'budu ma ta\'budun" (Aku tidak akan menyembah apa yang kamu sembah).',
  },
  {
    id: 3,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Makna Ayat Penutup Surah Al-Kafirun (Pemahaman)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan bunyi ayat ke-6 Surah Al-Kafirun, peserta didik dapat menjelaskan terjemahan dan pesan pokok ayat tersebut dengan benar (LOTS).',
    text: 'Ayat keenam sekaligus penutup dari Surah Al-Kafirun berbunyi "Lakum dinukum waliyadin". Terjemahan yang paling tepat untuk ayat tersebut adalah...',
    options: [
      { id: 'A', text: 'Dan kamu bukan penyembah Tuhan yang aku sembah' },
      { id: 'B', text: 'Katakanlah, hai orang-orang yang beriman kepada Allah' },
      { id: 'C', text: 'Untukmu agamamu, dan untukku agamaku' },
      { id: 'D', text: 'Aku tidak pernah menjadi penyembah apa yang kamu sembah' },
    ],
    correctAnswer: 'C',
    explanation:
      '"Lakum dinukum waliyadin" berarti "Untukmu agamamu, dan untukku agamaku", yang menegaskan prinsip kebebasan beragama tanpa saling memaksa atau mencampuradukkan keyakinan.',
  },
  {
    id: 4,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Tajwid & Adab Membaca Surah Al-Kafirun (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/quran_tilawah_scene_1795672240654.jpg',
    imageCaption:
      'Ilustrasi siswi kelas VI membaca Surah Al-Kafirun dengan tartil menggunakan rehal di perpustakaan masjid.',
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan gambar kegiatan tilawah Al-Qur’an dan kutipan lafal Surah Al-Kafirun, peserta didik dapat menerapkan hukum bacaan tajwid dan adab membaca yang benar (MOTS).',
    text: 'Perhatikan gambar ilustrasi siswi kelas VI yang sedang membaca Surah Al-Kafirun dengan tartil berikut! Saat membaca lafal "Qul yaa ayyuhal-kaafiruun", ia memanjangkan bacaan "yaa" sebelum hamzah (pada dua kata terpisah) sebanyak 4–5 harakat serta membaca huruf "fa" pada lafal "al-kaafiruun" dengan panjang di akhir ayat. Hukum bacaan yang ia terapkan secara berurutan adalah...',
    options: [
      { id: 'A', text: 'Idgham Bighunnah dan Ikhfa Haqiqi' },
      { id: 'B', text: 'Mad Jaiz Munfasil dan Mad Arid Lissukun' },
      { id: 'C', text: 'Qalqalah Kubra dan Idzhar Halqi' },
      { id: 'D', text: 'Mad Wajib Muttasil dan Iqlab' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada lafal "yaa ayyuha" terdapat mad thabi’i bertemu hamzah di kata berbeda sehingga dibaca Mad Jaiz Munfasil, sedangkan di akhir ayat ("al-kaafiruun") mad thabi’i bertemu huruf hidup yang diwaqafkan sehingga menjadi Mad Arid Lissukun.',
  },
  {
    id: 5,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Asbabun Nuzul Surah Al-Kafirun (Cerita)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan kisah turunnya Surah Al-Kafirun saat pemuka Quraisy menawarkan kompromi ibadah, peserta didik dapat menentukan sikap Rasulullah saw. berdasarkan kandungan surah (MOTS).',
    text: 'Suatu hari beberapa pemuka kafir Quraisy—seperti Walid bin Mughirah dan Al-Ash bin Wa’il—menemui Nabi Muhammad saw. Mereka menawarkan kesepakatan: Nabi diminta menyembah berhala mereka selama satu tahun, dan mereka akan menyembah Allah selama satu tahun berikutnya. Allah Swt. langsung menurunkan Surah Al-Kafirun sebagai jawaban. Sikap Rasulullah saw. sesuai turunnya surah tersebut adalah...',
    options: [
      { id: 'A', text: 'Menerima tawaran tersebut sementara agar dakwah berjalan lebih mudah' },
      { id: 'B', text: 'Menolak dengan tegas segala bentuk kompromi dan pencampuran akidah maupun ibadah' },
      { id: 'C', text: 'Membalas tawaran itu dengan menyuruh mereka pindah dari Kota Makkah' },
      { id: 'D', text: 'Meminta waktu satu bulan untuk ikut menyembah berhala terlebih dahulu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Asbabun nuzul Surah Al-Kafirun menegaskan bahwa dalam urusan akidah dan peribadatan tidak ada tawar-menawar atau kompromi sedikit pun.',
  },
  {
    id: 6,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Penerapan Kandungan Surah Al-Kafirun (Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan situasi nyata siswa berinteraksi dengan teman berbeda agama saat perayaan hari besar, peserta didik dapat menerapkan pesan Surah Al-Kafirun dengan tepat (MOTS).',
    text: 'Made yang beragama Hindu berteman akrab dengan Dani yang beragama Islam di kelas VI. Ketika hari raya keagamaan, Made menghormati Dani yang sedang berpuasa, dan Dani tidak pernah mengganggu ketika keluarga Made bersembahyang. Penerapan nilai Surah Al-Kafirun yang tepat dalam pertemanan mereka adalah...',
    options: [
      { id: 'A', text: 'Saling mengikuti ritual ibadah masing-masing agar terlihat sangat akrab' },
      { id: 'B', text: 'Saling menghormati kebebasan beribadah tanpa ikut campur urusan ritual agama lain' },
      { id: 'C', text: 'Tidak mau bermain bersama teman yang berbeda agama di sekolah' },
      { id: 'D', text: 'Memaksa teman agar mau meniru tata cara ibadah kita' },
    ],
    correctAnswer: 'B',
    explanation:
      'Surah Al-Kafirun mengajarkan toleransi sosial: menghormati orang lain menjalankan ibadah sesuai keyakinannya tanpa mencampuradukkan ibadah.',
  },
  {
    id: 7,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Susunan & Makna Ayat ke-3 hingga ke-5 (Pemahaman)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan potongan ayat ke-4 Surah Al-Kafirun, peserta didik dapat memahami perbedaan makna antara ayat ke-2 dan ayat ke-4 dengan benar (MOTS).',
    text: 'Dalam hafalan Surah Al-Kafirun, ayat ke-4 berbunyi "Wa la ana \'abidum ma \'abattum". Makna khusus yang membedakan ayat ke-4 dengan ayat ke-2 ("La a\'budu ma ta\'budun") adalah...',
    options: [
      { id: 'A', text: 'Ayat ke-4 menegaskan bahwa Nabi tidak pernah menyembah berhala baik di masa lalu maupun masa kini' },
      { id: 'B', text: 'Ayat ke-4 berisi perintah melaksanakan salat lima waktu tepat pada waktunya' },
      { id: 'C', text: 'Ayat ke-4 menjelaskan tentang pahala bersedekah di bulan Ramadan' },
      { id: 'D', text: 'Ayat ke-4 hanya berlaku pada malam hari ketika bulan purnama' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ayat ke-2 memakai kata kerja sekarang/mendatang ("La a\'budu"), sedangkan ayat ke-4 memakai isim fa’il ("Wa la ana \'abidum") sebagai penegasan sifat konsisten bahwa Rasulullah saw. tidak pernah dan selamanya bukan penyembah berhala.',
  },
  {
    id: 8,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Analisis Pengulangan Ayat dalam Surah Al-Kafirun (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan struktur ayat ke-3 dan ayat ke-5 Surah Al-Kafirun yang berbunyi sama, peserta didik dapat menganalisis tujuan pengulangan tersebut dalam Al-Qur’an (HOTS).',
    text: 'Jika diperhatikan saat menghafal Surah Al-Kafirun, lafal ayat ke-3 dan ayat ke-5 berbunyi sama persis, yaitu "Wa la antum \'abiduna ma a\'bud". Analisis alasan paling tepat mengapa Allah Swt. mengulang kalimat tersebut dalam satu surah pendek adalah...',
    options: [
      { id: 'A', text: 'Agar jumlah ayatnya genap menjadi enam sehingga mudah ditulis di buku' },
      { id: 'B', text: 'Untuk menegaskan secara mutlak penolakan terhadap penyembahan selain Allah pada waktu sekarang maupun masa yang akan datang' },
      { id: 'C', text: 'Karena kaum musyrik saat itu lupa bacaan ayat sebelumnya' },
      { id: 'D', text: 'Supaya umat Islam hanya perlu menghafalkan dua ayat saja dari surah tersebut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam balaghah (keindahan bahasa) Al-Qur’an, pengulangan ayat ke-3 dan ke-5 berfungsi sebagai taukid (penegasan mutlak) agar pupus sama sekali harapan kaum musyrik terhadap kompromi ibadah di masa kini maupun masa depan.',
  },
  {
    id: 9,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Pemecahan Masalah Toleransi di Sekolah (Pemecahan Masalah)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan kasus rencana doa bersama yang mencampurkan tata cara dua agama dalam satu acara sekolah, peserta didik dapat memecahkan masalah sesuai prinsip Surah Al-Kafirun (HOTS).',
    text: 'Sebuah panitia acara pentas seni siswa berencana menggabungkan doa pembuka dengan menyuruh seluruh siswa mengucapkan kalimat ibadah dari berbagai agama secara bersama-sama agar terlihat rukun. Sebagai ketua kelas yang memahami Surah Al-Kafirun, usulan solusi paling bijaksana untuk memecahkan masalah tersebut adalah...',
    options: [
      { id: 'A', text: 'Mengusulkan agar acara dibuka dengan doa menurut agama dan keyakinan masing-masing secara hening atau bergiliran dipimpin sesuai keyakinan, sehingga tetap rukun tanpa mencampurkan ibadah' },
      { id: 'B', text: 'Membubarkan seluruh acara pentas seni dan menolak berteman dengan anggota panitia' },
      { id: 'C', text: 'Mengikuti ucapan doa ibadah agama lain secara lisan demi menjaga kekompakan kelompok' },
      { id: 'D', text: 'Melarang siswa yang berbeda agama hadir dalam acara pentas seni sekolah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berdoa menurut agama dan kepercayaan masing-masing secara khusyuk mewujudkan toleransi sejati sesuai pesan "Lakum dinukum waliyadin": rukun dalam kebersamaan sosial sekaligus menjaga kemurnian akidah.',
  },
  {
    id: 10,
    type: 'pg',
    elemen: "Al-Qur'an",
    topic: 'Evaluasi Konsep Toleransi vs Sinkretisme (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Membaca, menghafal, menjelaskan Surah al-Kafirun.',
    indikatorSoal:
      'Disajikan dua pandangan mengenai batas toleransi antarumat beragama, peserta didik dapat mengevaluasi pemahaman yang paling selaras dengan Surah Al-Kafirun (HOTS).',
    text: 'Dalam diskusi kelas, muncul dua pendapat: Pendapat 1 menyatakan "Semua agama sama saja cara ibadahnya, jadi boleh mencampur tata cara ibadah asal niatnya baik." Pendapat 2 menyatakan "Setiap pemeluk agama memiliki keyakinan dan ibadah sendiri; kita wajib saling menghormati dalam kehidupan bermasyarakat tanpa mencampuradukkan ibadah." Evaluasi yang tepat berdasarkan Surah Al-Kafirun adalah...',
    options: [
      { id: 'A', text: 'Pendapat 1 benar karena niat baik membenarkan pencampuran ritual ibadah' },
      { id: 'B', text: 'Kedua pendapat salah karena Islam melarang berinteraksi sosial dengan non-muslim' },
      { id: 'C', text: 'Pendapat 2 benar karena Surah Al-Kafirun membedakan toleransi sosial (muamalah) dengan ketegasan akidah (ibadah)' },
      { id: 'D', text: 'Pendapat 1 lebih sesuai dengan ayat terakhir Surah Al-Kafirun' },
    ],
    correctAnswer: 'C',
    explanation:
      'Surah Al-Kafirun menolak sinkretisme (pencampuran akidah dan ibadah seperti Pendapat 1) dan menegaskan prinsip toleransi yang sehat (Pendapat 2).',
  },

  // =========================================================================
  // LINGKUP 2: AQIDAH — Sifat-sifat Allah Al-Ghaffar, Al-‘Afuwwu, Al-Wahid, As-Shamad (11–20)
  // =========================================================================
  {
    id: 11,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Pengertian Asmaul Husna Al-Ghaffar (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan pengertian salah satu Asmaul Husna, peserta didik dapat mengidentifikasi arti Al-Ghaffar dengan tepat (LOTS).',
    text: 'Allah Swt. senantiasa menutupi aib dan mengampuni dosa hamba-Nya yang bersungguh-sungguh memohon ampun serta bertaubat. Sifat Allah tersebut tercermin dalam Asmaul Husna Al-Ghaffar yang artinya...',
    options: [
      { id: 'A', text: 'Yang Maha Pengampun' },
      { id: 'B', text: 'Yang Maha Mematikan' },
      { id: 'C', text: 'Yang Maha Mendahulukan' },
      { id: 'D', text: 'Yang Maha Merajai' },
    ],
    correctAnswer: 'A',
    explanation:
      'Al-Ghaffar berasal dari kata ghafara yang berarti menutupi dan mengampuni. Allah Al-Ghaffar Yang Maha Pengampun bagi hamba-hamba-Nya yang bertaubat.',
  },
  {
    id: 12,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Pengertian Asmaul Husna Al-Wahid (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan pernyataan tentang keesaan Allah Swt., peserta didik dapat menyebutkan arti Asmaul Husna Al-Wahid dengan benar (LOTS).',
    text: 'Dalam rukun iman dan kalimat syahadat, umat Islam meyakini bahwa tiada tuhan yang berhak disembah selain Allah Swt., tidak ada sekutu bagi-Nya, dan Dia tunggal dalam kekuasaan-Nya. Keyakinan ini sesuai dengan Asmaul Husna Al-Wahid yang berarti...',
    options: [
      { id: 'A', text: 'Allah Maha Penyayang kepada seluruh alam' },
      { id: 'B', text: 'Allah Maha Esa atau Maha Tunggal' },
      { id: 'C', text: 'Allah Maha Melihat segala sesuatu' },
      { id: 'D', text: 'Allah Maha Kaya lagi Terpuji' },
    ],
    correctAnswer: 'B',
    explanation:
      'Al-Wahid artinya Yang Maha Esa atau Maha Tunggal. Allah tidak beranak, tidak diperanakkan, dan tidak ada sesuatu pun yang menyamai-Nya.',
  },
  {
    id: 13,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Pengertian Asmaul Husna As-Shamad (Pemahaman)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan ayat kedua Surah Al-Ikhlas ("Allahu sh-shamad"), peserta didik dapat menjelaskan makna As-Shamad dengan tepat (LOTS).',
    text: 'Pada Surah Al-Ikhlas ayat ke-2 Allah berfirman "Allahu sh-shamad". Seluruh makhluk—mulai dari manusia, malaikat, hingga alam semesta—membutuhkan pertolongan Allah dalam segala urusan. Arti dari As-Shamad adalah...',
    options: [
      { id: 'A', text: 'Yang Maha Dibutuhkan dan menjadi tempat bergantung seluruh makhluk' },
      { id: 'B', text: 'Yang Maha Menghitung seluruh amal perbuatan manusia' },
      { id: 'C', text: 'Yang Maha Memberi Rezeki kepada tumbuhan saja' },
      { id: 'D', text: 'Yang Maha Akhir tanpa ada permulaan' },
    ],
    correctAnswer: 'A',
    explanation:
      'As-Shamad berarti Yang Maha Dibutuhkan atau tempat bergantungnya seluruh makhluk, sedangkan Allah sendiri tidak membutuhkan siapa pun.',
  },
  {
    id: 14,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Meyakini Al-Ghaffar dan As-Shamad (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/ilustrasi_asmaul_husna_1795673661382.jpg',
    imageCaption:
      'Ilustrasi siswa berdoa dengan khusyuk di serambi masjid memohon ampunan dan pertolongan kepada Allah Swt.',
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan ilustrasi siswa yang berdoa dengan khusyuk di serambi masjid, peserta didik dapat menentukan penerapan keyakinan terhadap Al-Ghaffar dan As-Shamad dengan tepat (MOTS).',
    text: 'Perhatikan gambar ilustrasi siswa yang sedang berdoa di serambi masjid berikut! Sebelum menghadapi ujian akhir dan setelah menyadari kekhilafannya pernah berkata kurang sopan kepada orang tua, ia beristighfar serta memohon kelancaran belajar hanya kepada Allah Swt. Perilaku siswa tersebut mencerminkan keyakinan terhadap dua Asmaul Husna sekaligus, yaitu...',
    options: [
      { id: 'A', text: 'Al-Ghaffar (memohon ampunan atas dosa) dan As-Shamad (bergantung dan memohon pertolongan kepada Allah)' },
      { id: 'B', text: 'Al-Mumit (Maha Mematikan) dan Al-Muqaddim (Maha Mendahulukan)' },
      { id: 'C', text: 'Al-Baqi (Maha Kekal) dan Al-Khaliq (Maha Pencipta)' },
      { id: 'D', text: 'Al-Qawiyyu (Maha Kuat) dan Al-Muhyi (Maha Menghidupkan)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Memohon ampunan (istighfar) mencerminkan keyakinan kepada Allah Al-Ghaffar, sedangkan menggantungkan doa dan harapan kelancaran ujian kepada Allah mencerminkan keyakinan kepada As-Shamad.',
  },
  {
    id: 15,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Meneladani Sifat Al-‘Afuwwu dalam Pergaulan (Cerita)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan cerita perselisihan antarteman akibat tugas kelompok yang rusak tidak sengaja, peserta didik dapat menentukan sikap meneladani Al-‘Afuwwu (MOTS).',
    text: 'Rafi tidak sengaja menumpahkan air minum di meja hingga membuat gambar poster kelompok milik Gilang basah. Rafi sangat menyesal dan segera meminta maaf sambil membantu menggambar ulang. Gilang tidak hanya memaafkan, tetapi juga melupakan kejadian itu tanpa menyimpan dendam sedikit pun. Sikap Gilang tersebut meneladani sifat Allah...',
    options: [
      { id: 'A', text: 'Al-‘Afuwwu (Yang Maha Pemaaf dan menghapuskan kesalahan)' },
      { id: 'B', text: 'Al-Mutakabbir (Yang Maha Memiliki Segala Keagungan)' },
      { id: 'C', text: 'Al-Jabbar (Yang Maha Perkasa)' },
      { id: 'D', text: 'Al-Muntaqim (Yang Maha Memberi Balasan)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Al-‘Afuwwu berarti Yang Maha Pemaaf yang menghapuskan kesalahan secara tuntas. Meneladani Al-‘Afuwwu berarti memaafkan kesalahan orang lain dengan ikhlas dan menghapus rasa dendam.',
  },
  {
    id: 16,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Penerapan Keyakinan terhadap Al-Wahid (Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan peristiwa siswa yang ditawari benda jimat agar lulus ujian, peserta didik dapat memilih sikap yang sesuai dengan keimanan kepada Al-Wahid (MOTS).',
    text: 'Menjelang lomba cerdas cermat, ada teman yang menyarankan Arka membawa batu akik yang dipercaya dapat memberi keberuntungan dan membuat juri memilihnya. Sebagai pelajar muslim yang meyakini Allah Al-Wahid, tindakan paling tepat yang harus dilakukan Arka adalah...',
    options: [
      { id: 'A', text: 'Menolak saran tersebut karena mempercayai kekuatan benda sebagai penolong selain Allah termasuk syirik' },
      { id: 'B', text: 'Membawanya diam-diam di dalam saku baju supaya merasa lebih tenang' },
      { id: 'C', text: 'Membawa batu akik tersebut sambil tetap membaca doa sebelum lomba' },
      { id: 'D', text: 'Meminta seluruh anggota tim lomba ikut menyimpan benda keberuntungan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Meyakini Al-Wahid (Allah Maha Esa) menuntut kita memurnikan tauhid: tidak menggantungkan nasib pada jimat, ramalan, atau benda keramat, melainkan berusaha dan berdoa hanya kepada Allah.',
  },
  {
    id: 17,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Perbedaan Makna Al-Ghaffar dan Al-‘Afuwwu (Pemahaman)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan penjelasan tentang ampunan Allah, peserta didik dapat membedakan penekanan makna Al-Ghaffar dengan Al-‘Afuwwu secara tepat (MOTS).',
    text: 'Meskipun sama-sama berkaitan dengan pengampunan Allah terhadap hamba-Nya, para ulama menjelaskan perbedaan penekanan makna antara Al-Ghaffar dan Al-‘Afuwwu, yaitu...',
    options: [
      { id: 'A', text: 'Al-Ghaffar hanya berlaku bagi orang kaya, sedangkan Al-‘Afuwwu bagi orang miskin' },
      { id: 'B', text: 'Al-Ghaffar bermakna menutupi aib dan mengampuni dosa berkali-kali, sedangkan Al-‘Afuwwu bermakna memaafkan sekaligus menghapus bekas dosa itu hingga bersih' },
      { id: 'C', text: 'Al-Ghaffar berarti mengabulkan doa, sedangkan Al-‘Afuwwu berarti menciptakan alam semesta' },
      { id: 'D', text: 'Al-Ghaffar ditujukan untuk malaikat, sedangkan Al-‘Afuwwu untuk tumbuhan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Al-Ghaffar menekankan sifat Allah yang menutupi dan mengampuni dosa hamba-Nya berulang kali (ghafara = menutupi), sedangkan Al-‘Afuwwu menekankan penghapusan total kesalahan hingga tidak menyisakan catatan/bekas (‘afw = menghapus).',
  },
  {
    id: 18,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Analisis Implementasi As-Shamad (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan beberapa perilaku sehari-hari siswa, peserta didik dapat menganalisis perwujudan meneladani sifat As-Shamad dalam kehidupan sosial dan spiritual (HOTS).',
    text: 'Meyakini sifat As-Shamad tidak hanya diwujudkan dalam doa, tetapi juga dalam akhlak sosial. Jika seseorang meneladani sifat As-Shamad dengan benar, kombinasi sikap batin dan tindakan nyata yang paling tepat adalah...',
    options: [
      { id: 'A', text: 'Menolak bantuan orang lain karena merasa sudah hebat dan tidak membutuhkan siapa pun' },
      { id: 'B', text: 'Menyandarkan harapan utama hanya kepada Allah Swt., sekaligus berusaha menjadi pribadi yang bermanfaat dan ringan menolong sesama yang membutuhkan' },
      { id: 'C', text: 'Berdoa terus di kamar tanpa mau belajar dan tanpa peduli terhadap teman yang kesusahan' },
      { id: 'D', text: 'Hanya mau membantu teman yang menjanjikan imbalan materi di kemudian hari' },
    ],
    correctAnswer: 'B',
    explanation:
      'Secara spiritual, meyakini As-Shamad berarti bergantung sepenuhnya hanya kepada Allah; secara sosial, meneladaninya berarti melatih diri menjadi sosok yang diandalkan kebaikannya dan bermanfaat bagi sesama.',
  },
  {
    id: 19,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Pemecahan Masalah Keputusasaan Bertobat (Pemecahan Masalah)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan kasus siswa yang merasa putus asa karena pernah melakukan banyak kesalahan dan enggan salat, peserta didik dapat memberikan solusi berlandaskan Al-Ghaffar dan Al-‘Afuwwu (HOTS).',
    text: 'Farhan merasa sangat bersalah karena selama ini sering lalai salat dan pernah berbohong kepada gurunya. Akibat rasa bersalah itu, ia berpikir, "Percuma aku salat sekarang, dosaku sudah terlalu banyak dan tidak mungkin diampuni." Jika kamu menjadi sahabat Farhan, nasihat pemecahan masalah yang paling tepat berdasarkan Asmaul Husna adalah...',
    options: [
      { id: 'A', text: 'Mengingatkan bahwa pintu taubat selalu terbuka karena Allah bersifat Al-Ghaffar dan Al-‘Afuwwu; selama bertaubat sungguh-sungguh, memohon maaf, dan memperbaiki diri, Allah pasti mengampuni' },
      { id: 'B', text: 'Membenarkan perasaannya bahwa orang yang pernah berbohong tidak boleh lagi salat di masjid' },
      { id: 'C', text: 'Menyarankannya menunggu sampai dewasa nanti sebelum mulai bertaubat dan salat' },
      { id: 'D', text: 'Menyuruhnya merahasiakan kesalahannya tanpa perlu mengubah perilaku buruknya' },
    ],
    correctAnswer: 'A',
    explanation:
      'Putus asa dari rahmat Allah dilarang dalam Islam. Meyakini Al-Ghaffar dan Al-‘Afuwwu menumbuhkan harapan untuk segera bertaubat nasuha, meminta maaf kepada sesama, dan konsisten beribadah.',
  },
  {
    id: 20,
    type: 'pg',
    elemen: 'Aqidah',
    topic: 'Analisis Hubungan Al-Wahid dan As-Shamad dalam Ujian Hidup (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menjelaskan dan meyakini sifat-sifat Allah Al Ghaffar, Al ‘Afuwwu, Al Wahid, As Shamad.',
    indikatorSoal:
      'Disajikan permasalahan keluarga yang sedang mengalami kesulitan ekonomi, peserta didik dapat menganalisis keterkaitan keyakinan Al-Wahid dan As-Shamad dalam menyikapi ujian (HOTS).',
    text: 'Ketika usaha dagang keluarganya mengalami penurunan, ada tetangga yang menyarankan orang tua Dina mendatangi orang pintar agar dagangan laris. Namun, orang tua Dina memilih memperbaiki kualitas dagangan, memperbanyak sedekah, dan salat tahajud memohon kepada Allah. Analisis keterkaitan Asmaul Husna yang menguatkan pilihan orang tua Dina adalah...',
    options: [
      { id: 'A', text: 'Al-Wahid mengajarkan bahwa hanya Allah satu-satunya penentu rezeki, dan As-Shamad menegaskan hanya kepada Allah kita bergantung sambil tetap berikhtiar halal' },
      { id: 'B', text: 'Al-Wahid berarti manusia harus berdagang sendirian tanpa bekerja sama dengan siapa pun' },
      { id: 'C', text: 'As-Shamad membolehkan meminta bantuan dukun asalkan tidak terlalu sering' },
      { id: 'D', text: 'Al-Ghaffar menyuruh manusia pasrah menerima kemiskinan tanpa perlu berusaha' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kombinasi iman kepada Al-Wahid (menjaga kemurnian tauhid dari syirik) dan As-Shamad (bersandar sepenuhnya kepada Allah disertai ikhtiar halal) melahirkan ketangguhan akidah.',
  },

  // =========================================================================
  // LINGKUP 3: AKHLAK — Akhlak terhadap tetangga dan non-muslim (21–30)
  // =========================================================================
  {
    id: 21,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Keutamaan Memuliakan Tetangga (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan kutipan ajaran Rasulullah saw. tentang hubungan bertetangga, peserta didik dapat mengidentifikasi kewajiban seorang muslim terhadap tetangganya (LOTS).',
    text: 'Rasulullah saw. bersabda, "Barang siapa yang beriman kepada Allah dan hari akhir, maka hendaklah ia memuliakan tetangganya." Berdasarkan hadis tersebut, ukuran kesempurnaan iman seseorang antara lain ditunjukkan melalui...',
    options: [
      { id: 'A', text: 'Kemewahan rumah yang dibangun di lingkungan sekitar' },
      { id: 'B', text: 'Sikap ramah, berbuat baik, dan menjaga ketenteraman tetangga di sekitar rumah' },
      { id: 'C', text: 'Banyaknya barang berharga yang dipamerkan di halaman' },
      { id: 'D', text: 'Menutup pagar rumah rapat-rapat agar tidak pernah menyapa warga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Islam sangat memuliakan hak tetangga. Berbuat baik, bersikap ramah, tidak mengganggu, dan membantu tetangga merupakan tanda keimanan yang baik.',
  },
  {
    id: 22,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Makna Tasamuh terhadap Non-Muslim (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan definisi sikap menghormati perbedaan keyakinan di masyarakat, peserta didik dapat menyebutkan istilah akhlak tersebut dengan tepat (LOTS).',
    text: 'Sikap tenggang rasa, saling menghormati, dan memberi kelapangan kepada orang lain yang berbeda agama atau pandangan untuk menjalankan keyakinannya tanpa saling mengganggu dalam Islam dikenal dengan istilah...',
    options: [
      { id: 'A', text: 'Takabur' },
      { id: 'B', text: 'Tasamuh' },
      { id: 'C', text: 'Hasad' },
      { id: 'D', text: 'Namimah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tasamuh berarti sikap toleran, lapang dada, dan saling menghargai perbedaan agama, suku, maupun pendapat demi terciptanya kedamaian bersama.',
  },
  {
    id: 23,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Cakupan Tetangga yang Berhak Dibaiki (Pemahaman)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan penjelasan tentang keragaman tetangga di lingkungan tempat tinggal, peserta didik dapat memahami siapa saja yang berhak menerima akhlak baik bertetangga (LOTS).',
    text: 'Di lingkungan tempat tinggal kita, bisa jadi ada tetangga yang masih kerabat, tetangga muslim bukan kerabat, dan tetangga yang beragama lain. Menurut ajaran Islam, tetangga yang berhak mendapatkan perlakuan baik, senyum ramah, dan rasa aman dari gangguan kita adalah...',
    options: [
      { id: 'A', text: 'Hanya tetangga yang memiliki hubungan darah saja' },
      { id: 'B', text: 'Hanya tetangga yang berstatus ekonomi kaya' },
      { id: 'C', text: 'Seluruh tetangga di sekitar rumah kita tanpa membeda-bedakan suku maupun agamanya' },
      { id: 'D', text: 'Hanya tetangga yang pernah memberi hadiah kepada kita' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dalam Islam, hak bertetangga berlaku bagi semua tetangga di sekitar kita—baik kerabat, bukan kerabat, muslim maupun non-muslim—untuk mendapat perlakuan santun dan rasa aman.',
  },
  {
    id: 24,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Berbagi dengan Tetangga Non-Muslim (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/ilustrasi_akhlak_tetangga_1795673661942.jpg',
    imageCaption:
      'Ilustrasi keluarga muslim mengantarkan bingkisan makanan kepada tetangga non-muslim dengan penuh keramahan.',
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan gambar keluarga muslim berbagi makanan kepada tetangga berbeda agama, peserta didik dapat menentukan nilai akhlak dan adab yang diterapkan dengan benar (MOTS).',
    text: 'Perhatikan gambar ilustrasi berikut! Keluarga Pak Ahmad memasak hidangan spesial saat syukuran keluarga lalu mengantarkan sebagian makanan halal tersebut kepada keluarga Pak Ketut yang beragama lain di sebelah rumahnya. Nilai akhlak mulia yang tercermin pada gambar tersebut adalah...',
    options: [
      { id: 'A', text: 'Berbuat baik, berbagi rezeki, dan mempererat persaudaraan kemanusiaan tanpa memandang perbedaan agama' },
      { id: 'B', text: 'Memamerkan kekayaan makanan agar tetangga merasa iri' },
      { id: 'C', text: 'Memaksa tetangga untuk pindah agama melalui pemberian makanan' },
      { id: 'D', text: 'Mengabaikan etika bertamu karena sudah merasa sangat dekat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Rasulullah saw. menganjurkan apabila memasak makanan berkuah agar memperbanyak kuahnya lalu berbagi kepada tetangga. Berbagi makanan yang baik kepada tetangga non-muslim merupakan akhlak mulia yang menjaga kerukunan.',
  },
  {
    id: 25,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Menolong Tetangga Non-Muslim yang Sakit atau Kena Musibah (Cerita)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan cerita tetangga non-muslim yang sedang sakit dan kesulitan, peserta didik dapat menentukan wujud akhlak islami yang tepat (MOTS).',
    text: 'Ibu Maria, tetangga sebelah rumah yang beragama Kristen, sedang sakit demam berdarah sementara anaknya masih kecil-kecil. Sebagai tetangga muslim yang meneladani akhlak Rasulullah saw. (yang pernah menjenguk anak Yahudi saat sakit), tindakan terbaik yang dilakukan keluarga kita adalah...',
    options: [
      { id: 'A', text: 'Membiarkannya saja karena menganggap tidak ada kewajiban menolong non-muslim' },
      { id: 'B', text: 'Menjenguk dengan sopan, membawakan kebutuhan yang bermanfaat, dan membantu menjaga ketenangan sekitar agar ia cepat sembuh' },
      { id: 'C', text: 'Membicarakan penyakitnya kepada warga lain tanpa memberi bantuan' },
      { id: 'D', text: 'Menyalakan musik keras-keras di teras rumah pada siang hari' },
    ],
    correctAnswer: 'B',
    explanation:
      'Rasulullah saw. pernah menjenguk tetangga dan anak Yahudi yang sakit sebagai bentuk kasih sayang Islam (rahmatan lil \'alamin). Menolong tetangga yang sakit tanpa memandang agama adalah akhlak terpuji.',
  },
  {
    id: 26,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Menjaga Ketenteraman Lingkungan Bertetangga (Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan situasi bermain di lingkungan rumah saat tetangga sedang beristirahat atau beribadah, peserta didik dapat menerapkan adab bertetangga yang benar (MOTS).',
    text: 'Pada hari Minggu pagi, tetangga di depan rumah sedang melaksanakan doa ibadah keluarga dengan khidmat, sementara anak-anak di gang hendak bermain petasan dan berteriak-teriak. Sikap yang mencerminkan akhlak terpuji terhadap tetangga adalah...',
    options: [
      { id: 'A', text: 'Tetap bermain petasan di depan pagar mereka karena jalan umum milik bersama' },
      { id: 'B', text: 'Menjaga ketenangan, mengajak teman bermain di lapangan yang jauh dari rumah warga, dan menghormati waktu ibadah tetangga' },
      { id: 'C', text: 'Mengintip kegiatan ibadah tetangga dari balik jendela rumah mereka' },
      { id: 'D', text: 'Mengajak lebih banyak anak agar suara teriakan lebih ramai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Salah satu hak tetangga paling utama adalah merasa aman dari gangguan suara bising, bau tidak sedap, maupun sikap tidak sopan, terlebih saat mereka sedang beribadah atau beristirahat.',
  },
  {
    id: 27,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Memilih Wujud Kerja Sama Sosial dengan Non-Muslim (Pemahaman)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan beberapa contoh aktivitas warga, peserta didik dapat menentukan bentuk kerja sama dengan tetangga non-muslim yang dianjurkan Islam (MOTS).',
    text: 'Dalam kehidupan bermasyarakat yang majemuk, umat Islam diperintahkan berbuat adil dan bekerja sama dalam kebaikan bersama tetangga non-muslim. Contoh kegiatan yang paling tepat untuk diikuti bersama adalah...',
    options: [
      { id: 'A', text: 'Gotong royong membersihkan selokan lingkungan, posyandu, dan membantu korban bencana alam' },
      { id: 'B', text: 'Menyebarkan berita bohong tentang kebiasaan warga yang berbeda suku' },
      { id: 'C', text: 'Melakukan ritual peribadatan agama lain di tempat ibadah mereka' },
      { id: 'D', text: 'Mengabaikan undangan rapat kerja bakti RT karena ketuanya berbeda agama' },
    ],
    correctAnswer: 'A',
    explanation:
      'QS. Al-Mumtahanah ayat 8 menjelaskan bahwa Allah tidak melarang berbuat baik dan berlaku adil kepada non-muslim yang hidup damai, seperti dalam gotong royong sosial dan kemanusiaan.',
  },
  {
    id: 28,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Pemecahan Masalah Jadwal Kerja Bakti Lintas Agama (Pemecahan Masalah)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan permasalahan penentuan jadwal kerja bakti kampung yang berbenturan dengan waktu ibadah warga, peserta didik dapat merumuskan solusi musyawarah yang adil (HOTS).',
    text: 'Di sebuah perumahan yang dihuni warga muslim dan non-muslim, Pak RT berencana mengadakan kerja bakti membersihkan saluran air pada hari Minggu pukul 07.30 pagi. Namun, beberapa tetangga non-muslim beribadah di gereja pada jam tersebut, sedangkan warga muslim yang bekerja libur pada hari Minggu. Solusi pemecahan masalah paling bijaksana dan toleran adalah...',
    options: [
      { id: 'A', text: 'Tetap memaksa kerja bakti pukul 07.30 dan menjatuhkan denda kepada warga non-muslim yang sedang beribadah' },
      { id: 'B', text: 'Mengadakan musyawarah warga untuk membagi tugas atau menggeser jadwal kerja bakti pada waktu yang disepakati bersama—misalnya sore hari atau bergiliran—agar semua bisa beribadah sekaligus ikut menjaga kebersihan' },
      { id: 'C', text: 'Membatalkan kerja bakti selamanya agar tidak perlu berdiskusi dengan tetangga' },
      { id: 'D', text: 'Meminta warga non-muslim membersihkan kampung sendirian pada hari Jumat saat muslim Salat Jumat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Musyawarah dan penyesuaian jadwal atau pembagian tugas yang menghormati waktu ibadah setiap pemeluk agama menunjukkan akhlak tasamuh dan keadilan sosial.',
  },
  {
    id: 29,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Analisis Dampak Sikap Diskriminatif terhadap Tetangga (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan fenomena warga yang mengucilkan tetangga berbeda agama, peserta didik dapat menganalisis dampak sosial serta ketidaksesuaiannya dengan misi Islam rahmatan lil ‘alamin (HOTS).',
    text: 'Sebuah keluarga muslim di kompleks perumahan menolak menyapa dan melarang anaknya bermain dengan anak tetangga sebelah semata-mata karena berbeda agama, padahal keluarga tetangga itu sangat ramah dan sopan. Analisis yang paling tepat terhadap perilaku keluarga tersebut adalah...',
    options: [
      { id: 'A', text: 'Tindakan itu benar karena menjaga kesucian akidah berarti harus memutus seluruh hubungan bertetangga' },
      { id: 'B', text: 'Perilaku tersebut keliru karena memutus silaturahmi kemanusiaan, menumbuhkan prasangka, dan bertentangan dengan akhlak Islam sebagai rahmat bagi seluruh alam' },
      { id: 'C', text: 'Sikap tersebut wajib ditiru apabila rumah tetangga tidak terlalu dekat' },
      { id: 'D', text: 'Anak-anak memang dilarang mengenal teman yang berbeda latar belakang budaya' },
    ],
    correctAnswer: 'B',
    explanation:
      'Islam hadir sebagai rahmatan lil \'alamin (rahmat bagi seluruh alam). Menolak bertetangga secara ramah terhadap non-muslim yang damai bertentangan dengan teladan Rasulullah saw. dan merusak persatuan masyarakat.',
  },
  {
    id: 30,
    type: 'pg',
    elemen: 'Akhlak',
    topic: 'Evaluasi Sikap Adil dalam Kelompok Belajar (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan akhlak terhadap tetangga dan non muslim.',
    indikatorSoal:
      'Disajikan kasus siswa yang menolak satu kelompok dengan teman non-muslim dalam proyek sekolah, peserta didik dapat mengevaluasi sikap tersebut secara komprehensif (HOTS).',
    text: 'Saat pembagian kelompok proyek IPA di kelas VI, Bima meminta guru memindahkan Yohanes (yang beragama Katolik) ke kelompok lain dengan alasan tidak mau bekerja sama dengan yang berbeda agama. Evaluasi paling tepat atas sikap Bima menurut ajaran akhlak Islam adalah...',
    options: [
      { id: 'A', text: 'Sikap Bima wajar karena tugas IPA berhubungan langsung dengan ritual ibadah' },
      { id: 'B', text: 'Sikap Bima tidak mencerminkan akhlak mulia; dalam urusan ilmu pengetahuan dan kerja sosial di sekolah, Islam mengajarkan keadilan, kebersamaan, dan tidak membeda-bedakan teman' },
      { id: 'C', text: 'Guru sebaiknya menyetujui permintaan Bima agar teman lain juga memilih kelompok berdasarkan agama saja' },
      { id: 'D', text: 'Yohanes harus mengalah dan mengerjakan proyek IPA sendirian tanpa kelompok' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam bidang pendidikan, muamalah, dan kerja sosial, Islam menjunjung tinggi kesetaraan, keadilan, dan kolaborasi kebaikan tanpa diskriminasi agama atau suku.',
  },

  // =========================================================================
  // LINGKUP 4: FIKIH — Zakat, Infak, dan Sedekah (31–40)
  // =========================================================================
  {
    id: 31,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Pengertian dan Hukum Zakat (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan uraian tentang rukun Islam ketiga, peserta didik dapat mengidentifikasi pengertian dan hukum menunaikan zakat dengan tepat (LOTS).',
    text: 'Mengeluarkan sebagian harta tertentu yang telah memenuhi syarat tertentu kepada orang-orang yang berhak menerimanya merupakan rukun Islam yang ketiga, yaitu zakat. Hukum menunaikan zakat bagi setiap muslim yang telah memenuhi syarat adalah...',
    options: [
      { id: 'A', text: 'Sunah muakkad apabila sedang memiliki waktu luang' },
      { id: 'B', text: 'Wajib (Fardu ‘Ain) bagi yang memenuhi syarat' },
      { id: 'C', text: 'Mubah atau boleh dikerjakan dan boleh ditinggalkan' },
      { id: 'D', text: 'Makruh jika diberikan sebelum akhir tahun' },
    ],
    correctAnswer: 'B',
    explanation:
      'Zakat merupakan rukun Islam ketiga yang hukumnya wajib bagi setiap muslim yang telah memenuhi syarat (jiwa yang menemui Ramadan dan Idulfitri untuk zakat fitrah, serta syarat nisab dan haul untuk zakat mal).',
  },
  {
    id: 32,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Ukuran/Takaran Wajib Zakat Fitrah (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan ketentuan pelaksanaan zakat fitrah di bulan Ramadan, peserta didik dapat menentukan takaran wajib zakat fitrah per jiwa dalam satuan kilogram dengan tepat (LOTS).',
    text: 'Zakat fitrah bertujuan menyucikan jiwa seorang muslim di bulan Ramadan dan membantu fakir miskin agar ikut berbahagia pada hari raya Idulfitri. Besar takaran zakat fitrah berupa makanan pokok (beras) yang wajib dikeluarkan untuk setiap 1 jiwa adalah...',
    options: [
      { id: 'A', text: '1 kg beras' },
      { id: 'B', text: '2,5 kg (atau 3,5 liter) beras' },
      { id: 'C', text: '5 kg beras' },
      { id: 'D', text: '10 kg beras' },
    ],
    correctAnswer: 'B',
    explanation:
      'Takaran zakat fitrah per jiwa adalah 1 sha’ makanan pokok yang lazim dikonsumsi di daerah setempat, di Indonesia setara dengan 2,5 kg atau 3,5 liter beras.',
  },
  {
    id: 33,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Perbedaan Zakat, Infak, dan Sedekah (Pemahaman)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan pernyataan tentang pengeluaran harta dalam Islam, peserta didik dapat membedakan zakat dengan infak dan sedekah secara sederhana (LOTS).',
    text: 'Setiap Jumat pagi siswa kelas VI mengisi kotak amal sekolah secara sukarela sesuai keikhlasan masing-masing tanpa batasan jumlah tertentu. Perbedaan utama antara infak/sedekah tersebut dengan zakat adalah...',
    options: [
      { id: 'A', text: 'Zakat hukumnya wajib dengan kadar dan penerima (8 asnaf) yang ditentukan syariat, sedangkan infak dan sedekah hukumnya sunah/sukarela tanpa batas nominal' },
      { id: 'B', text: 'Zakat hanya boleh berupa uang kertas, sedangkan sedekah wajib berupa emas' },
      { id: 'C', text: 'Infak hanya boleh diberikan kepada orang kaya, sedangkan zakat untuk bangunan masjid' },
      { id: 'D', text: 'Sedekah hukumnya wajib dilakukan setiap jam, sedangkan zakat tidak pernah diwajibkan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Zakat bersifat wajib dengan aturan nisab, kadar, waktu, dan mustahik (8 golongan) yang baku; sedangkan infak (harta) dan sedekah (harta maupun non-harta) bersifat sunah dengan jumlah bebas dan sasaran luas.',
  },
  {
    id: 34,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Penyaluran dan Waktu Utama Zakat Fitrah (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/fikih_zakat_ibadah_1795672243597.jpg',
    imageCaption:
      'Ilustrasi panitia amil zakat fitrah di Masjid Jami’ menimbang dan membagikan beras zakat kepada warga yang berhak.',
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan gambar kegiatan amil zakat di masjid menjelang Idulfitri, peserta didik dapat menentukan waktu wajib/afdal dan tujuan penyaluran zakat fitrah dengan benar (MOTS).',
    text: 'Perhatikan gambar ilustrasi panitia amil zakat di Masjid Jami’ berikut! Mereka menimbang dan menyalurkan beras zakat fitrah agar diterima mustahik sebelum pelaksanaan Salat Idulfitri. Waktu yang paling utama (afdal) untuk menunaikan zakat fitrah agar sah sebagai zakat adalah...',
    options: [
      { id: 'A', text: 'Setelah selesai seluruh rangkaian Salat Idulfitri hingga seminggu sesudahnya' },
      { id: 'B', text: 'Sejak terbit fajar pada hari raya Idulfitri sebelum dimulainya Salat Idulfitri (dan boleh dibayar sejak awal Ramadan)' },
      { id: 'C', text: 'Pada bulan Syawal setelah libur sekolah selesai' },
      { id: 'D', text: 'Hanya boleh dibayarkan pada hari pertama bulan Muharram' },
    ],
    correctAnswer: 'B',
    explanation:
      'Waktu paling utama (afdal) membayar zakat fitrah adalah sesudah Salat Subuh pada hari Idulfitri sebelum Salat Id dilaksanakan, dan sudah dibolehkan sejak awal bulan Ramadan melalui amil zakat.',
  },
  {
    id: 35,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Penerapan Infak dan Sedekah di Lingkungan Sekolah (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/ilustrasi_infak_sedekah_1795673663007.jpg',
    imageCaption:
      'Ilustrasi siswa memasukkan infak ke kotak amal masjid serta penyerahan paket perlengkapan sekolah bagi anak yatim.',
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan gambar kegiatan siswa berinfak di kotak amal dan berbagi santunan anak yatim, peserta didik dapat menerapkan ketentuan infak dan sedekah dengan tepat (MOTS).',
    text: 'Perhatikan gambar ilustrasi siswa yang memasukkan sebagian uang jajannya ke kotak infak masjid dan ikut menyalurkan tas sekolah kepada anak yatim berikut! Agar amal infak dan sedekah tersebut bernilai pahala sempurna di sisi Allah Swt., syarat utama sikap batin yang harus dijaga siswa adalah...',
    options: [
      { id: 'A', text: 'Memotret uangnya lalu memamerkan jumlah sumbangan agar dipuji seluruh kelas' },
      { id: 'B', text: 'Mengharap balasan pujian dari kepala sekolah supaya diberi nilai tambah' },
      { id: 'C', text: 'Niat ikhlas semata-mata mengharap rida Allah Swt. dan tidak menyebut-nyebut pemberian untuk menyakiti penerima' },
      { id: 'D', text: 'Menggunakan uang teman secara diam-diam agar jumlah infak terlihat besar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dalam QS. Al-Baqarah ayat 264, Allah melarang membatalkan pahala sedekah dengan mengungkit-ungkit (mann) dan menyakiti perasaan penerima (adza), serta riya’.',
  },
  {
    id: 36,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Perhitungan Zakat Fitrah Keluarga (Cerita/Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan cerita keluarga muslim yang terdiri atas beberapa anggota keluarga, peserta didik dapat menghitung jumlah beras zakat fitrah yang wajib dikeluarkan (MOTS).',
    text: 'Keluarga Pak Ridwan terdiri atas dirinya sendiri, istrinya, dua orang anak yang sudah bersekolah, dan seorang bayi yang baru lahir pada pertengahan bulan Ramadan. Menjelang Idulfitri, Pak Ridwan hendak menunaikan zakat fitrah keluarganya berupa beras (2,5 kg per jiwa). Total beras zakat fitrah yang wajib dikeluarkan Pak Ridwan adalah...',
    options: [
      { id: 'A', text: '7,5 kg beras' },
      { id: 'B', text: '10 kg beras' },
      { id: 'C', text: '12,5 kg beras' },
      { id: 'D', text: '15 kg beras' },
    ],
    correctAnswer: 'C',
    explanation:
      'Seluruh anggota keluarga muslim yang hidup di bulan Ramadan dan menemui malam Idulfitri wajib dizakati fitrah (ayah + ibu + 2 anak + 1 bayi = 5 jiwa). 5 jiwa × 2,5 kg = 12,5 kg beras.',
  },
  {
    id: 37,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Golongan Penerima Zakat / Mustahik (Pemahaman)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan daftar kelompok masyarakat, peserta didik dapat mengidentifikasi golongan mustahik zakat sesuai QS. At-Taubah ayat 60 (MOTS).',
    text: 'Dalam QS. At-Taubah ayat 60, Allah Swt. menetapkan 8 golongan orang yang berhak menerima zakat (mustahik). Pasangan istilah mustahik berikut yang sesuai dengan artinya adalah...',
    options: [
      { id: 'A', text: 'Amil = panitia pengelola zakat; Ibnu Sabil = musafir yang kehabisan bekal dalam perjalanan kebaikan' },
      { id: 'B', text: 'Muzakki = penerima zakat; Gharim = orang yang sangat kaya raya' },
      { id: 'C', text: 'Fakir = pengelola masjid; Mualaf = orang yang sudah lama wafat' },
      { id: 'D', text: 'Fisabilillah = pedagang yang mencari untung besar; Riqab = pemilik modal' },
    ],
    correctAnswer: 'A',
    explanation:
      '8 golongan mustahik zakat meliputi fakir, miskin, amil (pengelola zakat), mualaf (baru masuk Islam), riqab (hamba sahaya), gharim (terlilit utang untuk kebutuhan halal), fisabilillah (pejuang di jalan Allah), dan ibnu sabil (musafir kehabisan bekal).',
  },
  {
    id: 38,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Pemecahan Masalah Sedekah Tanpa Uang bagi Pelajar (Pemecahan Masalah)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan situasi seorang siswa yang hari itu tidak membawa uang saku berlebih namun ingin tetap bersedekah, peserta didik dapat memilih solusi fikih sedekah non-materi (HOTS).',
    text: 'Hari itu Naufal hanya dibekali uang pas untuk ongkos pulang sekolah sehingga tidak bisa memasukkan uang ke kotak infak kelas. Ia merasa sedih karena ingin sekali membiasakan sedekah setiap hari. Berdasarkan pemahaman hadis Nabi tentang keluasan makna sedekah, langkah nyata yang dapat dilakukan Naufal agar tetap bernilai sedekah adalah...',
    options: [
      { id: 'A', text: 'Mengambil uang kas kelas untuk dimasukkan ke kotak infak agar tetap tercatat' },
      { id: 'B', text: 'Menebar senyum ramah, menyingkirkan duri atau pecahan kaca dari jalan sekolah, membantu teman membawa buku, dan bertutur kata santun' },
      { id: 'C', text: 'Menyerah dan beranggapan bahwa anak yang tidak punya uang tidak mungkin bisa beramal' },
      { id: 'D', text: 'Meminta uang teman secara paksa untuk disumbangkan ke masjid' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berbeda dengan zakat dan infak yang berbentuk harta, sedekah mencakup segala kebaikan: senyum tulus, menyingkirkan gangguan di jalan, menolong dengan tenaga, dan kalimat yang baik.',
  },
  {
    id: 39,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Analisis Klasifikasi Penyaluran Harta (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan studi kasus pemberian dana pembangunan jembatan desa dan santunan warga, peserta didik dapat menganalisis apakah dana tersebut tepat diambilkan dari zakat atau infak/sedekah (HOTS).',
    text: 'Pengurus RW ingin memperbaiki jalan gang desa yang rusak dan membangun pos ronda menggunakan dana yang terkumpul dari zakat fitrah warga. Setelah bermusyawarah dengan guru agama dan amil masjid, rencana itu direvisi: zakat fitrah disalurkan khusus kepada fakir miskin, sedangkan perbaikan jalan diambilkan dari kotak infak pembangunan warga. Analisis fikih yang mendasari keputusan tepat tersebut adalah...',
    options: [
      { id: 'A', text: 'Zakat memiliki ketentuan sasaran wajib 8 golongan (mustahik) khususnya fakir miskin agar kebutuhan pokoknya terpenuhi, sedangkan infak/sedekah bersifat fleksibel untuk fasilitas umum' },
      { id: 'B', text: 'Uang atau beras zakat dilarang disentuh oleh pengurus RW pada hari Jumat' },
      { id: 'C', text: 'Perbaikan jalan umum tidak boleh menggunakan sumbangan warga sama sekali' },
      { id: 'D', text: 'Infak hanya boleh disimpan di lemari masjid dan tidak boleh digunakan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Secara fikih, penyaluran zakat dibatasi secara ketat pada 8 asnaf (QS. At-Taubah: 60), sedangkan fasilitas infrastruktur umum seperti jalan atau pos ronda lebih tepat didanai dari infak/sedekah umum atau wakaf.',
  },
  {
    id: 40,
    type: 'pg',
    elemen: 'Fikih',
    topic: 'Evaluasi Dampak Sosial-Ekonomi Zakat, Infak, dan Sedekah (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran: 'Menjelaskan dan menerapkan zakat infak dan sedekah.',
    indikatorSoal:
      'Disajikan perbandingan penyaluran bantuan konsumtif dan pemberdayaan zakat/infak produktif, peserta didik dapat mengevaluasi hikmah jangka panjang pengelolaan zakat yang baik (HOTS).',
    text: 'Di sebuah desa, lembaga amil zakat tidak hanya membagikan beras saat Ramadan, tetapi juga menyalurkan sebagian dana infak dan zakat mal sebagai modal usaha gerobak dagang dan pelatihan menjahit bagi keluarga prasejahtera. Evaluasi hikmah jangka panjang paling mendalam dari pengelolaan tersebut adalah...',
    options: [
      { id: 'A', text: 'Membuat keluarga penerima menjadi selalu bergantung pada bantuan setiap bulan' },
      { id: 'B', text: 'Mengurangi kesenjangan sosial secara berkelanjutan dan membantu mustahik (penerima) tumbuh mandiri hingga kelak mampu menjadi muzakki (pemberi zakat)' },
      { id: 'C', text: 'Menghilangkan kewajiban orang kaya untuk mengeluarkan zakat di tahun berikutnya' },
      { id: 'D', text: 'Membuat masyarakat enggan bekerja keras karena sudah ada modal gratis' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pengelolaan zakat, infak, dan sedekah yang amanah dan produktif bertujuan mengentaskan kemiskinan secara nyata sehingga penerima bantuan dapat mandiri dan bahkan kelak ikut berbagi.',
  },

  // =========================================================================
  // LINGKUP 5: SKI — Kisah keteladanan Abu Bakar Ash-Shiddiq & Ali bin Abi Thalib (41–50)
  // =========================================================================
  {
    id: 41,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Gelar Ash-Shiddiq pada Abu Bakar r.a. (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan peristiwa setelah Isra Mikraj Nabi Muhammad saw., peserta didik dapat mengidentifikasi alasan Abu Bakar r.a. mendapat gelar Ash-Shiddiq dengan tepat (LOTS).',
    text: 'Ketika Nabi Muhammad saw. menceritakan peristiwa Isra Mikraj, banyak penduduk Quraisy menertawakan dan mendustakan beliau. Namun, Abu Bakar r.a. langsung membenarkan peristiwa tersebut tanpa sedikit pun keraguan. Karena keteguhan iman itulah beliau mendapat gelar "Ash-Shiddiq" yang artinya...',
    options: [
      { id: 'A', text: 'Yang sangat cepat membenarkan dan terpercaya kejujurannya' },
      { id: 'B', text: 'Singa padang pasir yang pemberani' },
      { id: 'C', text: 'Pemilik dua cahaya yang bersinar' },
      { id: 'D', text: 'Pembeda antara yang hak dan yang batil' },
    ],
    correctAnswer: 'A',
    explanation:
      'Abu Bakar r.a. dijuluki Ash-Shiddiq (yang selalu membenarkan/jujur) karena kepercayaannya yang mutlak terhadap kebenaran berita Isra Mikraj yang disampaikan Rasulullah saw.',
  },
  {
    id: 42,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Keutamaan dan Gelar Ali bin Abi Thalib r.a. (Pengetahuan)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan biografi singkat Ali bin Abi Thalib r.a., peserta didik dapat mengidentifikasi kedudukannya sebagai golongan pertama masuk Islam dan julukan keilmuannya (LOTS).',
    text: 'Ali bin Abi Thalib r.a. adalah sepupu sekaligus menantu Nabi Muhammad saw. yang sejak kecil diasuh langsung di rumah Nabi. Beliau tercatat dalam sejarah sebagai orang pertama dari golongan anak-anak yang memeluk Islam, serta dikenal sangat cerdas sehingga dijuluki...',
    options: [
      { id: 'A', text: 'Al-Faruq' },
      { id: 'B', text: 'Babul Ilmi (Gerbang Ilmu Pengetahuan)' },
      { id: 'C', text: 'Dzun Nurain' },
      { id: 'D', text: 'Saifullah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ali bin Abi Thalib r.a. termasuk Assabiqunal Awwalun dari kalangan anak-anak/remaja dan dijuluki Babul Ilmi (Pintu/Gerbang Ilmu Pengetahuan) karena kedalaman ilmu dan kebijaksanaannya.',
  },
  {
    id: 43,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Kedermawanan Abu Bakar Membebaskan Budak (Pemahaman)',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan kisah penyiksaan Bilal bin Rabah di Makkah, peserta didik dapat menjelaskan peran mulia Abu Bakar Ash-Shiddiq dalam peristiwa tersebut (LOTS).',
    text: 'Pada masa awal dakwah di Makkah, seorang budak bernama Bilal bin Rabah disiksa majikannya di bawah terik matahari padang pasir agar meninggalkan Islam, namun ia tetap teguh mengucapkan "Ahad, Ahad!". Melihat hal itu, keteladanan mulia yang ditunjukkan Abu Bakar Ash-Shiddiq adalah...',
    options: [
      { id: 'A', text: 'Membeli Bilal dengan harga tinggi lalu memerdekakannya semata-mata karena Allah Swt.' },
      { id: 'B', text: 'Membiarkan Bilal bertahan sendirian agar lebih kuat' },
      { id: 'C', text: 'Menyuruh Bilal meninggalkan Kota Makkah tanpa izin' },
      { id: 'D', text: 'Membeli Bilal untuk dijadikan pekerja di tokonya' },
    ],
    correctAnswer: 'A',
    explanation:
      'Abu Bakar Ash-Shiddiq r.a. mengorbankan banyak hartanya untuk membeli dan memerdekakan budak-budak muslim yang tertindas seperti Bilal bin Rabah, Amir bin Fuhairah, dan Ummu Ubais.',
  },
  {
    id: 44,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Kesetiaan di Gua Tsur & Keilmuan Ali bin Abi Thalib (Ilustrasi)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    imageUrl: '/src/assets/images/ilustrasi_ski_khalifah_1795673662262.jpg',
    imageCaption:
      'Ilustrasi Gua Tsur tempat bersembunyi saat Hijrah dan lembaran naskah ilmu di serambi Madinah.',
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan gambar ilustrasi Gua Tsur dan lembaran naskah ilmu di Madinah, peserta didik dapat mengaitkan simbol visual tersebut dengan keteladanan Abu Bakar Ash-Shiddiq dan Ali bin Abi Thalib (MOTS).',
    text: 'Perhatikan gambar ilustrasi sejarah berikut! Sisi kiri menggambarkan gua batu tempat Rasulullah saw. dan sahabat setianya berlindung dari kejaran kaum Quraisy saat Hijrah, sedangkan sisi kanan menggambarkan lembaran ilmu di Madinah. Nilai keteladanan yang paling tepat dipelajari dari kedua khalifah melalui ilustrasi tersebut adalah...',
    options: [
      { id: 'A', text: 'Kesetiaan, pengorbanan, dan tawakal Abu Bakar di Gua Tsur serta semangat menuntut ilmu dan menulis wahyu seperti Ali bin Abi Thalib' },
      { id: 'B', text: 'Kegemaran berwisata ke gua gunung dan mengoleksi batu berharga' },
      { id: 'C', text: 'Menghindari pertemuan dengan masyarakat di kota yang ramai' },
      { id: 'D', text: 'Menyimpan catatan pelajaran hanya untuk diri sendiri agar tidak diketahui orang lain' },
    ],
    correctAnswer: 'A',
    explanation:
      'Gua Tsur mengingatkan keteguhan dan kesetiaan Abu Bakar Ash-Shiddiq menemani Rasulullah saw. ("La tahzan innallaha ma\'ana"), sedangkan lembaran naskah ilmu mencerminkan peran Ali bin Abi Thalib sebagai penulis wahyu dan Babul Ilmi.',
  },
  {
    id: 45,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Keberanian Ali bin Abi Thalib pada Malam Hijrah (Cerita)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan cerita pengepungan rumah Rasulullah saw. pada malam Hijrah, peserta didik dapat menentukan sikap keteladanan Ali bin Abi Thalib r.a. yang patut ditiru pelajar (MOTS).',
    text: 'Pada malam keberangkatan Hijrah ke Madinah, para pemuda Quraisy mengepung rumah Nabi Muhammad saw. dengan pedang terhunus. Ali bin Abi Thalib r.a. bersedia tidur di ranjang Nabi mengenakan selimut beliau, sekaligus bertugas mengembalikan seluruh barang titipan penduduk Makkah keesokan harinya. Keteladanan dari peristiwa tersebut yang dapat diterapkan siswa di sekolah adalah...',
    options: [
      { id: 'A', text: 'Berani membela kebenaran dan menjaga amanah barang titipan teman dengan penuh tanggung jawab' },
      { id: 'B', text: 'Sering tidur hingga siang hari agar tidak perlu membantu teman' },
      { id: 'C', text: 'Menggunakan barang titipan teman untuk keperluan pribadi sebelum dikembalikan' },
      { id: 'D', text: 'Menghindar dari tanggung jawab apabila tugas terasa berat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Peristiwa malam Hijrah menunjukkan dua akhlak agung Ali bin Abi Thalib r.a.: keberanian luar biasa membela Rasulullah saw. serta amanah tinggi dalam mengembalikan titipan.',
  },
  {
    id: 46,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Jasa Kodifikasi Al-Qur’an Masa Khalifah Abu Bakar (Cerita/Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan kisah gugurnya para penghafal Al-Qur’an dalam Perang Yamamah, peserta didik dapat menjelaskan kebijakan bersejarah Khalifah Abu Bakar Ash-Shiddiq (MOTS).',
    text: 'Pada masa kekhalifahan Abu Bakar Ash-Shiddiq r.a., puluhan sahabat penghafal Al-Qur’an gugur dalam Perang Yamamah. Umar bin Khattab r.a. mengusulkan agar ayat-ayat Al-Qur’an yang masih tersebar di pelepah kurma, kulit, dan tulang segera dikumpulkan dalam satu mushaf. Setelah mempertimbangkan kemaslahatan umat, Abu Bakar menugaskan Zaid bin Tsabit untuk menghimpunnya. Pelajaran penting dari kebijakan Abu Bakar tersebut bagi siswa adalah...',
    options: [
      { id: 'A', text: 'Bersikap terbuka menerima musyawarah yang baik serta menjaga dan merawat kemurnian Al-Qur’an dengan rajin membaca dan menghafalnya' },
      { id: 'B', text: 'Menolak setiap usulan teman jika berbeda dengan kebiasaan lama' },
      { id: 'C', text: 'Cukup menyimpan mushaf Al-Qur’an di lemari tinggi tanpa pernah membacanya' },
      { id: 'D', text: 'Menganggap pencatatan pelajaran di buku tidak bermanfaat sama sekali' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kebijakan pengumpulan Al-Qur’an menunjukkan kebijaksanaan Khalifah Abu Bakar dalam bermusyawarah demi menjaga kelestarian wahyu Allah bagi seluruh generasi umat Islam.',
  },
  {
    id: 47,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Kesederhanaan dan Amanah Harta Negara Ali bin Abi Thalib (Penerapan)',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    bobot: 1,
    tujuanPembelajaran: 'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan kisah Khalifah Ali bin Abi Thalib yang memadamkan lampu penerangan negara saat berbicara urusan keluarga, peserta didik dapat menerapkannya dalam perilaku antikorupsi di sekolah (MOTS).',
    text: 'Saat menjabat sebagai khalifah, Ali bin Abi Thalib r.a. suatu malam memadamkan lampu minyak milik negara (Baitul Mal) lalu menyalakan lampu miliknya sendiri ketika ada tamu yang hendak membicarakan urusan pribadi keluarga. Penerapan sikap jujur dan amanah seperti Ali bin Abi Thalib di lingkungan sekolah adalah...',
    options: [
      { id: 'A', text: 'Memisahkan kepentingan pribadi dari fasilitas sekolah dan tidak menggunakan uang kas kelas untuk jajan pribadi' },
      { id: 'B', text: 'Memakai spidol dan kertas kelas secara bebas untuk menggambar mainan di rumah' },
      { id: 'C', text: 'Meminta bayaran tambahan saat ditunjuk sebagai bendahara kelas' },
      { id: 'D', text: 'Menyembunyikan sisa uang iuran kegiatan kelas tanpa laporan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kisah lampu Baitul Mal mengajarkan integritas dan kejujuran tingkat tinggi: memisahkan aset/fasilitas umum dari kepentingan pribadi sekecil apa pun.',
  },
  {
    id: 48,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Analisis Ketegasan Abu Bakar Menghadapi Perang Riddah (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan kondisi kritis wafatnya Nabi saw. ketika muncul nabi palsu dan kelompok penolak zakat, peserta didik dapat menganalisis alasan ketegasan Khalifah Abu Bakar Ash-Shiddiq (HOTS).',
    text: 'Sepeninggal Rasulullah saw., muncul beberapa kelompok yang murtad, mengaku sebagai nabi palsu (seperti Musailamah al-Kazzab), serta menolak membayar zakat meski tetap salat. Khalifah Abu Bakar yang dikenal lembut hatinya mengambil keputusan tegas memerangi kelompok tersebut. Analisis alasan utama ketegasan Abu Bakar pada peristiwa tersebut adalah...',
    options: [
      { id: 'A', text: 'Untuk memperluas wilayah kekuasaan pribadi keluarganya' },
      { id: 'B', text: 'Karena zakat dan salat adalah satu kesatuan rukun Islam yang tak terpisahkan; membiarkan penolakan zakat dan nabi palsu akan merusak keutuhan ajaran Islam serta merugikan fakir miskin' },
      { id: 'C', text: 'Karena Abu Bakar ingin membalas dendam pribadi kepada kabilah luar Madinah' },
      { id: 'D', text: 'Supaya seluruh penduduk Arab menyerahkan seluruh harta bendanya kepada khalifah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Abu Bakar Ash-Shiddiq menegaskan bahwa siapa pun yang memisahkan kewajiban salat dan zakat berarti merusak sendi dasar syariat Islam dan menzalimi hak fakir miskin.',
  },
  {
    id: 49,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Pemecahan Masalah Integritas Bendahara Kelas (Pemecahan Masalah)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan dilema etika siswa yang memegang uang kas kelas saat temannya membujuk untuk memakainya dulu, peserta didik dapat menentukan solusi berlandaskan keteladanan khalifah (HOTS).',
    text: 'Tari dipercaya sebagai bendahara kelas VI yang memegang uang tabungan sosial untuk menjenguk teman sakit. Suatu siang, temannya membujuk Tari agar memakai uang kas itu lebih dulu untuk membeli minuman dingin dengan janji akan diganti minggu depan. Pemecahan masalah paling tepat yang mencerminkan keteladanan amanah Abu Bakar Ash-Shiddiq dan Ali bin Abi Thalib adalah...',
    options: [
      { id: 'A', text: 'Menolak bujukan tersebut dengan sopan dan tegas, menjaga uang kas tetap utuh sesuai catatan pembukuan, lalu menasihati teman agar hidup jujur dan sederhana' },
      { id: 'B', text: 'Meminjamkan uang kas tersebut diam-diam asalkan tidak diketahui wali kelas' },
      { id: 'C', text: 'Memakai setengah uang kas untuk membeli jajanan seluruh anggota kelas' },
      { id: 'D', text: 'Memarahi teman tersebut di depan umum sambil mengancam tidak akan berteman lagi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Menolak penyalahgunaan uang amanah secara santun dan tegas serta menjaga transparansi pencatatan adalah wujud nyata keteladanan kejujuran Abu Bakar dan Ali bin Abi Thalib.',
  },
  {
    id: 50,
    type: 'pg',
    elemen: 'Sejarah Kebudayaan Islam',
    topic: 'Sintesis Keteladanan Kepemimpinan Abu Bakar & Ali bin Abi Thalib (Analisis)',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    bobot: 1,
    tujuanPembelajaran:
      'Menceritakan dan menjelaskan kisah keteladanan Abu Bakar shiddiq dan Ali bin Abi Thalib.',
    indikatorSoal:
      'Disajikan perbandingan karakter kepemimpinan Abu Bakar Ash-Shiddiq dan Ali bin Abi Thalib, peserta didik dapat menyimpulkan nilai utama kepemimpinan Islam bagi pelajar masa kini (HOTS).',
    text: 'Abu Bakar Ash-Shiddiq dikenal berhati lembut namun sangat tegas membela prinsip kebenaran dan pengorbanan harta; sementara Ali bin Abi Thalib dikenal pemberani di medan tugas, cerdas sebagai gerbang ilmu, serta hidup sederhana dan adil. Kesimpulan nilai utama kepemimpinan yang dapat dipadukan oleh seorang pelajar kelas VI sebagai calon pemimpin masa depan adalah...',
    options: [
      { id: 'A', text: 'Pemimpin yang baik cukup bermodal keberanian fisik tanpa perlu ilmu pengetahuan dan kejujuran' },
      { id: 'B', text: 'Pemimpin sejati memadukan keteguhan iman, kejujuran amanah, kecerdasan ilmu, keberanian membela kebenaran, dan kepedulian sosial bagi sesama' },
      { id: 'C', text: 'Pemimpin harus bersikap keras kepada semua teman agar ditakuti di sekolah' },
      { id: 'D', text: 'Kepemimpinan hanya dibutuhkan oleh orang dewasa yang sudah menjadi pejabat negara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Keteladanan Abu Bakar Ash-Shiddiq dan Ali bin Abi Thalib r.a. mengajarkan kesatuan karakter pemimpin ideal: beriman teguh, jujur amanah, berilmu luas, berani membela kebenaran, rendah hati, dan peduli terhadap sesama.',
  },
];
