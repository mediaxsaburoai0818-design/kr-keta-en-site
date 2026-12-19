/**
 * K-ETA（韓国電子旅行許可）の事実。ページ側に数値を直書きしない。
 *
 * ⚠️ 数値は必ず一次情報（k-eta.go.kr／在外公館の告示）で裏を取ってから変える。
 * ⚠️ K-ETAがNZeTA・eVisitorと決定的に違う点が2つある。書き分けを崩さないこと。
 *    ①**いま多くの国が一時免除中**（米・英・独・豪・加・台など。2026年12月31日まで）
 *      → 「今すぐ必要」と書くと嘘になる。免除の有無を最初に判定させる構成にしている。
 *    ②**滞在できる日数はK-ETAでは決まらない**。国籍ごとのビザ免除協定で決まる
 *      （おおむね30〜90日。ただしカナダ旅券は6か月＝k-eta.go.kr 対象国ページ・2026-11-15確認）。
 *      NZeTA=90日/eVisitor=3か月のように単一の数字を出せない。
 * ⚠️ 免除対象の国数は報道で22か国とも67か国とも書かれており一致しない。
 *    67は公式FAQ上「K-ETA対象のビザ免除国・地域」の数で、免除国の数ではない（2026-11-15確認）。
 *    公式の延長告知は免除国を列挙しておらず、申請時に旅券をスキャンするとポップアップで示される。
 */
