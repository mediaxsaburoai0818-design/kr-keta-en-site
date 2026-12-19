import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * Bahasa Melayu – halaman praktikal selepas ketibaan (terjemahan data/pages-practical.ts mengikut model de-practical.ts / cs-practical.ts / pt-practical.ts, 2026-12-19).
 * Pembaca: pemegang pasport Brunei (serta satu baris untuk pembaca dari Malaysia). Laras: bahasa Melayu baku seperti di Brunei, sapaan "anda".
 * ⚠️ Brunei TIDAK termasuk dalam senarai pengecualian sementara (22 negara/wilayah, sah hingga EXEMPT_UNTIL) → K-ETA wajib
 *    (kecuali pengecualian umur atau masuk dengan visa). Pemegang K-ETA yang sah tidak perlu mengisi kad ketibaan.
 * ⚠️ Brunei (dan Malaysia) TIDAK termasuk dalam senarai 42 negara e-gate ketibaan.
 * ⚠️ Angka hanya melalui F. Fakta tidak diubah – hanya bahasa.
 * ⚠️ Tiada dakwaan tentang pengiktirafan lesen memandu Brunei, perjanjian insurans kesihatan atau nasihat kementerian luar negeri.
 * ⚠️ Palam: hanya nyatakan bahawa palam dua pin bulat muat dan minta pembaca menyemak jenis palam mereka.
 * ⚠️ 1345: bahasa Indonesia/Melayu tersedia (09:00–18:00). 1330: bahasa Melayu-Indonesia tersedia.
 * Fakta dan sumber: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** Ejaan setempat. ⚠️ Nilai sepadan dengan FACTS (jangan masukkan data lain). */
const EXEMPT_UNTIL = "31 Disember 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 Mac 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 April 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 liter"; // = F.liquidBag
const LIQUID_ML = "100 ml"; // = F.liquidMl
const BAC = "0.03%"; // = F.bacLimit

const CHECKED = "12 Oktober 2026";
/** Halaman yang ditambah pada 2026-11-15 (lapangan-terbang-korea), disemak dengan sumber rasmi pada tarikh tersebut */
const CHECKED_NEW = "15 November 2026";
/** Halaman yang menyebut tarikh tamat pengecualian, disemak pada 2026-12-19 */
const CHECKED_EXEMPT = "19 Disember 2026";
const ADDED = "2026-12-19";

