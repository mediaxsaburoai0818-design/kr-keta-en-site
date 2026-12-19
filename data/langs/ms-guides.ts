import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";

/**
 * 英語ページの横展開（ms 版・2026-12-19）。構成は de-guides.ts / cs-guides.ts / pt-guides.ts と同じ。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ブルネイ旅券（＋マレーシア旅券に1行）。一時免除の対象外（在ベルギー韓国大使館の22か国・地域一覧に無い）。
 *    搭乗前にK-ETAが必要（入国日に17歳以下・65歳以上、またはビザ所持者を除く）。「申請不要」に書き換えない。
 * ⚠️ ブルネイ旅券の滞在期間は F.stayByCountry.brunei（30日）。マレーシアの日数は F に無いので書かない。
 * ⚠️ ブルネイ・マレーシアは到着自動審査（e-gate）42か国・地域に含まれない。
 * ⚠️ 1345 はマレー語（インドネシア語/マレー語・9–18時）対応、1330 もマレー・インドネシア語対応。
 * ⚠️ 免除の期限は F.exemptionUntilExtended（2027-12-31）。最終確認は申請時のポップアップ。
 */

/** Ejaan setempat. ⚠️ Nilai mesti sepadan dengan FACTS (jangan masukkan angka lain). */
const EXEMPT_UNTIL = "31 Disember 2027"; // = F.exemptionUntilExtended
const DECISION = "72 jam"; // = F.decisionTypical
const USD_APPROX = "kira-kira US$7–8"; // = F.feeUsdApprox
const STAY_RANGE = "30 hingga 90 hari"; // = F.stayRange
const STAY_BRUNEI = "30 hari"; // = F.stayByCountry.brunei
const QUARANTINE_MAX_FINE = "5 juta won (KRW)"; // = F.quarantineMaxFine
const QUARANTINE_LAW = `Akta Pencegahan Penyakit Berjangkit Haiwan (${F.quarantineLaw})`;

/** Disemak di laman rasmi pada 15 November 2026 (= NEW_CHECKED halaman bahasa Inggeris) */
const CHECKED = "15 November 2026";
/** Halaman yang menyebut tarikh pengecualian yang dilanjutkan (disemak 19 Disember 2026) */
const CHECKED_EXEMPTION = "19 Disember 2026";
const ADDED = "2026-12-19";

/** Ayat standard untuk pembaca berpasport Brunei (pengecualian tidak terpakai). */
const BN_REQUIRED = `Dengan pasport Brunei, K-ETA wajib diperoleh sebelum menaiki pesawat. Pengecualian hanya diberikan kepada pelawat yang berumur ${F.ketaChildMaxAge} tahun ke bawah atau ${F.ketaSeniorMinAge} tahun ke atas pada tarikh masuk, dan kepada pelawat yang memegang visa.`;
/** Satu baris untuk pembaca berpasport Malaysia (tiada angka tempoh tinggal dalam FACTS). */
const MY_LINE = "Malaysia juga tidak tersenarai dalam senarai pengecualian: pemegang pasport Malaysia juga memerlukan K-ETA atas syarat yang sama.";

