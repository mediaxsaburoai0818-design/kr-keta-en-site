import { FACTS as F, type LangContent } from "./_schema";

/** 表記のローカライズ。⚠️ 値は FACTS と同じものを指す（別の数字を書かない）。 */
const EXEMPT_UNTIL = "31 Disember 2027"; // = F.exemptionUntilExtended
const DECISION = "72 jam"; // = F.decisionTypical
const USD_APPROX = "kira-kira US$7–8"; // = F.feeUsdApprox
const STAY_RANGE = "30 hingga 90 hari"; // = F.stayRange
const STAY_BN = "30 hari"; // = F.stayByCountry.brunei
const CHECKED = "19 Disember 2026";

const SRC_EXTENSION = {
  label: "K-ETA notice — Extension of the temporary K-ETA exemption (23 Nov 2026)",
  url: F.exemptionExtensionNoticeUrl,
};
const SRC_LIST = {
  label: "Embassy of the Republic of Korea — List of countries temporarily exempted from K-ETA",
  url: F.exemptionListUrl,
};
const SRC_STAY = {
  label: "K-ETA — Eligible countries and allowed period of stay",
  url: F.stayByCountryUrl,
};

/**
 * マレー語（/ms/）。読者＝ブルネイのパスポート保持者（ブルネイの標準マレー語・「anda」）。マレーシア読者には1行だけ触れる。
 *
 * ⚠️ ブルネイは K-ETA 一時免除の22か国・地域に**入っていない**（韓国大使館の一覧・2026-12-19確認）。
 *    読者にとっての事実は「ブルネイ旅券なら搭乗前に K-ETA が必要」（17歳以下・65歳以上〔入国日基準〕、査証所持者を除く）。
 *    マレーシアも免除一覧に無い → K-ETA が必要（滞在日数は F に無いので書かない）。
 * ⚠️ 滞在日数は F.stayByCountry.brunei（30日）。判断は入国審査官。
 * ⚠️ 数値は F（data/facts.ts）から入れる。
 */