export const msPractical: PracticalPack = {
  ui: { faq: "Soalan lazim", source: "Sumber", related: "Topik berkaitan" },
  articles: [
    {
      slug: "ketibaan-di-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "Ketibaan di Korea: panduan praktikal untuk pemegang K-ETA dan pengembara yang dikecualikan",
      description:
        "K-ETA membolehkan anda menaiki pesawat. Perkara seterusnya – kad ketibaan, e-gate, wang, bayaran balik cukai, pengangkutan, kesihatan dan kecemasan – disemak dengan sumber rasmi.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["kad-ketibaan-dan-e-gate", "pengecualian-keta-2027", "tempoh-tinggal-korea"],
      blocks: [
        {
          p: `K-ETA – atau pengecualian sementara yang berkuat kuasa hingga ${EXEMPT_UNTIL} bagi beberapa kewarganegaraan, tetapi tidak bagi Brunei – hanya menjawab satu soalan: sama ada anda boleh menaiki pesawat ke Korea tanpa visa. Dengan pasport Brunei, K-ETA diperlukan sebelum menaiki pesawat, kecuali bagi mereka yang berumur 17 tahun ke bawah atau 65 tahun ke atas pada tarikh masuk, dan mereka yang mengembara dengan visa. Namun, K-ETA dan pengecualian tidak menerangkan apa yang berlaku di lapangan terbang, apa yang boleh dibawa masuk, cara membuat bayaran, cara bergerak di dalam negara atau tindakan yang perlu diambil jika berlaku masalah. Halaman-halaman ini membincangkan perkara tersebut. Setiap halaman telah disemak dengan pihak berkuasa Korea yang berkenaan dan memautkan kepadanya.`,
        },
        { h2: "Di sempadan" },
        { links: ["kad-ketibaan-dan-e-gate", "pemeriksaan-sempadan-ketibaan", "kuarantin-makanan", "elaun-kastam-korea", "pengecualian-keta-2027", "ubat-ubatan-semasa-perjalanan", "melancong-bersama-kanak-kanak", "pasport-dan-butiran"] },
        { h2: "Wang" },
        { links: ["wang-dan-tip", "bayaran-balik-cukai-korea"] },
        { h2: "Pengangkutan dan komunikasi" },
        { links: ["lapangan-terbang-korea", "pengangkutan-t-money", "memandu-di-korea", "telefon-dan-kad-sim", "soket-dan-voltan", "cuti-umum-korea"] },
        { h2: "Kesihatan dan keselamatan" },
        { links: ["penjagaan-kesihatan-korea", "nombor-kecemasan-korea", "merokok-vape-alkohol"] },
        { h2: "Penerbangan pulang" },
        { links: ["cecair-dan-power-bank", "keluar-dan-masuk-semula", "tempoh-tinggal-korea"] },
        {
          note: "Pembaca dari Malaysia: Malaysia juga tidak termasuk dalam senarai pengecualian sementara, oleh itu K-ETA turut diperlukan, dan Malaysia juga tidak termasuk dalam senarai negara e-gate ketibaan.",
        },
        {
          note: "Topik yang tidak mempunyai halaman tersendiri: tempoh sah pasport. Undang-undang Korea mensyaratkan pasport yang sah; kami tidak menemui tempoh sah minimum rasmi yang masih berbaki untuk kemasukan tanpa visa. Syarikat penerbangan dan negara transit mungkin mengenakan peraturan sendiri, oleh itu kami mengesyorkan anda menyemak dengan mereka.",
        },
      ],
    },
    {
      slug: "lapangan-terbang-korea",
      enSlug: "major-airports",
      added: ADDED,
      title: "Lapangan terbang antarabangsa utama di Korea: Incheon, Gimpo, Gimhae dan Jeju",
      description:
        "Semak terminal Incheon pada e-tiket anda, peruntukkan 1–2 jam untuk urusan kemasukan sebelum menempah perjalanan sambungan, dan gunakan hanya perhentian teksi rasmi.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["ketibaan-di-korea", "kad-ketibaan-dan-e-gate", "transit-melalui-korea", "pengangkutan-t-money"],
      blocks: [
        {
          p: "Kebanyakan pelawat antarabangsa tiba di Incheon International Airport, yang dikendalikan oleh Incheon International Airport Corporation. Lapangan terbang Gimpo, Gimhae (Busan) dan Jeju dikendalikan oleh Korea Airports Corporation.",
        },
        { h2: "Incheon: dua terminal" },
        {
          ul: [
            "Terminal 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "Terminal 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "Antara syarikat penerbangan yang disenaraikan untuk Terminal 2 ialah Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan dan Delta Air Lines",
            "Antara syarikat penerbangan yang disenaraikan untuk Terminal 1 ialah Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines dan syarikat penerbangan asing lain",
            "Maklumat: 1577-2600 (7:00–22:00, sepanjang tahun)",
          ],
        },
        {
          note: "Menurut lapangan terbang Incheon, terminal sebenar mungkin berbeza disebabkan penerbangan kongsi kod (code-share) dan perjanjian lain antara syarikat penerbangan. Terminal hendaklah disemak pada e-tiket.",
        },
        { h2: "Ketibaan di Incheon" },
        {
          ul: [
            "Penumpang yang tiba di Concourse (bangunan satelit) meneruskan perjalanan ke terminal dengan kereta api ulang-alik (beroperasi 24 jam sehari)",
            "Seterusnya pemeriksaan sempadan. Menurut panduan lapangan terbang Incheon, hanya warga asing yang tidak berdaftar perlu mengisi kad ketibaan; panduan K-ETA menjelaskan bahawa pemegang K-ETA tidak perlu mengemukakannya. Oleh itu, dengan pasport Brunei dan K-ETA yang sah, kad ketibaan tidak diperlukan; mereka yang dikecualikan daripada K-ETA kerana umur atau yang masuk dengan visa perlu mengisi kad tersebut",
            "Selepas pemeriksaan sempadan, turun dengan eskalator ke tingkat bawah untuk menuntut bagasi",
          ],
        },
        { h2: "Dari Incheon ke bandar" },
        {
          ul: [
            "Lapangan terbang Incheon mengesyorkan anda memperuntukkan 1–2 jam selepas mendarat untuk urusan kemasukan apabila menempah pengangkutan awam",
            "Stesen Airport Railroad (AREX) terletak di Transportation Center di tingkat B1 setiap terminal. Menurut peta laluan, perjalanan dari Terminal 1 ke lapangan terbang Gimpo mengambil masa kira-kira 44 minit; di Gimpo anda boleh bertukar ke laluan metro 5 dan 9, Gimpo Goldline dan Seohae Line",
            "AREX juga menghubungkan kedua-dua terminal: kira-kira 6 minit, 1,050 won – perjalanan ini berbayar",
            "Tiket bas di Terminal 1 dijual di dalam bangunan berhampiran pintu keluar 4 dan 9, dan di luar berhampiran pintu keluar 4, 6, 7, 8, 11 dan 13",
            "Teksi: lapangan terbang Incheon memberi amaran tentang pengambilan penumpang secara haram dan tambang yang melampau oleh van (call-van) yang menyamar sebagai teksi, dan mengesyorkan penggunaan perhentian teksi rasmi",
            "Penghantaran bagasi (T-Luggage): kaunter bertentangan dengan kaunter daftar masuk B di tingkat 3 Terminal 1 dan bertentangan dengan kaunter daftar masuk H di tingkat 3 Terminal 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "Gimpo (Seoul)" },
        {
          p: "Gimpo International Airport terletak di 112 Haneul-gil, Gangseo-gu, Seoul, dan mempunyai terminal berasingan untuk penerbangan domestik dan antarabangsa. Stesen Gimpo Airport menghubungkan Airport Railroad dengan laluan metro 5 dan 9, Gimpo Goldline dan Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "Gimhae (Busan)" },
        {
          p: "Gimhae International Airport terletak di Gangseo-gu, Busan. Terminal antarabangsa baharu dibuka pada Oktober 2007 dan diperluas pada Julai 2017. Bas limousin ke Seomyeon dan Bujeon bertolak dari kedua-dua terminal, antarabangsa dan domestik, di perhentian 3 di tingkat bawah.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "Jeju" },
        {
          ul: [
            "Jeju International Airport terletak di 2 Gonghang-ro, Jeju-si, Jeju-do. Bas limousin 600 berhenti di hadapan pintu 5",
            `Sejak 1 September 2022, pengembara dari negara yang tertakluk kepada K-ETA mesti mendapatkan K-ETA sebelum menaiki pesawat atau kapal ke Jeju dari luar negara, melainkan mereka dikecualikan – sama seperti di bahagian lain Korea. Dengan pasport Brunei, K-ETA diperlukan: Brunei tidak termasuk dalam senarai pengecualian sementara (yang berkuat kuasa hingga ${EXEMPT_UNTIL} bagi kewarganegaraan lain)`,
            "Bagi Jeju juga terdapat skim khas tanpa visa untuk pelancongan dan transit dengan penerbangan atau kapal antarabangsa terus, dengan tempoh tinggal 30 hari yang terhad di pulau itu sahaja. Sesetengah kewarganegaraan dikecualikan daripada skim ini; senarainya diterbitkan oleh Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "Pendaftaran e-gate pada hari ketibaan tidak terbuka kepada pemegang pasport Brunei, kerana Brunei tidak termasuk dalam senarai negara yang layak; butirannya diterangkan di halaman mengenai kad ketibaan dan e-gate.",
        },
      ],
      faq: [
        { q: "Di terminal manakah saya akan tiba di Incheon?", a: "Bergantung pada syarikat penerbangan, dan bagi penerbangan kongsi kod perkara ini mungkin berbeza. Menurut lapangan terbang Incheon, terminal hendaklah disemak pada e-tiket." },
        { q: "Bagaimanakah cara bergerak antara Terminal 1 dan Terminal 2 di Incheon?", a: "Dengan kereta api Airport Railroad. Lapangan terbang Incheon menyatakan kira-kira 6 minit dengan tambang 1,050 won; perjalanan ini berbayar." },
      ],
    },
    {
      slug: "kad-ketibaan-dan-e-gate",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "Kad ketibaan dan e-gate di Korea: siapa mengisi apa, siapa melalui dengan lebih cepat",
      description: `Tanpa K-ETA, kad ketibaan perlu diisi (dalam talian seawal ${F.earrivalDaysBefore} hari sebelum ketibaan). Sejak ${EGATE_SINCE}, pengembara berumur ${F.egateMinAge} tahun ke atas dari ${F.egateCountries} negara boleh menggunakan e-gate – Brunei tidak termasuk.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "melancong-bersama-kanak-kanak", "pengecualian-keta-2027"],
      blocks: [
        {
          p: "Proses ketibaan di Korea ditentukan oleh dua perkara, dan kedua-duanya bukan K-ETA itu sendiri: sama ada anda perlu mengemukakan kad ketibaan, dan sama ada anda boleh menggunakan pintu automatik dan bukannya kaunter pegawai.",
        },
        { h2: "Siapa yang perlu mengemukakan kad ketibaan" },
        {
          p: "Pada dasarnya, semua warga asing mengemukakan kad ketibaan semasa memasuki Korea. Pengecualian utama bagi pelawat ialah K-ETA yang sah: mereka yang memilikinya dan masuk tanpa visa tidak perlu mengisi kad tersebut. Semua orang lain perlu mengisinya – termasuk mereka yang tidak memerlukan K-ETA. Bagi pengembara dengan pasport Brunei, pada masa ini ini bermakna: dengan K-ETA yang sah, kad ketibaan tidak perlu diisi; tanpa K-ETA (contohnya kerana pengecualian umur) atau dengan visa, kad tersebut diperlukan.",
        },
        {
          ul: [
            `Warganegara negara yang mendapat pengecualian sementara daripada K-ETA (hingga ${EXEMPT_UNTIL}; Brunei tidak termasuk) – kad diperlukan`,
            `Kanak-kanak berumur ${F.ketaChildMaxAge} tahun ke bawah dan orang dewasa berumur ${F.ketaSeniorMinAge} tahun ke atas yang dikecualikan daripada K-ETA kerana umur – kad diperlukan`,
            "Pemegang visa – kad diperlukan (walaupun mereka juga memiliki K-ETA, jika mereka masuk dengan visa)",
            "Pemegang K-ETA yang sah yang masuk tanpa visa, contohnya pengembara dengan pasport Brunei yang telah memperolehnya – tanpa kad",
          ],
        },
        {
          note: "Pihak berkuasa Korea menyatakan bahawa pengembara yang dikecualikan daripada K-ETA – kerana kewarganegaraan atau umur – masih boleh memohonnya, membayar yurannya dan dengan itu tidak perlu mengisi kad ketibaan. Sama ada ini berbaloi adalah pilihan peribadi: kad itu sendiri adalah percuma dan boleh diisi dalam beberapa minit.",
        },
        { h2: "e-Arrival card (kad ketibaan elektronik)" },
        {
          ul: [
            `Diisi di e-arrivalcard.go.kr mulai ${F.earrivalDaysBefore} hari sebelum ketibaan, dikira mengikut waktu Korea dan termasuk hari ketibaan (tiba pada 31hb: hantar pada 29hb, 30hb atau 31hb)`,
            "Percuma. Laman web rasmi berfungsi dalam pelayar di komputer dan telefon pintar; tiada aplikasi",
            "Kesahannya sama dengan kad kertas, yang masih disediakan bagi mereka yang lebih suka menggunakannya",
            `Luput ${F.earrivalValidHours} jam selepas dihantar dan selepas pemeriksaan sempadan: kad baharu perlu diisi bagi setiap kemasukan`,
            "Boleh juga diisi selepas mendarat, selagi anda belum sampai ke kaunter pemeriksaan sempadan",
            "Ini adalah sistem yang berbeza daripada K-ETA. Laman web yang menawarkan kedua-duanya dengan bayaran bukan laman rasmi",
          ],
        },
        { source: { label: "Kementerian Kehakiman Korea — panduan e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Kementerian Kehakiman Korea — siapa yang perlu mengisi e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Cap jari dan gambar" },
        {
          p: `Warga asing berumur ${F.biometricsMinAge} tahun ke atas diambil cap jari kedua-dua jari telunjuk dan gambar muka semasa masuk. Mereka yang berumur bawah ${F.biometricsMinAge} tahun dikecualikan.`,
        },
        { source: { label: "Korea Immigration Service — pengesahan cap jari warga asing", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "e-gate untuk pelawat semasa ketibaan" },
        {
          p: `Sejak ${EGATE_SINCE}, pelawat berumur ${F.egateMinAge} tahun ke atas yang masuk tanpa visa dari ${F.egateCountries} negara dan wilayah boleh mendaftar semasa ketibaan dan kemudian menggunakan pintu masuk automatik. Brunei tidak termasuk: senarai itu merangkumi negara-negara EU dan kawasan Schengen serta, antara lain, United Kingdom, Kanada, Jepun, Taiwan, Hong Kong, Macau, Singapura, Emiriah Arab Bersatu, Mexico, Australia dan New Zealand. Brunei, Malaysia dan Amerika Syarikat tidak tersenarai. Pemegang pasport Brunei melalui kaunter pegawai seperti biasa.`,
        },
        {
          ul: [
            "Kaunter pendaftaran terletak di zon ketibaan lapangan terbang Incheon (Terminal 1 dan 2) dan Jeju",
            "Prosedur: imbasan pasport, pendaftaran cap jari, pendaftaran muka – kemudian melalui pintu",
            "Selepas berdaftar, pintu ini boleh digunakan juga dalam perjalanan seterusnya, termasuk di lapangan terbang lain",
          ],
        },
        { h2: "e-gate semasa berlepas" },
        {
          p: `Semasa berlepas, prosesnya lebih mudah: pelawat jangka pendek berumur ${F.egateMinAge} tahun ke atas boleh menggunakan e-gate berlepas tanpa pendaftaran terlebih dahulu.`,
        },
        { source: { label: `Kenyataan media Kementerian Kehakiman Korea, 16 Mac 2026 — e-gate ketibaan dibuka kepada ${F.egateCountries} negara (bahasa Korea, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "Penggunaan e-gate tidak mengubah tempoh tinggal. Tempoh tinggal yang dibenarkan tetap ditentukan oleh skim tanpa visa bagi negara anda, dan akses kepada pintu tersebut tidak diberikan oleh K-ETA.",
        },
      ],
      faq: [
        {
          q: "Adakah saya memerlukan kad ketibaan jika saya mempunyai pasport Brunei dan K-ETA?",
          a: "Tidak. Pemegang K-ETA yang sah yang masuk tanpa visa tidak perlu mengisi kad ketibaan. Kad ini diperlukan oleh pengembara tanpa K-ETA – warganegara negara yang mendapat pengecualian sementara, kanak-kanak dan warga emas yang dikecualikan kerana umur – serta pemegang visa, sama ada dalam talian (e-Arrival card) atau dalam bentuk kertas.",
        },
        {
          q: "Bolehkah warganegara Brunei menggunakan e-gate semasa tiba di Korea?",
          a: `Tidak. Brunei tidak termasuk dalam ${F.egateCountries} negara dan wilayah yang warganegaranya berumur ${F.egateMinAge} tahun ke atas yang masuk tanpa visa boleh mendaftar semasa ketibaan di Incheon atau Jeju sejak ${EGATE_SINCE}. Malaysia dan Amerika Syarikat juga tidak tersenarai. Pemegang pasport Brunei melalui kaunter pegawai.`,
        },
        {
          q: "Adakah e-Arrival card sama dengan K-ETA?",
          a: `Tidak. e-Arrival card ialah akuan kemasukan percuma yang sah untuk satu kemasukan; K-ETA ialah kebenaran perjalanan berbayar yang sah sehingga ${F.validYears} tahun. Laman web rasmi menyatakan perkara ini dengan jelas.`,
        },
      ],
    },
    {
      slug: "cecair-dan-power-bank",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Penerbangan pulang dari Korea: peraturan ${LIQUID_ML} dan maksimum ${F.powerBankMax} power bank`,
      description: `Bagasi kabin: cecair dalam bekas sehingga ${LIQUID_ML} di dalam beg ${LIQUID_BAG}. Sejak ${POWERBANK_SINCE}, maksimum ${F.powerBankMax} power bank bagi setiap orang, tanpa pengecasan di dalam pesawat.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "bayaran-balik-cukai-korea", "ubat-ubatan-semasa-perjalanan"],
      blocks: [
        {
          p: "Peraturan cecair semasa pemeriksaan keselamatan di lapangan terbang Korea ialah peraturan antarabangsa yang sudah biasa. Perkara baharu pada tahun 2026 melibatkan power bank: Korea kini mengenakan salah satu peraturan paling ketat, yang telah diterima sebagai piawaian antarabangsa.",
        },
        { h2: "Cecair dalam bagasi kabin (penerbangan antarabangsa)" },
        {
          ul: [
            `Setiap bekas maksimum ${LIQUID_ML} – yang diambil kira ialah isi padu bekas, bukan jumlah yang masih berbaki di dalamnya`,
            `Semua bekas dimasukkan ke dalam beg plastik lutsinar yang boleh ditutup semula dengan isi padu maksimum ${LIQUID_BAG} bagi setiap orang`,
            "Ini termasuk makanan berbentuk cecair atau gel – termasuk gochujang dan kimchi",
            "Had cecair tidak terpakai bagi penerbangan domestik di Korea",
          ],
        },
        { h2: "Pengecualian" },
        {
          ul: [
            `Keperluan bayi dan kanak-kanak sehingga ${F.babyItemsMaxAge} tahun – susu, air, jus, makanan bayi, tisu basah – dalam kuantiti yang diperlukan untuk penerbangan`,
            `Ubat cecair melebihi ${LIQUID_ML} (contohnya insulin) dengan surat doktor atau preskripsi dalam bahasa Korea atau Inggeris, dalam kuantiti yang diperlukan di dalam pesawat; selebihnya dimasukkan ke dalam bagasi daftar masuk`,
            "Cecair yang dibeli di kedai bebas cukai dalam apa-apa kuantiti, tetapi hanya di dalam beg bebas cukai yang dimeterai dan tidak dibuka sehingga menaiki penerbangan ke destinasi akhir",
          ],
        },
        {
          note: "Jika anda bertukar pesawat di lapangan terbang lain, peraturan lapangan terbang tersebut terpakai dan cecair boleh dirampas di sana walaupun telah dibenarkan di Incheon. Sebelum membeli di kedai bebas cukai untuk penerbangan sambungan, kami mengesyorkan anda menyemak dengan syarikat penerbangan.",
        },
        { source: { label: "Incheon International Airport — barangan larangan dan terhad (bahasa Korea)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — soalan lazim tentang barangan terhad (bahasa Korea)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `Power bank sejak ${POWERBANK_SINCE}` },
        {
          ul: [
            `Maksimum ${F.powerBankMax} power bank bagi setiap orang, setiap satu sehingga ${F.powerBankWh}`,
            "Power bank antara 100 dan 160 Wh memerlukan kelulusan syarikat penerbangan; melebihi 160 Wh tidak dibenarkan",
            "Hanya dalam bagasi kabin – power bank tidak dibenarkan dalam bagasi daftar masuk",
            "Di dalam pesawat, power bank tidak boleh dicas atau digunakan untuk mengecas telefon atau peranti lain",
          ],
        },
        {
          p: "Korea memperkenalkan peraturan ini selepas kebakaran power bank di dalam pesawat Air Busan pada Januari 2025. Pertubuhan Penerbangan Awam Antarabangsa (ICAO) memasukkannya ke dalam piawaian barangan berbahayanya pada 27 Mac 2026. Sesetengah negara sudah mengenakan peraturan yang lebih ketat, oleh itu kami mengesyorkan anda menyemak had syarikat penerbangan anda bagi penerbangan pulang juga.",
        },
        { source: { label: "Kementerian Tanah, Infrastruktur dan Pengangkutan Korea — peraturan power bank, 8 April 2026 (bahasa Korea)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `Kadangkala dilaporkan bahawa lapangan terbang Korea telah melonggarkan had cecair hasil pengimbas baharu. Kami tidak menemui pengesahan perkara ini di laman web kementerian pengangkutan atau lapangan terbang Incheon: peraturan ${LIQUID_ML} masih dinyatakan di sana dan kami mengesyorkan anda mematuhinya.`,
        },
      ],
      faq: [
        {
          q: "Bolehkah saya membawa kimchi dalam bagasi kabin?",
          a: `Hanya dalam bekas sehingga ${LIQUID_ML} di dalam beg ${LIQUID_BAG} – lapangan terbang Incheon menganggapnya sebagai makanan cecair. Kuantiti yang lebih besar perlu dimasukkan ke dalam bagasi daftar masuk.`,
        },
        {
          q: "Berapa banyak power bank yang boleh dibawa dalam penerbangan dari Korea?",
          a: `Sejak ${POWERBANK_SINCE}: maksimum ${F.powerBankMax} bagi setiap orang, setiap satu sehingga ${F.powerBankWh}, hanya dalam bagasi kabin, dan tidak boleh dicas atau digunakan semasa penerbangan.`,
        },
      ],
    },
    {
      slug: "wang-dan-tip",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `Wang di Korea: won, kad, tip dan wang tunai melebihi ${F.cashDeclareOver}`,
      description: `Kad diterima hampir di mana-mana, di pasar sering dibayar secara tunai, dan tip tidak diberikan. Wang tunai dan cek melebihi ${F.cashDeclareOver} wajib diisytiharkan semasa masuk.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "bayaran-balik-cukai-korea", "pengangkutan-t-money"],
      blocks: [
        { p: "Mata wang Korea ialah won (KRW, ₩). Wang kertas yang diedarkan bernilai 1,000, 5,000, 10,000 dan 50,000 won, dan syiling bernilai 10, 50, 100 dan 500 won." },
        { h2: "Kad dan wang tunai" },
        {
          ul: [
            "Menurut Korea Tourism Organization, kad Visa, Mastercard, American Express, JCB dan UnionPay diterima di kebanyakan kedai, hotel dan gedung beli-belah",
            "Di pasar tradisional dan gerai tepi jalan, selalunya hanya wang tunai diterima, oleh itu sebaiknya anda membawa wang tunai",
            "Kad pengangkutan prabayar yang boleh ditambah nilai, seperti T-money, juga boleh digunakan untuk membuat bayaran di premis yang mengambil bahagian dan memaparkan logo kad tersebut",
            "Wang boleh ditukar di bank atau di pengurup wang yang diberi kuasa; bank biasanya dibuka pada hari bekerja dari 9:00 hingga 16:00",
          ],
        },
        { source: { label: "Korea Tourism Organization — mata wang dan pertukaran", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "Tip" },
        {
          p: "Korea Tourism Organization menyatakan dengan jelas: di Korea, tip tidak diwajibkan dan tidak dijangka. Air tambahan dan tambahan hidangan sampingan di restoran adalah percuma.",
        },
        { source: { label: "Korea Tourism Organization — masakan Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `Membawa lebih daripada ${F.cashDeclareOver}` },
        {
          p: `Jika jumlah keseluruhan mata wang asing, wang kertas won dan cek – termasuk cek bank dalam won – yang anda bawa melebihi ${F.cashDeclareOver}, anda wajib mengisytiharkannya kepada kastam semasa masuk. Dalam borang akuan kastam, tandakan perkara 3 dan nyatakan jumlahnya; kastam akan mengeluarkan pengesahan pengisytiharan. Pengesahan tidak lagi boleh dikeluarkan selepas anda meninggalkan zon ketibaan, oleh itu pengisytiharan mesti dibuat semasa ketibaan.`,
        },
        {
          ul: [
            "Ini ialah kewajipan pengisytiharan, bukan had – anda boleh membawa lebih, asalkan jumlahnya diisytiharkan",
            `Kegagalan mengisytiharkan boleh dikenakan denda pentadbiran sehingga ${F.cashAdminFineMax}`,
            `Jika jumlah yang tidak diisytiharkan melebihi ${F.cashCriminalOver}, ia merupakan kesalahan jenayah (penjara sehingga satu tahun atau denda)`,
            "Semasa berlepas, pelawat boleh membawa keluar sehingga jumlah yang diisytiharkan semasa masuk tanpa pengisytiharan baharu",
          ],
        },
        { source: { label: "Korea Customs Service — pengisytiharan mata wang asing", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Akta Transaksi Pertukaran Asing (Foreign Exchange Transactions Act) (bahasa Korea)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "Adakah tip diberikan di restoran di Korea?", a: "Tidak. Menurut Korea Tourism Organization, tip di Korea tidak diwajibkan dan tidak dijangka." },
        {
          q: "Berapa banyak wang tunai yang boleh dibawa masuk ke Korea?",
          a: `Tiada had maksimum. Namun, jika jumlah keseluruhan mata wang asing, wang kertas won dan cek melebihi ${F.cashDeclareOver}, jumlah tersebut mesti diisytiharkan kepada kastam semasa masuk.`,
        },
      ],
    },
    {
      slug: "bayaran-balik-cukai-korea",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `Bayaran balik cukai di Korea: mulai ${F.taxRefundMin} – juga terus di kedai`,
      description: `Pelawat boleh mendapat bayaran balik VAT bagi pembelian mulai ${F.taxRefundMin}. Terus di kedai: di bawah ${F.immediateRefundPerPurchase} bagi setiap pembelian, ${F.immediateRefundTotal} bagi setiap perjalanan.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "wang-dan-tip", "cecair-dan-power-bank"],
      blocks: [
        {
          p: "Di Korea, harga sudah termasuk VAT. Pelawat asing boleh mendapat bayaran balik bagi barangan yang dibawa pulang, jika mereka membeli di kedai bebas cukai (tax free) yang mengambil bahagian dan barangan tersebut meninggalkan Korea dalam tempoh yang ditetapkan.",
        },
        { h2: "Siapa yang layak" },
        {
          ul: [
            "Bukan pemastautin Korea – Korea Tourism Organization menyifatkan mereka sebagai warga asing yang tinggal di Korea kurang daripada enam bulan",
            "Pemastautin Korea, syarikat serta kakitangan diplomatik dan tentera yang ditempatkan di Korea tidak layak",
          ],
        },
        { h2: "Peraturan" },
        {
          ul: [
            `Sekurang-kurangnya ${F.taxRefundMin} bagi setiap pembelian (termasuk cukai) di kedai yang menawarkan pembelian bebas cukai`,
            `Barangan mesti meninggalkan Korea dalam tempoh ${F.taxRefundExportMonths} bulan dari tarikh pembelian`,
            "Produk tembakau, ubat yang menyebabkan ketagihan dan barangan yang tertakluk kepada larangan import atau eksport dikecualikan",
          ],
        },
        { h2: "Bayaran balik segera di kedai" },
        {
          p: `Banyak kedai menolak cukai terus di kaunter bayaran. Ini hanya boleh dilakukan jika setiap pembelian kurang daripada ${F.immediateRefundPerPurchase} dan jumlah pembelian dengan bayaran balik segera tidak melebihi ${F.immediateRefundTotal} bagi keseluruhan perjalanan. Melebihi had ini, bayaran balik perlu dituntut kemudian.`,
        },
        { h2: "Bayaran balik di lapangan terbang atau di bandar" },
        {
          ul: [
            "Semasa berlepas dari Korea, sediakan pasport, resit dan barangan (belum dibuka dan belum digunakan) – kastam mungkin meminta anda menunjukkannya",
            "Di lapangan terbang yang mempunyai kiosk kastam, butiran pasport dan resit dimasukkan ke dalam kiosk; anda hanya perlu ke kaunter kastam jika dipilih untuk pemeriksaan",
            `Kaunter bayaran balik cukai di bandar menerima resit sehingga ${F.downtownRefundCap} bagi setiap item; di lapangan terbang dan terminal feri had ini tidak terpakai`,
          ],
        },
        { source: { label: "Korea Customs Service — bayaran balik cukai", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — bebas cukai dan bayaran balik cukai", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Peraturan khas VAT bagi pelancong asing – dekri presiden (bahasa Korea)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "Jumlah bayaran balik hendaklah disemak di kedai, bukan dalam panduan: ia bergantung pada pembelian dan penyedia perkhidmatan bayaran balik cukai, dan kami tidak menemui jadual rasmi yang boleh kami gunakan.",
        },
      ],
      faq: [
        { q: "Mulai jumlah berapakah saya layak mendapat bayaran balik VAT di Korea?", a: `Mulai ${F.taxRefundMin} bagi setiap pembelian termasuk cukai di kedai bebas cukai yang mengambil bahagian.` },
        {
          q: "Bolehkah cukai dibayar balik terus di kedai?",
          a: `Ya, di kedai yang menawarkan perkhidmatan ini – jika pembelian kurang daripada ${F.immediateRefundPerPurchase} dan jumlah bayaran balik segera bagi perjalanan tersebut tidak melebihi ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "ubat-ubatan-semasa-perjalanan",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "Ubat-ubatan untuk perjalanan ke Korea: apa yang memerlukan kebenaran sebelum berlepas",
      description: `Ubat biasa: sehingga ${F.medsBottles} bekas atau ${F.medsMonths} bulan rawatan. Ubat ADHD, kodeina, pil tidur dan bahan terkawal lain hanya dengan kebenaran.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "penjagaan-kesihatan-korea", "cecair-dan-power-bank"],
      blocks: [
        {
          p: "Kebanyakan pengembara membawa beberapa bekas ubat biasa dan tidak perlu bimbang. Namun, sebilangan kecil membawa sesuatu yang dianggap bahan terkawal di bawah undang-undang Korea – selalunya ubat yang sangat biasa di negara mereka – dan dalam keadaan ini kebenaran diperlukan sebelum berlepas, bukan pengisytiharan di lapangan terbang.",
        },
        { h2: "Ubat biasa untuk kegunaan peribadi" },
        {
          ul: [
            `Sehingga ${F.medsBottles} bekas atau sehingga ${F.medsMonths} bulan rawatan mengikut dos yang ditetapkan`,
            `Ubat ini diambil kira dalam elaun bebas cukai kastam ${F.customsGoodsAllowance} – bukan ditambah kepadanya`,
            "Sesetengah ubat yang dianggap oleh kastam berisiko disalah guna (contohnya sesetengah ubat disfungsi erektil) terhad kepada preskripsi doktor Korea",
          ],
        },
        { source: { label: "Kastam Incheon — ubat-ubatan semasa masuk (bahasa Korea)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "Ubat yang mengandungi bahan narkotik atau psikotropik" },
        {
          p: "Jika ubat mengandungi bahan aktif narkotik atau psikotropik, undang-undang Korea mengendalikannya sebagai bahan tersebut – walaupun ia dijual secara bebas atau dipreskripsi oleh doktor di negara anda. Sesiapa yang membawanya masuk tanpa kebenaran terlebih dahulu daripada Kementerian Keselamatan Makanan dan Ubat (MFDS) boleh didakwa.",
        },
        {
          p: "Kastam Korea menyenaraikan, antara lain, bahan aktif berikut:",
        },
        {
          ul: [
            "Kodeina, morfin, oksikodon, tapentadol, metadon",
            "Metilfenidat dan amfetamin – ubat ADHD yang biasa",
            "Zolpidem, alprazolam, diazepam, lorazepam, klonazepam – pil tidur dan ubat anti-kebimbangan",
            "Dekstrometorfan – terdapat dalam sesetengah ubat batuk dan selesema",
          ],
        },
        { h2: "Cara mendapatkan kebenaran" },
        {
          ul: [
            "Permohonan dibuat sebelum berlepas secara dalam talian kepada MFDS melalui portal nedrug.mfds.go.kr (permohonan import bahan narkotik untuk kegunaan rawatan peribadi)",
            "Diperlukan salinan dokumen perjalanan, dokumen yang menyatakan ubat, kuantiti, tempoh tinggal dan tujuan, serta diagnosis perubatan (daripada institusi perubatan Korea atau luar negara) – atau permit eksport yang dikeluarkan oleh kerajaan negara berlepas",
            "Peraturan ini terpakai sama bagi rakyat Korea dan warga asing",
          ],
        },
        { source: { label: "Korea Customs Service — ubat yang mengandungi bahan narkotik (bahasa Korea)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Kementerian Keselamatan Makanan dan Ubat (MFDS) — import bahan narkotik untuk kegunaan rawatan peribadi", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "Kanabis dan CBD" },
        {
          p: "Membawa masuk sebarang produk kanabis ke Korea – termasuk minyak CBD dan kartrij rokok elektronik – merupakan kesalahan jenayah. Ini terpakai walaupun produk tersebut sah di negara anda.",
        },
        {
          note: "Kami tidak mengetahui berapa lama MFDS mengambil masa untuk memutuskan permohonan: tempoh pemprosesan tidak diterbitkan. Kami mengesyorkan anda memohon seawal mungkin dan, jika tidak pasti sama ada bahan aktif tersebut terkawal, bertanya kepada MFDS sebelum berlepas.",
        },
      ],
      faq: [
        {
          q: "Bolehkah ubat ADHD dibawa masuk ke Korea?",
          a: "Metilfenidat dan amfetamin ialah bahan terkawal di Korea. Kebenaran daripada Kementerian Keselamatan Makanan dan Ubat diperlukan sebelum berlepas, dan permohonan dibuat secara dalam talian bersama diagnosis perubatan.",
        },
        {
          q: "Adakah minyak CBD dibenarkan di Korea?",
          a: "Tidak. Menurut kastam Korea, membawa masuk sebarang produk kanabis, termasuk minyak CBD dan kartrij rokok elektronik, merupakan kesalahan jenayah.",
        },
      ],
    },
    {
      slug: "merokok-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `Merokok, rokok elektronik dan alkohol di Korea: umur ${F.customsAgeMin} tahun mengikut tahun lahir, denda ${F.smokingFine}`,
      description: `Alkohol dan tembakau boleh dibeli mulai tahun seseorang mencapai umur ${F.customsAgeMin} tahun. Merokok atau menggunakan vape di tempat larangan dikenakan ${F.smokingFine}. Had alkohol dalam darah: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "memandu-di-korea", "wang-dan-tip"],
      blocks: [
        { h2: "Umur minimum" },
        {
          p: `Penjualan alkohol dan tembakau kepada mereka yang berumur bawah ${F.customsAgeMin} tahun adalah dilarang. Di Korea, umur bagi tujuan ini dikira mengikut tahun lahir: mulai 1 Januari tahun seseorang mencapai umur ${F.customsAgeMin} tahun, dia dianggap dewasa. Penjual mesti mengesahkan umur dan identiti, oleh itu sebaiknya anda membawa pasport.`,
        },
        { source: { label: "Akta Perlindungan Belia (Juvenile Protection Act) (bahasa Korea)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "Di mana tidak boleh merokok" },
        {
          p: "Sebahagian besar ruang awam ialah kawasan larangan merokok mengikut undang-undang. Akta Promosi Kesihatan Kebangsaan (National Health Promotion Act) mengisytiharkan keseluruhan bangunan sebagai kawasan larangan merokok, antaranya:",
        },
        {
          ul: [
            "Ruang menunggu dan platform di lapangan terbang, stesen kereta api dan terminal bas, laluan bawah tanah serta kenderaan pengangkutan yang lebih besar",
            "Hotel dan kemudahan penginapan pelancong lain",
            "Restoran, kafe dan kedai roti melebihi keluasan tertentu",
            "Hospital, sekolah dan tandas awam",
            "Tempat lain yang ditetapkan oleh pihak berkuasa tempatan melalui undang-undang kecil – selalunya taman, perhentian bas dan jalan",
          ],
        },
        {
          p: `Sesiapa yang merokok di kawasan larangan merokok akan dikenakan denda ${F.smokingFine} (di kawasan yang ditetapkan oleh pihak berkuasa tempatan, sehingga jumlah tersebut).`,
        },
        { h2: "Juga rokok elektronik" },
        {
          p: "Sejak 24 April 2026, undang-undang Korea juga menganggap produk yang mengandungi nikotin semula jadi atau sintetik sebagai tembakau. Kementerian Kesihatan mengesahkan bahawa rokok elektronik dengan nikotin sintetik tertakluk kepada larangan yang sama seperti rokok.",
        },
        { source: { label: "Kementerian Kesihatan dan Kebajikan Korea — rokok elektronik dengan nikotin sintetik, 23 Jun 2026 (bahasa Korea)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "Akta Promosi Kesihatan Kebangsaan (National Health Promotion Act) (bahasa Korea)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "Alkohol di tempat awam" },
        {
          p: "Tiada larangan menyeluruh di peringkat nasional terhadap minuman beralkohol di tempat awam. Namun, pihak berkuasa tempatan boleh menetapkan zon larangan alkohol melalui undang-undang kecil, dengan denda sehingga 100,000 won, oleh itu sebaiknya anda memerhatikan papan tanda di taman dan tempat seumpamanya.",
        },
        { h2: "Alkohol semasa memandu" },
        {
          p: `Hadnya ialah ${BAC} alkohol dalam darah dan terpakai bagi basikal sama seperti kereta.`,
        },
        { source: { label: "Akta Lalu Lintas Jalan Raya Korea (Road Traffic Act) (bahasa Korea)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `Membawa masuk rokok dan alkohol ke Korea tertakluk kepada elaun bebas cukai kastam (${F.customsCigarettes} batang rokok; alkohol sehingga ${F.customsAlcoholLitres} liter dan ${F.customsAlcoholValue}); pengembara berumur bawah ${F.customsAgeMin} tahun tidak mendapat elaun bagi kedua-duanya.`,
        },
      ],
      faq: [
        { q: "Pada umur berapakah seseorang boleh minum alkohol di Korea?", a: `Mulai ${F.customsAgeMin} tahun, dikira mengikut tahun lahir: mulai 1 Januari tahun seseorang mencapai umur ${F.customsAgeMin} tahun, dia boleh membeli alkohol dan tembakau.` },
        { q: "Bolehkah saya menggunakan vape di tempat yang dilarang merokok?", a: "Tidak. Rokok elektronik, termasuk kartrij dengan nikotin sintetik, dianggap sebagai tembakau dan tidak boleh digunakan di kawasan larangan merokok." },
      ],
    },
    {
      slug: "melancong-bersama-kanak-kanak",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `Melancong ke Korea bersama kanak-kanak: sehingga ${F.ketaChildMaxAge} tahun tanpa K-ETA, tetapi dengan kad ketibaan`,
      description: `Kanak-kanak yang berumur paling tinggi ${F.ketaChildMaxAge} tahun pada tarikh masuk tidak memerlukan K-ETA, tetapi memerlukan kad ketibaan. Perkara yang terpakai bagi keluarga di sempadan dan di dalam pesawat.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["ketibaan-di-korea", "kad-ketibaan-dan-e-gate", "cecair-dan-power-bank", "pengecualian-keta-2027"],
      blocks: [
        { h2: "K-ETA: pengecualian umur" },
        {
          p: `Sejak 3 Julai 2023, pengembara yang berumur ${F.ketaChildMaxAge} tahun ke bawah – atau ${F.ketaSeniorMinAge} tahun ke atas – pada tarikh memasuki Korea dikecualikan daripada keperluan K-ETA. Yang diambil kira ialah umur pada tarikh masuk: sesiapa yang mencapai umur 18 tahun sebelum ketibaan memerlukan K-ETA sendiri, melainkan kewarganegaraannya mendapat pengecualian sementara hingga ${EXEMPT_UNTIL}. Ini tidak terpakai bagi pasport Brunei: dengan pasport Brunei, pengembara berumur 18 tahun memerlukan K-ETA sendiri.`,
        },
        { source: { label: "K-ETA — notis pengecualian umur (bahasa Korea)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "Kad ketibaan tetap diwajibkan" },
        {
          p: "Oleh kerana kanak-kanak yang dikecualikan tidak mempunyai K-ETA, mereka mesti mengemukakan kad ketibaan – dalam talian melalui e-Arrival card atau dalam bentuk kertas. Ini terpakai walaupun ibu bapa mengembara dengan K-ETA dan oleh itu tidak perlu mengisi kad tersebut. Kanak-kanak berumur bawah 14 tahun tidak boleh menjadi pemohon utama, oleh itu salah seorang ibu bapa mengisi kad bagi pihak kanak-kanak; pendaftaran berkumpulan melebihi 9 orang hanya boleh dibuat dari komputer.",
        },
        {
          p: "Menurut notis rasmi K-ETA, pengembara yang dikecualikan kerana umur masih boleh memohon K-ETA (dan membayar yurannya) jika mereka ingin menikmati kelebihannya, contohnya tidak perlu mengisi kad ketibaan.",
        },
        { source: { label: "Kementerian Kehakiman Korea — siapa yang perlu mengisi e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "Di pemeriksaan sempadan" },
        {
          ul: [
            `Mereka yang berumur bawah ${F.biometricsMinAge} tahun tidak memberikan cap jari atau gambar muka semasa masuk`,
            `e-gate ketibaan hanya untuk pelawat berumur ${F.egateMinAge} tahun ke atas dari negara yang tersenarai – Brunei tidak termasuk, oleh itu keluarga dengan pasport Brunei melalui kaunter pegawai bersama-sama`,
          ],
        },
        { h2: "Dalam penerbangan pulang" },
        {
          p: `Keperluan kanak-kanak sehingga ${F.babyItemsMaxAge} tahun – susu, air, jus, makanan bayi, tisu basah – boleh dibawa ke dalam kabin melebihi had ${LIQUID_ML}, dalam kuantiti yang diperlukan untuk penerbangan.`,
        },
        {
          note: "Kami tidak menemui sebarang kewajipan rasmi Korea untuk mengemukakan surat kebenaran ibu bapa jika kanak-kanak mengembara bersendirian atau dengan seorang ibu bapa sahaja. Namun, syarikat penerbangan atau pihak berkuasa negara berlepas mungkin memerlukannya, oleh itu kami mengesyorkan anda menyemak dengan mereka.",
        },
      ],
      faq: [
        { q: "Adakah anak saya memerlukan K-ETA ke Korea?", a: `Tidak, jika dia berumur ${F.ketaChildMaxAge} tahun ke bawah pada tarikh masuk. Sesiapa yang telah mencapai umur 18 tahun pada tarikh masuk memerlukan K-ETA sendiri – dengan pasport Brunei ya, kerana Brunei tidak termasuk dalam senarai pengecualian sementara (yang berkuat kuasa hingga ${EXEMPT_UNTIL} bagi kewarganegaraan lain).` },
        { q: "Adakah anak saya memerlukan kad ketibaan?", a: "Ya. Kanak-kanak tanpa K-ETA mengemukakan kad ketibaan, walaupun ibu bapa mempunyai K-ETA; salah seorang ibu bapa boleh mengisinya bagi pihak mereka di laman web e-Arrival card." },
      ],
    },
    {
      slug: "pengangkutan-t-money",
      enSlug: "transport-cards",
      added: ADDED,
      title: "Pengangkutan di Korea: T-money, bas tanpa tunai dan Climate Card Seoul",
      description: "Satu kad prabayar boleh digunakan hampir di mana-mana. Banyak bas tidak menerima wang tunai, dan sejak 1 Oktober 2026 Climate Card Seoul hanya sah di dalam Seoul.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "wang-dan-tip", "telefon-dan-kad-sim"],
      blocks: [
        {
          p: "Korea ialah antara sedikit negara di mana satu kad prabayar boleh digunakan untuk menaiki bas, metro dan teksi hampir di mana-mana. Bagi pelawat, langkah paling berguna ialah mendapatkannya pada hari pertama.",
        },
        { h2: "Kad T-money dan EZL" },
        {
          ul: [
            "Menurut Korea Tourism Organization, kad T-money dan EZL boleh digunakan pada hampir semua pengangkutan awam di Korea: metro, bas bandar, bas ekspres dan antara bandar, teksi dan kereta api",
            "Kad ini dijual di kedai serbaneka (convenience store) di seluruh negara dan di kaunter maklumat metro Seoul (laluan 1–8); harga kad itu sendiri ialah 3,000–5,000 won",
            "Nilai kad ditambah di mesin di stesen metro atau di kedai serbaneka",
            "Mereka yang membayar dengan kad mendapat potongan harga apabila bertukar antara bas dan metro; mereka yang membayar secara tunai tidak mendapatnya",
          ],
        },
        { source: { label: "Korea Tourism Organization — kad pengangkutan", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "Banyak bas tidak menerima wang tunai" },
        {
          p: "Bandar-bandar di Korea sedang beralih kepada perkhidmatan bas tanpa tunai. Seoul menyenaraikan 183 laluan tanpa tunai (Januari 2026), manakala bas lain di Seoul masih menerima wang tunai. Menurut Korea Tourism Organization, semua bas bandar di Incheon, Daegu dan Gwangju beroperasi tanpa tunai. Peraturan pertukaran percuma juga berbeza mengikut bandar: Seoul membenarkan sehingga empat pertukaran percuma, Busan dua.",
        },
        { source: { label: "Kerajaan Metropolitan Seoul — laluan bas tanpa tunai, Januari 2026 (bahasa Korea)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — bas bandar", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "Pas jangka pendek Climate Card Seoul" },
        {
          ul: [
            "Pas perjalanan tanpa had untuk 1, 2, 3, 5 atau 7 hari dengan harga 5,000 hingga 20,000 won, pada kad fizikal berharga 3,000 won",
            "Tempoh sah pas bermula apabila nilai dimasukkan – ia tidak boleh dimasukkan lebih awal untuk tarikh kemudian",
            "Sejak 1 Oktober 2026, pas ini sah di metro dalam kawasan Seoul, pada bas bandar dan bas tempatan yang berdaftar di Seoul (termasuk bas malam dan bas berkeliling), dan untuk turun di Terminal 1 dan 2 lapangan terbang Incheon",
            "Kawasan di luar Seoul yang sebelum ini termasuk – Gimpo, Goyang, Gwacheon, Guri, Seongnam, Hanam, Namyangju dan lain-lain – tidak lagi termasuk",
            "Sejak 17 Mac 2026, mesin baharu di laluan 1–8 metro Seoul menerima kad Visa dan Mastercard asing untuk membeli dan menambah nilai pas, dengan caj purata 3.7%",
          ],
        },
        { source: { label: "Kerajaan Metropolitan Seoul — kawasan sah pas Climate Card mulai 1 Oktober 2026 (bahasa Korea)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Kerajaan Metropolitan Seoul — kad asing di mesin mulai 17 Mac 2026 (bahasa Korea)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "Sesetengah halaman berbahasa Inggeris, termasuk halaman rasmi, masih menerangkan kawasan sah Climate Card yang lama dan menyatakan bahawa kad asing tidak boleh digunakan. Maklumat terkini terdapat dalam pengumuman Kerajaan Metropolitan Seoul pada Oktober 2026 yang dinyatakan di atas.",
        },
      ],
      faq: [
        { q: "Adakah T-money boleh digunakan di luar Seoul?", a: "Ya. Menurut Korea Tourism Organization, kad T-money dan EZL boleh digunakan pada hampir semua pengangkutan awam di seluruh negara, termasuk teksi dan kereta api." },
        { q: "Bolehkah saya membayar tambang bas di Korea secara tunai?", a: "Tidak selalu. Banyak bas bandar tidak menerima wang tunai – 183 laluan di Seoul dan, menurut Korea Tourism Organization, semua bas bandar di Incheon, Daegu dan Gwangju. Kami mengesyorkan anda mendapatkan kad pengangkutan terlebih dahulu." },
      ],
    },
    {
      slug: "telefon-dan-kad-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM atau eSIM di Korea: jangan lupa pasport anda",
      description: "Pengendali mudah alih Korea wajib mengesahkan identiti – bagi pelawat, melalui pasport. Di mana membeli kad SIM prabayar dan eSIM, dan apa yang berubah pada tahun 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "pengangkutan-t-money", "nombor-kecemasan-korea"],
      blocks: [
        { h2: "Di mana membeli" },
        {
          ul: [
            "Pusat perayauan pengendali mudah alih Korea di lapangan terbang antarabangsa utama – Incheon, Gimpo, Gimhae dan Jeju – menjual kad SIM prabayar (USIM) dan menyerahkan kad yang ditempah dalam talian",
            "Di Terminal 1 Incheon, ketiga-tiga pengendali mempunyai pusat perayauan di tingkat ketibaan yang dibuka 24 jam sehari",
            "USIM fizikal juga dijual oleh rangkaian kedai serbaneka yang besar, tetapi ketersediaannya berbeza mengikut kedai",
            "eSIM dibeli dalam talian dan diaktifkan dengan kod QR – sebaiknya semak terlebih dahulu sama ada telefon anda menyokong eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektrik dan komunikasi", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — perkhidmatan telekomunikasi", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "Pengesahan identiti ialah kewajipan undang-undang" },
        {
          p: "Undang-undang Korea mewajibkan pengendali mudah alih mengesahkan identiti orang yang melanggan perkhidmatan – termasuk melalui ejen dan kedai – dan membenarkan mereka menolak kontrak jika pelanggan enggan disahkan. Bagi warga asing, pasport ialah salah satu dokumen yang diterima. Oleh itu, bawalah pasport semasa membeli kad SIM.",
        },
        { source: { label: "Dekri Penguatkuasaan Akta Perniagaan Telekomunikasi, Perkara 37-7 (bahasa Korea)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "Apa yang berubah pada tahun 2026" },
        {
          ul: [
            "Korea memperketat pengaktifan perkhidmatan mudah alih untuk membanteras penipuan. Sejak 6 Julai 2026, pengesahan muka diperkenalkan secara berperingkat bagi pengaktifan dengan kad pengenalan atau lesen memandu Korea",
            "Menurut Kementerian Sains dan ICT, bilangan perkhidmatan yang boleh diaktifkan oleh warga asing bagi setiap pasport telah dikurangkan daripada dua kepada satu",
            "Pengesahan berdasarkan gambar dijangka diperluas kepada kad pendaftaran warga asing pada separuh kedua tahun 2026 dan kepada pasport pada tahun 2027",
          ],
        },
        { source: { label: "Kementerian Sains dan ICT Korea — langkah menentang penyalahgunaan perkhidmatan mudah alih, 30 Jun 2026 (bahasa Korea)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "Kami tidak menyatakan harga dan tidak mengesyorkan mana-mana pengendali. Sama ada eSIM data tertentu memerlukan pasport bergantung pada produk; pengesahan identiti mengikut undang-undang terpakai bagi kontrak dengan pengendali mudah alih Korea.",
        },
      ],
      faq: [
        { q: "Adakah saya memerlukan pasport untuk membeli kad SIM di Korea?", a: "Ya. Undang-undang Korea mewajibkan pengendali mudah alih mengesahkan identiti pelanggan, dan bagi warga asing pasport ialah dokumen yang diterima." },
        { q: "Bolehkah saya membeli kad SIM di lapangan terbang Incheon?", a: "Ya. Pusat perayauan pengendali di Incheon menjual kad SIM prabayar; di Terminal 1, ketiga-tiga pengendali mempunyai pusat di tingkat ketibaan yang dibuka 24 jam sehari." },
      ],
    },
    {
      slug: "soket-dan-voltan",
      enSlug: "power-plugs",
      added: ADDED,
      title: "Soket dan voltan di Korea: 220 V, 60 Hz, dua pin bulat",
      description: "Soket di Korea: dua pin bulat, 220 volt, 60 hertz. Palam dengan dua pin bulat biasanya muat tanpa penyesuai – semak jenis palam dan label pengecas anda.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "telefon-dan-kad-sim"],
      blocks: [
        {
          p: "Voltan standard di Korea ialah 220 volt pada 60 hertz, dan soket di rumah mempunyai dua lubang bulat. Laman pelancongan bandar Gangneung menyenaraikan soket ini sebagai jenis C dan F – sama seperti yang lazim di sebahagian besar benua Eropah.",
        },
        { h2: "Maksudnya bagi peranti anda" },
        {
          ul: [
            "Palam dengan dua pin bulat biasanya muat tanpa penyesuai",
            "Palam dengan pin leper – seperti di United Kingdom, Amerika Syarikat, tanah besar China, Taiwan dan banyak negara lain – memerlukan penyesuai. Semak jenis palam peranti anda sebelum berlepas",
            "Kami mengesyorkan anda menyemak label pengecas: jika tertera INPUT 100–240V, ia berfungsi pada 220 V. Jika hanya tertera 110 V atau 120 V, ia tidak direka untuk voltan Korea",
            "Hotel kadangkala meminjamkan atau menjual penyesuai; penyesuai juga boleh didapati di lapangan terbang, kedai yang lebih besar dan kedai serbaneka",
          ],
        },
        { source: { label: "Korea Tourism Organization — elektrik dan komunikasi", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Peraturan Penguatkuasaan Akta Perniagaan Elektrik, Lampiran 3 – voltan dan frekuensi standard (bahasa Korea, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "Apakah jenis soket di Korea?", a: "Soket untuk palam dua pin bulat (jenis C dan F) – seperti di kebanyakan negara di benua Eropah. Voltannya ialah 220 V pada 60 Hz." },
        { q: "Adakah saya memerlukan penyesuai di Korea?", a: "Bergantung pada jenis palam anda. Palam dengan dua pin bulat biasanya muat tanpa penyesuai; jenis palam lain memerlukan penyesuai. Semak jenis palam peranti anda, dan dalam apa jua keadaan semak juga maklumat INPUT pada label pengecas: pada 100–240 V ia juga berfungsi pada 220 V." },
      ],
    },
    {
      slug: "cuti-umum-korea",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Cuti umum di Korea: baki tahun 2026 dan tahun 2027",
      description: "Cuti umum rasmi di Korea bagi akhir tahun 2026 dan sepanjang tahun 2027, termasuk Seollal, Chuseok dan cuti gantian – serta dua cuti yang diperkenalkan pada tahun 2026.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "pengangkutan-t-money", "tempoh-tinggal-korea"],
      blocks: [
        {
          p: "Cuti umum Korea ditetapkan oleh undang-undang, dan cuti mengikut kalendar lunar bertukar tarikh setiap tahun. Kerajaan menerbitkan kalendar rasmi bagi setiap tahun dalam Warta Rasmi. Dua perubahan pada tahun 2026 adalah penting: Hari Pekerja (1 Mei) menjadi cuti umum, begitu juga semua hari kebangsaan – oleh itu Hari Perlembagaan (17 Julai) sekali lagi menjadi cuti umum.",
        },
        { h2: "Baki tahun 2026" },
        { ul: ["Jumaat, 25 Disember — Hari Krismas"] },
        { h2: "2027 (kalendar rasmi)" },
        {
          ul: [
            "1 Januari (Jumaat) — Tahun Baharu",
            "6–8 Februari (Sabtu–Isnin) — Seollal (Tahun Baharu Lunar), dengan cuti gantian pada 9 Februari (Selasa)",
            "1 Mac (Isnin) — Hari Gerakan Kemerdekaan",
            "1 Mei (Sabtu) — Hari Pekerja, cuti gantian pada 3 Mei (Isnin)",
            "5 Mei (Rabu) — Hari Kanak-kanak",
            "13 Mei (Khamis) — Hari Keputeraan Buddha",
            "6 Jun (Ahad) — Hari Peringatan (tanpa cuti gantian)",
            "17 Julai (Sabtu) — Hari Perlembagaan, cuti gantian pada 19 Julai (Isnin)",
            "15 Ogos (Ahad) — Hari Pembebasan, cuti gantian pada 16 Ogos (Isnin)",
            "14–16 September (Selasa–Khamis) — Chuseok",
            "3 Oktober (Ahad) — Hari Pengasasan Negara, cuti gantian pada 4 Oktober (Isnin)",
            "9 Oktober (Sabtu) — Hari Hangeul, cuti gantian pada 11 Oktober (Isnin)",
            "25 Disember (Sabtu) — Hari Krismas, cuti gantian pada 27 Disember (Isnin)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — kalendar rasmi 2027, notis Warta Rasmi 2026-0078 (bahasa Korea)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Peraturan mengenai cuti umum pejabat kerajaan (bahasa Korea)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "Perkara yang perlu dijangka sekitar Seollal dan Chuseok" },
        {
          p: "Kedua-dua perayaan besar mengikut kalendar lunar ini berlangsung selama tiga hari, dan ramai orang pulang ke kampung halaman pada waktu tersebut. Jika perjalanan anda jatuh dalam tempoh ini, kami mengesyorkan anda menempah pengangkutan dan penginapan lebih awal. Undang-undang menetapkan cuti pejabat kerajaan dan menyerahkan hari bekerja syarikat swasta kepada undang-undang buruh; oleh itu, sama ada kedai atau restoran tertentu dibuka bergantung pada premis itu sendiri. Kami mengesyorkan anda menyemak terlebih dahulu.",
        },
        {
          note: "Kerajaan boleh mengisytiharkan cuti tambahan melalui keputusan kabinet, kadangkala dengan notis singkat. Jika ada cuti sedemikian diisytiharkan bagi tahun 2027, kami akan mengemas kini halaman ini.",
        },
      ],
      faq: [
        { q: "Bilakah Chuseok pada tahun 2027?", a: "Dari 14 hingga 16 September 2027 (Selasa hingga Khamis), mengikut kalendar rasmi yang diterbitkan dalam Warta Rasmi." },
        { q: "Bilakah Seollal (Tahun Baharu Lunar) pada tahun 2027?", a: "Dari 6 hingga 8 Februari 2027, dengan cuti gantian pada Selasa, 9 Februari, kerana salah satu harinya jatuh pada hari Ahad." },
      ],
    },
    {
      slug: "memandu-di-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "Memandu di Korea: dengan permit memandu antarabangsa selama satu tahun",
      description: `Lesen memandu negara sendiri sahaja tidak mencukupi: pelawat memandu dengan permit memandu antarabangsa, selama satu tahun dari tarikh masuk. Pemanduan di sebelah kanan, had alkohol dalam darah ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "merokok-vape-alkohol", "nombor-kecemasan-korea"],
      blocks: [
        {
          p: "Peraturan yang mengejutkan ramai: di Korea, lesen memandu negara sendiri sahaja tidak membenarkan anda memandu. Pihak Berkuasa Keselamatan Lalu Lintas Jalan Raya Korea (Road Traffic Authority) menyatakan perkara ini dengan jelas.",
        },
        { h2: "Apa yang diperlukan" },
        {
          ul: [
            "Permit memandu antarabangsa (IDP) yang dikeluarkan di bawah Konvensyen Geneva mengenai Lalu Lintas Jalan Raya 1949 atau Konvensyen Vienna mengenai Lalu Lintas Jalan Raya 1968, atau",
            "IDP atau lesen memandu yang diiktiraf berdasarkan perjanjian dua hala antara Korea dan negara yang mengeluarkannya",
            "Sah selama satu tahun dari tarikh memasuki Korea dan hanya bagi kelas kenderaan yang dinyatakan",
            "Membenarkan anda menyewa kereta, tetapi tidak memandu kenderaan untuk tujuan perniagaan, seperti teksi atau trak sewa",
          ],
        },
        {
          note: "Pihak berkuasa negara anda mungkin mempunyai maklumat yang lebih khusus mengenai pengiktirafan lesen memandu anda: kami mengesyorkan anda turut merujuk nasihat perjalanan kementerian luar negeri negara anda dan menyemak dengan syarikat kereta sewa atau Road Traffic Authority sebelum berlepas.",
        },
        { source: { label: "Akta Lalu Lintas Jalan Raya Korea, Perkara 96 (bahasa Korea)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — lesen memandu asing (bahasa Korea)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "Menyewa kereta" },
        {
          p: "Menurut Korea Tourism Organization, syarikat kereta sewa memerlukan IDP, pasport dan kad kredit atas nama pemandu, dan pemandu mesti berumur lebih 21 tahun. Sesetengah syarikat juga ingin melihat lesen memandu negara sendiri, oleh itu sebaiknya anda membawanya. Ini ialah syarat syarikat kereta sewa, bukan kewajipan undang-undang; kami mengesyorkan anda menyemak dengan syarikat tempat anda membuat tempahan.",
        },
        { source: { label: "Korea Tourism Organization — memandu di Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "Peraturan jalan raya" },
        {
          ul: [
            "Pemanduan di sebelah kanan jalan",
            "Semua penumpang mesti memakai tali pinggang keledar di semua tempat duduk; kanak-kanak kecil memerlukan tempat duduk keselamatan kanak-kanak",
            `Had alkohol dalam darah ialah ${BAC} dan turut terpakai bagi basikal. Anda wajib menjalani ujian nafas apabila diminta oleh polis`,
            "Penunggang dan pembonceng motosikal mesti memakai topi keledar",
            "Jarak dinyatakan dalam kilometer, kelajuan dalam km/j",
          ],
        },
      ],
      faq: [
        { q: "Bolehkah saya memandu di Korea dengan lesen memandu negara sendiri?", a: "Dengan lesen itu sahaja, tidak. Menurut Road Traffic Authority, lesen memandu yang dikeluarkan di luar negara tidak mencukupi. Pelawat memerlukan permit memandu antarabangsa di bawah Konvensyen Geneva atau Vienna, atau lesen yang diiktiraf berdasarkan perjanjian dua hala." },
        { q: "Berapa lamakah permit memandu antarabangsa sah di Korea?", a: "Satu tahun dari tarikh memasuki Korea (Akta Lalu Lintas Jalan Raya Korea, Perkara 96)." },
      ],
    },
    {
      slug: "penjagaan-kesihatan-korea",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Penjagaan kesihatan di Korea: anda membayar rawatan sendiri, oleh itu insurans diperlukan",
      description: "Pelancong tidak dilindungi oleh insurans kesihatan kebangsaan Korea. Hospital dengan jurubahasa, nombor yang betul untuk dihubungi, dan mengapa insurans perjalanan penting.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "nombor-kecemasan-korea", "ubat-ubatan-semasa-perjalanan"],
      blocks: [
        { h2: "Pelancong tidak mempunyai perlindungan awam" },
        {
          p: "Insurans kesihatan kebangsaan Korea (National Health Insurance) hanya melindungi warga asing selepas mendaftar untuk tinggal (pendaftaran warga asing) dan tinggal di Korea untuk tempoh tertentu, atau jika mereka bekerja dengan majikan Korea. Mereka yang masuk tanpa visa atau dengan K-ETA tidak diinsuranskan dan membayar rawatan sendiri.",
        },
        {
          p: "Kami tidak menemui sebarang perjanjian yang menjamin rawatan percuma atau berdiskaun bagi pelancong di Korea. Oleh itu, kami amat mengesyorkan insurans kesihatan perjalanan yang turut melindungi penghantaran pulang. Nasihat untuk pengembara dari negara anda boleh didapati dalam maklumat perjalanan kementerian luar negeri negara anda.",
        },
        { source: { label: "Akta Insurans Kesihatan Kebangsaan, Perkara 109 (bahasa Korea)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "Hospital dengan jurubahasa" },
        {
          p: "Banyak hospital besar di Korea mempunyai International Health Care Center dengan kakitangan yang berbahasa Inggeris dan bahasa lain, yang membantu dengan temu janji dan rawatan. Korea Tourism Organization menerbitkan senarainya, yang merangkumi Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital dan Seoul St. Mary's. Pusat ini beroperasi pada waktu pejabat hari bekerja – pada waktu malam dan hujung minggu, sila ke unit kecemasan.",
        },
        { source: { label: "Korea Tourism Organization — kecemasan dan klinik antarabangsa", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Nombor yang perlu dihubungi" },
        {
          ul: [
            "119 — ambulans (dan bomba)",
            "1339 — talian 24 jam Agensi Kawalan dan Pencegahan Penyakit Korea (KDCA) untuk pertanyaan mengenai penyakit dan apabila disyaki penyakit berjangkit. Ini bukan nombor ambulans. Bagi warga asing, talian ini boleh diakses melalui panggilan tiga pihak dengan talian 1330 atau 1345",
            "1330 — Korea Travel Helpline untuk khidmat jurubahasa dan maklumat pelancongan (+82-2-1330 dari luar negara)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — pusat panggilan 1339 (bahasa Korea)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "Ubat yang anda bawa bersama ialah perkara berasingan: bagi sesetengah ubat preskripsi biasa, kebenaran diperlukan sebelum berlepas. Lihat halaman mengenai ubat-ubatan semasa perjalanan.",
        },
      ],
      faq: [
        { q: "Adakah rawatan di Korea percuma bagi pelancong?", a: "Tidak. Pelawat jangka pendek tidak dilindungi oleh insurans kesihatan kebangsaan Korea dan membayar rawatan sendiri; oleh itu kami amat mengesyorkan insurans kesihatan perjalanan." },
        { q: "Adakah 1339 nombor kecemasan?", a: "Bukan untuk ambulans. 1339 ialah talian agensi kawalan penyakit untuk pertanyaan mengenai penyakit dan apabila disyaki jangkitan. Ambulans dihubungi melalui nombor 119." },
      ],
    },
    {
      slug: "nombor-kecemasan-korea",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "Nombor kecemasan di Korea: 112, 119 dan bantuan dalam bahasa Melayu",
      description: "112 untuk polis, 119 untuk bomba dan ambulans. Talian yang menawarkan khidmat jurubahasa (bahasa Melayu tersedia di 1345 dan 1330), aplikasi Emergency Ready dan amaran di telefon bimbit.",
      checked: CHECKED,
      practical: true,
      related: ["ketibaan-di-korea", "penjagaan-kesihatan-korea", "telefon-dan-kad-sim"],
      blocks: [
        { h2: "Nombor" },
        {
          ul: [
            "112 — polis",
            "119 — bomba dan ambulans",
            "1339 — pertanyaan mengenai penyakit berjangkit (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: maklumat pelancongan, khidmat jurubahasa dan aduan, melalui telefon atau sembang (+82-2-1330 dari luar negara)",
            "1345 — Immigration Contact Center Kementerian Kehakiman Korea (+82-2-1345 dari luar negara)",
          ],
        },
        { source: { label: "Korea Tourism Organization — kecemasan", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "Bantuan dalam bahasa anda" },
        {
          ul: [
            "1345: bahasa Korea, Cina dan Inggeris dari 9:00 hingga 22:00; bahasa Vietnam, Thai, Jepun, Mongolia, Indonesia/Melayu, Perancis, Benggali, Urdu, Rusia, Nepal, Khmer, Myanmar, Jerman, Sepanyol, Filipino, Arab dan Sinhala dari 9:00 hingga 18:00. Bahasa Melayu tersedia dari 9:00 hingga 18:00; di luar waktu tersebut, gunakan bahasa Inggeris. Panggilan dikenakan bayaran",
            "112: sejak Mac 2024, talian polis menawarkan khidmat jurubahasa bahasa Inggeris dan Cina 24 jam sehari melalui panggilan tiga pihak",
            "1330: Korea Tourism Organization menyenaraikan bahasa Inggeris, Jepun, Cina, Rusia, Vietnam, Thai serta bahasa Melayu dan Indonesia – bahasa Melayu tersedia",
            "Talian 119 juga menerima laporan melalui SMS, dengan gambar atau video, yang berguna apabila sukar untuk bercakap",
          ],
        },
        { source: { label: "Korean Culture and Information Service — khidmat jurubahasa 24 jam untuk talian 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (bahasa Korea)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "Aplikasi Emergency Ready dan amaran di telefon bimbit" },
        {
          p: "Aplikasi Emergency Ready kerajaan Korea memaparkan amaran bencana, tempat perlindungan, unit kecemasan dan balai polis terdekat, serta panduan pertolongan cemas. Korea Tourism Organization menyatakan bahawa aplikasi ini tersedia dalam 22 bahasa, antaranya bahasa Inggeris, Cina, Jerman dan Perancis. Secara berasingan, sejak Februari 2024, SMS kecemasan yang paling mendesak, yang dihantar kepada semua telefon bimbit di kawasan berkenaan, turut menyatakan jenis bencana dan kekuatan gempa bumi dalam bahasa Inggeris, bukan hanya dalam bahasa Korea.",
        },
        { source: { label: "Korea Tourism Organization — aplikasi dan perkhidmatan berguna", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Kementerian Dalam Negeri dan Keselamatan Korea — bahasa Inggeris dalam amaran kecemasan, 28 Februari 2024 (bahasa Korea)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "Latihan pertahanan awam" },
        {
          p: "Latihan pertahanan awam diadakan secara berkala di Korea: siren dibunyikan, lalu lintas dihentikan dan orang ramai dibawa ke tempat perlindungan, selalunya di stesen metro atau tempat letak kereta bawah tanah. Nasihat untuk pengembara boleh didapati dalam maklumat perjalanan kementerian luar negeri negara anda.",
        },
        {
          note: "Kehilangan barang? Polis mengendalikan portal barang hilang dan ditemui lost112.go.kr dalam bahasa Korea, Inggeris, Jepun dan Cina.",
        },
      ],
      faq: [
        { q: "Apakah nombor kecemasan di Korea?", a: "112 untuk polis, 119 untuk bomba dan ambulans." },
        { q: "Adakah talian bantuan dalam bahasa Melayu di Korea?", a: "Ya. Immigration Contact Center 1345 menawarkan bahasa Indonesia/Melayu dari 9:00 hingga 18:00 (panggilan dikenakan bayaran), dan Korea Travel Helpline 1330 menyenaraikan bahasa Melayu dan Indonesia. Talian polis 112 menawarkan khidmat jurubahasa 24 jam dalam bahasa Inggeris dan Cina sahaja." },
      ],
    },
  ],
};