const SRC_PORTAL = { label: "K-ETA official portal", url: "https://www.k-eta.go.kr/portal/apply/index.do" };
const SRC_FAQ = { label: "K-ETA — Frequently asked questions", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=faq2" };
const SRC_FEE = { label: "K-ETA — Fee information", url: "https://www.k-eta.go.kr/portal/guide/viewetafeeinformation.do" };
const SRC_GUIDE = { label: "K-ETA — Application guide", url: "https://www.k-eta.go.kr/portal/guide/viewetaapplication.do" };
const SRC_RESTRICTION = { label: "K-ETA notice — Restriction on the number of applications", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=38748" };
const SRC_GMAIL = { label: "K-ETA notice — Delay in Gmail email reception", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=307497" };
const SRC_QIA = { label: "Animal and Plant Quarantine Agency — Rules for overseas travellers", url: "https://www.qia.go.kr/english/html/Animal_livestock/02AnimalLivestock_003-5.jsp" };
const SRC_EXTENSION = { label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)", url: F.exemptionExtensionNoticeUrl };
const SRC_EXEMPT_LIST = { label: "Embassy of the Republic of Korea in Belgium — Temporary K-ETA exemption (22 countries/regions)", url: F.exemptionListUrl };
const SRC_STAY = { label: "K-ETA — Eligible countries and permitted length of stay", url: F.stayByCountryUrl };

export const msGuides: Article[] = [
  /* ── what-is-keta ── */
  {
    slug: "apa-itu-keta",
    enSlug: "what-is-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Apakah K-ETA? Kebenaran perjalanan ke Korea secara ringkas",
    description:
      "K-ETA ialah kebenaran perjalanan elektronik Korea Selatan bagi pelawat tanpa visa: apakah ia, kepada siapa ia terpakai dan mengapa ia wajib bagi pemegang pasport Brunei.",
    related: ["ketibaan-di-korea", "perlukah-keta", "tempoh-tinggal-korea"],
    blocks: [
      {
        p: `K-ETA (Korea Electronic Travel Authorization) ialah kebenaran dalam talian yang perlu diperoleh oleh pelawat yang dikecualikan daripada visa sebelum berlepas ke Korea Selatan. Yurannya ${F.fee} (${USD_APPROX}) dan sah selama ${F.validYears} tahun.`,
      },
      { h2: "Dengan pasport Brunei, K-ETA diperlukan" },
      {
        p: `Di sinilah banyak panduan mengelirukan. Korea Selatan telah menangguhkan buat sementara keperluan K-ETA bagi sekumpulan negara dan wilayah sehingga ${EXEMPT_UNTIL}, tetapi Brunei tidak termasuk dalam kumpulan tersebut. ${BN_REQUIRED}`,
      },
      {
        note: `Senarai 22 negara dan wilayah yang menikmati pengecualian sementara telah diterbitkan oleh Kedutaan Republik Korea di Belgium, dan Brunei tidak tersenarai di dalamnya. ${MY_LINE} Notis rasmi mengenai lanjutan pengecualian tidak menyenaraikan negara: pelawat yang dikecualikan akan melihat makluman di skrin apabila mengimbas halaman data pasport dalam permohonan di ${F.officialHost}. Makluman tersebut merupakan semakan muktamad.`,
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Ia bukan visa" },
      {
        p: "K-ETA tidak memberikan hak untuk masuk ke negara itu. Ia hanya mengesahkan bahawa anda boleh menaiki pesawat. Keputusan untuk membenarkan masuk dibuat oleh pihak berkuasa sempadan semasa ketibaan, dan kemasukan boleh ditolak.",
      },
      { h2: "Ia tidak menentukan berapa lama anda boleh tinggal" },
      {
        p: `Tempoh tinggal yang dibenarkan ditentukan oleh pengaturan pengecualian visa antara Korea dan negara anda, lazimnya ${STAY_RANGE}. Menurut halaman rasmi negara yang layak, tempoh bagi pemegang pasport Brunei ialah ${STAY_BRUNEI}. Dua penumpang dalam pesawat yang sama dengan K-ETA yang sama mungkin diberikan tempoh tinggal yang berbeza, dan keputusan muktamad terletak pada pegawai sempadan.`,
      },
      { source: SRC_STAY },
    ],
  },

  /* ── do-i-need-keta ── */
  {
    slug: "perlukah-keta",
    enSlug: "do-i-need-keta",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: "Perlukah saya K-ETA? Dengan pasport Brunei, ya",
    description:
      `Banyak negara dikecualikan daripada K-ETA sehingga ${EXEMPT_UNTIL}, tetapi Brunei tidak. Siapa yang perlu memohon K-ETA, siapa yang dikecualikan dan cara menyemak pasport anda.`,
    related: ["kad-ketibaan-dan-e-gate", "melancong-bersama-kanak-kanak", "pengecualian-keta-2027"],
    blocks: [
      {
        p: `Satu soalan perlu dijawab terlebih dahulu: adakah pasport anda dikecualikan pada masa ini? Pengecualian sementara berkuat kuasa sehingga ${EXEMPT_UNTIL} dan bergantung pada kewarganegaraan, bukan pada tempat tinggal atau syarikat penerbangan. Ia tidak terpakai kepada pasport Brunei. ${BN_REQUIRED} ${MY_LINE}`,
      },
      { h2: "Langkah yang perlu diambil" },
      {
        ul: [
          `Mohon hanya melalui laman web rasmi (${F.officialHost}) atau aplikasi K-ETA. Menurut notis rasmi, pelawat yang dikecualikan akan melihat makluman semasa mengimbas halaman data pasport; bagi pasport Brunei, makluman tersebut tidak sepatutnya dipaparkan.`,
          "Yang menentukan ialah pasport yang benar-benar digunakan untuk perjalanan, bukan kewarganegaraan kedua yang mungkin anda miliki.",
          `Lengkapkan permohonan sebelum berlepas, sekurang-kurangnya ${DECISION} lebih awal.`,
          `Jika anda berumur ${F.ketaChildMaxAge} tahun ke bawah atau ${F.ketaSeniorMinAge} tahun ke atas pada tarikh masuk, atau jika anda melawat dengan visa, anda tidak memerlukan K-ETA; dalam keadaan tersebut, anda perlu mengisi kad ketibaan.`,
        ],
      },
      { h2: "Apa yang dinyatakan dalam senarai rasmi" },
      {
        p: "Pengecualian ini telah dilanjutkan dan diubah lebih daripada sekali, dan media yang berbeza melaporkan bilangan negara yang berbeza. Kedutaan Republik Korea di Belgium telah menerbitkan senarai 22 negara dan wilayah yang dikecualikan: Brunei tidak terdapat di dalamnya. Notis rasmi mengenai lanjutan terkini tidak menyenaraikan negara dan merujuk kepada makluman yang dipaparkan semasa mengimbas pasport dalam permohonan rasmi. Makluman tersebut merupakan semakan muktamad; senarai yang disalin ke dalam panduan boleh menjadi lapuk tanpa disedari sesiapa.",
      },
      { source: SRC_EXEMPT_LIST },
      { source: SRC_EXTENSION },
      { h2: "Selain K-ETA, perkara lain juga perlu disediakan" },
      {
        p: "Anda juga memerlukan pasport yang sah sepanjang perjalanan, tiket penerbangan seterusnya atau tiket pergi balik, dan alamat di Korea. Sesetengah pelawat juga dikehendaki membuat pengisytiharan ketibaan.",
      },
      {
        note: "Jika anda melawat dengan visa (bekerja, belajar atau tinggal jangka panjang), K-ETA tidak terpakai kepada anda. Ia hanya wujud untuk kemasukan tanpa visa.",
      },
    ],
  },

  /* ── passport-and-details ── */
  {
    slug: "pasport-dan-butiran",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "K-ETA anda terikat kepada satu pasport",
    description:
      "K-ETA dikaitkan dengan pasport yang digunakan semasa permohonan. Pasport baharu menamatkan kesahannya lebih awal, dan butiran yang tidak sepadan akan menghalang anda menaiki pesawat sejak di kaunter daftar masuk.",
    related: ["ketibaan-di-korea", "kad-ketibaan-dan-e-gate", "kesilapan-biasa"],
    blocks: [
      {
        p: `K-ETA sah selama ${F.validYears} tahun, tetapi dengan satu syarat yang sering terlepas pandang: ia terikat kepada pasport yang digunakan semasa permohonan. Jika pasport itu digantikan, kebenaran tersebut tidak lagi boleh digunakan walaupun tempoh ${F.validYears} tahun belum berakhir.`,
      },
      { h2: "Bila permohonan baharu diperlukan" },
      {
        ul: [
          "Anda telah memperbaharui atau menukar pasport",
          "Anda telah diberikan pasport baharu akibat kehilangan atau kerosakan",
          "Anda melawat dengan kewarganegaraan yang lain",
        ],
      },
      { h2: "Masukkan butiran tepat seperti yang tercetak" },
      {
        ul: [
          "Nama seperti yang tertera dalam zon bacaan mesin, bukan seperti yang biasa anda tulis",
          "Nombor pasport aksara demi aksara: 0 dan O, 1 dan I",
          "Kewarganegaraan seperti yang tertera dalam pasport, bukan negara tempat tinggal",
          "Gambar yang memenuhi syarat",
        ],
      },
      { h2: "Satu-satunya saluran rasmi" },
      {
        p: `Permohonan hanya dibuat di ${F.officialHost}. Yurannya ${F.fee}. Laman web yang mengenakan bayaran lebih tinggi ialah perantara yang menambah caj sendiri, dan memasukkan nombor pasport di tempat lain merupakan risiko yang tidak perlu.`,
      },
      { source: SRC_PORTAL },
      {
        note: `Dengan pasport Brunei, K-ETA adalah wajib: Brunei tidak termasuk dalam negara yang dikecualikan sehingga ${EXEMPT_UNTIL}. Oleh itu, halaman ini terpakai secara langsung kepada anda. Yuran yang telah dibayar tidak akan dikembalikan tanpa mengira keputusan.`,
      },
    ],
  },

  /* ── if-you-are-exempt ── */
  {
    slug: "keta-dikecualikan-apa-perlu-dibuat",
    enSlug: "if-you-are-exempt",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Pengecualian K-ETA sehingga ${EXEMPT_UNTIL}: maksudnya (dan mengapa ia tidak terpakai kepada Brunei)`,
    description:
      "Sesetengah kewarganegaraan belum memerlukan K-ETA buat masa ini; Brunei tidak tersenarai. Bagi pelawat yang dikecualikan, permohonan adalah secara sukarela dan dikenakan yuran. Perkara yang masih terpakai.",
    related: ["ketibaan-di-korea", "kad-ketibaan-dan-e-gate", "pengecualian-keta-2027"],
    blocks: [
      {
        p: `Banyak negara dikecualikan buat sementara daripada keperluan K-ETA sehingga ${EXEMPT_UNTIL}. Brunei tidak terdapat dalam senarai negara yang dikecualikan: ${BN_REQUIRED} Bagi pemegang pasport Brunei, halaman ini hanya bersifat makluman, contohnya jika anda melawat bersama rakan perjalanan dari negara yang dikecualikan. Pelawat yang dikecualikan tidak perlu memohon, tetapi boleh berbuat demikian: menurut notis rasmi, pelawat yang dikecualikan dan ingin menikmati faedah K-ETA, seperti tidak perlu menyerahkan kad ketibaan, boleh memohonnya; dalam keadaan ini yuran dikenakan.`,
      },
      { h2: "Semak dahulu, kemudian bayar" },
      {
        p: "Notis rasmi mengenai lanjutan tidak menyenaraikan negara dan wilayah yang dikecualikan; pelawat yang dikecualikan akan melihat makluman semasa mengimbas halaman data pasport dalam permohonan. Senarai 22 negara dan wilayah yang dikecualikan telah diterbitkan dalam notis Kedutaan Republik Korea di Belgium, dan Brunei tidak terdapat di dalamnya. Media telah melaporkan bilangan negara yang dikecualikan secara berbeza-beza. Angka 67 yang muncul dalam sesetengah artikel, menurut soalan lazim rasmi, ialah bilangan negara dan wilayah bebas visa yang tertakluk kepada K-ETA, bukan bilangan negara yang dikecualikan daripada K-ETA. Jangan bergantung pada angka dalam artikel: semak pasport anda sendiri dalam permohonan rasmi.",
      },
      { source: SRC_EXEMPT_LIST },
      { h2: "Jika anda dikecualikan tetapi tetap memohon K-ETA" },
      {
        ul: [
          `Anda membayar ${F.fee} untuk sesuatu yang tidak diperlukan`,
          "Yuran tidak dikembalikan",
          "Faedah menurut notis rasmi: anda tidak perlu menyerahkan kad ketibaan",
        ],
      },
      { h2: "Perkara yang tetap terpakai semasa pengecualian" },
      {
        ul: [
          "Tempoh tinggal yang dibenarkan oleh pengaturan pengecualian visa negara berkenaan",
          "Pengisytiharan kuarantin dan penalti berkaitan",
          "Had elaun kastam",
          "Pemeriksaan oleh pihak berkuasa sempadan semasa ketibaan",
        ],
      },
      {
        p: "Oleh itu, pengecualian hanya menjimatkan satu langkah sebelum berlepas. Ia tidak mengubah apa-apa yang berlaku selepas mendarat.",
      },
      { h2: "Apabila pengecualian berakhir" },
      {
        p: `Pengecualian ini telah dilanjutkan lebih daripada sekali dan kini berkuat kuasa sehingga ${EXEMPT_UNTIL}. Jika tidak dilanjutkan lagi, pelawat dari negara-negara tersebut akan memerlukan K-ETA semula mulai 1 Januari 2028. Bagi pemegang pasport Brunei, tiada apa-apa yang berubah: K-ETA sudah diperlukan pada hari ini.`,
      },
      { source: SRC_PORTAL },
      { source: SRC_EXTENSION },
      { source: SRC_FAQ },
      {
        note: "Kerugian terbesar berkaitan K-ETA bukanlah yuran itu sendiri, tetapi bayaran kepada laman web perantara bagi permohonan yang boleh dibuat terus di laman web rasmi, atau yang sebenarnya tidak diperlukan langsung.",
      },
    ],
  },

  /* ── when-the-exemption-ends ── */
  {
    slug: "tamat-pengecualian",
    enSlug: "when-the-exemption-ends",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Apa yang berlaku apabila pengecualian tamat pada ${EXEMPT_UNTIL}?`,
    description: `Banyak negara dikecualikan daripada K-ETA sehingga ${EXEMPT_UNTIL}; Brunei tidak. Maksud tarikh ini dan mengapa ia tidak mengubah apa-apa bagi pasport Brunei.`,
    related: ["berita-keta", "keta-dikecualikan-apa-perlu-dibuat", "pengecualian-keta-2027"],
    blocks: [
      {
        p: `Pengecualian semasa adalah sementara dan tarikh tamat yang diumumkan ialah ${EXEMPT_UNTIL}. Brunei tidak terdapat dalam senarai negara yang dikecualikan: dengan pasport Brunei, K-ETA sudah diperlukan sekarang dan tarikh ini tidak mengubah apa-apa. Halaman ini ditujukan kepada mereka yang melawat bersama warganegara negara yang dikecualikan atau yang ingin memahami jangka masanya. Jika perjalanan pelawat tersebut menghampiri tarikh ini, adalah wajar untuk menjangkakan keperluan itu berkuat kuasa semula mulai 1 Januari 2028, bukan satu lagi lanjutan.`,
      },
      { h2: "Tarikh yang menentukan" },
      {
        p: "Yang menentukan ialah tarikh ketibaan di Korea, bukan tarikh tempahan atau tarikh berlepas dari negara anda. Penerbangan yang mendarat selepas pengecualian tamat memerlukan kebenaran walaupun ia berlepas lebih awal.",
      },
      { h2: "Jika anda melawat berhampiran tarikh tamat" },
      {
        ul: [
          `Jika ketibaan menghampiri tarikh tamat, pelawat dari negara yang dikecualikan sebaiknya tetap memohon K-ETA. Ia sah selama ${F.validYears} tahun, jadi permohonan yang belum diperlukan tidak akan sia-sia. Dengan pasport Brunei, permohonan sentiasa diperlukan, tanpa mengira tarikh.`,
          "Jangan bergantung pada peringatan daripada syarikat penerbangan. Semakan dibuat pada hari berlepas, ketika sudah terlambat untuk mengubah apa-apa.",
          "Semak portal rasmi tidak lama sebelum perjalanan: lanjutan dan perubahan diumumkan di sana terlebih dahulu.",
        ],
      },
      {
        note: "Pengecualian ini telah diubah beberapa kali. Kedutaan Republik Korea di Belgium telah menerbitkan senarai negara yang dikecualikan, tetapi notis lanjutan terkini tidak mengulanginya: sama ada pengecualian terpakai kepada sesuatu pasport akan ditunjukkan oleh makluman di skrin semasa mengimbas halaman data dalam permohonan rasmi. Anggaplah senarai yang terdapat di tempat lain, termasuk ringkasan seperti ini, sebagai rujukan kepada halaman rasmi dan bukan penggantinya.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
    ],
  },

  /* ── common-mistakes ── */
  {
    slug: "kesilapan-biasa",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Kesilapan biasa dalam permohonan K-ETA dan apa yang dinyatakan dalam soalan lazim rasmi",
    description:
      "Tiada pembetulan selepas penghantaran, pasport baharu memerlukan K-ETA baharu, perubahan perjalanan perlu dikemas kini: kesilapan yang diberi amaran oleh laman rasmi K-ETA.",
    related: ["cara-memohon-keta", "tempoh-sah-keta", "keta-ditolak", "dokumen-keta"],
    blocks: [
      {
        p: "Laman web rasmi K-ETA tidak menerbitkan senarai kesilapan yang paling kerap, dan K-ETA Center tidak memaklumkan sebab sebenar penolakan kepada pemohon kerana kriterianya adalah sulit. Namun, laman tersebut menerbitkan soalan lazim yang terperinci dan beberapa notis. Laman rasmi memberi amaran secara jelas terhadap setiap perkara berikut.",
      },
      {
        note: "Dengan pasport Brunei, K-ETA adalah wajib dan halaman ini terpakai secara langsung kepada anda.",
      },
      { h2: "1. Menyangka butiran boleh dibetulkan selepas penghantaran" },
      {
        p: "Sebelum penghantaran, semua butiran boleh dibetulkan. Selepas itu, tidak lagi. Menurut soalan lazim rasmi, butiran pasport (maklumat peribadi) tidak boleh diubah selepas penghantaran tanpa mengira keputusan; dalam keadaan itu, permohonan baharu dengan butiran yang betul perlu dibuat. Yuran yang telah dibayar tidak dikembalikan tanpa mengira keputusan.",
      },
      { h2: "2. Menganggap kebenaran dengan butiran yang salah sebagai sah" },
      {
        p: "Jika butiran K-ETA yang diluluskan tidak sepadan dengan pasport (nombor pasport, kewarganegaraan, tarikh lahir dan sebagainya), anda mungkin tidak dibenarkan menaiki pesawat atau kapal ke Korea, atau kemasukan anda mungkin ditolak. Nasihat rasmi ialah menyemak ketepatan semua butiran sebelum membuat bayaran.",
      },
      { h2: "3. Menulis nama mengikut kebiasaan sendiri" },
      {
        ul: [
          "Nama perlu dimasukkan dalam huruf Rumi (aksara bahasa Inggeris); aksara khas seperti tanda sempang (-) tidak boleh dimasukkan",
          "Menurut soalan lazim, gunakan baris pertama zon bacaan mesin (MRZ) di bahagian bawah halaman data pasport",
          "Jika pasport tidak memisahkan nama keluarga dan nama diri, nama penuh boleh dimasukkan tepat seperti yang tertera dalam MRZ",
          "Jika pasport hanya menunjukkan tahun lahir (contohnya 1999-XX-XX), masukkan 1999-00-00",
        ],
      },
      { h2: "4. Melawat dengan pasport yang lain" },
      {
        p: "Pasport yang tertera pada pas masuk pesawat, pasport yang digunakan untuk masuk ke Korea dan pasport yang digunakan untuk mendapatkan K-ETA mestilah pasport yang sama. Jika anda mendapat pasport baharu akibat pertukaran nama, kehilangan atau pembaharuan, anda perlu membuat permohonan baharu walaupun anda memiliki kebenaran untuk pasport sebelumnya. Permohonan baharu juga diperlukan apabila berlaku perubahan kewarganegaraan, nama, jantina, tarikh lahir, nombor pasport, tarikh luput pasport, maklumat penyakit berjangkit atau rekod jenayah. Perubahan pekerjaan sahaja tidak memerlukan permohonan baharu.",
      },
      { h2: "5. Tidak mengemas kini maklumat perjalanan" },
      {
        p: "Jika selepas kebenaran diberikan berlaku perubahan pada tujuan masuk, alamat penginapan, butiran perhubungan, jangkaan tarikh ketibaan atau berlepas, atau rakan perjalanan, menurut panduan rasmi ia perlu dikemas kini di halaman [Update Travel Information] laman web K-ETA. Jika tidak, kemasukan mungkin ditolak atau timbul kesulitan lain.",
      },
      { h2: "6. Memohon terlalu lewat" },
      {
        ul: [
          "Permohonan yang dibuat selepas menaiki pesawat atau setelah tiba di Korea boleh menyebabkan K-ETA ditolak atau kemasukan dihadkan",
          "Salah satu notis K-ETA mengesyorkan permohonan dibuat 1 hingga 2 bulan sebelum tarikh masuk yang dirancang",
          `Penilaian lazimnya mengambil masa tidak lebih daripada ${DECISION} dan boleh menjadi lebih lama apabila jumlah permohonan tinggi`,
          "Permohonan diproses mengikut urutan penerimaan; tiada pemprosesan segera",
          "Borang yang belum siap akan dipadam secara automatik jika tidak dibuka semula dalam tempoh 7 hari",
        ],
      },
      { h2: "7. Memohon berulang kali selepas ditolak" },
      {
        p: "Sesiapa yang membuat 3 permohonan atau lebih dalam tempoh 6 bulan hanya boleh memohon semula 6 bulan selepas tarikh keputusan permohonan pertama dimaklumkan. Peraturan ini tidak terpakai kepada permohonan baharu yang dibuat akibat butiran peribadi yang tersilap masuk: nombor pasport, nama, tarikh lahir, jantina, kewarganegaraan, gambar dan sebagainya. Jika anda perlu melawat dalam tempoh sekatan tersebut, notis rasmi merujuk kepada permohonan visa di kedutaan atau konsulat Republik Korea.",
      },
      { h2: "8. Gambar yang tidak memenuhi syarat" },
      {
        ul: [
          "Berwarna, dalam format JPG, tidak melebihi 20 MB",
          "Tanpa aksesori seperti topi, selendang atau cermin mata hitam",
          "Seluruh wajah dari hadapan, meliputi kira-kira 75% gambar, mata terbuka dan memandang terus ke kamera",
          "Pakaian keagamaan dibenarkan, tetapi wajah mesti jelas kelihatan dari dahi hingga dagu",
        ],
      },
      { h2: "9. Alamat e-mel yang mungkin tidak menerima keputusan" },
      {
        p: "Salah satu notis K-ETA menyatakan berlaku kelewatan penghantaran mesej kepada pengguna Gmail dan meminta penggunaan alamat lain. Notis itu menambah bahawa kelewatan yang sama mungkin turut menjejaskan perkhidmatan Amerika lain seperti outlook.com dan hotmail.com.",
      },
      { h2: "10. Pembayaran yang tidak berjaya" },
      {
        p: "Jika ralat 3DS (pengesahan pemegang kad) dipaparkan, menurut soalan lazim anda perlu menghubungi pengeluar kad. Halaman yuran menyatakan bahawa pembayaran mungkin gagal jika kad anda menyekat pembayaran luar negara.",
      },
      { h2: "11. Menyangka kelayakan ditentukan oleh tempat tinggal" },
      {
        p: "Yang menentukan ialah kewarganegaraan yang tertera pada halaman data pasport. Tempat tinggal, tempat berlepas, visa negara ketiga atau status vaksinasi tidak mempengaruhinya.",
      },
      { h2: "Dua perkara yang bukan kesilapan teknikal" },
      {
        ul: [
          "Maklumat palsu: permohonan dengan maklumat palsu boleh ditolak atau dibatalkan pada bila-bila masa, termasuk selepas kebenaran diberikan, dan boleh membawa kepada penalti atau sekatan kemasukan",
          "Menggunakan K-ETA untuk bekerja atau belajar: pekerjaan, pengajian dan sebarang aktiviti mencari pendapatan memerlukan visa yang dikeluarkan oleh kedutaan atau konsulat Republik Korea",
        ],
      },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — Information about K-ETA (from 9 January 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=99397" } },
      { source: { label: "K-ETA notice — Estimated time for K-ETA screening", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=11468" } },
      { source: SRC_RESTRICTION },
      { source: SRC_GMAIL },
    ],
    faq: [
      { q: "Bolehkah saya membetulkan K-ETA selepas dihantar?", a: "Tidak. Butiran hanya boleh dibetulkan sebelum penghantaran. Jika butiran pasport salah, menurut soalan lazim rasmi, permohonan baharu dengan butiran yang betul perlu dibuat." },
      { q: "Adakah saya memerlukan K-ETA baharu jika bertukar pekerjaan?", a: "Tidak. Menurut soalan lazim rasmi, perubahan pekerjaan tidak memerlukan permohonan baharu. Sebaliknya, pasport baharu, nama baharu atau kewarganegaraan lain memerlukannya." },
      { q: "Mengapakah K-ETA saya ditolak?", a: "K-ETA Center tidak memaklumkan sebab sebenar kerana kriterianya adalah sulit. Jika anda ingin masuk ke Korea, soalan lazim merujuk kepada permohonan visa di kedutaan atau konsulat Republik Korea." },
    ],
  },

  /* ── keta-app ── */
  {
    slug: "aplikasi-rasmi-keta",
    enSlug: "keta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Aplikasi rasmi K-ETA: di mana mendapatkannya dan apa yang boleh dilakukan",
    description:
      "Permohonan hanya dibuat di k-eta.go.kr atau dalam aplikasi rasmi K-ETA Kementerian Kehakiman Republik Korea. Apa yang boleh dilakukan oleh aplikasi dan apa yang tidak diubahnya.",
    related: ["laman-rasmi-keta", "cara-memohon-keta", "status-keta", "kesilapan-biasa"],
    blocks: [
      {
        p: "Menurut laman web rasmi K-ETA, permohonan hanya boleh dibuat di www.k-eta.go.kr atau dalam aplikasi mudah alih bernama K-ETA. Aplikasi tersebut ialah pintu masuk kedua ke sistem yang sama, bukan perkhidmatan yang berasingan.",
      },
      {
        note: `Dengan pasport Brunei, K-ETA adalah wajib dan anda boleh memohonnya melalui aplikasi ini. Brunei tidak termasuk dalam negara yang dikecualikan sehingga ${EXEMPT_UNTIL}.`,
      },
      { h2: "Di mana mendapatkan aplikasi" },
      {
        ul: [
          "Android: Google Play. iPhone: App Store. Cari “K-ETA”",
          "Di Google Play, pembangun yang tertera ialah 법무부 (Kementerian Kehakiman); di App Store, penyedianya ialah Ministry of Justice",
          "Keterangan di kedai aplikasi memperkenalkannya sebagai aplikasi rasmi kerajaan Republik Korea dan menyebut www.k-eta.go.kr sebagai laman web rasmi",
          `Muat turun adalah percuma. Yuran K-ETA sebanyak ${F.fee} seorang dibayar semasa permohonan`,
        ],
      },
      {
        note: "Sebelum memasang, semak nama penyedia. Aplikasi rasmi datang daripada Kementerian Kehakiman Republik Korea.",
      },
      { h2: "Apa yang dimudahkan oleh aplikasi" },
      {
        p: "Di laman web, anda perlu memuat naik gambar wajah dan imej halaman data pasport, setiap satu dalam format JPG tidak melebihi 20 MB. Menurut soalan lazim rasmi, aplikasi akan melaraskan dimensi dan saiz fail secara automatik.",
      },
      { h2: "Perkara lain yang boleh dilakukan dalam aplikasi" },
      {
        ul: [
          "Melihat keputusan di bahagian [K-ETA Application Results]",
          "Mengubah maklumat perjalanan di bahagian [Update Travel Information] dalam tab [Application Results]",
          "Menyemak status permohonan, menurut soalan lazim di laman web atau dalam aplikasi",
        ],
      },
      { h2: "Jika ada yang tidak berfungsi" },
      {
        ul: [
          "Ralat pembayaran dalam pelayar komputer: notis rasmi mengesyorkan mencuba aplikasi K-ETA atau versi mudah alih laman web pada peranti mudah alih",
          "Ralat dalam aplikasi: menurut notis rasmi, nyahpasang dan pasang semula aplikasi K-ETA",
          "Ralat 3DS (pengesahan pemegang kad): menurut soalan lazim, hubungi pengeluar kad",
        ],
      },
      { h2: "Apa yang tidak diubah oleh aplikasi" },
      {
        ul: [
          `Yuran permohonan ialah ${F.fee} seorang (${USD_APPROX}); caj pembayaran dalam talian, lazimnya kira-kira 3%, mungkin ditambah. Laman rasmi tidak menyatakan harga yang berbeza bagi aplikasi`,
          `Penilaian lazimnya mengambil masa tidak lebih daripada ${DECISION} dan tiada pemprosesan segera bagi mana-mana permohonan`,
          `K-ETA yang diluluskan sah selama ${F.validYears} tahun tanpa mengira saluran permohonan`,
        ],
      },
      { source: { label: "K-ETA official website — application", url: F.officialUrl } },
      { source: SRC_FAQ },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — How to fix payment errors", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=56631" } },
      { source: { label: "K-ETA notice — How to fix errors when applying for K-ETA", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=268391" } },
      { source: { label: "Google Play — K-ETA (Ministry of Justice)", url: "https://play.google.com/store/apps/details?id=kr.go.keta" } },
      { source: { label: "App Store — K-ETA (Ministry of Justice)", url: "https://apps.apple.com/us/app/k-eta/id1562976724" } },
    ],
    faq: [
      { q: "Adakah aplikasi K-ETA percuma?", a: `Muat turun adalah percuma. Yuran permohonan K-ETA sebanyak ${F.fee} seorang dikenakan semasa permohonan.` },
      { q: "Adakah memohon melalui aplikasi lebih cepat daripada laman web?", a: "Laman rasmi tidak menyatakan demikian. Permohonan diproses mengikut urutan penerimaan dan tiada pemprosesan segera." },
    ],
  },

  /* ── official-site ── */
  {
    slug: "laman-rasmi-keta",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Laman web rasmi K-ETA dan cara mengenalinya",
    description: `Mohon K-ETA hanya di www.k-eta.go.kr atau dalam aplikasi rasmi K-ETA. Korea tidak melantik mana-mana perantara untuk mengurus permohonan. Yuran: ${F.fee} seorang.`,
    related: ["aplikasi-rasmi-keta", "kos-keta", "cara-memohon-keta", "kad-ketibaan-dan-e-gate"],
    blocks: [
      {
        p: "Terdapat dua saluran rasmi untuk membuat permohonan: laman web www.k-eta.go.kr dan aplikasi mudah alih bernama K-ETA. Laman web rasmi memberi amaran terhadap perantara yang kelihatan serupa dan laman web pancingan data (phishing) yang mengenakan yuran tinggi atas alasan permohonan K-ETA atau pemprosesan segera.",
      },
      { h2: "Tiada perantara yang dilantik" },
      {
        p: "Menurut notis K-ETA, kerajaan Republik Korea tidak menyerahkan perkhidmatan permohonan K-ETA kepada mana-mana perantara, dan laman web tidak rasmi yang mengenakan yuran permohonan lebih tinggi telah dikesan. Perkhidmatan Imigresen Korea mengulangi amaran ini pada Ogos 2025: tiada perantara yang dilantik dan permohonan mesti dibuat melalui laman web rasmi atau aplikasi K-ETA.",
      },
      { h2: "Yuran yang dikenakan oleh laman web rasmi" },
      {
        ul: [
          `${F.fee} seorang (${USD_APPROX})`,
          "Caj pembayaran dalam talian, lazimnya kira-kira 3%, mungkin ditambah",
          "Yuran yang telah dibayar tidak dikembalikan tanpa mengira keputusan",
          "Kad yang diterima: VISA, MASTER, JCB, AMEX, Diners Club, DISCOVER, UnionPay dan Alipay+",
          "Bagi permohonan yang dibuat selepas 3 Julai 2023 jam 9:00 (waktu Korea), resit pembayaran dihantar secara automatik ke alamat e-mel pemohon",
        ],
      },
      { h2: "Berapa lama masa yang diambil" },
      {
        p: `Menurut laman web rasmi, penilaian lazimnya mengambil masa tidak lebih daripada ${DECISION} dan boleh menjadi lebih lama jika jumlah permohonan yang diterima luar biasa tinggi. Permohonan diproses mengikut urutan penerimaan; tiada pemprosesan segera.`,
      },
      { h2: "Siapa yang mengendalikan laman web dan cara mendapatkan bantuan" },
      {
        ul: [
          "Laman web ini dikendalikan oleh Korea Electronic Travel Authorization (K-ETA) Center, Kementerian Kehakiman Republik Korea",
          "K-ETA Center pada umumnya tidak menyediakan bantuan melalui telefon atau secara bersemuka. Pertanyaan dihantar melalui [Ask Us] dalam bahasa Korea, Inggeris, Thai atau Rusia",
          "Borang permohonan dan notis penting tersedia dalam 10 bahasa, tetapi ruangan permohonan hanya menerima bahasa Inggeris",
          "Di laman web, pengguna yang tidak berdaftar boleh memasukkan sehingga 9 orang lain dalam satu permohonan, manakala pengguna berdaftar sehingga 1000 orang",
        ],
      },
      { h2: "Kad ketibaan elektronik mempunyai laman web rasmi tersendiri" },
      {
        p: `Perkhidmatan Imigresen Korea memberi amaran terhadap laman web palsu kad ketibaan elektronik (e-Arrival card). Satu-satunya laman web rasmi bagi tujuan ini ialah www.e-arrivalcard.go.kr; mana-mana laman web yang meminta butiran pembayaran untuk tujuan ini bukanlah perkhidmatan rasmi. Dengan pasport Brunei dan K-ETA yang telah diluluskan, anda tidak perlu menyerahkan kad ketibaan. Kad ini perlu diserahkan, secara dalam talian di laman web tersebut atau dalam bentuk kertas, oleh pelawat Brunei yang masuk tanpa K-ETA kerana berumur ${F.ketaChildMaxAge} tahun ke bawah atau ${F.ketaSeniorMinAge} tahun ke atas, atau kerana melawat dengan visa.`,
      },
      {
        note: `Panduan ini bebas dan bukan laman web rasmi. Kami tidak menerima permohonan atau pembayaran. Mohon K-ETA hanya di ${F.officialHost} atau dalam aplikasi K-ETA.`,
      },
      { source: { label: "K-ETA official website — application", url: F.officialUrl } },
      { source: { label: "K-ETA notice — Beware of non-official websites and agencies", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=114771" } },
      { source: { label: "Korea Immigration Service — Beware of unofficial K-ETA websites (18 August 2025)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/598009/artclView.do" } },
      { source: SRC_FEE },
      { source: { label: "K-ETA notice — How to get a payment receipt", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=130892" } },
      { source: SRC_FAQ },
      { source: { label: "Korea Immigration Service — Beware of fake e-Arrival card websites (9 March 2026)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/604164/artclView.do" } },
    ],
    faq: [
      { q: "Adakah terdapat perantara K-ETA yang dilantik secara rasmi?", a: "Tidak. Kerajaan Korea menyatakan bahawa pengurusan permohonan K-ETA tidak diserahkan kepada mana-mana perantara." },
      { q: "Bolehkah saya menelefon K-ETA Center?", a: "K-ETA Center pada umumnya tidak menyediakan bantuan melalui telefon atau secara bersemuka. Gunakan [Ask Us] di laman web rasmi." },
    ],
  },

  /* ── news ── */
  {
    slug: "berita-keta",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED_EXEMPTION,
    title: `Berita K-ETA: pengecualian dilanjutkan sehingga ${EXEMPT_UNTIL} dan perubahan terdahulu`,
    description: `Pada 23 November 2026, lanjutan pengecualian K-ETA sehingga ${EXEMPT_UNTIL} telah diumumkan; ia tidak terpakai kepada Brunei. Perubahan rasmi sejak 2021.`,
    related: ["pengecualian-keta-2027", "soalan-lazim-keta", "kad-ketibaan-dan-e-gate"],
    blocks: [
      {
        p: "Halaman ini merumuskan perubahan K-ETA yang diterbitkan di laman rasmi kerajaan Korea, setiap satunya dengan tarikh yang dinyatakan oleh laman rasmi. Ia dikemas kini setiap kali laman tersebut disemak semula; tarikh semakan terakhir dinyatakan di atas.",
      },
      { h2: `23 November 2026: pengecualian dilanjutkan sehingga ${EXEMPT_UNTIL}` },
      {
        ul: [
          `Pengecualian sementara telah dilanjutkan selama satu tahun lagi. Tempoh lanjutan adalah dari 1 Januari 2027 hingga ${EXEMPT_UNTIL} (waktu Korea)`,
          "Lanjutan ini terpakai kepada negara dan wilayah yang sedang dikecualikan. Notis tidak menyenaraikannya; pelawat yang dikecualikan akan melihat makluman semasa mengimbas halaman data pasport dalam permohonan",
          "Pelawat yang dikecualikan masih boleh memohon K-ETA dan membayar yuran, contohnya supaya tidak perlu menyerahkan kad ketibaan",
          "K-ETA yang telah diluluskan kekal sah sehingga tamat tempohnya. Yuran yang telah dibayar tidak dikembalikan",
        ],
      },
      {
        note: "Bagi pemegang pasport Brunei, lanjutan ini tidak mengubah apa-apa: Brunei tidak terdapat dalam senarai negara yang dikecualikan dan K-ETA kekal wajib.",
      },
      { source: SRC_EXTENSION },
      { source: SRC_EXEMPT_LIST },
      { h2: "23 Disember 2025: pengecualian dilanjutkan bagi sepanjang tahun 2026" },
      {
        ul: [
          "Kementerian Kehakiman melanjutkan pengecualian sementara selama satu tahun lagi bagi menyokong pelancongan; tempoh lanjutan meliputi sepanjang tahun 2026 (waktu Korea)",
          "Pelawat yang dikecualikan dan ingin menikmati faedah K-ETA, seperti tidak perlu menyerahkan kad ketibaan, boleh memohonnya dan membayar yuran",
        ],
      },
      { source: { label: "K-ETA notice — Extension of K-ETA temporary exemption (posted 23 December 2025)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=299707" } },
      { h2: `Selepas ${EXEMPT_UNTIL}` },
      {
        p: "Notis bertarikh 23 November 2026 meliputi tempoh sehingga akhir tahun 2027 dan tidak menyatakan apa yang akan berlaku seterusnya. Jika tiada lanjutan lagi, pelawat dari negara yang dikecualikan akan memerlukan K-ETA semula mulai 1 Januari 2028. Mereka yang melawat pada tarikh itu atau selepasnya sebaiknya menyemak notis K-ETA tidak lama sebelum berlepas.",
      },
      { source: { label: "K-ETA — Notices", url: "https://www.k-eta.go.kr/portal/board/viewboardlist.do?tmpltNm=notice" } },
      { source: { label: "Korea Immigration Service — News (English)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/artclList.do" } },
      { h2: "Perubahan terdahulu" },
      {
        ul: [
          "1 September 2021: K-ETA diperkenalkan",
          "1 September 2022: pelawat dari 112 negara yang layak untuk K-ETA pada masa itu memerlukan K-ETA sebelum menaiki pesawat atau kapal dari luar negara ke Jeju",
          "9 Januari 2023: pemegang pasport diplomatik dan pasport rasmi dikecualikan daripada K-ETA",
          `3 Julai 2023: pelawat bebas visa yang berumur ${F.ketaChildMaxAge} tahun ke bawah dan ${F.ketaSeniorMinAge} tahun ke atas dikecualikan daripada K-ETA, dan tempoh sah dilanjutkan daripada 2 kepada ${F.validYears} tahun. Bagi permohonan yang dibuat mulai jam 9:00 (waktu Korea) pada hari itu, resit pembayaran dihantar secara automatik melalui e-mel`,
          "18 Mac 2024: “Tour (Incentive Travel)” ditambah sebagai tujuan masuk bagi lawatan dan pertemuan 10 orang atau lebih yang dibiayai oleh syarikat",
          "31 Ogos 2025: Perkhidmatan Imigresen Korea membuka kaunter masuk khas bagi pelawat perniagaan asing di Lapangan Terbang Incheon buat sementara sehingga Disember",
          "2026 (notis bertarikh 11 Mac 2026): K-ETA Center memaklumkan kelewatan penghantaran mesej kepada pengguna Gmail dan meminta penggunaan alamat lain",
        ],
      },
      { source: { label: "K-ETA notice — Beware of non-official websites and agencies (implementation date)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=114771" } },
      { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
      { source: { label: "K-ETA notice — Information about K-ETA (from 9 January 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=99397" } },
      { source: { label: "K-ETA notice — Expansion of validity and age exemption (3 July 2023)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175270" } },
      { source: { label: "K-ETA notice — How to get a payment receipt", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=130892" } },
      { source: { label: "K-ETA notice — New purpose of entry: Tour (Incentive Travel)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=223021" } },
      { source: { label: "Korea Immigration Service — Reduced wait times for foreign business travellers (27 August 2025)", url: "https://www.immigration.go.kr/bbs/immigration_eng/229/598244/artclView.do" } },
      { source: SRC_GMAIL },
      {
        note: "Kami tidak menyatakan di sini tarikh permulaan pengecualian sementara atau tarikh lanjutan sebelum tahun 2025. Notis yang lebih lama tidak lagi terdapat di k-eta.go.kr dan tarikh tersebut tidak dapat disahkan di mana-mana laman rasmi.",
      },
    ],
  },

  /* ── short-term-visit-visa ── */
  {
    slug: "visa-c3-lawatan-pendek",
    enSlug: "short-term-visit-visa",
    added: ADDED,
    checked: CHECKED,
    title: "Visa lawatan jangka pendek Korea (C-3): bila anda memerlukan visa dan bukan K-ETA",
    description:
      "K-ETA ditolak, sekatan permohonan, bekerja atau belajar: dalam keadaan ini, jalannya ialah melalui visa. Kategori visa jangka pendek C-3.",
    related: ["keta-ditolak", "tempoh-tinggal-korea", "kesilapan-biasa"],
    blocks: [
      {
        p: "K-ETA hanya wujud bagi pelawat yang boleh masuk ke Korea tanpa visa. Dalam beberapa keadaan, laman rasmi K-ETA sebaliknya merujuk kepada visa yang dipohon melalui kedutaan atau konsulat Republik Korea.",
      },
      { h2: "Bila anda memerlukan visa" },
      {
        ul: [
          "K-ETA anda ditolak: menurut soalan lazim, dalam keadaan ini mohonlah visa di kedutaan atau konsulat Republik Korea yang terdekat",
          "Anda tertakluk kepada sekatan permohonan (3 permohonan atau lebih dalam tempoh 6 bulan) dan perlu melawat dalam tempoh tersebut",
          "Anda berhasrat untuk bekerja, belajar atau menjalankan aktiviti lain yang menjana pendapatan",
          "Kewarganegaraan anda tidak dikecualikan daripada visa: kelayakan K-ETA bergantung pada kewarganegaraan yang tertera pada halaman data pasport. Ini tidak terpakai kepada pasport Brunei, yang dikecualikan daripada visa dan oleh itu menggunakan K-ETA",
        ],
      },
      { h2: "Jika anda sudah memiliki visa" },
      {
        p: "Pemegang visa Korea yang sah tidak memerlukan K-ETA. Menurut panduan rasmi, apabila anda memiliki visa yang sah, status tinggal dan tempohnya ditentukan oleh visa tersebut, sama ada anda juga memiliki K-ETA atau tidak.",
      },
      { h2: "Kategori visa jangka pendek C-3" },
      {
        p: "Di portal Korea Visa Portal, “Short Term Visit” disenaraikan bagi lawatan sehingga 90 hari dan dibahagikan kepada kategori berikut:",
      },
      {
        ul: [
          "Short-Term General (C-3-1)",
          "Group Tourist (C-3-2)",
          "Business Visitor (General) (C-3-4)",
          "Business Visitor (Agreement) (C-3-5)",
          "Business Visitor (Sponsored) (C-3-6)",
          "Short term Visitor (Overseas Korean) (C-3-8)",
          "Ordinary Tourist (C-3-9)",
          "Direct Transit Visa (Air-side) (C-3-10)",
        ],
      },
      {
        p: "Visa Navigator menerangkan Short-Term General (C-3-1) sebagai kategori bagi lawatan kepada saudara-mara, perlawanan persahabatan, penyertaan dalam acara dan pertemuan, kebudayaan dan kesenian, latihan am, kursus, upacara keagamaan, pengumpulan bahan ilmiah dan tujuan yang serupa. Aktiviti menjana pendapatan dan pekerjaan tidak dibenarkan.",
      },
      {
        p: "Pemegang APEC Business Travel Card diberikan status Short-Term Business (C-3-4) semasa masuk dan boleh tinggal sehingga 90 hari.",
      },
      { h2: "Cara memohon" },
      {
        p: "Visa Navigator menyatakan tiga saluran: permohonan melalui perwakilan Republik Korea di luar negara, permohonan visa elektronik dan permohonan pengesahan pengeluaran visa (Confirmation of Visa Issuance). Saluran yang tersedia, dokumen yang diperlukan, yuran dan tempoh pemprosesan bergantung pada kewarganegaraan dan kedutaan atau konsulat yang berkenaan. Sebelum memohon, dapatkan maklumat daripada mereka atau melalui Visa Navigator.",
      },
      {
        note: "Immigration Contact Center boleh dihubungi di +82-1345, termasuk dalam bahasa Melayu/Indonesia, dari jam 9:00 hingga 18:00 (waktu Korea). Talian bantuan pelancongan 1330 (Korea Tourism Organization) juga menyediakan perkhidmatan dalam bahasa Melayu-Indonesia.",
      },
      { source: { label: "Korea Visa Portal — Visa by categories", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10102&LANG_TYPE=EN" } },
      { source: { label: "Korea Visa Portal — Visa Navigator", url: "https://www.visa.go.kr/openPage.do?MENU_ID=10101&LANG_TYPE=EN" } },
      { source: SRC_FAQ },
      { source: SRC_GUIDE },
      { source: SRC_RESTRICTION },
    ],
    faq: [
      { q: "Adakah saya memerlukan K-ETA jika saya memiliki visa Korea?", a: "Tidak. Menurut soalan lazim rasmi, pemegang visa Korea yang sah tidak memerlukan K-ETA." },
      { q: "Apakah dokumen yang diperlukan untuk visa C-3?", a: "Ia bergantung pada kewarganegaraan dan kedutaan atau konsulat Republik Korea yang berkenaan. Dapatkan maklumat daripada mereka atau di portal Korea Visa Portal." },
    ],
  },

  /* ── if-your-keta-is-denied ── */
  {
    slug: "keta-ditolak",
    enSlug: "if-your-keta-is-denied",
    added: ADDED,
    title: "K-ETA ditolak: apa langkah seterusnya?",
    description:
      "Penolakan tidak semestinya bermakna anda tidak boleh melawat, tetapi saluran dalam talian telah tertutup. Langkah seterusnya secara praktikal.",
    related: ["visa-c3-lawatan-pendek", "kesilapan-biasa"],
    blocks: [
      {
        p: `Kebanyakan permohonan diputuskan dalam tempoh ${DECISION}. Jika keputusannya ialah penolakan, secara praktikal anda tidak boleh masuk tanpa visa dan perlu memohon visa sebagai gantinya.`,
      },
      {
        note: "Dengan pasport Brunei, K-ETA adalah wajib, jadi penolakan memberi kesan secara langsung kepada anda: tanpa K-ETA atau visa, anda tidak akan dapat terbang ke Korea.",
      },
      { h2: "Memohon semula jarang membantu" },
      {
        p: "Sesiapa yang menghantar semula butiran yang sama lazimnya akan menerima keputusan yang sama. Jika terdapat butiran yang tersilap masuk, contohnya nombor pasport, tarikh lahir atau nama yang ditulis berbeza daripada pasport, adalah wajar untuk membetulkannya. Jika tidak, jalannya ialah melalui permohonan visa di perwakilan Republik Korea di luar negara.",
      },
      { h2: "Jangan melawat secara membuta tuli" },
      {
        p: "Syarikat penerbangan menyemak status sebelum penumpang menaiki pesawat. Sesiapa yang tiba di lapangan terbang dengan rekod penolakan dalam sistem akan ditolak di kaunter daftar masuk, bukan di sempadan.",
      },
      {
        note: "Penolakan ialah keputusan terhadap permohonan tertentu, bukan larangan kekal. Permohonan visa dinilai secara berasingan dan berdasarkan dokumennya sendiri.",
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── transit-through-korea ── */
  {
    slug: "transit-melalui-korea",
    enSlug: "transit-through-korea",
    added: ADDED,
    title: "Transit di Korea: adakah anda memerlukan K-ETA?",
    description:
      "Sama ada K-ETA diperlukan semasa transit bergantung pada sama ada anda melalui pemeriksaan imigresen. Berada di kawasan transit dan masuk ke negara itu adalah dua perkara yang berbeza.",
    related: ["ketibaan-di-korea", "cecair-dan-power-bank", "lapangan-terbang-korea"],
    blocks: [
      {
        p: "Transit di Incheon merupakan salah satu sebab paling lazim soalan ini ditanya, dan jawapannya bergantung pada satu perkara sahaja: adakah anda meninggalkan kawasan transit antarabangsa?",
      },
      { h2: "Jika anda kekal di kawasan transit" },
      {
        p: "Sesiapa yang kekal di kawasan transit antarabangsa dan menaiki penerbangan sambungan tidak masuk ke Korea. Oleh itu, kebenaran masuk juga tidak diperlukan kerana tiada kemasukan berlaku.",
      },
      { h2: "Jika anda meninggalkan lapangan terbang" },
      {
        p: "Sesiapa yang melalui pemeriksaan imigresen untuk mengambil bagasi berdaftar, bermalam di luar lapangan terbang atau melawat bandar di antara dua penerbangan, dianggap masuk ke negara itu. Dalam keadaan ini, K-ETA (atau pengecualian yang berkuat kuasa bagi negara yang dikecualikan) menjadi penentu, sama seperti semasa bercuti.",
      },
      { h2: "Transit yang panjang lebih rumit" },
      {
        ul: [
          "Bagasi yang tidak didaftarkan terus ke destinasi akhir memaksa anda masuk ke negara itu",
          "Transit dengan bermalam di hotel di luar lapangan terbang dikira sebagai kemasukan",
          "Pertukaran terminal yang memerlukan anda melalui pemeriksaan imigresen semula dikira sebagai kemasukan",
        ],
      },
      {
        note: `Pastikan perkara ini sebelum membuat tempahan, bukan di kaunter transit. Dengan pasport Brunei, jika terdapat kemungkinan anda akan meninggalkan lapangan terbang, mohon K-ETA lebih awal dan bawa bersama kebenaran tersebut: ia sah selama ${F.validYears} tahun, jadi ia tidak akan sia-sia.`,
      },
      { source: { label: "K-ETA official portal", url: F.officialUrl } },
    ],
  },

  /* ── border-questions ── */
  {
    slug: "pemeriksaan-sempadan-ketibaan",
    enSlug: "border-questions",
    added: ADDED,
    title: "Apa yang menanti anda selepas tiba di Korea",
    description:
      "Pemeriksaan imigresen, kuarantin dan kastam ialah tiga pemeriksaan yang berasingan. Mereka yang tahu apa yang ditanya oleh setiap satu akan melaluinya dalam sepuluh minit, bukan sejam.",
    related: ["ketibaan-di-korea", "kad-ketibaan-dan-e-gate", "ubat-ubatan-semasa-perjalanan"],
    blocks: [
      {
        p: "Pelawat yang tiba melalui tiga pemeriksaan yang dikendalikan oleh tiga pihak berkuasa yang berbeza. Setiap satu bertanya tentang perkara yang berlainan dan mempunyai borangnya sendiri.",
      },
      { h2: "1. Pemeriksaan imigresen" },
      {
        ul: [
          "Berapa lama dan di mana anda akan tinggal",
          "Sama ada anda memiliki tiket penerbangan seterusnya atau tiket pergi balik",
          "Tujuan lawatan",
          "Cap jari dan gambar wajah, bagi kebanyakan pelawat yang tiba",
        ],
      },
      {
        p: "Di sinilah tempoh tinggal yang dibenarkan ditetapkan. K-ETA yang sah, yang wajib bagi pasport Brunei, membawa anda ke kaunter ini; ia tidak menentukan keputusannya.",
      },
      { h2: "2. Kuarantin" },
      {
        p: `Korea memeriksa pelawat yang tiba bagi produk berasaskan haiwan dan tumbuhan. Ini bukan sekadar formaliti: sesiapa yang tidak mengisytiharkannya berisiko dikenakan denda sehingga ${QUARANTINE_MAX_FINE} di bawah ${QUARANTINE_LAW}.`,
      },
      { h2: "3. Kastam" },
      {
        p: `Semua pelawat membuat pengisytiharan barangan peribadi mereka. Barangan yang melebihi had ${F.customsGoodsAllowance} perlu dikenakan duti.`,
      },
      { h2: "Apa yang perlu disediakan sebelum mendarat" },
      {
        ul: [
          "Alamat lengkap penginapan di Korea",
          "Butiran penerbangan sambungan",
          "Jawapan yang jujur kepada soalan tentang makanan dan tumbuhan dalam bagasi",
        ],
      },
      { source: SRC_QIA },
      {
        note: "Jika anda tidak pasti sama ada sesuatu perlu diisytiharkan, isytiharkannya. Mereka yang mengisytiharkan sesuatu yang akhirnya dibenarkan tidak perlu bimbang tentang sebarang penalti.",
      },
    ],
  },

  /* ── quarantine ── */
  {
    slug: "kuarantin-makanan",
    enSlug: "quarantine",
    added: ADDED,
    title: "Kuarantin di Korea: daging, tumbuhan dan denda kerana tidak mengisytiharkan",
    description: `Sesiapa yang tidak mengisytiharkan produk berasaskan haiwan atau tumbuhan semasa tiba di Korea berisiko dikenakan denda sehingga ${QUARANTINE_MAX_FINE}.`,
    related: ["ketibaan-di-korea", "ubat-ubatan-semasa-perjalanan", "elaun-kastam-korea"],
    blocks: [
      {
        p: "Korea telah memperketat kuarantin sempadan dengan ketara akibat demam babi Afrika dan penyakit haiwan yang lain. Produk daging dalam bagasi merupakan salah satu laluan penyebaran penyakit tersebut, dan peraturan ini dikuatkuasakan semasa ketibaan.",
      },
      { h2: "Penalti" },
      {
        p: `Sesiapa yang tidak membuat pengisytiharan kuarantin boleh didenda sehingga ${QUARANTINE_MAX_FINE} di bawah ${QUARANTINE_LAW}. Denda dikenakan atas kegagalan mengisytiharkan itu sendiri, bukan hanya atas barangan yang didapati dilarang.`,
      },
      { h2: "Apa yang perlu diisytiharkan" },
      {
        ul: [
          "Daging dan produk daging dalam semua bentuk, termasuk yang disalai, dikeringkan atau ditinkan",
          "Produk tenusu dan telur",
          "Buah-buahan segar, sayur-sayuran, biji benih dan kekacang",
          "Tumbuhan, tanah dan barangan yang dilekati tanah",
          "Haiwan hidup dan apa-apa yang telah digunakan bersama haiwan",
        ],
      },
      { h2: "Apa yang disangka tidak berbahaya oleh pelawat, tetapi sebenarnya tidak" },
      {
        ul: [
          "Daging proses atau daging kering yang dibeli di lapangan terbang berlepas",
          "Makanan buatan sendiri yang disediakan oleh keluarga",
          "Daging kering dalam paket mi segera",
          "Buah-buahan dari dalam pesawat",
        ],
      },
      { h2: "Peraturan yang melindungi anda" },
      {
        p: "Mengisytiharkan tidak dikenakan sebarang kos. Jika barangan itu dibenarkan, anda boleh menyimpannya; jika tidak, ia akan dimusnahkan dan perkara itu selesai. Denda dikenakan kepada mereka yang tidak mengisytiharkan, jadi berdiam diri tidak pernah menjadi pilihan terbaik.",
      },
      { source: SRC_QIA },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "elaun-kastam-korea",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Had elaun kastam semasa masuk ke Korea",
    description: `Had am ialah ${F.customsGoodsAllowance}, dengan had berasingan bagi alkohol, tembakau dan minyak wangi. Mereka yang berumur di bawah ${F.customsAgeMin} tahun tidak layak bagi had alkohol dan tembakau.`,
    related: ["ketibaan-di-korea", "wang-dan-tip", "bayaran-balik-cukai-korea", "merokok-vape-alkohol"],
    blocks: [
      {
        p: "Kastam dan kuarantin adalah dua perkara yang berbeza. Kuarantin bertanya sama ada barangan itu membawa risiko kesihatan; kastam bertanya sama ada duti perlu dibayar. Kedua-duanya diisytiharkan semasa ketibaan, dan melepasi satu pemeriksaan tidak bermakna yang satu lagi telah dipenuhi.",
      },
      { h2: "Had elaun" },
      {
        ul: [
          `Barangan am: jumlah nilai ${F.customsGoodsAllowance}`,
          `Alkohol: jumlah sehingga ${F.customsAlcoholLitres} liter dan ${F.customsAlcoholValue}, dikira berasingan daripada had am`,
          `Tembakau: ${F.customsCigarettes} batang rokok`,
          `Minyak wangi: ${F.customsPerfumeMl} ml`,
        ],
      },
      { h2: "Had umur" },
      {
        p: `Pelawat yang berumur di bawah ${F.customsAgeMin} tahun, dikira berdasarkan tahun lahir dan bukan tarikh hari jadi, tidak layak bagi had alkohol dan tembakau. Di sinilah keluarga sering tersilap apabila mengharapkan had elaun anak remaja mereka.`,
      },
      { h2: "Jika anda melebihi had" },
      {
        p: "Isytiharkannya. Duti dan cukai akan dikira berdasarkan jumlah yang melebihi had. Kegagalan mengisytiharkan barangan yang melebihi had merupakan masalah berasingan, tidak bergantung pada cukai itu sendiri, dan akan menelan kos yang lebih tinggi.",
      },
      { source: { label: "Korea Customs Service — Duty-free allowance for travellers", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8028&cntntsId=2716" } },
      {
        note: "Pembelian di kedai bebas cukai dalam perjalanan ke Korea juga dikira dalam had elaun. Pembelian di zon berlepas yang terkawal tidak mengecualikannya daripada had tersebut.",
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "keluar-dan-masuk-semula",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Meninggalkan Korea dan kembali dengan K-ETA yang sama",
    description: `K-ETA sah selama ${F.validYears} tahun untuk kemasukan berulang; ia tidak perlu dipohon sebelum setiap perjalanan. Tempoh tinggal ditetapkan semula pada setiap kemasukan.`,
    related: ["ketibaan-di-korea", "bayaran-balik-cukai-korea", "cecair-dan-power-bank"],
    blocks: [
      {
        p: `K-ETA sah selama ${F.validYears} tahun dan untuk kemasukan berulang. Oleh itu, perjalanan singkat keluar dari Korea dan kembali semula tidak memerlukan permohonan baharu. Namun, setiap kemasukan dinilai secara berasingan dan pihak berkuasa sempadan menetapkan tempoh tinggal yang dibenarkan pada setiap kali.`,
      },
      {
        note: `Dengan pasport Brunei, anda memerlukan K-ETA bagi perjalanan ini juga dan boleh menggunakan K-ETA yang sama berulang kali selagi ia sah. Menurut halaman rasmi negara yang layak, tempoh tinggal bagi pasport Brunei ialah ${STAY_BRUNEI}.`,
      },
      { source: SRC_STAY },
      { h2: "Apa yang tidak ditetapkan semula" },
      {
        ul: [
          "Pengaturan pengecualian visa itu sendiri: pengaturan 30 hari tidak boleh ditukar menjadi tempat tinggal tetap melalui kemasukan berulang",
          "Tempoh sah K-ETA anda: ia tetap tamat pada tarikh asal",
          "Rekod tentang cara anda menggunakannya setakat ini",
        ],
      },
      { h2: "Lawatan berulang menarik perhatian" },
      {
        p: "Seperti kebanyakan negara, Korea menganggap kemasukan tanpa visa sebagai kemasukan untuk tujuan lawatan. Sesiapa yang keluar selama beberapa hari dan kembali setiap kali tempoh tinggal yang dibenarkan tamat akan direkodkan dalam sistem, dan pihak berkuasa sempadan boleh menolak kemasukan walaupun dengan K-ETA yang sah.",
      },
      { h2: "Apa yang perlu disediakan semasa masuk semula" },
      {
        ul: [
          "Tiket penerbangan seterusnya atau tiket pergi balik",
          "Alamat penginapan di Korea",
          "Bukti bahawa anda akan pulang ke negara sendiri: pekerjaan, pengajian, keluarga",
        ],
      },
      { source: SRC_PORTAL },
    ],
  },

  /* ── travel-authorisations-compared ── */
  {
    slug: "perbandingan-kebenaran-perjalanan",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Kebenaran perjalanan yang manakah anda perlukan? Perbandingan NZeTA, eVisitor, K-ETA, ESTA dan lain-lain",
    description:
      "Nama yang hampir sama, peraturan yang sangat berbeza. Sistem mana yang terpakai bagi destinasi mana, berapa kosnya dan kesilapan yang timbul akibat mengelirukannya.",
    related: ["kos-keta", "tempoh-tinggal-korea", "laman-rasmi-keta"],
    blocks: [
      {
        p: "Dari luar, kebenaran perjalanan elektronik kelihatan seakan-akan sama. Hakikatnya tidak. Setiap negara mengendalikan sistemnya sendiri dengan senarai negara layak, harga dan konsep dokumennya tersendiri: sesetengah kebenaran ialah visa, manakala yang lain secara jelas bukan visa.",
      },
      {
        p: `Halaman ini menunjukkan perbezaannya. Bagi Korea Selatan, kebenaran tersebut ialah K-ETA dengan yuran ${F.fee}.`,
      },
      {
        note: "Satu peraturan terpakai di semua tempat: permohonan dibuat di laman web kerajaan yang berkenaan dan tiada perantara yang dapat mempercepat keputusan. Laman web yang mengenakan bayaran beberapa kali ganda yuran rasmi akan mengisi borang yang sama bagi pihak anda.",
      },
      { h2: "Korea Selatan: K-ETA" },
      {
        p: `Yurannya ${F.fee} dan sah selama ${F.validYears} tahun. Sesetengah kewarganegaraan dikecualikan buat sementara sehingga ${EXEMPT_UNTIL}, tetapi Brunei tidak termasuk dalam kumpulan tersebut: dengan pasport Brunei, K-ETA diperlukan. Tempoh anda boleh tinggal ditentukan oleh pengaturan pengecualian visa bagi kewarganegaraan anda, bukan oleh K-ETA itu sendiri: lazimnya ${STAY_RANGE}.`,
      },
      { h2: "New Zealand: NZeTA" },
      {
        p: "Kebenaran awal bagi pasport yang dikecualikan daripada visa, bukan visa. Harganya terdiri daripada dua bahagian: yuran permohonan dan caj berasingan untuk pemuliharaan alam semula jadi dan pelancongan. Oleh itu, jumlah keseluruhan berbeza mengikut sumber.",
      },
      { h2: "Australia: eVisitor atau ETA" },
      {
        p: "Australia menggunakan dua sistem bergantung pada pasport. eVisitor (subclass 651) ialah visa dan percuma. ETA (subclass 601) ialah alternatif berbayar dan dipohon melalui aplikasi rasmi.",
      },
      { h2: "United Kingdom: ETA" },
      {
        p: "Terpakai bagi lawatan sehingga 6 bulan ke United Kingdom, Jersey, Guernsey dan Isle of Man. GOV.UK menyatakan harganya £20. Ia dipohon melalui perkhidmatan rasmi.",
      },
      {
        source: {
          label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
          url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
        },
      },
      { h2: "Amerika Syarikat: ESTA, dan Kanada: eTA" },
      {
        p: "Kedua-dua negara mengendalikan sistem yang setara bagi pelawat yang dikecualikan daripada visa. Kami tidak menyatakan yurannya di sini kerana semasa halaman ini ditulis, jumlah terkini tidak dapat disahkan daripada sumber rasmi, dan harga yang lapuk lebih buruk daripada tiada harga langsung. Semak terus di laman web rasmi, dan hanya di sana.",
      },
      {
        ul: [
          "Amerika Syarikat: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Kesilapan yang benar-benar menelan kos" },
      {
        ul: [
          "Menyangka satu kebenaran meliputi perjalanan ke beberapa negara. Setiap destinasi perlu dinilai secara berasingan, termasuk transit yang memerlukan anda meninggalkan lapangan terbang.",
          "Menyangka ia ialah visa. Sesetengah kebenaran ialah visa, yang lain tidak, dan perbezaan itu menentukan apa yang boleh anda lakukan di negara destinasi.",
          "Menyangka harga yang dinyatakan adalah muktamad. Beberapa sistem mengenakan caj tambahan atau jumlah yang berbeza bergantung pada cara permohonan dibuat.",
          "Memohon melalui perantara berbayar dengan sangkaan ia lebih cepat. Ia melibatkan borang yang sama dan keputusan yang sama.",
        ],
      },
      { h2: "Semak pasport anda sendiri, bukan ringkasan" },
      {
        p: "Senarai negara yang layak sentiasa berubah, dan mereka yang memiliki dua pasport sering mendapat dua jawapan yang berbeza. Setiap sistem yang disebut di atas menyediakan cara semakan rasmi. Gunakannya bagi pasport yang benar-benar digunakan untuk perjalanan.",
      },
    ],
  },
];