export const FACTS = {
  fee: "KRW 10,000",
  feeUsdApprox: "about US$7–8",
  validYears: 3,
  /** 審査の目安。公式表記は「一般的に72時間以内」 */
  decisionTypical: "72 hours",
  /** 一時免除の期限 */
  exemptionUntil: "31 December 2026",
  exemptionUntilIso: "2026-12-31",
  stayRange: "30 to 90 days",
  /** ⚠️ カナダ旅券は6か月（k-eta.go.kr 対象国ページ "CANADA Allowed Period of Stay : 06 Months"・2026-11-15確認）。
   *     「30〜90日の範囲」と言い切らない */
  stayCanada: "6 months",

  /* ── 入国・滞在の実務（2026-09-08 公式で裏取り。出典は各ページに明記する） ──
     ⚠️ 罰則と免税枠は間違えると読者に実害が出る。必ず一次情報を確認してから変えること。 */

  /** 検疫（動植物検疫本部）: 申告漏れは家畜伝染病予防法により最大500万ウォン */
  quarantineMaxFine: "KRW 5 million",
  quarantineLaw: "Contagious Animal Diseases Prevention Act",

  /** 税関（関税庁）の免税枠 */
  customsGoodsAllowance: "US$800",
  customsAlcoholLitres: 2,
  customsAlcoholValue: "US$400",
  customsCigarettes: 200,
  customsPerfumeMl: 100,
  /** 19歳未満（生年基準）は酒・たばこの免税対象外 */
  customsAgeMin: 19,

  /* ── 入国後の実用ページ（ETA横展開バッチ・2026-10-12 公式で裏取り）
     ファクト・出典URL＝~/projects/kr-entry-facts-2026-10-12.md（生ログ raw-A〜D） ── */
  /** 到着時の指紋・顔情報の提供（出入国管理法12条の2）。17歳未満は免除 */
  biometricsMinAge: 17,
  /** 到着自動審査（K-自動入国審査）: 42か国・地域の17歳以上の無査証入国者。仁川T1/T2・済州で当日登録 */
  egateMinAge: 17,
  egateCountries: 42,
  egateSince: "16 March 2026",
  /** K-ETAの年齢免除（2023-07-03〜・入国日基準） */
  ketaChildMaxAge: 17,
  ketaSeniorMinAge: 65,
  /** 電子入国申告書（e-Arrival card）: 到着3日前（KST・到着日を含む）から。提出から72時間で失効 */
  earrivalDaysBefore: 3,
  earrivalValidHours: 72,
  /** 機内持込液体物（仁川空港公社） */
  liquidMl: "100 ml",
  liquidBag: "1 litre",
  babyItemsMaxAge: 6,
  /** モバイルバッテリー（国土交通部 2026-04-20〜） */
  powerBankMax: 2,
  powerBankWh: "160 Wh",
  powerBankSince: "20 April 2026",
  /** 現金等の申告（関税庁）: 合計がこの額を「超える」と申告 */
  cashDeclareOver: "US$10,000",
  cashAdminFineMax: "KRW 50 million",
  cashCriminalOver: "US$30,000",
  /** 外国人観光客の税金還付（特例規定・2024-01-01改正値） */
  taxRefundMin: "KRW 15,000",
  immediateRefundPerPurchase: "KRW 1,000,000",
  immediateRefundTotal: "KRW 5,000,000",
  taxRefundExportMonths: 3,
  downtownRefundCap: "KRW 6,000,000",
  /** 喫煙・飲酒 */
  smokingFine: "KRW 100,000",
  bacLimit: "0.03%",
  /** 自家用医薬品（関税庁）: 6本または用法上3か月分 */
  medsBottles: 6,
  medsMonths: 3,
  /* ── 一時免除の再延長（2026-12-19 確認・ETA言語版 一括作成 okina 12/19）──
     ⚠️ exemptionUntil（2026-12-31）は英語・de/fr/zh-tw の既存ページが参照しているため値を変えていない。
        2026-12-19 以降に追加する言語版はこちら（2027-12-31）を使う。
     出典: k-eta.go.kr 告知「Notice on the Extension of the Temporary K-ETA Exemption」2026-11-23
       https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884
       延長期間 2027-01-01〜2027-12-31（KST）・対象＝現在免除中の国・地域（告知は列挙せず旅券スキャン時ポップアップ）
     免除22か国・地域の一覧（在ベルギー韓国大使館 2024-12-17 告知・出入国外国人政策本部）:
       https://mofa.go.kr/be-en/brd/m_7440/view.do?seq=748985
       Australia, Austria, Belgium, Canada, Denmark, Finland, France, Germany, Hong Kong, Italy, Japan, Macao,
       Netherlands, New Zealand, Norway, Poland, Singapore, Spain, Sweden, Taiwan, UK, US(incl. Guam) */
  exemptionUntilExtended: "31 December 2027",
  exemptionUntilExtendedIso: "2027-12-31",
  exemptionExtensionNoticeUrl: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884",
  exemptionListUrl: "https://mofa.go.kr/be-en/brd/m_7440/view.do?seq=748985",
  /** 国籍別の滞在可能期間（k-eta.go.kr「K-ETA eligible countries」ページ・2026-12-19確認）。
   *  https://www.k-eta.go.kr/portal/guide/viewetaalification.do */
  stayByCountryUrl: "https://www.k-eta.go.kr/portal/guide/viewetaalification.do",
  stayByCountry: {
    italy: "90 days", spain: "90 days", chile: "90 days", netherlands: "3 months", belgium: "3 months",
    sweden: "90 days", poland: "90 days", portugal: "90 days in a row, not exceeding 90 days within 180 days",
    denmark: "90 days", norway: "90 days", finland: "90 days", czechia: "90 days", greece: "3 months",
    hungary: "90 days", romania: "90 days", croatia: "90 days", israel: "90 days", brunei: "30 days",
  },
  updated: "2026-08-17",
  updatedLabel: "17 August 2026",
  /** 申請先。公式（.go.kr）以外に窓口は無いので、CTAは全部ここを指す */
  officialUrl: "https://www.k-eta.go.kr/portal/apply/index.do",
  officialHost: "k-eta.go.kr",
} as const;

/** canonical・OG・sitemap で使う本番URL（2026-08-17 okina取得）。 */
export const SITE = "https://k-eta-online.com";

/** og:image（全ページ共通・ヒーロー画像）。公開前チェックで全ページに必須 */
export const OG_IMAGES = [{ url: `${SITE}/images/hero-kr.jpg`, width: 1920, height: 901 }];
