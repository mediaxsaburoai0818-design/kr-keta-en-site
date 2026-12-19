import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * עברית – דפים מעשיים לאחר הנחיתה (תרגום של data/pages-practical.ts לפי המבנה של de-practical.ts / cs-practical.ts, 2026-12-19).
 * קוראים: מחזיקי דרכון ישראלי. משלב: עברית תקנית, ניסוח סתמי/רבים, כמו בהנחיות המסע הרשמיות.
 * ⚠️ ישראל אינה ברשימת הפטור הזמני (22 מדינות/אזורים, עד EXEMPT_UNTIL) → נדרש K-ETA
 *    (למעט פטור לפי גיל או כניסה עם ויזה). מחזיקי K-ETA בתוקף אינם ממלאים כרטיס נחיתה.
 *    ישראל אינה ברשימת 42 המדינות של שערי הכניסה האוטומטיים (e-gate) בנחיתה.
 * ⚠️ מספרים רק דרך F. אין לשנות עובדות – רק שפה.
 * ⚠️ אין טענות על הכרה ברישיון נהיגה ישראלי, על הסכמי ביטוח בריאות בין ישראל לקוריאה או על המלצות משרד החוץ.
 * ⚠️ 1345 ו-1330: עברית אינה בין השפות → המלצה על אנגלית (ערבית ב-1345 רק "למי שדובר ערבית").
 * עובדות ומקורות: ~/projects/kr-entry-facts-2026-10-12.md
 */

/** כתיב מקומי. ⚠️ הערכים תואמים את FACTS (אין להוסיף נתונים אחרים). */
const EXEMPT_UNTIL = "31 בדצמבר 2027"; // = F.exemptionUntilExtended
const EGATE_SINCE = "16 במרץ 2026"; // = F.egateSince
const POWERBANK_SINCE = "20 באפריל 2026"; // = F.powerBankSince
const LIQUID_BAG = "1 ליטר"; // = F.liquidBag
const LIQUID_ML = "100 מ״ל"; // = F.liquidMl
const BAC = "0.03%"; // = F.bacLimit

const CHECKED = "12 באוקטובר 2026";
/** דף שנוסף ב-2026-11-15 (major-airports), נבדק מול המקורות הרשמיים במועד זה */
const CHECKED_NEW = "15 בנובמבר 2026";
/** דף המזכיר את מועד סיום הפטור, נבדק ב-2026-12-19 */
const CHECKED_EXEMPT = "19 בדצמבר 2026";
const ADDED = "2026-12-19";

