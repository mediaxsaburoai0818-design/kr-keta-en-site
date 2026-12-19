import type { Article, LangContent, PracticalPack } from "./_schema";
import { dePractical } from "./de-practical";
import { frPractical } from "./fr-practical";
import { zhCnPractical } from "./zh-cn-practical";
import { zhTwPractical } from "./zh-tw-practical";
import { deGuides } from "./de-guides";
import { frGuides } from "./fr-guides";
import { zhCnGuides } from "./zh-cn-guides";
import { zhTwGuides } from "./zh-tw-guides";
import { de } from "./de";
import { fr } from "./fr";
import { zhCn } from "./zh-cn";
import { zhTw } from "./zh-tw";

import { itPractical } from "./it-practical";
import { itGuides } from "./it-guides";
import { it } from "./it";
import { esPractical } from "./es-practical";
import { esGuides } from "./es-guides";
import { es } from "./es";
import { nlPractical } from "./nl-practical";
import { nlGuides } from "./nl-guides";
import { nl } from "./nl";
import { svPractical } from "./sv-practical";
import { svGuides } from "./sv-guides";
import { sv } from "./sv";
import { plPractical } from "./pl-practical";
import { plGuides } from "./pl-guides";
import { pl } from "./pl";
import { ptPractical } from "./pt-practical";
import { ptGuides } from "./pt-guides";
import { pt } from "./pt";
import { daPractical } from "./da-practical";
import { daGuides } from "./da-guides";
import { da } from "./da";
import { norPractical } from "./no-practical";
import { norGuides } from "./no-guides";
import { nor } from "./no";
import { fiPractical } from "./fi-practical";
import { fiGuides } from "./fi-guides";
import { fi } from "./fi";
import { csPractical } from "./cs-practical";
import { csGuides } from "./cs-guides";
import { cs } from "./cs";
import { elPractical } from "./el-practical";
import { elGuides } from "./el-guides";
import { el } from "./el";
import { huPractical } from "./hu-practical";
import { huGuides } from "./hu-guides";
import { hu } from "./hu";
import { roPractical } from "./ro-practical";
import { roGuides } from "./ro-guides";
import { ro } from "./ro";
import { hrPractical } from "./hr-practical";
import { hrGuides } from "./hr-guides";
import { hr } from "./hr";
import { hePractical } from "./he-practical";
import { heGuides } from "./he-guides";
import { he } from "./he";
import { msPractical } from "./ms-practical";
import { msGuides } from "./ms-guides";
import { ms } from "./ms";
/**
 * 言語ディレクトリの登録簿。
 * ⚠️ 英語はルート（/）で配信しているのでここには入れない。
 * ⚠️ 台湾（繁体字）・ドイツ・フランスは K-ETA の一時免除対象。
 *    「今は不要・2027年から要る」が主役。「今すぐ申請を」に書き換えない。
 * 🚨 簡体字（zh-cn）だけ前提が逆。**中国本土の旅券は韓国のビザ免除対象ではない**ので
 *    K-ETAの適用対象外＝必要なのはビザ。他言語のコピー翻訳にしないこと。
 * ⚠️ 2026-12-19 追加の16言語（okina 12/19）は免除期限 2027-12-31（F.exemptionUntilExtended）で書いている。
 *    免除＝it es(スペイン) nl sv pl da no fi ／ 免除外（K-ETA必要）＝es(チリ等) pt cs el hu ro hr he ms。
 */
/** 入国後の実用ページ（ETA横展開バッチ④・2026-10-12）を各言語の articles の末尾に合流させる。
 *  guides＝英語ページの横展開（2026-11-15・{code}-guides.ts）。言語版の記事の後・実用ページの前に並べる */
function withPractical(t: LangContent, pack: PracticalPack, guides: Article[] = []): LangContent {
  return { ...t, articles: [...t.articles, ...guides, ...pack.articles], practicalUi: pack.ui };
}

export const LANGS: Record<string, LangContent> = {
  de: withPractical(de, dePractical, deGuides),
  fr: withPractical(fr, frPractical, frGuides),
  "zh-cn": withPractical(zhCn, zhCnPractical, zhCnGuides),
  "zh-tw": withPractical(zhTw, zhTwPractical, zhTwGuides),
  it: withPractical(it, itPractical, itGuides),
  es: withPractical(es, esPractical, esGuides),
  nl: withPractical(nl, nlPractical, nlGuides),
  sv: withPractical(sv, svPractical, svGuides),
  pl: withPractical(pl, plPractical, plGuides),
  pt: withPractical(pt, ptPractical, ptGuides),
  da: withPractical(da, daPractical, daGuides),
  no: withPractical(nor, norPractical, norGuides),
  fi: withPractical(fi, fiPractical, fiGuides),
  cs: withPractical(cs, csPractical, csGuides),
  el: withPractical(el, elPractical, elGuides),
  hu: withPractical(hu, huPractical, huGuides),
  ro: withPractical(ro, roPractical, roGuides),
  hr: withPractical(hr, hrPractical, hrGuides),
  he: withPractical(he, hePractical, heGuides),
  ms: withPractical(ms, msPractical, msGuides),
};
export const LANG_CODES = Object.keys(LANGS);
export type { LangContent };