export const ms: LangContent = {
  code: "ms",
  htmlLang: "ms",
  label: "Bahasa Melayu",
  audience: "Brunei Darussalam",
  meta: {
    title: "Dengan pasport Brunei, anda memerlukan K-ETA sebelum menaiki pesawat — fi, tempoh dan pengecualian",
    description: `Dengan pasport Brunei, anda memerlukan K-ETA sebelum menaiki pesawat ke Korea Selatan: Brunei tidak tersenarai dalam negara yang mendapat pengecualian sementara. Fi rasmi ${F.fee}, sah selama ${F.validYears} tahun, permohonan hanya di ${F.officialHost}.`,
  },
  header: {
    site: "Panduan K-ETA",
    tagline: "Korea Selatan · Kebenaran Perjalanan Elektronik (K-ETA)",
    official: "Laman rasmi",
  },
  hero: {
    eyebrow: "Korea Selatan · Kebenaran Perjalanan Elektronik · K-ETA",
    h1Before: "Dengan pasport Brunei, ",
    h1Highlight: "anda memerlukan K-ETA",
    h1After: " sebelum menaiki pesawat",
    lead: `Korea Selatan telah menggantung sementara kewajipan K-ETA bagi negara dan wilayah tertentu sehingga ${EXEMPT_UNTIL}, namun Brunei tidak termasuk dalam senarai tersebut. Dengan pasport Brunei, anda perlu mendapatkan K-ETA sebelum menaiki pesawat, kecuali jika pada tarikh masuk anda berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, atau anda melawat dengan visa. Fi rasmi: ${F.fee}; tempoh sah: ${F.validYears} tahun.`,
    ctaPrimary: "Mohon di laman rasmi",
    ctaSecondary: "Adakah saya benar-benar memerlukan K-ETA?",
    disclaimer: "Panduan bebas · tiada kaitan dengan Kerajaan Korea Selatan · Dikemas kini",
    imageAlt: "Bumbung melengkung istana Korea dengan latar langit kota Seoul",
  },
  stats: [
    { v: "Wajib", l: "sebelum berlepas", s: "bagi pasport Brunei" },
    { v: F.fee, l: "Fi rasmi", s: USD_APPROX },
    { v: `${F.validYears} tahun`, l: "Tempoh sah", s: "kemasukan berulang" },
    { v: DECISION, l: "Keputusan", s: `mohon sekurang-kurangnya ${DECISION} lebih awal` },
  ],
  whatIs: {
    h2: "Adakah saya memerlukan K-ETA dengan pasport Brunei? Ya atau tidak?",
    p1: `Ya. Bagi menggalakkan pelancongan, Korea Selatan telah menggantung kewajipan K-ETA bagi negara dan wilayah tertentu, dan pengecualian ini telah dilanjutkan lebih daripada sekali; menurut notis rasmi bertarikh 23 November 2026, pengecualian ini berkuat kuasa sehingga ${EXEMPT_UNTIL}. Walau bagaimanapun, Brunei tidak tersenarai dalam senarai negara yang dikecualikan yang diterbitkan oleh Kedutaan Republik Korea. Dengan pasport Brunei, anda memerlukan K-ETA yang telah diluluskan sebelum menaiki pesawat.`,
    p2: `K-ETA tidak diperlukan bagi mereka yang pada tarikh masuk berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, dan juga bagi mereka yang melawat dengan visa. Permohonan hanya dibuat di ${F.officialHost} atau melalui aplikasi rasmi. Semakan muktamad ialah notis yang dipaparkan dalam permohonan rasmi selepas halaman data pasport diimbas: pasport yang dikecualikan akan ditandakan di situ. Pemegang pasport Malaysia juga memerlukan K-ETA, kerana Malaysia tidak tersenarai dalam senarai negara yang dikecualikan.`,
  },
  features: [
    {
      h: "Pengecualian: umur dan visa",
      p: `K-ETA tidak diwajibkan bagi mereka yang pada tarikh masuk berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, dan juga bagi mereka yang masuk dengan visa. Mereka perlu mengisi kad ketibaan (juga tersedia dalam bentuk elektronik).`,
    },
    {
      h: "K-ETA tidak menentukan tempoh tinggal",
      p: `K-ETA hanya membenarkan anda menaiki pesawat. Tempoh tinggal ditentukan oleh peraturan pengecualian visa mengikut kewarganegaraan (lazimnya ${STAY_RANGE}; bagi pasport Brunei ${STAY_BN}); keputusan kemasukan dibuat oleh pegawai imigresen di sempadan.`,
    },
    {
      h: "Hanya saluran rasmi yang sah",
      p: `Permohonan dibuat hanya di ${F.officialHost} dan melalui aplikasi rasmi. Fi rasmi ialah ${F.fee}. Laman yang mengenakan bayaran jauh lebih tinggi ialah pihak perantara.`,
    },
  ],
  eligibility: {
    h2: "Apa yang perlu dilakukan sekarang",
    lead: `Jawapannya bergantung pada pasport, umur pada tarikh masuk dan cara kemasukan. Kedutaan Republik Korea telah menerbitkan senarai negara dan wilayah yang dikecualikan sehingga ${EXEMPT_UNTIL}; Brunei tidak tersenarai. Pengesahan muktamad ialah notis yang dipaparkan dalam permohonan rasmi (di laman web atau aplikasi) selepas pasport diimbas.`,
    th: ["Keadaan anda", "Perlukah K-ETA?", "Tindakan", "Kos"],
    rows: [
      [
        "Pasport Brunei, masuk tanpa visa",
        "Ya",
        `Mohon di ${F.officialHost} atau melalui aplikasi rasmi, sekurang-kurangnya ${DECISION} sebelum berlepas`,
        F.fee,
      ],
      [
        `Pasport Brunei, berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas pada tarikh masuk`,
        "Tidak",
        "Isi kad ketibaan (juga dalam bentuk elektronik); permohonan secara sukarela dibenarkan",
        "0 tanpa permohonan",
      ],
      [
        "Pasport Malaysia, masuk tanpa visa",
        "Ya",
        `Mohon di ${F.officialHost}; Malaysia juga tidak tersenarai dalam senarai negara yang dikecualikan`,
        F.fee,
      ],
      [
        `Pasport negara yang dikecualikan (contohnya Singapura), masuk sehingga ${EXEMPT_UNTIL}`,
        "Tidak",
        "Boleh melawat tanpa permohonan; permohonan secara sukarela dibenarkan",
        "0 tanpa permohonan",
      ],
      ["Pasport tanpa pengecualian visa, atau lawatan dengan visa", "Tidak berkaitan", "Anda memerlukan visa, bukan K-ETA", "mengikut visa"],
    ],
    note: `Senarai 22 negara dan wilayah yang dikecualikan telah diterbitkan oleh Kedutaan Republik Korea dan Brunei tidak tersenarai di dalamnya. Angka 67 yang sering disebut ialah, menurut soalan lazim rasmi, bilangan negara dan wilayah pengecualian visa yang tertakluk kepada K-ETA, bukan bilangan negara yang dikecualikan daripada K-ETA. Notis rasmi lanjutan tidak menyenaraikan negara: mereka yang dikecualikan akan menerima notis apabila mengimbas halaman data pasport dalam permohonan di ${F.officialHost}. Disemak pada ${CHECKED}.`,
  },
  steps: {
    h2: "Langkah-langkah",
    items: [
      {
        h: "Semak sama ada permohonan diperlukan",
        p: `Bagi pasport Brunei, permohonan diperlukan, kecuali dalam keadaan pengecualian umur dan visa. Apabila anda memulakan permohonan di ${F.officialHost} atau melalui aplikasi rasmi dan mengimbas halaman data pasport, notis akan menunjukkan sama ada pasport anda dikecualikan.`,
      },
      {
        h: "Gunakan laman rasmi atau aplikasi rasmi",
        p: `Saluran yang sah hanyalah ${F.officialHost} dan aplikasi rasmi. Fi rasmi ialah ${F.fee}; harga yang lebih tinggi termasuk caj perkhidmatan mengisi borang.`,
      },
      {
        h: "Muat naik gambar dan buat bayaran",
        p: "Masukkan butiran pasport, gambar wajah dan maklumat perjalanan, kemudian bayar dengan kad. Semua butiran mesti sepadan sepenuhnya dengan pasport.",
      },
      {
        h: "Berlepas hanya selepas menerima keputusan",
        p: `Penilaian lazimnya mengambil masa sehingga ${DECISION}, tanpa jaminan. Jangan tangguhkan permohonan hingga hari berlepas; kelulusan juga tidak menjamin kemasukan ke negara tersebut.`,
      },
    ],
    cta: `Pergi ke ${F.officialHost}`,
  },
  rules: {
    h2: "Apa yang dibenarkan dan tidak dibenarkan",
    allowedH: "Dibenarkan",
    allowed: [
      "Pelancongan serta lawatan kepada keluarga dan rakan",
      "Lawatan perniagaan jangka pendek, seperti mesyuarat dan persidangan",
      "Kemasukan berulang dalam tempoh sah",
      "Pemegang K-ETA tidak perlu mengisi kad ketibaan",
    ],
    deniedH: "Tidak dibenarkan",
    denied: [
      "Bekerja untuk mendapatkan pendapatan di Korea Selatan",
      "Tinggal melebihi tempoh yang dibenarkan oleh pengecualian visa",
      "Menggunakan K-ETA sebagai ganti visa (tanpa pengecualian visa, visa tetap diperlukan)",
      "Memohon melalui laman tidak rasmi kerana kelihatan lebih cepat",
    ],
  },
  border: {
    h2: "Selepas ketibaan",
    p: "Gunakan pasport yang sama seperti yang dinyatakan dalam permohonan: kebenaran dikaitkan secara elektronik dengan dokumen tersebut dan tiada apa-apa yang perlu dicetak. Tempoh tinggal ditentukan oleh peraturan pengecualian visa; keputusannya dibuat oleh pegawai imigresen di sempadan dan K-ETA yang diluluskan tidak menjamin kemasukan. Pemegang K-ETA tidak perlu mengisi kad ketibaan; mereka yang tidak memilikinya (contohnya kerana pengecualian umur atau lawatan dengan visa) perlu mengisinya, termasuk dalam bentuk elektronik.",
  },
  faq: {
    h2: "Soalan lazim",
    items: [
      {
        q: "Adakah saya memerlukan K-ETA dengan pasport Brunei?",
        a: `Ya. Dengan pasport Brunei, anda memerlukan K-ETA sebelum menaiki pesawat, kecuali jika pada tarikh masuk anda berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, atau anda melawat dengan visa. Brunei tidak tersenarai dalam senarai negara yang dikecualikan yang diterbitkan oleh Kedutaan Republik Korea; semakan muktamad ialah notis yang dipaparkan selepas pasport diimbas dalam permohonan rasmi di ${F.officialHost}.`,
      },
      {
        q: `Adakah pengecualian yang dilanjutkan sehingga ${EXEMPT_UNTIL} terpakai kepada Brunei?`,
        a: "Tidak. Lanjutan ini hanya terpakai kepada negara dan wilayah yang sudah pun dikecualikan, dan Brunei tidak termasuk di dalamnya. Sebarang perubahan hanya boleh diambil kira apabila dinyatakan dalam notis rasmi.",
      },
      {
        q: "Berapa awal saya patut memohon?",
        a: `Sebaik sahaja perjalanan anda pasti, dan selewat-lewatnya ${DECISION} sebelum berlepas. Keputusan lazimnya diterima dalam tempoh ini, tanpa jaminan, dan tiada proses segera.`,
      },
      {
        q: "Berapakah kos K-ETA?",
        a: `Fi rasmi ialah ${F.fee} (${USD_APPROX}) dan dibayar dengan kad semasa permohonan. Harga yang jauh lebih tinggi datang daripada pihak perantara.`,
      },
      {
        q: "Berapa lamakah tempoh sahnya?",
        a: `${F.validYears} tahun dari tarikh dikeluarkan, atau sehingga tamat tempoh pasport jika lebih awal. Kemasukan berulang dibenarkan dalam tempoh ini.`,
      },
      {
        q: "Berapa lamakah saya boleh tinggal?",
        a: `Perkara ini tidak ditentukan oleh K-ETA, tetapi oleh peraturan pengecualian visa mengikut kewarganegaraan (lazimnya ${STAY_RANGE}; bagi pasport Brunei, laman rasmi menyatakan ${STAY_BN}). Tempoh sebenar ditetapkan oleh pegawai imigresen di sempadan.`,
      },
      {
        q: "Adakah K-ETA suatu visa?",
        a: "Tidak. K-ETA ialah kebenaran awal bagi mereka yang sudah boleh masuk tanpa visa. Tanpa pengecualian visa, visa diperlukan.",
      },
    ],
  },
  cta: {
    h2: "Mohon di laman rasmi",
    p: `Saluran yang sah hanyalah ${F.officialHost} dan aplikasi rasmi. Panduan ini adalah bebas dan tidak menerima permohonan.`,
    button: `Buka ${F.officialHost}`,
  },
  footer: {
    disclaimer: `Panduan bebas. Tiada sebarang kaitan dengan Kerajaan Korea Selatan, pihak imigresen atau ${F.officialHost}. Kami tidak menerima permohonan: permohonan mesti dibuat hanya melalui saluran rasmi.`,
  },
  ui: {
    updated: "Dikemas kini",
    backToTop: "Kembali ke atas",
    languages: "Bahasa",
    articles: "Topik lain",
    readMore: "Baca lagi",
    updatedLabel: "19 Disember 2026",
  },
  pages: [
    {
      slug: "kos-keta",
      title: "Berapakah kos K-ETA — dan di mana bayaran dibuat?",
      description:
        "Fi rasmi, siapa yang perlu membayarnya dengan pasport Brunei dan mengapa sesetengah laman mengenakan bayaran yang jauh lebih tinggi.",
      blocks: [
        { h2: "Sebelum fi: adakah permohonan diwajibkan?" },
        {
          p: `Bagi pasport Brunei, ya: Brunei tidak tersenarai dalam senarai negara yang dikecualikan, oleh itu K-ETA dan fi adalah wajib, kecuali bagi mereka yang pada tarikh masuk berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, dan mereka yang melawat dengan visa. Pastikan perkara ini terlebih dahulu, kemudian barulah fikirkan tentang fi.`,
        },
        { h2: "Fi rasmi" },
        {
          p: `Fi ialah ${F.fee} (${USD_APPROX}). Ini ialah jumlah yang dibayar kepada pihak berkuasa Korea. Tiada kos wajib yang lain.`,
        },
        { h2: "Mengapa harga yang lebih tinggi terdapat di internet" },
        {
          p: `Laman yang mengenakan bayaran jauh melebihi ${F.fee} lazimnya ialah pihak perantara yang mengenakan caj untuk mengisi borang. Ini tidak mempercepatkan penilaian dan tidak meningkatkan peluang kelulusan.`,
        },
        {
          ul: [
            `Laman rasmi: ${F.officialHost}`,
            "Tiada proses segera berbayar secara rasmi",
            "Fi dibayar sekali bagi setiap K-ETA yang dikeluarkan dan tidak dikembalikan",
          ],
        },
        {
          note: "Kesilapan paling mahal bukanlah memilih penyedia yang salah, tetapi membayar kepada pihak perantara atau berlepas tanpa K-ETA apabila ia diwajibkan. Semak dahulu, kemudian bayar di laman rasmi.",
        },
      ],
    },
    {
      slug: "dokumen-keta",
      title: "Apa yang diperlukan untuk memohon K-ETA",
      description: "Butiran yang benar-benar diperlukan dan syarat gambar.",
      blocks: [
        { h2: "Apa yang diperlukan" },
        {
          ul: [
            "Pasport yang sah (nombor dan tarikh tamat tempoh dimasukkan)",
            "Gambar wajah digital (dimuat naik dalam permohonan)",
            "Alamat e-mel yang boleh dihubungi",
            "Penginapan di Korea (nama dan alamat)",
            "Kaedah pembayaran (kad kredit)",
          ],
        },
        { h2: "Syarat gambar" },
        {
          p: "Gambar mestilah terkini, dari hadapan dan berlatar belakang satu warna. Menurut soalan lazim rasmi: berwarna, dalam format JPG, tidak melebihi 20 MB, tanpa topi, selendang atau cermin mata hitam, wajah dari hadapan (kira-kira 75 % daripada gambar), mata terbuka dan memandang ke kamera. Pilihan paling selamat ialah dinding putih dan pencahayaan yang sekata.",
        },
        { h2: "Jika penginapan belum ditetapkan" },
        {
          p: "Nyatakan penginapan yang dirancang. Perubahan kemudian tidak membatalkan K-ETA yang telah dikeluarkan. Yang penting ialah tidak membiarkan ruangan kosong dan tidak memberikan alamat rekaan.",
        },
        {
          note: "Masukkan nama tepat seperti yang tertera dalam pasport. Jika terdapat perbezaan, syarikat penerbangan mungkin tidak dapat menemui kebenaran anda semasa daftar masuk.",
        },
      ],
    },
    {
      slug: "tempoh-pemprosesan-keta",
      title: "Berapa lamakah pemprosesan K-ETA?",
      description:
        "Maksud sebenar “lazimnya dalam 72 jam“, apa yang melambatkan penilaian dan mengapa tiada pilihan segera.",
      blocks: [
        { h2: "Maklumat rasmi" },
        {
          p: `Menurut maklumat rasmi, keputusan lazimnya diterima dalam tempoh ${DECISION}. Ini ialah anggaran, bukan jaminan. Pada musim permintaan tinggi, tempohnya mungkin lebih lama.`,
        },
        { h2: "Apa yang melambatkan penilaian" },
        {
          ul: [
            "Butiran yang tidak sepadan dengan pasport",
            "Gambar yang tidak memenuhi syarat dan perlu dimuat naik semula",
            "Penolakan kemasukan atau tinggal melebihi tempoh sebelum ini",
            "Peningkatan bilangan permohonan menjelang musim cuti dan hari kelepasan",
          ],
        },
        { h2: "Tiada proses segera berbayar" },
        {
          p: "Pihak berkuasa tidak menawarkan penilaian segera. Pihak yang mengiklankannya hanya mempercepatkan pengisian borang mereka sendiri, tetapi tidak mengubah giliran penilaian.",
        },
        {
          note: `Jangan memohon sehari sebelum berlepas. Bagi pasport Brunei, masa yang sesuai ialah sebaik sahaja perjalanan pasti, dan selewat-lewatnya ${DECISION} sebelum berlepas.`,
        },
      ],
    },
    {
      slug: "tempoh-sah-keta",
      title: "Tempoh sah K-ETA dan apa yang berlaku dengan pasport baharu",
      description:
        "Berapa lama K-ETA yang dikeluarkan boleh digunakan, mengapa ia tidak lagi sah dengan pasport baharu dan bezanya dengan tempoh tinggal.",
      blocks: [
        { h2: "Tempoh sah" },
        {
          p: `K-ETA boleh digunakan selama ${F.validYears} tahun dari tarikh dikeluarkan dan membenarkan kemasukan berulang dalam tempoh tersebut. Jika pasport tamat tempoh lebih awal, K-ETA turut tamat bersamanya.`,
        },
        { h2: "Pasport baharu, K-ETA baharu" },
        {
          p: "Kebenaran ini dikaitkan dengan nombor pasport. Selepas pasport diperbaharui, hilang atau diganti, K-ETA asal tidak boleh digunakan lagi dan permohonan baharu perlu dibuat dengan pasport baharu. Perkara ini mudah terlepas pandang.",
        },
        { h2: "Tempoh sah bukan tempoh tinggal" },
        {
          p: `Kedua-duanya sering dikelirukan. ${F.validYears} tahun menunjukkan berapa lama kebenaran boleh digunakan, bukan berapa lama anda boleh tinggal bagi setiap kemasukan. Tempoh tinggal ditentukan oleh peraturan pengecualian visa dan lazimnya ${STAY_RANGE}.`,
        },
        {
          note: "Bilangan hari yang benar-benar dibenarkan kepada anda ditetapkan oleh pegawai imigresen di sempadan semasa ketibaan.",
        },
      ],
    },
    {
      slug: "status-keta",
      title: "Menyemak status K-ETA — jika e-mel tidak diterima",
      description:
        "Cara menyemak status permohonan dan di mana anda tidak sepatutnya memasukkan nombor pasport.",
      blocks: [
        { h2: "Keputusan dihantar melalui e-mel" },
        {
          p: "Selepas penilaian selesai, pemberitahuan akan dihantar. K-ETA dikaitkan secara elektronik dengan pasport dan tidak perlu dicetak. Walau bagaimanapun, tangkapan skrin mungkin berguna.",
        },
        { h2: "Jika e-mel tidak diterima" },
        {
          ul: [
            "Semak dahulu folder spam dan promosi",
            "Pastikan alamat yang dimasukkan tiada kesilapan ejaan",
            `Semak status menggunakan nombor permohonan di ${F.officialHost}`,
          ],
        },
        { h2: "Masukkan nombor pasport hanya di laman rasmi" },
        {
          p: `Satu-satunya tempat anda patut memasukkan nombor pasport ialah ${F.officialHost}. Pihak ketiga yang menawarkan “semakan status“ berbayar tidak diperlukan dan mengumpul butiran pasport anda.`,
        },
        {
          note: "Semasa daftar masuk, syarikat penerbangan menyemak status terus dalam sistem Korea. Oleh itu, tiada salinan bercetak bukanlah satu kelemahan.",
        },
      ],
    },
    {
      slug: "soalan-lazim-keta",
      title: "K-ETA: soalan lazim",
      description: "Jawapan ringkas kepada soalan yang paling kerap ditanya oleh pemegang pasport Brunei.",
      checked: CHECKED,
      blocks: [
        { h2: "Adakah saya memerlukan K-ETA atau tidak?" },
        {
          p: `Bagi pasport Brunei, ya, sebelum menaiki pesawat. Korea Selatan telah melanjutkan pengecualian sementara sehingga ${EXEMPT_UNTIL} bagi negara dan wilayah yang sudah pun dikecualikan (notis bertarikh 23 November 2026; pengecualian ini telah dilanjutkan sebelum ini juga), namun Brunei tidak tersenarai dalam senarai negara yang dikecualikan yang diterbitkan oleh Kedutaan Republik Korea. K-ETA tidak diperlukan bagi mereka yang pada tarikh masuk berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas, dan juga bagi mereka yang melawat dengan visa. Pengesahan muktamad ialah notis yang dipaparkan selepas pasport diimbas dalam permohonan rasmi.`,
        },
        { source: SRC_EXTENSION },
        { source: SRC_LIST },
        { h2: "Bagaimana dengan pasport Malaysia?" },
        {
          p: "K-ETA juga diperlukan. Malaysia tidak tersenarai dalam senarai negara yang dikecualikan; pengecualian umur dan visa yang sama terpakai.",
        },
        { h2: "Adakah K-ETA suatu visa?" },
        {
          p: "Tidak. K-ETA ialah kebenaran awal secara elektronik. Walaupun dengan kebenaran ini, keputusan kemasukan dibuat oleh pegawai imigresen di sempadan.",
        },
        { h2: "Berapa lamakah saya boleh tinggal?" },
        {
          p: `Ia ditentukan oleh peraturan pengecualian visa, lazimnya ${STAY_RANGE}; bagi pasport Brunei, laman rasmi menyatakan ${STAY_BN}. K-ETA sendiri tidak menetapkan tempoh ini.`,
        },
        { source: SRC_STAY },
        { h2: "Adakah saya memerlukannya semasa transit?" },
        {
          p: "Jika anda tidak masuk ke negara tersebut dan tidak meninggalkan kawasan transit, lazimnya tidak. Sesiapa yang meninggalkan lapangan terbang dikira masuk ke negara tersebut, dan oleh itu syarat kemasukan terpakai.",
        },
        { h2: "Bolehkah saya bekerja?" },
        {
          p: "Tidak. Pelancongan, lawatan dan lawatan perniagaan jangka pendek dibenarkan, tetapi bukan pekerjaan untuk mendapatkan pendapatan.",
        },
      ],
    },
    {
      slug: "tentang-kami",
      title: "Tentang kami dan maklumat laman",
      description: "Siapa yang mengendalikan panduan bebas mengenai K-ETA Korea Selatan ini.",
      blocks: [
        { h2: "Pengendali" },
        {
          p: "Laman ini ialah panduan bebas mengenai kebenaran perjalanan elektronik Korea Selatan (K-ETA). Kami bukan agensi kerajaan dan tiada sebarang kaitan dengan Kerajaan Korea Selatan atau pihak imigresen. Pengendali: MediaX Co., Ltd. (Jepun). Hubungi: webmaster@mediax.biz",
        },
        { h2: "Apa yang tidak kami lakukan" },
        {
          ul: [
            "Kami tidak menerima permohonan.",
            "Kami tidak mengenakan fi permohonan.",
            "Kami tidak memberikan nasihat undang-undang atau imigresen.",
          ],
        },
        { h2: "Mengenai ketepatan maklumat" },
        {
          p: "Semua maklumat berdasarkan sumber rasmi pada tarikh yang dinyatakan. Peraturan boleh berubah; laman rasmi sentiasa menjadi rujukan utama. Kami mengalu-alukan pemberitahuan tentang sebarang kesilapan dan akan membetulkannya.",
        },
      ],
    },
    {
      slug: "privasi",
      title: "Dasar privasi",
      description: "Data yang diproses oleh laman ini, tujuannya dan hak-hak anda.",
      blocks: [
        { h2: "Ringkasan" },
        {
          p: "Laman ini terdiri daripada halaman maklumat statik. Tiada pendaftaran, tiada jualan dan tiada pengumpulan butiran pasport. Data peribadi diproses hanya setakat yang diperlukan secara teknikal.",
        },
        { h2: "Log pelayan" },
        {
          p: "Laman ini dikendalikan melalui perkhidmatan Cloudflare Pages. Semasa lawatan, alamat IP, tarikh dan masa, alamat yang diminta serta maklumat pelayar direkodkan bagi memastikan operasi yang stabil dan perlindungan daripada serangan.",
        },
        { h2: "Kuki dan statistik" },
        {
          p: "Kami tidak menggunakan kuki pengiklanan atau skrip penjejakan pihak ketiga. Sekiranya pengukuran trafik diperkenalkan pada masa hadapan, ia akan diterangkan terlebih dahulu dalam bahagian ini.",
        },
        { h2: "Pautan luar" },
        {
          p: "Halaman ini memaut ke laman rasmi yang tertakluk kepada dasar privasi masing-masing.",
        },
        { h2: "Hubungi" },
        { p: "Pertanyaan mengenai privasi: webmaster@mediax.biz" },
      ],
    },
    {
      slug: "terma",
      title: "Terma penggunaan",
      description: "Syarat-syarat penggunaan maklumat di laman ini.",
      blocks: [
        { h2: "Tujuan" },
        {
          p: "Kandungan ini bertujuan memberikan maklumat am mengenai K-ETA Korea Selatan. Ia bukan nasihat undang-undang atau imigresen dan tidak mewujudkan sebarang hubungan kontrak.",
        },
        { h2: "Tiada pemprosesan permohonan" },
        {
          p: "Kami bukan pihak perantara dan bukan agensi kerajaan. Permohonan dibuat hanya melalui saluran rasmi; kami tidak menerima borang, fi atau butiran pasport.",
        },
        { h2: "Liabiliti" },
        {
          p: "Kami berusaha memastikan maklumat sentiasa terkini dan tepat, namun tidak dapat menjamin kelengkapan dan ketepatannya sepenuhnya. Kami hanya bertanggungjawab atas kerugian akibat penggunaannya sekiranya berlaku niat jahat atau kecuaian yang serius.",
        },
        { h2: "Hak cipta" },
        {
          p: "Teks dan elemen grafik dilindungi hak cipta. Penyalinan sepenuhnya tanpa kebenaran tidak dibenarkan; petikan ringkas dengan menyatakan sumber dan pautan dialu-alukan.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "pengecualian-keta-2027",
      title: `Pengecualian K-ETA dilanjutkan sehingga ${EXEMPT_UNTIL} — mengapa ia tidak meliputi pasport Brunei`,
      description:
        "Asal usul pengecualian, tarikh tamatnya, mengapa Brunei tidak termasuk dan apa maknanya bagi pemegang pasport Brunei.",
      checked: CHECKED,
      blocks: [
        {
          p: `Korea Selatan telah menggantung kewajipan K-ETA bagi negara dan wilayah tertentu. Menurut notis rasmi bertarikh 23 November 2026, penggantungan ini dilanjutkan selama setahun lagi, dari 1 Januari 2027 hingga ${EXEMPT_UNTIL} (waktu Korea), bagi negara dan wilayah yang sudah pun dikecualikan. Brunei tidak termasuk di dalamnya: dengan pasport Brunei, K-ETA tetap wajib sebelum berlepas.`,
        },
        { source: SRC_EXTENSION },
        { h2: "Mengapa pengecualian ini wujud" },
        {
          p: "Ia diperkenalkan bagi menarik lebih ramai pelawat dan sejak itu telah dilanjutkan lebih daripada sekali. Ini ialah langkah sementara: sistem K-ETA itu sendiri tidak dimansuhkan.",
        },
        { h2: "Brunei tidak tersenarai dalam senarai negara yang dikecualikan" },
        {
          p: "Notis lanjutan terpakai kepada negara dan wilayah yang kini dikecualikan, tetapi tidak menyenaraikannya. Senarai yang diterbitkan oleh Kedutaan Republik Korea mengandungi 22 negara dan wilayah: Amerika Syarikat (termasuk Guam), Australia, Austria, Belanda, Belgium, Denmark, Finland, Hong Kong, Itali, Jepun, Jerman, Kanada, Macau, New Zealand, Norway, Perancis, Poland, Singapura, Sepanyol, Sweden, Taiwan dan United Kingdom. Brunei tidak tersenarai di dalamnya. Angka 67 yang sering disebut ialah bilangan negara dan wilayah pengecualian visa yang tertakluk kepada K-ETA, bukan bilangan negara yang dikecualikan.",
        },
        { source: SRC_LIST },
        {
          note: `Semakan muktamad ialah notis yang dipaparkan di ${F.officialHost} selepas halaman data pasport diimbas: jika pasport anda dikecualikan, perkara itu akan dinyatakan pada ketika itu.`,
        },
        { h2: "Apa maknanya bagi pemegang pasport Brunei" },
        {
          ul: [
            "Masuk tanpa visa: K-ETA yang telah diluluskan diperlukan sebelum menaiki pesawat",
            `Pengecualian: berumur ${F.ketaChildMaxAge} tahun atau ke bawah atau ${F.ketaSeniorMinAge} tahun atau ke atas pada tarikh masuk, atau lawatan dengan visa`,
            `Tarikh ${EXEMPT_UNTIL} tidak mengubah kedudukan pasport Brunei`,
            "Pasport Malaysia: Malaysia juga tidak tersenarai, oleh itu K-ETA turut diperlukan",
          ],
        },
        {
          note: `Sebarang perubahan pada senarai hanya boleh diambil kira apabila dinyatakan dalam notis rasmi. Jangan bergantung pada artikel blog yang lama; semak keadaan terkini di ${F.officialHost} tidak lama sebelum berlepas.`,
        },
        { h2: "Jika anda melawat dengan pasport negara yang dikecualikan" },
        {
          p: `Pemegang pasport negara yang dikecualikan masih boleh memohon secara sukarela. Kelebihannya ialah mereka tidak perlu mengisi kad ketibaan; namun fi ${F.fee} tetap dikenakan dan tidak dikembalikan. K-ETA yang telah dikeluarkan kekal sah sehingga tamat tempohnya.`,
        },
      ],
    },
    {
      slug: "cara-memohon-keta",
      title: "Cara memohon K-ETA: langkah dan kesilapan biasa",
      description: `Saluran rasmi, fi ${F.fee}, tempoh penilaian dan kesilapan yang benar-benar menyekat permohonan.`,
      blocks: [
        {
          p: `Bagi pasport Brunei, permohonan adalah wajib dan dibuat hanya di ${F.officialHost} atau melalui aplikasi rasmi. Fi rasmi ialah ${F.fee} (${USD_APPROX}) dan keputusan lazimnya diterima dalam tempoh ${DECISION}.`,
        },
        { h2: "Apa yang perlu disediakan" },
        {
          ul: [
            "Pasport yang sah",
            "Gambar wajah yang memenuhi syarat",
            "Penginapan dan tarikh perjalanan yang dirancang",
            "Kad kredit untuk pembayaran dalam talian",
          ],
        },
        { h2: "Kesilapan biasa" },
        {
          ul: [
            "Nama ditulis berbeza daripada yang tertera dalam pasport",
            "Gambar tidak memenuhi syarat dan ditolak",
            "Laman perantara disangka laman rasmi dan caj perkhidmatan dibayar",
            "Permohonan dibuat hanya sehari atau dua hari sebelum berlepas: jika penilaian dibuat secara manual, masa menjadi terlalu suntuk",
          ],
        },
        {
          note: `Alamat rasmi ialah ${F.officialHost}. Dalam hasil carian, iklan pihak perantara sering dipaparkan lebih atas: semak alamat sebelum memasukkan butiran peribadi.`,
        },
        { h2: "Selepas kelulusan" },
        {
          p: "Kebenaran dikaitkan secara elektronik dengan pasport dan tidak perlu dicetak. Gunakan pasport yang sama; selepas pasport diperbaharui, permohonan baharu diperlukan.",
        },
      ],
    },
    {
      slug: "tempoh-tinggal-korea",
      title: "Berapa lama anda boleh tinggal di Korea Selatan — bukan K-ETA yang menentukannya",
      description:
        "Tempoh tinggal ditentukan oleh peraturan pengecualian visa, bukan K-ETA. Bagaimana kedua-duanya berkaitan dan mengapa perlu dibezakan.",
      blocks: [
        {
          p: "Banyak ringkasan menyatakan “90 hari dengan K-ETA“. Ini mengelirukan dua perkara. K-ETA ialah kebenaran awal untuk menaiki pesawat; tempoh tinggal ditentukan oleh peraturan pengecualian visa mengikut kewarganegaraan.",
        },
        { h2: "Perbezaannya" },
        {
          ul: [
            `Tempoh sah K-ETA: ${F.validYears} tahun, kemasukan berulang`,
            `Tempoh dibenarkan bagi setiap lawatan: mengikut peraturan pengecualian visa, lazimnya ${STAY_RANGE}; bagi pasport Brunei, laman rasmi menyatakan ${STAY_BN}`,
            "Tempoh sebenar yang dibenarkan: ditetapkan oleh pegawai imigresen di sempadan semasa ketibaan",
          ],
        },
        { source: SRC_STAY },
        { h2: "Mengapa perlu dibezakan" },
        {
          p: "Kerana peraturan pengecualian visa dirundingkan dan diubah oleh setiap negara. Sesiapa yang merancang perjalanan panjang kerana “orang lain boleh tinggal 90 hari“ menanggung risiko sendiri. Bagi pasport Brunei, tempohnya lebih pendek daripada angka tersebut. Sebelum membuat tempahan, semak apa yang terpakai kepada pasport anda.",
        },
        {
          note: "K-ETA yang diluluskan tidak menjamin kemasukan. Semasa ketibaan, tiket pulang, penginapan dan tujuan perjalanan masih boleh diminta.",
        },
      ],
    },
  ],
};