export const hePractical: PracticalPack = {
  ui: { faq: "שאלות נפוצות", source: "מקור", related: "נושאים נוספים" },
  articles: [
    {
      slug: "arriving-in-korea",
      enSlug: "arriving-in-korea",
      added: ADDED,
      title: "הגעה לקוריאה: מדריך מעשי למחזיקי K-ETA ולנוסעים הפטורים ממנו",
      description:
        "ה-K-ETA מאפשר לעלות למטוס. מה שבא אחריו – כרטיס נחיתה, שערים אוטומטיים, כסף, החזר מס, תחבורה, בריאות ומצבי חירום – נבדק מול המקורות הרשמיים.",
      checked: CHECKED_EXEMPT,
      practical: false,
      related: ["arrival-card-and-e-gates", "keta-exemption-2027", "length-of-stay-korea"],
      blocks: [
        {
          p: `ה-K-ETA – או הפטור הזמני, החל עד ${EXEMPT_UNTIL} על אזרחויות רבות אך לא על האזרחות הישראלית – עונה על שאלה אחת בלבד: האם ניתן לעלות לטיסה לקוריאה ללא ויזה. מחזיקי דרכון ישראלי נדרשים ל-K-ETA לפני העלייה למטוס, למעט מי שגילם ביום הכניסה 17 ומטה או 65 ומעלה, ומי שנוסעים עם ויזה. עם זאת, לא ה-K-ETA ולא הפטור אומרים מה קורה בשדה התעופה, מה מותר להכניס, כיצד משלמים, כיצד מתניידים ברחבי המדינה ומה עושים כשמשהו משתבש. בכך עוסקים דפים אלה. כל אחד מהם נבדק מול הרשות הקוריאנית הרלוונטית ומפנה אליה.`,
        },
        { h2: "בביקורת הגבולות" },
        { links: ["arrival-card-and-e-gates", "border-questions", "quarantine", "customs-allowances", "keta-exemption-2027", "bringing-medicines", "travelling-with-children", "passport-and-details"] },
        { h2: "כסף" },
        { links: ["money-and-tipping", "tax-refund-for-tourists"] },
        { h2: "תחבורה ותקשורת" },
        { links: ["major-airports", "transport-cards", "driving-in-korea", "phones-and-sim-cards", "power-plugs", "public-holidays"] },
        { h2: "בריאות ובטיחות" },
        { links: ["healthcare-for-visitors", "emergency-and-safety", "smoking-vaping-and-alcohol"] },
        { h2: "טיסת החזור" },
        { links: ["airport-security-liquids", "leaving-and-returning", "length-of-stay-korea"] },
        {
          note: "נושא שאין לו דף נפרד: תוקף הדרכון. החוק הקוריאני מחייב דרכון בתוקף; לא מצאנו תקופת תוקף מינימלית רשמית שנותרה לצורך כניסה ללא ויזה. חברות תעופה ומדינות מעבר עשויות להחיל כללים משלהן, ולכן מומלץ לברר זאת מולן.",
        },
      ],
    },
    {
      slug: "major-airports",
      enSlug: "major-airports",
      added: ADDED,
      title: "שדות התעופה הבינלאומיים העיקריים בקוריאה: אינצ׳ון, גימפו, גימהה וג׳ג׳ו",
      description:
        "את הטרמינל באינצ׳ון יש לבדוק בכרטיס הטיסה האלקטרוני, לפני הזמנת המשך נסיעה מומלץ לתכנן שעה עד שעתיים להליכי הכניסה, ויש להשתמש רק בתחנות המוניות הרשמיות.",
      checked: CHECKED_NEW,
      practical: true,
      related: ["arriving-in-korea", "arrival-card-and-e-gates", "transit-through-korea", "transport-cards"],
      blocks: [
        {
          p: "רוב המבקרים הבינלאומיים נוחתים ב-Incheon International Airport, המופעל על ידי Incheon International Airport Corporation. שדות התעופה גימפו, גימהה (בוסאן) וג׳ג׳ו מופעלים על ידי Korea Airports Corporation.",
        },
        { h2: "אינצ׳ון: שני טרמינלים" },
        {
          ul: [
            "טרמינל 1: 272 Gonghang-ro, Yeongjong-gu, Incheon",
            "טרמינל 2: 446 Je2terminal-daero, Yeongjong-gu, Incheon",
            "בטרמינל 2 רשומות, בין היתר, Korean Air, Asiana Airlines, Jin Air, Air Seoul, Air Busan ו-Delta Air Lines",
            "בטרמינל 1 רשומות, בין היתר, Jeju Air, Trinity Airways, Eastar Jet, Air Premia, PARATA AIR, Aero K Airlines וחברות תעופה זרות נוספות",
            "מודיעין: 1577-2600 (07:00–22:00, כל השנה)",
          ],
        },
        {
          note: "לפי שדה התעופה אינצ׳ון, הטרמינל בפועל עשוי להשתנות בשל טיסות בשיתוף קוד (code-share) והסדרים אחרים בין חברות התעופה. יש לבדוק את הטרמינל בכרטיס הטיסה האלקטרוני.",
        },
        { h2: "נחיתה באינצ׳ון" },
        {
          ul: [
            "נוסעים הנוחתים ב-Concourse (בניין הלוויין) ממשיכים לטרמינל ברכבת הסעות (פועלת 24 שעות ביממה)",
            "לאחר מכן מגיעה ביקורת הגבולות. לפי הנחיות שדה התעופה אינצ׳ון, רק זרים שאינם רשומים ממלאים כרטיס נחיתה; מדריך ה-K-ETA מבהיר שמחזיקי K-ETA אינם נדרשים להגישו. לכן, עם דרכון ישראלי ו-K-ETA בתוקף אין צורך בכרטיס נחיתה; מי שפטור מ-K-ETA בשל גילו או נכנס עם ויזה – ממלא אותו",
            "לאחר ביקורת הגבולות יורדים במדרגות נעות לקומת הקרקע לאיסוף המזוודות",
          ],
        },
        { h2: "מאינצ׳ון לעיר" },
        {
          ul: [
            "שדה התעופה אינצ׳ון ממליץ, בעת הזמנת תחבורה ציבורית, לתכנן שעה עד שעתיים להליכי הכניסה לאחר הנחיתה",
            "תחנות Airport Railroad (AREX) נמצאות ב-Transportation Center בקומה -1 של כל טרמינל. לפי מפת הקו, הנסיעה מטרמינל 1 לשדה התעופה גימפו אורכת כ-44 דקות; בגימפו ניתן לעבור לקווי המטרו 5 ו-9, ל-Gimpo Goldline ול-Seohae Line",
            "AREX מחבר גם בין שני הטרמינלים: כ-6 דקות, 1,050 וון – הנסיעה בתשלום",
            "כרטיסי אוטובוס נמכרים בטרמינל 1 בפנים ליד יציאות 4 ו-9, ובחוץ ליד יציאות 4, 6, 7, 8, 11 ו-13",
            "מוניות: שדה התעופה אינצ׳ון מזהיר מפני גיוס נוסעים בלתי חוקי ומחירים מופקעים מצד רכבי call-van המתחזים למוניות, וממליץ להשתמש בתחנות המוניות הרשמיות",
            "משלוח מזוודות (T-Luggage): דלפק מול דלפקי הצ׳ק-אין B בקומה 3 של טרמינל 1, ומול דלפקי הצ׳ק-אין H בקומה 3 של טרמינל 2",
          ],
        },
        { source: { label: "Incheon International Airport — Arrival guide and terminals", url: "https://www.airport.kr/ap_en/1439/subview.do" } },
        { source: { label: "Incheon International Airport — Bus", url: "https://www.airport.kr/ap_en/1502/subview.do" } },
        { source: { label: "Incheon International Airport — Airport Railroad", url: "https://www.airport.kr/ap_en/1512/subview.do" } },
        { source: { label: "Incheon International Airport — Transfers between terminals", url: "https://www.airport.kr/ap_en/1525/subview.do" } },
        { source: { label: "Incheon International Airport — Taxi", url: "https://www.airport.kr/ap_en/1515/subview.do" } },
        { h2: "גימפו (סיאול)" },
        {
          p: "Gimpo International Airport נמצא בכתובת 112 Haneul-gil, Gangseo-gu, סיאול, ויש בו טרמינלים נפרדים לטיסות פנים ולטיסות בינלאומיות. תחנת Gimpo Airport מחברת את Airport Railroad עם קווי המטרו 5 ו-9, Gimpo Goldline ו-Seohae Line.",
        },
        { source: { label: "Korea Airports Corporation — Gimpo International Airport", url: "https://www.airport.co.kr/gimpoeng/cms/frCon/index.do?MENU_ID=510" } },
        { h2: "גימהה (בוסאן)" },
        {
          p: "Gimhae International Airport נמצא ב-Gangseo-gu שבבוסאן. הטרמינל הבינלאומי החדש נפתח באוקטובר 2007 והורחב ביולי 2017. אוטובוס הלימוזינה לסומיון (Seomyeon) ולבוג׳ון (Bujeon) יוצא משני הטרמינלים, הבינלאומי והפנימי, מתחנה 3 בקומת הקרקע.",
        },
        { source: { label: "Korea Airports Corporation — Gimhae International Airport", url: "https://www.airport.co.kr/gimhaeeng/cms/frCon/index.do?MENU_ID=300" } },
        { h2: "ג׳ג׳ו" },
        {
          ul: [
            "Jeju International Airport נמצא בכתובת 2 Gonghang-ro, Jeju-si, Jeju-do. אוטובוס הלימוזינה 600 עוצר מול שער 5",
            `מאז 1 בספטמבר 2022, נוסעים ממדינות שחובת ה-K-ETA חלה עליהן נדרשים לקבל K-ETA לפני העלייה למטוס או לאונייה הנוסעים לג׳ג׳ו מחו״ל, אלא אם הם פטורים – בדיוק כמו בשאר קוריאה. מחזיקי דרכון ישראלי נדרשים ל-K-ETA: ישראל אינה ברשימת הפטור הזמני (החל עד ${EXEMPT_UNTIL} על אזרחויות אחרות)`,
            "לג׳ג׳ו קיים בנוסף הסדר מיוחד של כניסה ללא ויזה לתיירות ולמעבר בטיסה או בהפלגה בינלאומית ישירה, לשהייה של 30 יום המוגבלת לאי. אזרחויות מסוימות אינן נכללות בו; הרשימה מתפרסמת ב-Korea Visa Portal",
          ],
        },
        { source: { label: "Korea Airports Corporation — Jeju International Airport", url: "https://www.airport.co.kr/jejueng/cms/frCon/index.do?MENU_ID=270" } },
        { source: { label: "K-ETA notice — K-ETA required for Jeju-bound travel from 1 September 2022", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251" } },
        { source: { label: "Korea Visa Portal — Visa-free entry guide", url: "https://www.visa.go.kr" } },
        {
          note: "הרישום לשערי הכניסה האוטומטיים ביום הנחיתה מתואר בדף על כרטיס הנחיתה ושערי e-gate. מחזיקי דרכון ישראלי אינם יכולים להשתמש בשערים אלה בנחיתה במסגרת ההסדר הנוכחי, משום שישראל אינה בין המדינות הזכאיות.",
        },
      ],
      faq: [
        { q: "לאיזה טרמינל באינצ׳ון אנחת?", a: "הדבר תלוי בחברת התעופה ועשוי להשתנות בטיסות בשיתוף קוד. לפי שדה התעופה אינצ׳ון, יש לבדוק את הטרמינל בכרטיס הטיסה האלקטרוני." },
        { q: "כיצד עוברים בין טרמינל 1 לטרמינל 2 באינצ׳ון?", a: "ברכבת Airport Railroad. שדה התעופה אינצ׳ון מציין כ-6 דקות ומחיר של 1,050 וון; הנסיעה בתשלום." },
      ],
    },
    {
      slug: "arrival-card-and-e-gates",
      enSlug: "arrival-card-and-e-gates",
      added: ADDED,
      title: "כרטיס נחיתה ושערי e-gate בקוריאה: מי ממלא מה ומי עובר מהר יותר",
      description: `ללא K-ETA ממלאים כרטיס נחיתה (באופן מקוון כבר ${F.earrivalDaysBefore} ימים מראש). מאז ${EGATE_SINCE} יכולים נוסעים מגיל ${F.egateMinAge} מ-${F.egateCountries} מדינות להשתמש בשערי e-gate – ישראל אינה ביניהן.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "travelling-with-children", "keta-exemption-2027"],
      blocks: [
        {
          p: "שני דברים קובעים את מהלך הנחיתה בקוריאה, ואף אחד מהם אינו ה-K-ETA עצמו: האם יש להגיש כרטיס נחיתה, והאם ניתן לעבור בשערים אוטומטיים במקום בדלפקים המאוישים.",
        },
        { h2: "מי חייב להגיש כרטיס נחיתה" },
        {
          p: "ככלל, כל הזרים מגישים כרטיס נחיתה בכניסה לקוריאה. החריג העיקרי למבקרים הוא K-ETA בתוקף: מי שמחזיק בו ונכנס ללא ויזה אינו נדרש למלא את הכרטיס. כל השאר נדרשים – כולל מי שאינם צריכים K-ETA. לגבי מחזיקי דרכון ישראלי, המשמעות כיום היא: עם K-ETA בתוקף אין ממלאים כרטיס נחיתה; ללא K-ETA (למשל בשל פטור לפי גיל) או עם ויזה – הכרטיס נדרש.",
        },
        {
          ul: [
            `אזרחי מדינות הפטורות זמנית מ-K-ETA (עד ${EXEMPT_UNTIL}; ישראל אינה ביניהן) – נדרש כרטיס`,
            `קטינים עד גיל ${F.ketaChildMaxAge} ומבוגרים מגיל ${F.ketaSeniorMinAge}, הפטורים מ-K-ETA בשל גילם – נדרש כרטיס`,
            "מחזיקי ויזה – נדרש כרטיס (גם אם יש להם גם K-ETA, כאשר הם נכנסים על סמך הוויזה)",
            "מחזיקי K-ETA בתוקף הנכנסים ללא ויזה, למשל מחזיקי דרכון ישראלי שקיבלו אותו – ללא כרטיס",
          ],
        },
        {
          note: "הרשויות הקוריאניות מציינות שנוסעים הפטורים מ-K-ETA – בשל אזרחותם או גילם – רשאים בכל זאת להגיש בקשה, לשלם את האגרה וכך לחסוך את כרטיס הנחיתה. האם הדבר משתלם הוא החלטה אישית: הכרטיס עצמו ללא תשלום ומילויו אורך דקות ספורות.",
        },
        { h2: "e-Arrival card (כרטיס נחיתה אלקטרוני)" },
        {
          ul: [
            `ממלאים אותו באתר e-arrivalcard.go.kr החל מ-${F.earrivalDaysBefore} ימים לפני הנחיתה, לפי שעון קוריאה וכולל יום הנחיתה (נחיתה ב-31 בחודש: הגשה ב-29, ב-30 או ב-31)`,
            "הוא ללא תשלום. האתר הרשמי פועל בדפדפן במחשב ובטלפון החכם; אין אפליקציה",
            "תוקפו זהה לזה של כרטיס הנייר, שנותר זמין למי שמעדיפים אותו",
            `תוקפו פג ${F.earrivalValidHours} שעות לאחר ההגשה וכן עם המעבר בביקורת הגבולות: לכל כניסה ממלאים כרטיס חדש`,
            "ניתן למלא אותו גם לאחר הנחיתה, כל עוד טרם הגעתם לדלפק ביקורת הגבולות",
            "זוהי מערכת נפרדת מ-K-ETA. אתרים המציעים את שניהם בתשלום אינם רשמיים",
          ],
        },
        { source: { label: "Korean Ministry of Justice — e-Arrival card guide", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do" } },
        { source: { label: "Korean Ministry of Justice — who must file the e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "טביעות אצבע ותצלום" },
        {
          p: `מזרים מגיל ${F.biometricsMinAge} נלקחות בכניסה טביעות שתי האצבעות המורות ומצולמות פניהם. מי שגילם מתחת ל-${F.biometricsMinAge} פטורים.`,
        },
        { source: { label: "Korea Immigration Service — fingerprint verification of foreigners", url: "https://www.immigration.go.kr/immigration/2429/subview.do" } },
        { h2: "שערי e-gate למבקרים בנחיתה" },
        {
          p: `מאז ${EGATE_SINCE} יכולים מבקרים מגיל ${F.egateMinAge} הנכנסים ללא ויזה מ-${F.egateCountries} מדינות ואזורים להירשם בעת הנחיתה ולאחר מכן להשתמש בשערי הכניסה האוטומטיים. ישראל אינה ביניהן: הרשימה כוללת את מדינות האיחוד האירופי ואזור שנגן, ובנוסף, בין היתר, את בריטניה, קנדה, יפן, טייוואן, הונג קונג, מקאו, סינגפור, איחוד האמירויות, מקסיקו, אוסטרליה וניו זילנד. לכן מחזיקי דרכון ישראלי אינם יכולים להשתמש בשערים אלה בנחיתה במסגרת ההסדר הזה ועוברים בדלפק המאויש. גם ארצות הברית אינה ברשימה.`,
        },
        {
          ul: [
            "דלפקי הרישום נמצאים באזורי הנחיתה בשדות התעופה אינצ׳ון (טרמינלים 1 ו-2) וג׳ג׳ו",
            "התהליך למדינות הזכאיות: סריקת הדרכון, רישום טביעות אצבע, רישום פנים – ולאחר מכן מעבר בשער",
            "לאחר הרישום ניתן להשתמש בשערים גם בנסיעות הבאות, כולל בשדות תעופה אחרים",
          ],
        },
        { h2: "שערי e-gate ביציאה" },
        {
          p: `ביציאה התהליך פשוט יותר: מבקרים לטווח קצר מגיל ${F.egateMinAge} יכולים להשתמש בשערי היציאה האוטומטיים ללא רישום מוקדם.`,
        },
        { source: { label: `Korean Ministry of Justice press release, 16 March 2026 — arrival e-gates opened to ${F.egateCountries} countries (Korean, PDF)`, url: "https://www.immigration.go.kr/bbs/moj/182/491982/download.do" } },
        { source: { label: "Korea Immigration Service — Smart Entry Service (SES)", url: "https://www.immigration.go.kr/immigration/1527/subview.do" } },
        {
          note: "השימוש בשערי e-gate אינו משנה את משך השהייה. תקופת השהייה המותרת נקבעת לפי הסדר הפטור מוויזה של מדינתכם, וה-K-ETA אינו מקנה גישה לשערים.",
        },
      ],
      faq: [
        {
          q: "האם עם דרכון ישראלי ו-K-ETA נדרש כרטיס נחיתה?",
          a: "לא. מחזיקי K-ETA בתוקף הנכנסים ללא ויזה אינם ממלאים כרטיס נחיתה. הכרטיס נדרש מנוסעים ללא K-ETA – אזרחי מדינות הפטורות זמנית, קטינים ומבוגרים הפטורים בשל גילם – וממחזיקי ויזה, באופן מקוון (e-Arrival card) או על גבי נייר.",
        },
        {
          q: "האם אזרחי ישראל יכולים להשתמש בשערי e-gate בנחיתה בקוריאה?",
          a: `לא במסגרת ההסדר הנוכחי. ישראל אינה בין ${F.egateCountries} המדינות והאזורים שאזרחיהם מגיל ${F.egateMinAge}, הנכנסים ללא ויזה, יכולים מאז ${EGATE_SINCE} להירשם בנחיתה באינצ׳ון או בג׳ג׳ו ולהשתמש בשערים. מחזיקי דרכון ישראלי עוברים בדלפק המאויש. ביציאה, מבקרים לטווח קצר מגיל ${F.egateMinAge} יכולים להשתמש בשערים האוטומטיים ללא רישום מוקדם.`,
        },
        {
          q: "האם ה-e-Arrival card זהה ל-K-ETA?",
          a: `לא. ה-e-Arrival card הוא הצהרת כניסה ללא תשלום התקפה לכניסה אחת; ה-K-ETA הוא היתר נסיעה בתשלום שתוקפו עד ${F.validYears} שנים. האתר הרשמי מציין זאת במפורש.`,
        },
      ],
    },
    {
      slug: "airport-security-liquids",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `טיסת החזור מקוריאה: כלל ${LIQUID_ML} ולכל היותר ${F.powerBankMax} סוללות ניידות`,
      description: `תיק יד: נוזלים במכלים של עד ${LIQUID_ML} בשקית בנפח ${LIQUID_BAG}. מאז ${POWERBANK_SINCE} לכל היותר ${F.powerBankMax} סוללות ניידות לנוסע, ללא טעינה במטוס.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "tax-refund-for-tourists", "bringing-medicines"],
      blocks: [
        {
          p: "כללי הנוזלים בבדיקה הביטחונית בשדות התעופה בקוריאה הם הכללים הבינלאומיים המוכרים. החידוש של 2026 נוגע לסוללות ניידות: קוריאה מחילה כעת את אחד הכללים המחמירים ביותר, שאומץ כתקן בינלאומי.",
        },
        { h2: "נוזלים בתיק היד (טיסות בינלאומיות)" },
        {
          ul: [
            `כל מכל עד ${LIQUID_ML} לכל היותר – הקובע הוא נפח המכל, לא הכמות שנותרה בו`,
            `כל המכלים בשקית פלסטיק שקופה הניתנת לסגירה חוזרת בנפח של עד ${LIQUID_BAG} לנוסע`,
            "גם מזון נוזלי או ג׳לי נכלל בכלל זה – כולל גוצ׳וג׳אנג וקימצ׳י",
            "בטיסות פנים בקוריאה מגבלת הנוזלים אינה חלה",
          ],
        },
        { h2: "חריגים" },
        {
          ul: [
            `מוצרים לתינוקות ולילדים עד גיל ${F.babyItemsMaxAge} – חלב, מים, מיצים, מזון תינוקות, מגבונים לחים – בכמות הנדרשת לטיסה`,
            `תרופות נוזליות מעל ${LIQUID_ML} (למשל אינסולין) עם אישור רפואי או מרשם בקוריאנית או באנגלית, בכמות הנדרשת במטוס; היתרה – במזוודה הנשלחת`,
            "נוזלים שנרכשו בדיוטי פרי בכל כמות, אך רק בשקית דיוטי פרי חתומה שאינה נפתחת עד העלייה לטיסה ליעד",
          ],
        },
        {
          note: "בטיסת המשך בשדה תעופה אחר חלים כללי אותו שדה, ונוזלים עלולים להיות מוחרמים שם גם אם עברו באינצ׳ון. לפני רכישה בדיוטי פרי לטיסת המשך מומלץ לברר את הנושא מול חברת התעופה.",
        },
        { source: { label: "Incheon International Airport — prohibited and restricted items (Korean)", url: "https://www.airport.kr/ap_ko/906/subview.do" } },
        { source: { label: "Incheon International Airport — restricted items FAQ (Korean)", url: "https://www.airport.kr/ap_ko/907/subview.do" } },
        { h2: `סוללות ניידות מאז ${POWERBANK_SINCE}` },
        {
          ul: [
            `לכל היותר ${F.powerBankMax} סוללות ניידות לנוסע, כל אחת עד ${F.powerBankWh}`,
            "סוללות בין 100 ל-160 Wh מחייבות אישור של חברת התעופה; מעל 160 Wh אינן מותרות",
            "בתיק היד בלבד – במזוודה הנשלחת סוללות ניידות אינן מותרות",
            "במטוס אסור לטעון את הסוללה הניידת או להשתמש בה לטעינת טלפון או מכשירים אחרים",
          ],
        },
        {
          p: "קוריאה הנהיגה את הכלל לאחר שריפה של סוללה ניידת במטוס של Air Busan בינואר 2025. ארגון התעופה האזרחית הבינלאומי (ICAO) שילב אותו ב-27 במרץ 2026 בתקני החומרים המסוכנים שלו. מדינות מסוימות כבר מחילות כללים מחמירים יותר, ולכן מומלץ לבדוק את המגבלות של חברת התעופה גם לטיסת החזור.",
        },
        { source: { label: "Korean Ministry of Land, Infrastructure and Transport — power bank rules, 8 April 2026 (Korean)", url: "https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?lcmspage=1&id=95091874" } },
        {
          note: `לעתים ניתן לקרוא ששדות התעופה בקוריאה הקלו את מגבלת הנוזלים בזכות סורקים חדשים. באתרי משרד התחבורה ושדה התעופה אינצ׳ון לא מצאנו אישור לכך: שם עדיין מופיע כלל ה-${LIQUID_ML}, ומומלץ לפעול לפיו.`,
        },
      ],
      faq: [
        {
          q: "האם ניתן לקחת קימצ׳י בתיק היד?",
          a: `רק במכלים של עד ${LIQUID_ML} בשקית בנפח ${LIQUID_BAG} – שדה התעופה אינצ׳ון רואה בו מזון נוזלי. כמויות גדולות יותר יש להכניס למזוודה הנשלחת.`,
        },
        {
          q: "כמה סוללות ניידות מותר לקחת בטיסה מקוריאה?",
          a: `מאז ${POWERBANK_SINCE}: לכל היותר ${F.powerBankMax} לנוסע, כל אחת עד ${F.powerBankWh}, בתיק היד בלבד, ואין לטעון אותן או להשתמש בהן במהלך הטיסה.`,
        },
      ],
    },
    {
      slug: "money-and-tipping",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: `כסף בקוריאה: וון, כרטיסי אשראי, טיפים ומזומן מעל ${F.cashDeclareOver}`,
      description: `כרטיסי אשראי מתקבלים כמעט בכל מקום, בשווקים משלמים לעתים קרובות במזומן, ולא נהוג לתת טיפ. מזומן והמחאות מעל ${F.cashDeclareOver} יש להצהיר בכניסה.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "tax-refund-for-tourists", "transport-cards"],
      blocks: [
        { p: "המטבע של קוריאה הוא הוון (KRW, ₩). במחזור שטרות של 1,000, 5,000, 10,000 ו-50,000 וון ומטבעות של 10, 50, 100 ו-500 וון." },
        { h2: "כרטיסים ומזומן" },
        {
          ul: [
            "לפי Korea Tourism Organization, כרטיסי Visa, Mastercard, American Express, JCB ו-UnionPay מתקבלים ברוב החנויות, המלונות וחנויות הכלבו",
            "בשווקים המסורתיים ובדוכני רחוב מתקבל לעתים קרובות מזומן בלבד, ולכן כדאי להחזיק מזומן",
            "כרטיסי תחבורה נטענים כגון T-money משמשים גם אמצעי תשלום בבתי עסק משתתפים המסומנים בלוגו הכרטיס",
            "ניתן להמיר כסף בבנק או אצל חלפן מורשה; הבנקים פתוחים בדרך כלל בימי חול בין 09:00 ל-16:00",
          ],
        },
        { source: { label: "Korea Tourism Organization — currency and exchange", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140040" } },
        { h2: "טיפים" },
        {
          p: "Korea Tourism Organization ברורה בעניין: בקוריאה טיפ אינו נדרש ואינו מצופה. מים נוספים ותוספות חוזרות למנות הצד במסעדה ניתנים ללא תשלום.",
        },
        { source: { label: "Korea Tourism Organization — Korean cuisine", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140727" } },
        { h2: `יותר מ-${F.cashDeclareOver} בכיס` },
        {
          p: `אם סך המטבע הזר, שטרות הוון וההמחאות – כולל המחאות בנקאיות בוון – שברשותכם עולה על ${F.cashDeclareOver}, חובה להצהיר עליהם במכס בכניסה. בהצהרת המכס מסמנים את סעיף 3 ומציינים את הסכום; המכס מנפיק אישור הצהרה. לא ניתן להנפיק את האישור לאחר היציאה מאזור הכניסה, ולכן יש להצהיר בעת הנחיתה.`,
        },
        {
          ul: [
            "זוהי חובת הצהרה, לא מגבלה – ניתן להכניס יותר, ובלבד שהסכום מוצהר",
            `אי-הצהרה עלולה לגרור קנס מנהלי של עד ${F.cashAdminFineMax}`,
            `אם הסכום שלא הוצהר עולה על ${F.cashCriminalOver}, מדובר בעבירה פלילית (עד שנת מאסר או קנס)`,
            "ביציאה מותר למבקרים להוציא עד הסכום שהוצהר בכניסה ללא הצהרה חדשה",
          ],
        },
        { source: { label: "Korea Customs Service — foreign currency declaration", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10800&cntntsId=5500" } },
        { source: { label: "Foreign Exchange Transactions Act (Korean)", url: "https://www.law.go.kr/법령/외국환거래법" } },
      ],
      faq: [
        { q: "האם נותנים טיפ במסעדות בקוריאה?", a: "לא. לפי Korea Tourism Organization, בקוריאה טיפ אינו נדרש ואינו מצופה." },
        {
          q: "כמה מזומן מותר להכניס לקוריאה?",
          a: `אין תקרה. עם זאת, אם סך המטבע הזר, שטרות הוון וההמחאות עולה על ${F.cashDeclareOver}, יש להצהיר על הסכום במכס בכניסה.`,
        },
      ],
    },
    {
      slug: "tax-refund-for-tourists",
      enSlug: "tax-refund-for-tourists",
      added: ADDED,
      title: `החזר מס בקוריאה: מ-${F.taxRefundMin} – גם ישירות בחנות`,
      description: `מבקרים זכאים להחזר מע״מ מ-${F.taxRefundMin} לרכישה. ישירות בחנות: מתחת ל-${F.immediateRefundPerPurchase} לרכישה, ${F.immediateRefundTotal} לנסיעה.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "money-and-tipping", "airport-security-liquids"],
      blocks: [
        {
          p: "בקוריאה המחירים כוללים מע״מ. מבקרים זרים יכולים לקבל החזר שלו על מוצרים שהם לוקחים הביתה, אם הם קונים בחנות tax free משתתפת והמוצרים יוצאים מקוריאה בתוך התקופה שנקבעה.",
        },
        { h2: "מי זכאי" },
        {
          ul: [
            "מי שאינם תושבי קוריאה – Korea Tourism Organization מתארת אותם כזרים השוהים בקוריאה פחות משישה חודשים",
            "אינם זכאים: תושבי קוריאה, חברות, ועובדים דיפלומטיים וצבאיים המוצבים בקוריאה",
          ],
        },
        { h2: "הכללים" },
        {
          ul: [
            `לפחות ${F.taxRefundMin} לרכישה (כולל מס) בחנות המציעה קנייה ב-tax free`,
            `המוצרים חייבים לצאת מקוריאה בתוך ${F.taxRefundExportMonths} חודשים מהרכישה`,
            "אינם נכללים: מוצרי טבק, תרופות ממכרות ומוצרים שחל עליהם איסור יבוא או יצוא",
          ],
        },
        { h2: "החזר מיידי בחנות" },
        {
          p: `חנויות רבות מנכות את המס ישירות בקופה. הדבר אפשרי רק אם כל רכישה נמוכה מ-${F.immediateRefundPerPurchase} וסך הרכישות עם החזר מיידי בכל הנסיעה אינו עולה על ${F.immediateRefundTotal}. מעבר למגבלות אלה יש לבקש את ההחזר בדיעבד.`,
        },
        { h2: "החזר בשדה התעופה או בעיר" },
        {
          ul: [
            "ביציאה מקוריאה יש להחזיק בהישג יד את הדרכון, הקבלות והמוצרים (סגורים ולא משומשים) – המכס עשוי לבקש להציגם",
            "בשדות תעופה עם קיוסקים של המכס מזינים לקיוסק את פרטי הדרכון והקבלות; לדלפק המכס יש לגשת רק אם נבחרתם לבדיקה",
            `דלפקי החזר המס בעיר מקבלים קבלות של עד ${F.downtownRefundCap} לפריט; בשדות התעופה ובמסופי המעבורות המגבלה אינה חלה`,
          ],
        },
        { source: { label: "Korea Customs Service — tax refund", url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=10803&cntntsId=5504" } },
        { source: { label: "Korea Tourism Organization — duty free and tax refund", url: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140736" } },
        { source: { label: "Special VAT rules for foreign tourists — Presidential Decree (Korean)", url: "https://www.law.go.kr/법령/외국인관광객 등에 대한 부가가치세 및 개별소비세 특례규정" } },
        {
          note: "את גובה ההחזר יש לברר בחנות ולא במדריך: הוא תלוי ברכישה ובספק החזר המס, ולא מצאנו טבלה רשמית שנוכל להביא.",
        },
      ],
      faq: [
        { q: "מאיזה סכום אני זכאי להחזר מע״מ בקוריאה?", a: `מ-${F.taxRefundMin} לרכישה כולל מס, בחנות tax free משתתפת.` },
        {
          q: "האם ניתן לקבל את החזר המס ישירות בחנות?",
          a: `כן, בחנויות המציעות שירות זה – אם הרכישה נמוכה מ-${F.immediateRefundPerPurchase} וסך ההחזרים המיידיים בנסיעה אינו עולה על ${F.immediateRefundTotal}.`,
        },
      ],
    },
    {
      slug: "bringing-medicines",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: "תרופות בנסיעה לקוריאה: מה מחייב היתר לפני היציאה",
      description: `תרופות רגילות: עד ${F.medsBottles} אריזות או ${F.medsMonths} חודשי טיפול. תרופות להפרעת קשב, קודאין, כדורי שינה וחומרים מפוקחים אחרים – רק עם היתר.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "healthcare-for-visitors", "airport-security-liquids"],
      blocks: [
        {
          p: "רוב הנוסעים לוקחים איתם כמה אריזות של תרופות רגילות ואין להם מה לחשוש. מיעוט מהם, לעומת זאת, לוקח משהו שלפי החוק הקוריאני הוא חומר מפוקח – לעתים קרובות תרופה שגרתית לחלוטין במדינתם – ובמקרה כזה נדרש היתר לפני היציאה, ולא הצהרה בשדה התעופה.",
        },
        { h2: "תרופות רגילות לשימוש אישי" },
        {
          ul: [
            `עד ${F.medsBottles} אריזות או עד ${F.medsMonths} חודשי טיפול לפי המינון שנקבע`,
            `הן נכללות בפטור המכס של ${F.customsGoodsAllowance} – ואינן מתווספות עליו`,
            "תרופות מסוימות שהמכס רואה בהן סיכון לשימוש לרעה (למשל תרופות מסוימות לבעיות זקפה) מוגבלות למרשם של רופא קוריאני",
          ],
        },
        { source: { label: "Incheon Customs — medicines on entry (Korean)", url: "https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?mi=10784&cntntsId=5480" } },
        { h2: "תרופות המכילות סמים נרקוטיים או חומרים פסיכוטרופיים" },
        {
          p: "אם תרופה מכילה חומר פעיל נרקוטי או פסיכוטרופי, החוק הקוריאני מתייחס אליה בהתאם – גם אם במדינתכם היא נמכרת ללא מרשם או נרשמה על ידי רופא. מי שמכניס אותה ללא היתר מוקדם של המשרד לבטיחות מזון ותרופות (MFDS) עלול לעמוד לדין פלילי.",
        },
        {
          p: "מכס קוריאה מציין, בין היתר, את החומרים הפעילים הבאים:",
        },
        {
          ul: [
            "קודאין, מורפין, אוקסיקודון, טפנטדול, מתדון",
            "מתילפנידאט ואמפטמינים – תרופות נפוצות להפרעת קשב וריכוז",
            "זולפידם, אלפרזולם, דיאזפאם, לוראזפאם, קלונאזפאם – כדורי שינה ותרופות נגד חרדה",
            "דקסטרומתורפן – המצוי בחלק מהתרופות נגד שיעול והצטננות",
          ],
        },
        { h2: "כיצד מקבלים היתר" },
        {
          ul: [
            "מגישים בקשה לפני היציאה באופן מקוון ל-MFDS דרך הפורטל nedrug.mfds.go.kr (בקשה ליבוא סמים לשימוש רפואי אישי)",
            "נדרשים העתק של מסמכי הנסיעה, מסמך המפרט את התרופה, הכמות, משך השהייה והמטרה, ואבחנה רפואית (ממוסד רפואי קוריאני או זר) – או היתר יצוא שהנפיקה ממשלת מדינת היציאה",
            "הכלל חל באופן שווה על קוריאנים ועל זרים",
          ],
        },
        { source: { label: "Korea Customs Service — medicines containing narcotics (Korean)", url: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=13807&cntntsId=7640" } },
        { source: { label: "Ministry of Food and Drug Safety (MFDS) — importing narcotics for personal medical use", url: "https://www.mfds.go.kr/brd/m_74/view.do?seq=43906" } },
        { h2: "קנאביס ו-CBD" },
        {
          p: "הכנסת כל מוצר קנאביס לקוריאה – כולל שמן CBD ומחסניות לסיגריות אלקטרוניות – היא עבירה פלילית. הדבר נכון גם אם המוצרים חוקיים במדינתכם.",
        },
        {
          note: "איננו יודעים כמה זמן נדרש ל-MFDS להחליט בבקשה: הוא אינו מפרסם זמני טיפול. מומלץ להגיש את הבקשה מוקדם ככל האפשר, ובמקרה של ספק אם חומר פעיל הוא מפוקח – לברר מול MFDS לפני היציאה.",
        },
      ],
      faq: [
        {
          q: "האם ניתן להכניס לקוריאה תרופות להפרעת קשב וריכוז?",
          a: "מתילפנידאט ואמפטמינים הם חומרים מפוקחים בקוריאה. לפני היציאה נדרש היתר של המשרד לבטיחות מזון ותרופות, שאותו מבקשים באופן מקוון עם אבחנה רפואית.",
        },
        {
          q: "האם שמן CBD מותר בקוריאה?",
          a: "לא. לפי מכס קוריאה, הכנסת כל מוצר קנאביס, כולל שמן CBD ומחסניות לסיגריות אלקטרוניות, היא עבירה פלילית.",
        },
      ],
    },
    {
      slug: "smoking-vaping-and-alcohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: `עישון, סיגריות אלקטרוניות ואלכוהול בקוריאה: מגיל ${F.customsAgeMin} לפי שנת הלידה, קנס ${F.smokingFine}`,
      description: `ניתן לקנות אלכוהול וטבק החל מהשנה שבה מלאו ${F.customsAgeMin}. עישון או אידוי במקום אסור עולה ${F.smokingFine}. מגבלת האלכוהול בדם: ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "driving-in-korea", "money-and-tipping"],
      blocks: [
        { h2: "גיל מינימלי" },
        {
          p: `מכירת אלכוהול וטבק למי שגילם מתחת ל-${F.customsAgeMin} אסורה. בקוריאה הגיל לצורך זה מחושב לפי שנת הלידה: החל מ-1 בינואר של השנה שבה מלאו ${F.customsAgeMin}, האדם נחשב בגיר. המוכרים חייבים לבדוק גיל וזהות, ולכן כדאי להחזיק את הדרכון.`,
        },
        { source: { label: "Juvenile Protection Act (Korean)", url: "https://www.law.go.kr/법령/청소년 보호법" } },
        { h2: "היכן אסור לעשן" },
        {
          p: "חלק גדול מהמרחב הציבורי הוא אזור ללא עישון על פי חוק. חוק קידום הבריאות (National Health Promotion Act) קובע מבנים שלמים כאזורים ללא עישון, בין היתר:",
        },
        {
          ul: [
            "אולמות המתנה ורציפים בשדות תעופה, בתחנות רכבת ובמסופי אוטובוסים, מעברים תת-קרקעיים וכלי תחבורה גדולים",
            "מלונות ומקומות לינה תיירותיים אחרים",
            "מסעדות, בתי קפה ומאפיות מעל שטח מסוים",
            "בתי חולים, בתי ספר ושירותים ציבוריים",
            "מקומות נוספים שקבעו הרשויות המקומיות בחוק עזר – לעתים קרובות פארקים, תחנות אוטובוס ורחובות",
          ],
        },
        {
          p: `מי שמעשן באזור ללא עישון משלם קנס של ${F.smokingFine} (באזורים שקבעו הרשויות המקומיות – עד סכום זה).`,
        },
        { h2: "גם סיגריות אלקטרוניות" },
        {
          p: "מאז 24 באפריל 2026 החוק הקוריאני רואה גם במוצרים עם ניקוטין טבעי או סינתטי טבק. משרד הבריאות מאשר שעל סיגריות אלקטרוניות עם ניקוטין סינתטי חלים אותם איסורים כמו על סיגריות.",
        },
        { source: { label: "Korean Ministry of Health and Welfare — synthetic-nicotine e-cigarettes, 23 June 2026 (Korean)", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=" } },
        { source: { label: "National Health Promotion Act (Korean)", url: "https://www.law.go.kr/법령/국민건강증진법" } },
        { h2: "אלכוהול במרחב הציבורי" },
        {
          p: "אין איסור ארצי על שתיית אלכוהול במרחב הציבורי. עם זאת, רשויות מקומיות רשאיות לקבוע בחוק עזר אזורים שבהם האלכוהול אסור, עם קנסות של עד 100,000 וון, ולכן בפארקים ובמקומות דומים כדאי לשים לב לשילוט.",
        },
        { h2: "אלכוהול ונהיגה" },
        {
          p: `המגבלה היא ${BAC} אלכוהול בדם, והיא חלה על אופניים כמו על מכוניות.`,
        },
        { source: { label: "Korean Road Traffic Act (Korean)", url: "https://www.law.go.kr/법령/도로교통법" } },
        {
          note: `על הכנסת סיגריות ואלכוהול לקוריאה חל פטור ממכס (${F.customsCigarettes} סיגריות; אלכוהול עד ${F.customsAlcoholLitres} ליטר ו-${F.customsAlcoholValue}); נוסעים שגילם מתחת ל-${F.customsAgeMin} אינם זכאים לפטור על אף אחד מהם.`,
        },
      ],
      faq: [
        { q: "מאיזה גיל מותר לשתות אלכוהול בקוריאה?", a: `מגיל ${F.customsAgeMin}, לפי שנת הלידה: החל מ-1 בינואר של השנה שבה מלאו ${F.customsAgeMin} ניתן לקנות אלכוהול וטבק.` },
        { q: "האם מותר לאדות (vape) במקום שבו העישון אסור?", a: "לא. סיגריות אלקטרוניות, כולל מחסניות עם ניקוטין סינתטי, נחשבות טבק ואסור להשתמש בהן באזורים ללא עישון." },
      ],
    },
    {
      slug: "travelling-with-children",
      enSlug: "travelling-with-children",
      added: ADDED,
      title: `נסיעה לקוריאה עם ילדים: עד גיל ${F.ketaChildMaxAge} ללא K-ETA, אך עם כרטיס נחיתה`,
      description: `קטינים שגילם ביום הכניסה ${F.ketaChildMaxAge} לכל היותר אינם צריכים K-ETA, אך צריכים כרטיס נחיתה. מה חל על משפחות בביקורת הגבולות ובמטוס.`,
      checked: CHECKED_EXEMPT,
      practical: true,
      related: ["arriving-in-korea", "arrival-card-and-e-gates", "airport-security-liquids", "keta-exemption-2027"],
      blocks: [
        { h2: "K-ETA: פטור לפי גיל" },
        {
          p: `מאז 3 ביולי 2023, נוסעים שגילם ביום הכניסה לקוריאה ${F.ketaChildMaxAge} ומטה – או ${F.ketaSeniorMinAge} ומעלה – פטורים מחובת ה-K-ETA. הקובע הוא הגיל ביום הכניסה: מי שמלאו לו 18 לפני הנחיתה צריך K-ETA משלו, אלא אם אזרחותו נהנית מהפטור הזמני עד ${EXEMPT_UNTIL}. זה אינו המצב לגבי דרכונים ישראליים: נוסע בן 18 עם דרכון ישראלי צריך K-ETA משלו.`,
        },
        { source: { label: "K-ETA — age exemption notice (Korean)", url: "https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=175266&esntlPnotiMtYn=Y" } },
        { h2: "כרטיס הנחיתה נותר חובה" },
        {
          p: "מאחר שלקטינים הפטורים אין K-ETA, עליהם להגיש כרטיס נחיתה – באופן מקוון דרך e-Arrival card או על גבי נייר. הדבר נכון גם כאשר ההורים נוסעים עם K-ETA ולכן אינם ממלאים את הכרטיס. ילדים מתחת לגיל 14 אינם יכולים להיות המבקש הראשי, ולכן אחד ההורים ממלא את הכרטיס עבור הילד; רישום קבוצתי של יותר מ-9 אנשים אפשרי רק ממחשב.",
        },
        {
          p: "לפי ההודעה הרשמית של K-ETA, נוסעים הפטורים בשל גילם רשאים בכל זאת לבקש K-ETA (ולשלם את האגרה) אם ברצונם ליהנות מיתרונותיו, כגון הפטור מכרטיס הנחיתה.",
        },
        { source: { label: "Korean Ministry of Justice — who must file the e-Arrival card", url: "https://www.e-arrivalcard.go.kr/portal/guide/eacTargetGuide.do" } },
        { h2: "בביקורת הגבולות" },
        {
          ul: [
            `מי שגילם מתחת ל-${F.biometricsMinAge} אינם מוסרים טביעות אצבע או תצלום פנים בכניסה`,
            `שערי e-gate בנחיתה מיועדים רק למבקרים מגיל ${F.egateMinAge} ממדינות זכאיות – ישראל אינה ביניהן, ולכן משפחות עם דרכונים ישראליים עוברות יחד בדלפק המאויש`,
          ],
        },
        { h2: "בטיסת החזור" },
        {
          p: `מוצרים לילדים עד גיל ${F.babyItemsMaxAge} – חלב, מים, מיצים, מזון תינוקות, מגבונים לחים – ניתן להעלות לתא הנוסעים מעבר למגבלת ${LIQUID_ML}, בכמות הנדרשת לטיסה.`,
        },
        {
          note: "לא מצאנו חובה קוריאנית רשמית להציג הסכמת הורים כאשר קטין נוסע לבדו או עם הורה אחד בלבד. עם זאת, חברות התעופה או רשויות מדינת היציאה עשויות לדרוש זאת, ולכן מומלץ לברר מולן.",
        },
      ],
      faq: [
        { q: "האם ילדי צריך K-ETA לקוריאה?", a: `לא, אם גילו ביום הכניסה ${F.ketaChildMaxAge} ומטה. מי שמלאו לו 18 ביום הכניסה צריך K-ETA משלו – עם דרכון ישראלי כן, משום שישראל אינה ברשימת הפטור הזמני (החל עד ${EXEMPT_UNTIL} על אזרחויות אחרות).` },
        { q: "האם ילדי צריך כרטיס נחיתה?", a: "כן. קטינים ללא K-ETA מגישים כרטיס נחיתה גם אם להוריהם יש K-ETA; אחד ההורים יכול למלא אותו עבורם באתר e-Arrival card." },
      ],
    },
    {
      slug: "transport-cards",
      enSlug: "transport-cards",
      added: ADDED,
      title: "תחבורה בקוריאה: T-money, אוטובוסים ללא מזומן וה-Climate Card של סיאול",
      description: "כרטיס נטען אחד פועל כמעט בכל מקום. אוטובוסים רבים אינם מקבלים מזומן, ומאז 1 באוקטובר 2026 ה-Climate Card של סיאול תקף רק בתוך סיאול.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "money-and-tipping", "phones-and-sim-cards"],
      blocks: [
        {
          p: "קוריאה היא אחת המדינות המעטות שבהן ניתן לנסוע כמעט בכל מקום באוטובוס, במטרו ובמונית עם כרטיס נטען אחד. למבקרים כדאי ביותר להצטייד בו כבר ביום הראשון.",
        },
        { h2: "כרטיסי T-money ו-EZL" },
        {
          ul: [
            "לפי Korea Tourism Organization, כרטיסי T-money ו-EZL פועלים כמעט בכל התחבורה הציבורית בקוריאה: במטרו, באוטובוסים עירוניים, באוטובוסים מהירים ובין-עירוניים, במוניות וברכבות",
            "הם נמכרים בחנויות נוחות (convenience stores) ברחבי המדינה ובדלפקי המידע של המטרו בסיאול (קווים 1–8); הכרטיס עצמו עולה 3,000–5,000 וון",
            "טוענים אותם במכונות במטרו או בחנויות הנוחות",
            "מי שמשלם בכרטיס מקבל הנחה במעבר בין אוטובוס למטרו; מי שמשלם במזומן – לא",
          ],
        },
        { source: { label: "Korea Tourism Organization — transport cards", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663" } },
        { h2: "אוטובוסים רבים אינם מקבלים מזומן" },
        {
          p: "הערים בקוריאה עוברות לתחבורת אוטובוסים ללא מזומן. סיאול מציינת 183 קווים ללא מזומן (ינואר 2026), בעוד אוטובוסים אחרים בסיאול עדיין מקבלים מזומן. לפי Korea Tourism Organization, כל האוטובוסים העירוניים באינצ׳ון, בדאגו ובגוואנגג׳ו פועלים ללא מזומן. גם כללי המעבר החינמי משתנים מעיר לעיר: סיאול מאפשרת עד ארבעה מעברים חינם, בוסאן – שניים.",
        },
        { source: { label: "Seoul Metropolitan Government — cashless bus routes, January 2026 (Korean)", url: "https://news.seoul.go.kr/traffic/archives/508898" } },
        { source: { label: "Korea Tourism Organization — city buses", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140659" } },
        { h2: "כרטיסים לטווח קצר של ה-Climate Card של סיאול" },
        {
          ul: [
            "כרטיסי נסיעות בלתי מוגבלות ל-1, 2, 3, 5 או 7 ימים במחיר של 5,000 עד 20,000 וון, על כרטיס פיזי שעולה 3,000 וון",
            "תוקף הכרטיס מתחיל עם הטעינה – לא ניתן לטעון אותו מראש לתאריך מאוחר יותר",
            "מאז 1 באוקטובר 2026 הוא תקף במטרו בתוך סיאול, באוטובוסים העירוניים והמקומיים הרשומים בסיאול (כולל אוטובוסי לילה ואוטובוסים מעגליים) ולירידה בטרמינלים 1 ו-2 של שדה התעופה אינצ׳ון",
            "אזורים מחוץ לסיאול שנכללו בעבר – גימפו, גויאנג, גוואצ׳ון, גורי, סונגנאם, האנאם, נאמיאנגג׳ו ואחרים – אינם נכללים עוד",
            "מאז 17 במרץ 2026, מכונות חדשות בקווים 1–8 של המטרו בסיאול מקבלות כרטיסי Visa ו-Mastercard זרים לרכישה ולטעינה של הכרטיס, בעמלה ממוצעת של 3.7%",
          ],
        },
        { source: { label: "Seoul Metropolitan Government — Climate Card coverage from 1 October 2026 (Korean)", url: "https://news.seoul.go.kr/traffic/archives/519012" } },
        { source: { label: "Seoul Metropolitan Government — foreign cards at ticket machines from 17 March 2026 (Korean)", url: "https://news.seoul.go.kr/traffic/archives/516544" } },
        {
          note: "חלק מהדפים באנגלית, כולל דפים רשמיים, עדיין מתארים את היקף התוקף הקודם של ה-Climate Card ומציינים שלא ניתן להשתמש בכרטיסים זרים. המידע העדכני מופיע בהודעות של עיריית סיאול מאוקטובר 2026 המצוינות לעיל.",
        },
      ],
      faq: [
        { q: "האם T-money פועל גם מחוץ לסיאול?", a: "כן. לפי Korea Tourism Organization, כרטיסי T-money ו-EZL פועלים כמעט בכל התחבורה הציבורית במדינה, כולל מוניות ורכבות." },
        { q: "האם ניתן לשלם במזומן באוטובוס בקוריאה?", a: "לא תמיד. אוטובוסים עירוניים רבים אינם מקבלים מזומן – 183 קווים בסיאול, ולפי Korea Tourism Organization כל האוטובוסים העירוניים באינצ׳ון, בדאגו ובגוואנגג׳ו. מומלץ להצטייד תחילה בכרטיס תחבורה." },
      ],
    },
    {
      slug: "phones-and-sim-cards",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "SIM או eSIM בקוריאה: אין לשכוח את הדרכון",
      description: "חברות הסלולר בקוריאה חייבות לאמת זהות – אצל מבקרים לפי הדרכון. היכן קונים כרטיסי SIM נטענים ו-eSIM, ומה משתנה ב-2026.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "transport-cards", "emergency-and-safety"],
      blocks: [
        { h2: "היכן קונים" },
        {
          ul: [
            "מרכזי הנדידה (roaming) של חברות הסלולר הקוריאניות בשדות התעופה הבינלאומיים העיקריים – אינצ׳ון, גימפו, גימהה וג׳ג׳ו – מוכרים כרטיסי SIM נטענים (USIM) ומוסרים כרטיסים שהוזמנו באופן מקוון",
            "בטרמינל 1 באינצ׳ון יש לכל שלוש החברות מרכזי נדידה בקומת הנחיתה, הפתוחים 24 שעות ביממה",
            "כרטיסי USIM פיזיים נמכרים גם ברשתות הגדולות של חנויות הנוחות, אך הזמינות משתנה מחנות לחנות",
            "eSIM נרכשים באופן מקוון ומופעלים באמצעות קוד QR – מומלץ לבדוק מראש אם הטלפון תומך ב-eSIM",
          ],
        },
        { source: { label: "Korea Tourism Organization — electricity and communications", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Incheon International Airport — telecom services", url: "https://www.airport.kr/ap_en/1536/subview.do" } },
        { h2: "אימות זהות הוא חובה חוקית" },
        {
          p: "החוק הקוריאני מטיל על חברות הסלולר חובה לאמת את זהות המתקשר בחוזה – גם באמצעות משווקים וחנויות – ומאפשר להן לסרב לחוזה אם הלקוח מסרב לאימות. אצל זרים, הדרכון הוא אחד המסמכים הקבילים. לכן יש להחזיק אותו בעת רכישת כרטיס SIM.",
        },
        { source: { label: "Enforcement Decree of the Telecommunications Business Act, Article 37-7 (Korean)", url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=290813&chrClsCd=010202&urlMode=lsInfoP&efYd=20261001&ancYnChk=0" } },
        { h2: "מה השתנה ב-2026" },
        {
          ul: [
            "קוריאה מחמירה את הפעלת שירותי הסלולר במסגרת המאבק בהונאות. מאז 6 ביולי 2026 מונהג בהדרגה אימות פנים בהפעלות עם תעודת זהות או רישיון נהיגה קוריאניים",
            "לפי משרד המדע וה-ICT, מספר השירותים שזר יכול להפעיל על דרכון אחד הופחת משניים לאחד",
            "האימות לפי תצלום אמור להתרחב במחצית השנייה של 2026 לתעודות זרים, וב-2027 לדרכונים",
          ],
        },
        { source: { label: "Korean Ministry of Science and ICT — measures against misuse of mobile services, 30 June 2026 (Korean)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3187497" } },
        {
          note: "איננו מציינים מחירים ואיננו ממליצים על חברות. האם eSIM נתונים מסוים מחייב דרכון תלוי במוצר; חובת אימות הזהות על פי חוק חלה על חוזים עם חברות הסלולר הקוריאניות.",
        },
      ],
      faq: [
        { q: "האם צריך דרכון כדי לקנות כרטיס SIM בקוריאה?", a: "כן. החוק הקוריאני מחייב את חברות הסלולר לאמת את זהות הלקוחות, ואצל זרים הדרכון הוא מסמך קביל." },
        { q: "האם ניתן לקנות כרטיס SIM בשדה התעופה אינצ׳ון?", a: "כן. מרכזי הנדידה של החברות באינצ׳ון מוכרים כרטיסי SIM נטענים; בטרמינל 1 יש לכל שלוש החברות מרכזים בקומת הנחיתה, הפתוחים 24 שעות ביממה." },
      ],
    },
    {
      slug: "power-plugs",
      enSlug: "power-plugs",
      added: ADDED,
      title: "שקעים ומתח בקוריאה: 220 וולט, 60 הרץ, שני פינים עגולים",
      description: "שקעים בקוריאה: שני פינים עגולים, 220 וולט, 60 הרץ. תקעים עם שני פינים עגולים מתאימים בדרך כלל ללא מתאם – ומה יש לבדוק במטען.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "phones-and-sim-cards"],
      blocks: [
        {
          p: "המתח הסטנדרטי בקוריאה הוא 220 וולט ב-60 הרץ, ובשקעים הביתיים יש שני חורים עגולים. אתר התיירות של העיר גאנגנונג מציין שקעים אלה כסוג C ו-F – אותם סוגים הנפוצים ברוב יבשת אירופה.",
        },
        { h2: "מה המשמעות למכשירים שלכם" },
        {
          ul: [
            "תקעים עם שני פינים עגולים, כמו ביבשת אירופה, מתאימים בדרך כלל ללא מתאם",
            "תקעים עם פינים שטוחים – כמו בבריטניה, בארצות הברית, בסין, בטייוואן ובמדינות רבות אחרות – זקוקים למתאם",
            "מומלץ לבדוק את התווית של המטען: אם מופיע עליה INPUT 100–240V, הוא פועל ב-220 וולט. אם מופיע רק 110V או 120V, הוא אינו מיועד למתח בקוריאה",
            "מלונות משאילים או מוכרים לעתים מתאמים; ניתן להשיגם גם בשדות התעופה, בחנויות גדולות ובחנויות נוחות",
          ],
        },
        { source: { label: "Korea Tourism Organization — electricity and communications", url: "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140041" } },
        { source: { label: "Enforcement Rule of the Electric Utility Act, Annex 3 — standard voltage and frequency (Korean, PDF)", url: "https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=168742119&bylClsCd=110201" } },
      ],
      faq: [
        { q: "אילו שקעים יש בקוריאה?", a: "שקעים לתקעים עם שני פינים עגולים (סוג C ו-F) – כמו ברוב מדינות יבשת אירופה. המתח הוא 220 וולט ב-60 הרץ." },
        { q: "האם אצטרך מתאם בקוריאה?", a: "זה תלוי בתקע: תקע עם שני פינים עגולים מתאים בדרך כלל ללא מתאם, ואילו תקע עם פינים שטוחים זקוק למתאם. בכל מקרה יש לבדוק את נתון ה-INPUT בתווית המטען: ב-100–240V הוא פועל גם ב-220 וולט." },
      ],
    },
    {
      slug: "public-holidays",
      enSlug: "public-holidays",
      added: ADDED,
      title: "חגים רשמיים בקוריאה: יתרת 2026 ושנת 2027",
      description: "החגים הרשמיים בקוריאה לסוף 2026 ולכל שנת 2027, כולל סולאל, צ׳וסוק וימי מנוחה חלופיים – ושני חגים שנוספו ב-2026.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "transport-cards", "length-of-stay-korea"],
      blocks: [
        {
          p: "החגים הרשמיים בקוריאה נקבעים בחוק, וחגים לפי לוח השנה הירחי משנים את תאריכם בכל שנה. הממשלה מפרסמת את הלוח הרשמי של כל שנה ברשומות. שני שינויים מ-2026 חשובים: יום העבודה (1 במאי) הפך לחג רשמי, וכך גם כל החגים הלאומיים – ולכן גם יום החוקה (17 ביולי) הוא שוב חג רשמי.",
        },
        { h2: "יתרת 2026" },
        { ul: ["יום ו׳, 25 בדצמבר — חג המולד"] },
        { h2: "2027 (הלוח הרשמי)" },
        {
          ul: [
            "1 בינואר (יום ו׳) — ראש השנה האזרחית",
            "6–8 בפברואר (שבת–יום ב׳) — סולאל (ראש השנה הירחי), עם יום מנוחה חלופי ב-9 בפברואר (יום ג׳)",
            "1 במרץ (יום ב׳) — יום תנועת העצמאות",
            "1 במאי (שבת) — יום העבודה, יום מנוחה חלופי ב-3 במאי (יום ב׳)",
            "5 במאי (יום ד׳) — יום הילד",
            "13 במאי (יום ה׳) — יום הולדתו של בודהה",
            "6 ביוני (יום א׳) — יום הזיכרון (ללא יום מנוחה חלופי)",
            "17 ביולי (שבת) — יום החוקה, יום מנוחה חלופי ב-19 ביולי (יום ב׳)",
            "15 באוגוסט (יום א׳) — יום השחרור, יום מנוחה חלופי ב-16 באוגוסט (יום ב׳)",
            "14–16 בספטמבר (יום ג׳–יום ה׳) — צ׳וסוק",
            "3 באוקטובר (יום א׳) — יום ייסוד האומה, יום מנוחה חלופי ב-4 באוקטובר (יום ב׳)",
            "9 באוקטובר (שבת) — יום ההאנגול, יום מנוחה חלופי ב-11 באוקטובר (יום ב׳)",
            "25 בדצמבר (שבת) — חג המולד, יום מנוחה חלופי ב-27 בדצמבר (יום ב׳)",
          ],
        },
        { source: { label: "Korea AeroSpace Administration — official 2027 calendar, Official Gazette notice 2026-0078 (Korean)", url: "https://astro.kasi.re.kr/kor/life/post/almanac?search_year=2027&bbs_uniq_id=almanac" } },
        { source: { label: "Regulations on Holidays of Government Offices (Korean)", url: "https://www.law.go.kr/법령/관공서의공휴일에관한규정" } },
        { h2: "למה לצפות סביב סולאל וצ׳וסוק" },
        {
          p: "שני החגים הגדולים של לוח השנה הירחי נמשכים שלושה ימים כל אחד, ואנשים רבים חוזרים בהם לעיירות מוצאם. אם הנסיעה חלה בתקופה זו, מומלץ להזמין תחבורה ולינה זמן רב מראש. החוק קובע את ימי החג של המשרדים הממשלתיים ומשאיר את ימי העבודה בחברות הפרטיות לדיני העבודה; לכן, אם חנות או מסעדה מסוימת תהיה פתוחה תלוי בעסק עצמו. מומלץ לברר זאת מראש.",
        },
        {
          note: "הממשלה רשאית להכריז בהחלטת ממשלה על חגים חריגים נוספים, לעתים בהתראה קצרה. אם יוכרז חג כזה ל-2027, נעדכן דף זה.",
        },
      ],
      faq: [
        { q: "מתי חל צ׳וסוק ב-2027?", a: "מ-14 עד 16 בספטמבר 2027 (מיום ג׳ עד יום ה׳), לפי הלוח הרשמי שפורסם ברשומות." },
        { q: "מתי חל סולאל (ראש השנה הירחי) ב-2027?", a: "מ-6 עד 8 בפברואר 2027, עם יום מנוחה חלופי ביום ג׳, 9 בפברואר, משום שאחד הימים חל ביום ראשון." },
      ],
    },
    {
      slug: "driving-in-korea",
      enSlug: "driving-in-korea",
      added: ADDED,
      title: "נהיגה בקוריאה: עם רישיון נהיגה בינלאומי למשך שנה אחת",
      description: `רישיון נהיגה לאומי לבדו אינו מספיק: מבקרים נוהגים עם רישיון נהיגה בינלאומי, למשך שנה אחת מיום הכניסה. נוהגים בצד ימין, מגבלת האלכוהול בדם ${BAC}.`,
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "smoking-vaping-and-alcohol", "emergency-and-safety"],
      blocks: [
        {
          p: "כלל שמפתיע רבים: בקוריאה רישיון נהיגה לאומי לבדו אינו מתיר נהיגה. הרשות הקוריאנית לבטיחות בדרכים (Road Traffic Authority) מציינת זאת במפורש.",
        },
        { h2: "מה נדרש" },
        {
          ul: [
            "רישיון נהיגה בינלאומי (IDP) שהונפק לפי אמנת ז׳נבה בדבר תעבורה בדרכים משנת 1949 או אמנת וינה בדבר תעבורה בדרכים משנת 1968, או",
            "IDP או רישיון נהיגה המוכר מכוח הסכם דו-צדדי בין קוריאה לבין המדינה המנפיקה",
            "תקף למשך שנה אחת מיום הכניסה לקוריאה ורק לסוגי הרכב המצוינים בו",
            "מתיר שכירת רכב, אך לא נהיגה ברכב לצורכי פרנסה, כגון מונית או משאית שכורה",
          ],
        },
        {
          note: "לרשויות במדינתכם עשוי להיות מידע מפורט יותר על ההכרה ברישיון הנהיגה שלכם: מומלץ לעיין גם בהנחיות המסע של משרד החוץ של מדינתכם ולברר את הנושא לפני היציאה מול חברת השכרת הרכב או מול ה-Road Traffic Authority.",
        },
        { source: { label: "Korean Road Traffic Act, Article 96 (Korean)", url: "https://www.law.go.kr/법령/도로교통법" } },
        { source: { label: "Road Traffic Authority — foreign driving licences (Korean)", url: "https://www.safedriving.or.kr/diGuide/selectDiGuide05.do" } },
        { h2: "שכירת רכב" },
        {
          p: "לפי Korea Tourism Organization, חברות השכרת הרכב דורשות IDP, דרכון וכרטיס אשראי על שם הנהג, והנהגים חייבים להיות מעל גיל 21. חלקן מבקשות לראות גם את רישיון הנהיגה הלאומי, ולכן כדאי להחזיק אותו. אלה תנאים של חברות ההשכרה ולא חובות שבחוק; מומלץ לברר אותם מול החברה שבה מזמינים.",
        },
        { source: { label: "Korea Tourism Organization — driving in Korea", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140664" } },
        { h2: "כללי התנועה" },
        {
          ul: [
            "נוהגים בצד ימין",
            "כל הנוסעים חייבים לחגור חגורת בטיחות בכל המושבים; ילדים קטנים זקוקים למושב בטיחות",
            `מגבלת האלכוהול בדם היא ${BAC}, והיא חלה גם על אופניים. חובה להיבדק בבדיקת נשיפה לפי דרישת המשטרה`,
            "רוכבי אופנועים ונוסעיהם חייבים לחבוש קסדה",
            "מרחקים מצוינים בקילומטרים, מהירויות בקמ״ש",
          ],
        },
      ],
      faq: [
        { q: "האם ניתן לנהוג בקוריאה עם רישיון נהיגה לאומי?", a: "לבדו לא. לפי ה-Road Traffic Authority, רישיון נהיגה שהונפק בחו״ל אינו מספיק. מבקרים זקוקים לרישיון נהיגה בינלאומי לפי אמנת ז׳נבה או וינה, או לרישיון המוכר מכוח הסכם דו-צדדי." },
        { q: "כמה זמן תקף רישיון נהיגה בינלאומי בקוריאה?", a: "שנה אחת מיום הכניסה לקוריאה (חוק התעבורה הקוריאני, סעיף 96)." },
      ],
    },
    {
      slug: "healthcare-for-visitors",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "שירותי בריאות בקוריאה: הטיפול על חשבונכם, ולכן נדרש ביטוח",
      description: "תיירים אינם מכוסים בביטוח הבריאות הלאומי של קוריאה. בתי חולים עם מתורגמנים, המספר הנכון להתקשר אליו, ומדוע ביטוח נסיעות חשוב.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "emergency-and-safety", "bringing-medicines"],
      blocks: [
        { h2: "לתיירים אין כיסוי ציבורי" },
        {
          p: "ביטוח הבריאות הלאומי של קוריאה (National Health Insurance) מכסה זרים רק לאחר רישום לשהייה (רישום זרים) ותקופת שהייה מסוימת בקוריאה, או אם הם מועסקים אצל מעסיק קוריאני. מי שנכנס ללא ויזה או עם K-ETA אינו מבוטח ומשלם על הטיפול בעצמו.",
        },
        {
          p: "לא מצאנו הסכם המבטיח לתיירים טיפול חינם או מוזל בקוריאה. לכן מומלץ בחום ביטוח בריאות לנסיעות המכסה גם החזרה למדינת המוצא. המלצות לנוסעים ממדינתכם ניתן למצוא בהנחיות המסע של משרד החוץ של מדינתכם.",
        },
        { source: { label: "National Health Insurance Act, Article 109 (Korean)", url: "https://www.law.go.kr/법령/국민건강보험법" } },
        { h2: "בתי חולים עם מתורגמנים" },
        {
          p: "בתי חולים גדולים רבים בקוריאה מפעילים International Health Care Center עם צוות דובר אנגלית ושפות נוספות, המסייע בקביעת תורים ובטיפול. Korea Tourism Organization מפרסמת רשימה שלהם, הכוללת את Seoul Asan, Severance, Samsung Medical Center, Seoul National University Hospital ו-Seoul St. Mary's. הם פועלים בשעות העבודה בימי חול – בערבים ובסופי שבוע יש לפנות לחדר המיון.",
        },
        { source: { label: "Korea Tourism Organization — emergencies and international clinics", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "לאיזה מספר להתקשר" },
        {
          ul: [
            "119 — שירותי הצלה ואמבולנס (וכבאות)",
            "1339 — הקו הפתוח 24 שעות של הסוכנות הקוריאנית לבקרת מחלות ומניעתן (KDCA) לשאלות על מחלות ובחשד למחלה מדבקת. זה אינו מספר אמבולנס. לזרים הוא זמין בשיחה משולשת עם 1330 או 1345",
            "1330 — Korea Travel Helpline לתרגום ולמידע תיירותי (‎+82-2-1330 מחו״ל)",
          ],
        },
        { source: { label: "Korea Disease Control and Prevention Agency — 1339 call centre (Korean)", url: "https://kdca.go.kr/kdca/2777/subview.do" } },
        {
          note: "תרופות שאתם לוקחים איתכם הן נושא נפרד: לחלק מהתרופות המרשם הנפוצות נדרש היתר לפני היציאה. ראו את הדף על תרופות בנסיעה.",
        },
      ],
      faq: [
        { q: "האם טיפול רפואי בקוריאה חינם לתיירים?", a: "לא. מבקרים לטווח קצר אינם מכוסים בביטוח הבריאות הלאומי של קוריאה ומשלמים על הטיפול בעצמם; לכן מומלץ בחום ביטוח בריאות לנסיעות." },
        { q: "האם 1339 הוא מספר חירום?", a: "לא לאמבולנס. 1339 הוא הקו של הסוכנות לבקרת מחלות לשאלות על מחלות ובחשד להדבקה. לאמבולנס מתקשרים ל-119." },
      ],
    },
    {
      slug: "emergency-and-safety",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: "מספרי חירום בקוריאה: 112, 119 ועזרה באנגלית",
      description: "112 למשטרה, 119 לכבאות ולאמבולנס. אילו קווים מציעים תרגום (עברית אינה זמינה), אפליקציית Emergency Ready והתרעות בטלפון הנייד.",
      checked: CHECKED,
      practical: true,
      related: ["arriving-in-korea", "healthcare-for-visitors", "phones-and-sim-cards"],
      blocks: [
        { h2: "המספרים" },
        {
          ul: [
            "112 — משטרה",
            "119 — כבאות ואמבולנס",
            "1339 — שאלות על מחלות מדבקות (Korea Disease Control and Prevention Agency)",
            "1330 — Korea Travel Helpline: מידע תיירותי, תרגום ותלונות, בטלפון או בצ׳אט (‎+82-2-1330 מחו״ל)",
            "1345 — Immigration Contact Center של משרד המשפטים הקוריאני (‎+82-2-1345 מחו״ל)",
          ],
        },
        { source: { label: "Korea Tourism Organization — emergencies", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042" } },
        { h2: "עזרה בשפתכם" },
        {
          ul: [
            "1345: קוריאנית, סינית ואנגלית מ-09:00 עד 22:00; וייטנאמית, תאית, יפנית, מונגולית, אינדונזית/מלאית, צרפתית, בנגלית, אורדו, רוסית, נפאלית, חמרית, בורמזית, גרמנית, ספרדית, פיליפינית, ערבית וסינהלית מ-09:00 עד 18:00. עברית אינה בין השפות הזמינות: מומלץ לפנות באנגלית (או בערבית, למי שדובר ערבית). השיחות בתשלום",
            "112: מאז מרץ 2024 מציע קו המשטרה תרגום לאנגלית ולסינית 24 שעות ביממה באמצעות שיחה משולשת",
            "1330: Korea Tourism Organization מציינת אנגלית, יפנית, סינית, רוסית, וייטנאמית, תאית, מלאית ואינדונזית – לא עברית",
            "קו 119 מקבל דיווחים גם בהודעת SMS, עם תמונות או סרטונים, דבר המועיל כאשר קשה לדבר",
          ],
        },
        { source: { label: "Korean Culture and Information Service — round-the-clock interpretation for 112 (2024)", url: "https://www.korean-culture.org/eng/webzine/202405/sub10.html" } },
        { source: { label: "Korea Immigration Service — 1345 Immigration Contact Center (Korean)", url: "https://www.immigration.go.kr/immigration/1530/subview.do" } },
        { h2: "אפליקציית Emergency Ready והתרעות בטלפון הנייד" },
        {
          p: "אפליקציית Emergency Ready של ממשלת קוריאה מציגה התרעות על אסונות, מקלטים, חדרי מיון ותחנות משטרה קרובים, וכן הנחיות לעזרה ראשונה. Korea Tourism Organization מציינת שהיא זמינה ב-22 שפות, בהן אנגלית, סינית, גרמנית וצרפתית. בנפרד מכך, מאז פברואר 2024 הודעות ה-SMS הדחופות ביותר, הנשלחות לכל הטלפונים הניידים באזור, מציינות את סוג האסון ואת עוצמת רעידת האדמה גם באנגלית ולא רק בקוריאנית.",
        },
        { source: { label: "Korea Tourism Organization — useful apps and services", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=198570" } },
        { source: { label: "Korean Ministry of the Interior and Safety — English in emergency alerts, 28 February 2024 (Korean)", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107429" } },
        { h2: "תרגילי התגוננות אזרחית" },
        {
          p: "בקוריאה מתקיימים באופן קבוע תרגילי התגוננות אזרחית: נשמעות צפירות, התנועה נעצרת ואנשים מופנים למקלטים, לעתים קרובות בתחנות מטרו או בחניונים תת-קרקעיים. המלצות לנוסעים ניתן למצוא בהנחיות המסע של משרד החוץ של מדינתכם.",
        },
        {
          note: "אבדה? המשטרה מפעילה את פורטל האבדות והמציאות lost112.go.kr בקוריאנית, באנגלית, ביפנית ובסינית.",
        },
      ],
      faq: [
        { q: "מהו מספר החירום בקוריאה?", a: "112 למשטרה, 119 לכבאות ולאמבולנס." },
        { q: "האם יש בקוריאה קו סיוע בעברית?", a: "לא. לא ה-Immigration Contact Center‏ 1345 ולא ה-Korea Travel Helpline‏ 1330 מציעים עברית; מומלץ לפנות באנגלית (ב-1345 זמינה גם ערבית, למי שדובר ערבית). קו המשטרה 112 מציע תרגום לאנגלית ולסינית 24 שעות ביממה." },
      ],
    },
  ],
};
